#!/usr/bin/perl
# Abstract 二改 — webpack 模块表拆分 / 拼合工作流（新仓 AA Phone 版）
#   perl workflow.pl split         （仅旧仓可用；新仓禁用）
#   perl workflow.pl build         parts/ 工作文件 → 根 index.js（扩展产物）
#
# 规则：
#   1. 切割以「模块 key + tail 锚点」定位，不靠 brace 深度扫描（避免 regex 误判）
#   2. raw 重组必须与原文件字节一致；工作文件只经 beautify（只插入空白，字符零改动）
#   3. 日常只编辑 parts/mod-<id>--<语义名>.js；wrapper（},id(a,r,t){）由 build 自动生成
#      文件查找顺序：精确 mod-<id>.js → 唯一 mod-<id>--*.js（数字 id 不变，语义名可变）
use strict; use warnings;
use File::Path qw(make_path remove_tree);
use JSON::PP;

my $ROOT   = "/Users/lilytang/Library/Mobile Documents/com~apple~CloudDocs/AA Phone";
my $BUNDLE = "$ROOT/index.js";              # 扩展形态：根 index.js 即产物（仓库即安装位）
my $PDIR   = "$ROOT/_workflow/parts";
my $MANI   = "$ROOT/_workflow/manifest.txt";
my $IDX    = "";                            # 上游模块 id 清单（仅旧仓 split 用，新仓不拆分）
my $TMARK  = 'Na={};function Fe';          # tail 锚点（bootstrap 开头，cache+require）

sub rd{ my $f=shift; local $/; open my $h,'<:raw',$f or die "$f: $!"; my $d=<$h>; close $h; $d }
sub wr{ my ($f,$d)=@_; open my $h,'>:raw',$f or die "$f: $!"; print $h $d; close $h }

