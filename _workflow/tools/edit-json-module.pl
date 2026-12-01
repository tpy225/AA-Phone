#!/usr/bin/perl
# ============================================================================
# edit-json-module.pl  —  解码 / 查看 / 替换 parts 中「JSON.parse('...')」形态模块
#
# 适用文件形态（如 mod-5756 自动填充默认内容包）：
#   a.exports=JSON.parse('{"...": "...\\n\\uXXXX..."}')
# 文件全 ASCII，双层转义：JS 单引号字符串里 换行=\\n 引号=\\" 中文=\\uXXXX
# （还可能出现 ES6 的 \\u{1F339} 与 surrogate pair）。
#
# 用法：
#   perl edit-json-module.pl check <模块文件 或 mod-id>
#       仅验证内嵌 JSON 能否解码，不改文件。
#
#   perl edit-json-module.pl paths <模块文件 或 mod-id>
#       列出所有字符串叶子的点分键路径（数组下标用 [n]），便于定位。
#
#   perl edit-json-module.pl dump  <模块文件 或 mod-id> [键路径]
#       无键路径：打印整个解码 JSON（pretty，UTF-8）。
#       有键路径：直接打印该字符串值（不转义，适合重定向成待编辑文本）。
#
#   perl edit-json-module.pl set   <模块文件 或 mod-id> <键路径> <UTF-8文本文件>
#       用文本文件内容替换该字符串叶子；整体重新编码、深度比对校验后原子写回。
#       自动备份原文件到 parts/.json-edit-bak/<文件名>.bak（最近一次）。
#
# 键路径示例：formatGuideDrawing.tags.camera
# 模块 id 解析：在 ../parts 下按 build 同规则 opendir 找唯一 mod-<id>--*.js。
# ============================================================================
use strict;
use warnings;
use utf8;
use Encode qw(decode encode);
use JSON::PP;
use File::Basename qw(dirname basename);
use File::Path qw(make_path);
use File::Copy qw(copy);
use Cwd qw(abs_path);

binmode(STDOUT, ":utf8");
binmode(STDERR, ":utf8");

my $PARTS = abs_path(dirname(abs_path($0)) . "/../parts");

# ---------- 文件定位 ----------
sub resolve_file {
  my ($arg) = @_;
  return $arg if -f $arg;
  if ($arg =~ /\A\d+\z/) {
    opendir(my $dh, $PARTS) or die "打不开 parts 目录 $PARTS: $!\n";
    my @g = grep { /^mod-\Q$arg\E--.*\.js\z/ } readdir($dh);
    closedir $dh;
    die "mod-$arg：工作文件缺失或重名（应恰好 1 个）: @g\n" unless @g == 1;
    return "$PARTS/$g[0]";
  }
  die "找不到模块文件：$arg\n";
}

# ---------- JS 字符串字面量 -> 已解码 JSON 文本（字符串） ----------
# 先把字节按 UTF-8 解成字符串（模块文件全 ASCII，必定成功），之后所有
# chr() 替换都在字符空间进行，不会产生字节/宽字符混杂。
sub decode_utf8_lenient {
  my ($b) = @_;
  my $s = eval { decode('utf8', $b, Encode::FB_CROAK) };
  return defined($s) ? $s : $b;
}

# 注意顺序：先吃掉反斜杠对，再处理各类 \u 转义和简单转义，最后还原反斜杠。
sub js_unescape {
  my ($x) = @_;
  $x =~ s/\\\\/\x00/g;                                   # \\ -> 占位
  $x =~ s/\\u\{([0-9a-fA-F]+)\}/chr(hex($1))/ge;         # ES6 \u{XXXXX}
  $x =~ s/\\u([dD][89abAB][0-9a-fA-F]{2})\\u([dD][c-fC-F][0-9a-fA-F]{2})/
      chr(0x10000 + (hex($1) - 0xD800) * 0x400 + (hex($2) - 0xDC00))/ge;
  $x =~ s/\\u([0-9a-fA-F]{4})/chr(hex($1))/ge;
  $x =~ s/\\n/\n/g; $x =~ s/\\t/\t/g; $x =~ s/\\r/\r/g;
  $x =~ s/\\b/\b/g; $x =~ s/\\f/\f/g;
  $x =~ s/\\"/"/g; $x =~ s/\\'/'/g; $x =~ s/\\\//\//g;
  $x =~ s/\x00/\\/g;                                     # 占位 -> 字面反斜杠
  return $x;
}

sub parse_payload {
  my ($payload_bytes) = @_;
  my $json_text = js_unescape(decode_utf8_lenient($payload_bytes));
  my $data = eval { JSON::PP->new->decode($json_text) };
  die "内嵌 JSON 解码失败：$@\n" if $@;
  return $data;
}

# ---------- Perl 数据 -> JS 字面量内嵌 JSON 字节 ----------
sub js_encode_payload {
  my ($data) = @_;
  # compact + ascii：中文/表情一律转义，输出纯 ASCII；表情会变 surrogate pair（合法）
  my $j = JSON::PP->new->utf8(0)->ascii->canonical->encode($data);
  $j =~ s/\\/\\\\/g;    # 所有 JSON 反斜杠翻倍：\n -> \\n，\uXXXX -> \\uXXXX
  $j =~ s/'/\\'/g;      # 单引号在 JS 字面量中转义（JSON 层不消费该反斜杠）
  return $j;
}

