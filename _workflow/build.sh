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
for MARK in "__phoneAbsUrl" "__phoneAddToGallery"; do
  if ! grep -q "$MARK" "$ROOT/index.js"; then
    echo "ASSERT_FAIL: 产物缺少标记 $MARK"
    MISS=1
  fi
done
[ "$MISS" -eq 0 ] || exit 1

# 版本一致性断言：manifest.json 版本必须出现在产物版本串中
VER=$(perl -ne 'print $1 if /"version"\s*:\s*"([^"]+)"/' "$ROOT/manifest.json")
# 产物版本串为 "Abstract手机 v1.0.x ..." 形态（99-tail 内），宽松匹配主版本号
MAJOR=$(echo "$VER" | cut -d. -f1-2)
if ! grep -q "v$MAJOR" "$ROOT/index.js"; then
  echo "ASSERT_FAIL: manifest 版本 $VER 未出现在产物版本串中"
  exit 1
fi

echo "BUILD_OK (v$VER)"