# ---------------- beautifier：只插入空白（\n \t 单空格） ----------------
sub beautify{
  my ($s,$br0,$skipFirstWrap)=@_;
  $br0//=1;
  my $n=length($s);
  my $out=$skipFirstWrap?'':"\n".("\t" x $br0);
  my @st=({k=>'c',br=>$br0,par=>0});   # c=代码 i=模板插值 t=模板字面
  my $mode='code';                     # code|sq|dq|tpl|line|block|regex|rclass
  my $prev=''; my $ws=1; my $i=0; my $closeUsed=0;
  my $tabs=sub { "\t" x $_[0] };
  while($i<$n){
    my $c=substr($s,$i,1); my $f=$st[-1];

    if($mode eq 'sq'||$mode eq 'dq'){
      my $q=$mode eq 'sq'?"'":'"';
      $out.=$c;
      if($c eq '\\'){ if($i+1<$n){$out.=substr($s,$i+1,1);$i++} }
      elsif($c eq $q){ $mode='code'; $prev='' }
      $i++; next;
    }
    if($mode eq 'tpl'){
      if($c eq '\\'){ $out.=$c; if($i+1<$n){$out.=substr($s,$i+1,1);$i++} $i++; next }
      if($c eq '$' && substr($s,$i+1,1) eq '{'){
        $out.='${'; $i+=2; push @st,{k=>'i',br=>1,par=>0}; $mode='code'; next;
      }
      $out.=$c; $i++;
      if($c eq '`'){ pop @st; $mode='code'; $prev='' }
      next;
    }
    if($mode eq 'line'){
      $out.=$c; $i++; $ws=1 if $c eq "\n"; next;
    }
    if($mode eq 'block'){
      $out.=$c; $i++;
      if($c eq '*' && substr($s,$i,1) eq '/'){ $out.='/'; $i++; $mode='code'; $prev='' }
      next;
    }
    if($mode eq 'regex'){
      if($c eq '\\'){ $out.=$c; if($i+1<$n){$out.=substr($s,$i+1,1);$i++} $i++; next }
      if($c eq '['){$mode='rclass'}
      elsif($c eq '/'){
        $out.=$c; $i++;
        $out.=substr($s,$i,1),$i++ while $i<$n && substr($s,$i,1)=~/[a-z]/i;
        $mode='code'; $prev=''; next;
      }
      $out.=$c; $i++; next;
    }
    if($mode eq 'rclass'){
      if($c eq '\\'){ $out.=$c; if($i+1<$n){$out.=substr($s,$i+1,1);$i++} $i++; next }
      $mode='regex' if $c eq ']';
      $out.=$c; $i++; next;
    }

    if($c=~/\s/){ $out.=' ' if !$ws; $ws=1; $i++; next }
    if($c eq '/' && substr($s,$i+1,1) eq '/'){ $out.='//'; $i+=2; $mode='line'; next }
    if($c eq '/' && substr($s,$i+1,1) eq '*'){ $out.='/*'; $i+=2; $mode='block'; next }
    if($c eq "'"){ $out.=$c; $i++; $mode='sq'; next }
    if($c eq '"'){ $out.=$c; $i++; $mode='dq'; next }
    if($c eq '`'){ $out.=$c; $i++; push @st,{k=>'t'}; $mode='tpl'; next }
    if($c eq '/'){
      # regex / division 判定（webpack bundle 常见启发式）；误判只影响排版
      my $can=!length($prev) || $prev=~m{[(,=:;?[!&|{}+\-*%^~<>]}
           || substr($s,($i<10?0:$i-10),($i<10?$i:10))=~/(?:return|typeof|case|delete|void|instanceof|in|of|do|else|yield)/;
      if($can){ $out.=$c; $i++; $mode='regex'; next }
    }

    my $interp=$f->{k} eq 'i';

    if($c eq '{'){
      $f->{br}++;
      $out.='{'; $prev='{'; $ws=0;
      if(!$interp && substr($s,$i+1,1) ne '}'){ $out.="\n".$tabs->($f->{br}); $ws=1 }
      $i++; next;
    }
    if($c eq '}'){
      if($interp && $f->{br}==1){
        $out.='}'; pop @st; $mode='tpl'; $prev=''; $ws=0; $i++; next;
      }
      my $empty=$prev eq '{';
      my $noWrap=$skipFirstWrap && !$closeUsed;
      $closeUsed=1;
      $f->{br}--;
      $out.="\n".$tabs->($f->{br}) if !$interp && !$empty && !$noWrap;
      $out.='}';
      my $j=$i+1;
      $j++ while $j<$n && substr($s,$j,1)=~/\s/;
      my $nc=$j<$n?substr($s,$j,1):'';
      my $word=substr($s,$j,10);
      my $cont = !length($nc)
              || $nc=~m{[.,)\];{}:?%*+\-<>=&|^!~(/\['"`0-9]}
              || $word=~/^(?:else|catch|finally|do|instanceof|in|of|typeof|void|delete|new|yield|await|as)\b/;
      if(!$interp && !$cont){ $out.="\n".$tabs->($f->{br}); $ws=1 } else { $ws=0 }
      $prev='}'; $i++; next;
    }
    if($c eq ';'){
      $out.=';'; $prev=';';
      if(!$interp && $f->{par}==0){ $out.="\n".$tabs->($f->{br}); $ws=1 } else { $ws=0 }
      $i++; next;
    }
    $f->{par}++ if $c eq '(';
    $f->{par}-- if $c eq ')' && $f->{par}>0;
    $out.=$c; $prev=$c; $ws=0; $i++;
  }
  $out.="\n" unless $out=~/\n\z/;
  return $out;
}

# ---------------- 模块工作文件语义命名（mod-<id>--<slug>.js） ----------------
# 人工策展：自动生成不够清晰/容易混淆的关键模块
my %MOD_OVR = qw(
  8024 api-settings              4492 preset-settings
  6054 preset-autofill           9473 autofill-settings
  1440 preset-name-modal         4916 recharge-modal
  9103 global-message-modal      9960 notification-modal
  685  imagegen-prompt-builder    9946 normalize-component
  3492 css-sourcemap-helper      8748 style-list-api
  4424 add-styles-dom
  4592 abort-controller          8366 emoji-image-data
  8846 simulated-generation-map  9852 display-settings-store
  4660 request-headers-upload    5756 autofill-defaults
);
my %MOD_GENERIC = map {$_=>1} qw(
  detail-page nav-bar nav-left nav-right nav-back nav-title nav-save nav-more
  navbar back-btn back-button loading-overlay loading-spinner loading-state
  error-state empty-state header-left header-right header-info header-btn
  header-title header-top header-button detail-content detail-header
  section-title input-group container header content wrapper page overlay
  modal section list item main view body text title icon btn button active
  disabled wrap form group grid tab tabs normal visible
);
sub mod_strip_suf{ my $c=shift; $c=~s/-(container|btn|button|icon|row|text|title|header|page|wrapper|view|modal|overlay|section|list|item|main|box|card)$//; $c }
sub mod_css_slug{
  my $s=shift;
  my ($sid) = $s=~/data-v-([0-9a-f]{6,})/;
  my %seen; my @pick;
  my @classes = $sid
    ? ($s=~/\.([a-z][a-z0-9-]{3,})\[data-v-\Q$sid\E\]/g)
    : ($s=~/(?:^|[, }])\.([a-z][a-z0-9-]{3,})/g);
  for my $c0 (@classes){
    next if $seen{$c0}++;
    next if $MOD_GENERIC{$c0};
    my $r=mod_strip_suf($c0);
    next if length($r)<4 || $MOD_GENERIC{$r};
    push @pick,$r; last if @pick>=2;
  }
  my $base = @pick ? join("-",@pick) : ($sid ? "scoped" : "global");
  return $sid ? "$base-".substr($sid,0,5) : "global-$base";
}
sub mod_js_slug{
  my $s=shift;
  my @str = ($s=~/"([a-z][a-z0-9][a-z0-9 -]{3,30})"/g, $s=~/`([a-z][a-z0-9 -]{4,30})`/g);
  my %seen; my @pick;
  for my $x (@str){
    my $y=$x; $y=~s/ /-/g;
    next unless $y=~/^[a-z0-9][a-z0-9-]{3,}$/;
    next if $y=~/^(function|string|object|number|boolean|undefined|default|normal|visible|active|disabled|loading)$/;
    next if $seen{$y}++;
    push @pick,$y; last if @pick>=3;
  }
  my $slug = @pick ? join("__",@pick) : "js-util";
  substr($slug,0,52);
}
# 入参：id => body（raw 或美化均可）；返回 id => slug
sub mod_slugs{
  my $bodies=shift;
  my (%stubPair,%stubHash,%slug,%cnt);
  for my $id (keys %$bodies){
    my $s=$bodies->{$id};
    if($s=~/\(0,t\(4424\)\.A\)\("([0-9a-f]{6,12})"/){
      $stubHash{$id}=$1;
      $stubPair{$id}=$1 if $s=~/var\s+\w+=t\((\d+)\)/;
    }
  }
  for my $id (keys %$bodies){
    next if exists $stubHash{$id};
    my $s=$bodies->{$id};
    $slug{$id} = $MOD_OVR{$id}
      || ( $s=~/\[a\.id,['"`]/ ? mod_css_slug($s)
         : $s=~/__vccOpts/     ? "normalize-component"
         : $s=~/a\.exports=\w+\s*$/s ? "reexport-shim"
         : mod_js_slug($s) );
  }
  for my $id (keys %$bodies){
    next unless exists $stubHash{$id};
    my $p=$stubPair{$id};
    $slug{$id} = $MOD_OVR{$id}
      || (defined $p && $slug{$p} ? "css-loader__$slug{$p}"
                                  : "css-loader-hash-$stubHash{$id}");
  }
  $cnt{$slug{$_}}++ for keys %$bodies;
  $slug{$_}.="-$_" for grep { $cnt{$slug{$_}}>1 } keys %$bodies;
  return %slug;
}
# build 时定位工作文件：精确名优先，否则取唯一 mod-<id>--*.js
sub mod_workfile{
  my ($id)=@_;
  my $f="$PDIR/mod-$id.js";
  return $f if -f $f;
  # 不用 glob()：PDIR 含空格，glob 会按空格拆分 pattern
  opendir(my $dh,$PDIR) or die "opendir $PDIR: $!";
  my @g=map { "$PDIR/$_" } grep { /^mod-\Q$id\E--.*\.js\z/ } readdir($dh);
  closedir $dh;
  die "module $id: 工作文件缺失或重名（应恰好 1 个 mod-$id--*.js）: @g\n" unless @g==1;
  return $g[0];
}

# ---------------- commands ----------------
my $cmd=shift @ARGV;

if($cmd eq 'split'){
  die "split 只适用旧仓（Abstract/_bundle/index.json 存在时）；新仓直接用 build\n";
  my $src=rd($BUNDLE);
  die "upstream index not found: $IDX\n" unless -f $IDX;

  # 1) 以上游 index.json 的模块顺序为权威（裸「数字(参数){」只可能是表 key）
  my $j=decode_json(rd($IDX));
  my @want=map { $_->{id} } @$j;

  # 2) 定位模块表开 brace（var X={ 紧跟第一个模块 key；头里有 Lodash 内联，不能锚 \A）
  my $firstWant=$want[0];
  $src=~/\bvar\s+(\w+)=\{(?=\s*\Q$firstWant\E\()/
    or die "module table header not found\n";
  my $tableBrace=$+[0]-1;

  # 3) 顺序定位每个模块 key + open brace
  my @mods; my $searchFrom=$tableBrace+1;
  for my $k (0..$#want){
    my $wid=$want[$k];
    my $q;
    if($k==0){
      $q=$tableBrace+1;
      $q++ while substr($src,$q,1)=~/\s/;
    }else{
      my $cand=index($src,",$wid(",$searchFrom);
      die "cannot locate module $wid (after $want[$k-1])\n" if $cand<0;
      $q=$cand+1;
    }
    substr($src,$q,64)=~/^\Q$wid\E(\(\w+(?:,\w+){0,2}\))\{/
      or die "module $wid at $q: wrapper shape unexpected: ".substr($src,$q,80)."\n";
    my $params=$1;
    my $open=$q+length($wid)+length($params);
    push @mods,{id=>$wid,params=>$params,open=>$open};
    $searchFrom=$open+1;
  }

  # 4) 健全性：全文件 key-like token 扫描，只能多、不能少（多数是字符串内文本）
  my %want=map { $_=>1 } @want;
  my %seen;
  while($src=~/(\d+)(\(\w+(?:,\w+){0,2}\))\{/g){
    my ($id,$p)=($1,pos($src)-1);
    next if $want{$id};
    next if $seen{$id}++;
    warn "note: extra key-like token `$id` at $p: ".substr($src,$p-30<0?0:$p-30,70),"\n";
  }
  print "module count=".scalar(@mods)." (matches upstream index)\n";

  # 5) head：到第一个模块 open brace
  my $first=$mods[0];
  my $headEnd=$first->{open}+1;
  my $head=substr($src,0,$headEnd);
  die "head sanity failed\n" unless $head=~/\{$/;

  # 6) 每个模块 close brace：由下一 key 回退；最后模块用 tail 锚点
  for my $k (0..$#mods){
    my $m=$mods[$k];
    if($k<$#mods){
      my $nextKey=$mods[$k+1]{open} - length($mods[$k+1]{params}) - length($mods[$k+1]{id});
      my $j=$nextKey-1;
      $j-- while $j>=0 && substr($src,$j,1)=~/\s/;
      die "expected ',' before module $mods[$k+1]{id} at $j\n" unless substr($src,$j,1) eq ',';
      $j--;
      $j-- while $j>=0 && substr($src,$j,1)=~/\s/;
      die "expected '}' close of module $m->{id} at $j\n" unless substr($src,$j,1) eq '}';
      $m->{close}=$j;
    }else{
      my $tm;
      if($src=~/Na=\{\};\s*function Fe/){$tm=$-[0]}
      die "tail mark `$TMARK` not found\n" unless defined $tm;
      my $j=$tm-1;                                   # }},Na  ← 逗号
      $j-- while $j>=0 && substr($src,$j,1)=~/\s/;
      die "expected ',' before tail mark at $j\n" unless substr($src,$j,1) eq ',';
      $j--;
      $j-- while $j>=0 && substr($src,$j,1)=~/\s/;
      die "expected table close '}' at $j\n" unless substr($src,$j,1) eq '}';
      my $tableClose=$j; $j--;
      $j-- while $j>=0 && substr($src,$j,1)=~/\s/;
      die "expected last-module close '}' at $j\n" unless substr($src,$j,1) eq '}';
      $m->{close}=$j;
    }
    $m->{body}=substr($src,$m->{open}+1,$m->{close}-$m->{open}-1);
  }

  # 7) raw 重组，逐段与原文件字节比对
  my $recon=$head;
  for my $k (0..$#mods){
    my $m=$mods[$k];
    $recon.=$m->{body};
    if($k<$#mods){
      my $wrap='},'.$mods[$k+1]{id}.$mods[$k+1]{params}.'{';
      my $rawWrap=substr($src,$m->{close},$mods[$k+1]{open}+1-$m->{close});
      die "wrapper mismatch after $m->{id}: raw=[$rawWrap] gen=[$wrap]\n" unless $rawWrap eq $wrap;
      $recon.=$wrap;
    }
  }
  my $tail=substr($src,$mods[-1]{close});
  $recon.=$tail;
  die "ROUNDTRIP_MISMATCH\n" unless $recon eq $src;

  # 8) 写文件（raw 保留原名；美化工作文件写后改成语义名 mod-<id>--<slug>.js）
  remove_tree($PDIR); make_path($PDIR);
  wr("$PDIR/00-head.js",$head);
  wr("$PDIR/99-tail.js",beautify($tail,2,1));
  my %bodies;
  my $mani="";
  for my $m(@mods){
    wr("$PDIR/mod-$m->{id}.js",beautify($m->{body}));
    $bodies{$m->{id}}=$m->{body};
    $mani.="$m->{id}\t$m->{params}\n";
  }
  my %slug=mod_slugs(\%bodies);
  for my $m(@mods){
    my $old="$PDIR/mod-$m->{id}.js";
    my $new="$PDIR/mod-$m->{id}--$slug{$m->{id}}.js";
    rename $old,$new or die "rename $m->{id}: $!";
  }
  wr($MANI,$mani);
  print "split OK: ".scalar(@mods)." modules, head=".length($head).", tail=".length($tail)."\n";
}
elsif($cmd eq 'build'){
  my @lines=split /\n/, rd($MANI);
  my @mods;
  for(@lines){
    next unless /\S/;
    chomp;
    my ($id,$params)=split /\t/,$_,2;
    push @mods,{id=>$id,params=>$params};
  }
  die "manifest empty\n" unless @mods;
  my $out=rd("$PDIR/00-head.js");
  # predude 片段（在 webpack 模块表之前执行，供 webpack 工厂访问）
  opendir(my $dhP,$PDIR) or die "opendir $PDIR: $!";
  my @predudes=sort grep { /^05-.*\.js$/ && -f "$PDIR/$_" } readdir($dhP);
  closedir $dhP;
  $out.=rd("$PDIR/$_") for @predudes;
  # O2-A 归一化：mod 工作文件已自注册（Object.assign(globalThis.__wkMods,{ID(params){...}});），顺序拼接即可
  for my $k (0..$#mods){
    my $m=$mods[$k];
    $out.=rd(mod_workfile($m->{id}));
  }
  $out.=rd("$PDIR/98-shim.js") if -f "$PDIR/98-shim.js";   # predude 片段（IIFE 副作用代码，不包 wrapper）
  # 99-tail 拆分段：按文件名序号拼接（99-NN-语义名.js，NN 即执行序，段边界=Fe(style); 语句边界）
  opendir(my $dh9,$PDIR) or die "opendir $PDIR: $!";
  my @tails=sort grep { /^99-\d\d-[^\/]*\.js$/ } readdir($dh9);
  closedir $dh9;
  die "99-NN-*.js 拆分段缺失（至少需要 99-10-core.js 与 99-90-settings.js）\n" unless @tails>=2;
  $out.=rd("$PDIR/$_") for @tails;
  wr($BUNDLE,$out);
  print "build OK: beautified bytes=".length($out)."\n";
}
else{ die "usage: perl workflow.pl split|build\n" }