# ---------- 读取模块并解码 ----------
sub load_module {
  my ($path) = @_;
  open(my $fh, '<:raw', $path) or die "打不开 $path: $!\n";
  local $/;
  my $src = <$fh>;
  close $fh;
  $src =~ /\A(.*?)\bJSON\.parse\('(.*)'\)(\s*)\z/s
    or die "文件不是 JSON.parse('...') 形态：" . basename($path) . "\n";
  my ($prefix, $payload, $tail_ws) = ($1, $2, $3);
  my $data = parse_payload($payload);
  return ($prefix, $tail_ws, $payload, $data);
}

# ---------- 键路径读写 ----------
sub path_parts { return split(/\./, shift) }   # 仅支持哈希点路径（叶子场景够用）

sub get_leaf {
  my ($data, $keypath) = @_;
  my @p = path_parts($keypath);
  my $node = $data;
  for my $k (@p) {
    die "键路径中途不是对象（卡在 $k）：$keypath\n" unless ref($node) eq 'HASH';
    die "键不存在：$keypath（缺 $k）\n" unless exists $node->{$k};
    $node = $node->{$k};
  }
  die "目标不是字符串：$keypath\n" unless defined($node) && !ref($node);
  return $node;
}

sub set_leaf {
  my ($data, $keypath, $value) = @_;
  my @p = path_parts($keypath);
  my $last = pop @p;
  my $node = $data;
  for my $k (@p) {
    die "键路径中途不是对象（卡在 $k）：$keypath\n" unless ref($node) eq 'HASH';
    die "键不存在：$keypath（缺 $k）\n" unless exists $node->{$k};
    $node = $node->{$k};
  }
  die "目标父节点不是对象：$keypath\n" unless ref($node) eq 'HASH';
  die "目标不存在或不是字符串：$keypath\n"
    unless exists $node->{$last} && defined($node->{$last}) && !ref($node->{$last});
  $node->{$last} = $value;
}

# ---------- 列出字符串叶子 ----------
sub walk_paths {
  my ($node, $prefix, $out) = @_;
  if (ref($node) eq 'HASH') {
    for my $k (sort keys %$node) {
      my $p = length($prefix) ? "$prefix.$k" : $k;
      walk_paths($node->{$k}, $p, $out);
    }
  } elsif (ref($node) eq 'ARRAY') {
    for my $i (0 .. $#$node) { walk_paths($node->[$i], "$prefix\[$i\]", $out); }
  } else {
    push @$out, $prefix if defined($node) && !ref($node);
  }
}

# ---------- 命令 ----------
my ($cmd, $arg, $keypath, $textfile) = @ARGV;
die "用法：perl edit-json-module.pl {check|paths|dump|set} <模块文件 或 mod-id> [键路径] [文本文件]\n"
  unless $cmd && $arg;

my $path = resolve_file($arg);
my ($prefix, $tail_ws, $orig_payload, $data) = load_module($path);

if ($cmd eq 'check') {
  print "OK  " . basename($path) . "  内嵌 JSON 解码成功\n";
}
elsif ($cmd eq 'paths') {
  my @out;
  walk_paths($data, '', \@out);
  print "$_\n" for @out;
}
elsif ($cmd eq 'dump') {
  if (defined($keypath) && length($keypath)) {
    print get_leaf($data, $keypath);
  } else {
    print JSON::PP->new->ascii(0)->utf8(1)->pretty->canonical->encode($data);
  }
}
elsif ($cmd eq 'set') {
  die "set 需要：<键路径> <UTF-8文本文件>\n" unless $textfile;
  my $old = get_leaf($data, $keypath);
  open(my $tf, '<:raw', $textfile) or die "打不开文本文件 $textfile: $!\n";
  local $/;
  my $new = decode('utf8', <$tf>);
  close $tf;
  $new =~ s/\r//g;
  if ($new eq $old) {
    print "SKIP  新旧内容相同，未写入：$keypath\n";
    exit 0;
  }

  set_leaf($data, $keypath, $new);

  # 重新编码并立刻回读，深度比对（仅允许该叶子发生变化）
  my $encoded = js_encode_payload($data);
  my $redecoded = eval { parse_payload($encoded) };
  die "回写后自检解码失败：$@\n" if $@;
  my $canon_new  = JSON::PP->new->canonical->encode($redecoded);
  my $canon_want = JSON::PP->new->canonical->encode($data);
  die "回写后自检不一致（已中止，原文件未动）\n" unless $canon_new eq $canon_want;

  # 备份（每个模块保留最近一次）
  my $bakdir = "$PARTS/.json-edit-bak";
  make_path($bakdir) unless -d $bakdir;
  copy($path, "$bakdir/" . basename($path) . ".bak");

  my $new_src = $prefix . "JSON.parse('" . $encoded . "')" . ($tail_ws =~ /\n/ ? "\n" : "");
  my $tmp = "$path.tmp.$$";
  open(my $w, '>:raw', $tmp) or die "写入失败: $!\n";
  print $w $new_src;
  close $w;
  rename($tmp, $path) or do { unlink $tmp; die "替换原文件失败: $!\n" };

  printf "OK  %s  %s 已替换（%d -> %d 字符），备份：parts/.json-edit-bak/%s.bak\n",
    basename($path), $keypath, length($old), length($new), basename($path);
}
else {
  die "未知命令：$cmd（支持 check / paths / dump / set）\n";
}
