#!/usr/bin/env bash
# 로컬 책: 초안과 수정 중인 글까지 묶어 dev 서버의 /assets/books 에 놓는다. 내용이 바뀐 책만 만든다.
#   bash scripts/book/local.sh            모두 (한국어 먼저)
#   bash scripts/book/local.sh ko         한 언어만
#   bash scripts/book/local.sh ko 과목     한 권만 (예: linear_algebra)
# 원본은 ~/.cache/math-jh-books 에 두고 _site 에는 하드링크로 놓는다. Pi 의 메모리가 넉넉하지 않아 한 권씩, 상한을 두고 만든다.
set -uo pipefail
REPO="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
KEEP="$HOME/.cache/math-jh-books"; SHOW="$REPO/_site/assets/books"
mkdir -p "$KEEP" "$SHOW"
exec 9>"$KEEP/.lock"; flock -n 9 || { echo "이미 만들고 있다"; exit 0; }
show() { # 다 만든 책과 목록을 dev 서버 자리에
  local l; for l in ko en; do [ -d "$KEEP/$l" ] && cp -lf "$KEEP/$l"/*.pdf "$SHOW/" 2>/dev/null; done
  node -e 'const fs=require("fs"),o={};for(const l of ["ko","en"]){try{Object.assign(o,JSON.parse(fs.readFileSync(`${process.argv[1]}/${l}/manifest.json`)))}catch{}}fs.writeFileSync(process.argv[2],JSON.stringify(o,null,1))' "$KEEP" "$SHOW/manifest.json"
}
for lang in ${1:-ko en}; do
  if [ -n "${2:-}" ]; then out="$KEEP/one"; else out="$KEEP/$lang.new"; fi
  rm -rf "$out"; mkdir -p "$out" "$KEEP/$lang"
  systemd-run --user --scope -q -p MemoryMax=1800M nice -n 15 node "$REPO/scripts/book/make-books.mjs" --site "$REPO/_site" --out "$out" \
    --lang "$lang" ${2:+--only "$2"} --drafts 1 --origin https://preview.math-jh.com --reuse "$KEEP/$lang" &
  job=$!
  while kill -0 $job 2>/dev/null; do sleep 20; for f in "$out"/*.pdf; do [ -f "$f" ] && cp -lf "$f" "$SHOW/" 2>/dev/null; done; done
  wait $job
  node -e 'const fs=require("fs"),[n,k]=process.argv.slice(1),r=(d)=>{try{return JSON.parse(fs.readFileSync(d+"/manifest.json"))}catch{return {}}};const a=r(k),b=r(n);for(const f in b)fs.renameSync(n+"/"+f,k+"/"+f);fs.writeFileSync(k+"/manifest.json",JSON.stringify({...a,...b},null,1))' "$out" "$KEEP/$lang"
  rm -rf "$out"; show
done
