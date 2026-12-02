#!/bin/sh
# O3 源码直出：build.sh 降级为「语法自检 + 装配清单生成 + 断言」
#   index.js = 纯 import 清单（TT 以 <script type="module"> 加载，ESM 执行序 = 原拼接序）
#   parts/*  = 语法完整的独立模块（mod 自注册 / 99 段带 O3 活绑定暴露块）
set -e
DIR="$(cd "$(dirname "$0")" && pwd)"
ROOT="$DIR/.."
PDIR="$DIR/parts"
NODE_BIN="$(command -v node || true)"
if [ -z "$NODE_BIN" ] && [ -x "$HOME/.local/node/bin/node" ]; then
  NODE_BIN="$HOME/.local/node/bin/node"
fi
[ -n "$NODE_BIN" ] || { echo "SKIP_BUILD_NO_NODE"; exit 0; }

# 1) 逐文件语法自检（.js 以 module 语义检查：拷为 .mjs 后 node --check）
for f in "$PDIR"/*.js; do
  case "$f" in *.raw.js) continue;; esac
  cp "$f" /tmp/aa-phone-syntax.mjs
  if ! "$NODE_BIN" --check /tmp/aa-phone-syntax.mjs 2>/tmp/aa-phone-syntax.err; then
    echo "SYNTAX_FAIL: $f"
    head -3 /tmp/aa-phone-syntax.err
    exit 1
  fi
done
echo "SYNTAX_OK (parts $(ls "$PDIR"/*.js | grep -cv '\.raw\.js') files)"

# 1.5) 99-90 拆分组合并装配：ESM 每文件独立作用域，原 99-90 内部压缩变量跨文件不可见（v6 ReferenceError 事故），
#      故 4 个可编辑源文件去头注释拼接为单模块生成文件（拼接字节级=原 99-90，零漂移；源文件仅作编辑单元）
COMBINED="$PDIR/99-90-settings.combined.js"
: > "$COMBINED"
for f in 99-90-settings-ui.js 99-91-api-profiles.js 99-92-automsg-data.js 99-93-init.js; do
  [ -f "$PDIR/$f" ] || { echo "SPLIT_GROUP_MISSING: $f"; exit 1; }
  tail -n +2 "$PDIR/$f" >> "$COMBINED"
done
echo "COMBINED_OK ($(du -k "$COMBINED" | cut -f1)KB)"

# 2) 生成 index.js 装配清单（装配序：00-head → 05-* → mods(manifest 序) → 98-shim → 99-NN）
perl -e '
  use strict;
  my ($pdir,$out)=@ARGV;
  sub ls{ opendir my $d,shift or die "opendir: $!"; my @g=readdir $d; closedir $d; @g }
  my @imports=("00-head.js");
  push @imports, sort grep { /^05-.*\.js$/ && !/\.raw\.js$/ } ls($pdir);
  open my $m,"<","$pdir/../manifest.txt" or die "manifest.txt: $!";
  my $mani=0;
  while(<$m>){ chomp; next unless /\S/; my($id)=split /\t/;
    my @g=grep { /^mod-\Q$id\E(?:--.*)?\.js$/ && !/\.raw\.js$/ } ls($pdir);
    die "mod $id: 工作文件缺失或重名: @g\n" unless @g==1;
    push @imports,$g[0]; $mani++; }
  close $m;
  # 99-90 拆分组源文件不直接 import（由合并生成文件 99-90-settings.combined.js 代替）
  my %group=map {$_=>1} ("99-90-settings-ui.js","99-91-api-profiles.js","99-92-automsg-data.js","99-93-init.js");
  push @imports, sort grep { /^(98-.*|99-\d\d-.*)\.js$/ && !/\.raw\.js$/ && !$group{$_} } ls($pdir);
  # 反向断言：parts 里的 mod 工作文件必须全部出现在装配清单（防新文件漏装）
  my %in=map {$_=>1} @imports;
  for my $f (grep { /^mod-\d+.*\.js$/ && !/\.raw\.js$/ } ls($pdir)) {
    die "parts/$f 不在装配清单（manifest.txt 缺此模块）\n" unless $in{$f};
  }
  open my $o,">",$out or die "write $out: $!";
  print $o "// Abstract 手机 · ESM 装配清单（O3 源码直出：本文件由 build.sh 依据 parts 目录生成，勿手改）\n";
  print $o "import \"./_workflow/parts/$_\";\n" for @imports;
  print STDERR "imports=".scalar(@imports)." mods=$mani\n";
' "$PDIR" "$ROOT/index.js"

# 3) index.js 自身语法自检
cp "$ROOT/index.js" /tmp/aa-phone-syntax.mjs
"$NODE_BIN" --check /tmp/aa-phone-syntax.mjs || { echo "SYNTAX_FAIL: index.js"; exit 1; }
echo "INDEX_OK"

# 4) 产物断言：关键标记必须存在于 parts 源码（防「改了没进」）
MISS=0
for MARK in "__phoneAbsUrl" "__phoneAddToGallery" "IG.prepare" "IG.run" "buildPromptText" "loadNovelAiConfig" "globalThis.PF" "PF.gallery" "PF.csrf" "globalThis.CFG" "globalThis.PhoneStore" "__phoneLoadData" "__phoneSaveData" "__phoneSyncSnapshot"; do
  if ! grep -rq "$MARK" "$PDIR" --include="*.js" --exclude="*.raw.js"; then
    echo "ASSERT_FAIL: 源码缺少标记 $MARK"
    MISS=1
  fi
done
[ "$MISS" -eq 0 ] || exit 1

# 5) O3 暴露块锚点：各段必须有活绑定暴露块（99-93 为最末段无消费者，豁免）
for SEG in 99-10-core 99-20-chat-ui 99-30-profile-diary 99-40-dynamic 99-50-forum-home 99-60-night 99-70-music-shell 99-80-gallery; do
  if ! grep -q "O3 活绑定暴露" "$PDIR/$SEG.js" 2>/dev/null; then
    echo "ASSERT_FAIL: $SEG.js 缺少 O3 暴露块"
    MISS=1
  fi
done
# 00-head 需暴露 Vue/YAML/wo
for NAME in Vue YAML wo; do
  grep -q "defineProperty(globalThis,\"$NAME\"" "$PDIR/00-head.js" || { echo "ASSERT_FAIL: 00-head 缺少 $NAME 暴露"; MISS=1; }
done
[ "$MISS" -eq 0 ] || exit 1

# 6) 单元测试门禁
if [ -d "$ROOT/tests" ]; then
  if (cd "$ROOT" && "$NODE_BIN" --test) >/tmp/aa-phone-tests.log 2>&1; then
    echo "TESTS_OK ($(grep -c '^ok ' /tmp/aa-phone-tests.log) passed)"
  else
    echo "TEST_FAIL: 单元测试未通过（详见 /tmp/aa-phone-tests.log）"
    grep -E "^not ok" /tmp/aa-phone-tests.log | head -20
    exit 1
  fi
fi

# 7) manifest 版本必须为语义化版本号（唯一版本来源，仅作展示；更新检测基于 commit OID）
VER=$(perl -ne 'print $1 if /"version"\s*:\s*"([^"]+)"/' "$ROOT/manifest.json")
case "$VER" in
  [0-9]*.[0-9]*.[0-9]*) ;;
  *) echo "ASSERT_FAIL: manifest 版本号非法: $VER"; exit 1;;
esac

echo "BUILD_OK (v$VER)"
