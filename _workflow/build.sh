#!/bin/sh
# 一键拼合 + 语法验证 + 产物断言（新仓：根 index.js 即扩展产物）
set -e
DIR="$(cd "$(dirname "$0")" && pwd)"
ROOT="$DIR/.."
perl "$DIR/workflow.pl" build
export WF_FILE="$ROOT/index.js"
RES=$(/usr/bin/osascript -l JavaScript <<'JXA'
ObjC.import('Foundation');
var path=$.NSProcessInfo.processInfo.environment.objectForKey('WF_FILE').js;
var src=$.NSString.stringWithContentsOfFileEncodingError(path,$.NSUTF8StringEncoding,null).js;
src=src.replace(/^[ \t]*import\{[^}]*\}from[^;]*;/gm,'var wo={};')
       .replace(/import\.meta/g,'({url:"http://127.0.0.1:8765/"})')
       .replace(/\bimport\s*\(/g,'__imp__(');
try{new Function(src);'SYNTAX_OK len='+src.length}catch(e){'SYNTAX_ERROR: '+e}
JXA
)
echo "$RES"
case "$RES" in *SYNTAX_OK*) ;; *) exit 1;; esac

# 产物断言：关键标记必须存在于产物（防「parts 改了但产物没进」）
MISS=0
for MARK in "__phoneAbsUrl" "__phoneAddToGallery" "IG.prepare" "IG.run" "buildPromptText" "loadNovelAiConfig" "globalThis.PF" "PF.gallery" "PF.csrf" "globalThis.CFG" "globalThis.PhoneStore"; do
  if ! grep -q "$MARK" "$ROOT/index.js"; then
    echo "ASSERT_FAIL: 产物缺少标记 $MARK"
    MISS=1
  fi
done
[ "$MISS" -eq 0 ] || exit 1

# 单元测试门禁（S3-1 质量网）：纯函数级回归测试，测试失败即构建失败；node 缺失时跳过并提示
NODE_BIN="$(command -v node || true)"
if [ -z "$NODE_BIN" ] && [ -x "$HOME/.local/node/bin/node" ]; then
  NODE_BIN="$HOME/.local/node/bin/node"
fi
if [ -n "$NODE_BIN" ] && [ -d "$ROOT/tests" ]; then
  if (cd "$ROOT" && "$NODE_BIN" --test) >/tmp/aa-phone-tests.log 2>&1; then
    echo "TESTS_OK ($(grep -c '^ok ' /tmp/aa-phone-tests.log) passed)"
  else
    echo "TEST_FAIL: 单元测试未通过（详见 /tmp/aa-phone-tests.log）"
    grep -E "^not ok" /tmp/aa-phone-tests.log | head -20
    exit 1
  fi
else
  echo "SKIP: 未找到 node，跳过单元测试"
fi

# manifest 版本必须为语义化版本号（唯一版本来源，仅作展示；更新检测基于 commit OID）
VER=$(perl -ne 'print $1 if /"version"\s*:\s*"([^"]+)"/' "$ROOT/manifest.json")
case "$VER" in
  [0-9]*.[0-9]*.[0-9]*) ;;
  *) echo "ASSERT_FAIL: manifest 版本号非法: $VER"; exit 1;;
esac

echo "BUILD_OK (v$VER)"
