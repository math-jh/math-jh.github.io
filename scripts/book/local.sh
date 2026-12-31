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
# 긴 글(연구노트)은 한 편을 찍는 데 1.9GB 까지 쓴다(2026-12-31 실측). 상한을 그보다 낮추면 중간에 죽는다.
# /usr/bin/chromium 은 Pi 의 기본 옵션(--force-renderer-accessibility)을 붙이므로 실행 파일을 바로 부른다.
# 10분마다 끊어 만든 책을 거두고, 죽었으면 남은 책부터 다시 만든다.
[ -x /usr/lib/chromium/chromium ] && export CHROME_PATH=/usr/lib/chromium/chromium
for lang in ${1:-ko en}; do
  out="$KEEP/$lang.new"; mkdir -p "$KEEP/$lang"
  for round in $(seq 20); do
    rm -rf "$out"; mkdir -p "$out"
    systemd-run --user --scope --collect -q -p MemoryMax=2400M nice -n 15 node "$REPO/scripts/book/make-books.mjs" --site "$REPO/_site" --out "$out" \
      --lang "$lang" ${2:+--only "$2"} --budget 10 --drafts 1 --origin https://preview.math-jh.com --reuse "$KEEP/$lang" >"$KEEP/round.log" 2>&1
    code=$?
    cat "$KEEP/round.log"
    node -e 'const fs=require("fs"),[n,k]=process.argv.slice(1),r=(d)=>{try{return JSON.parse(fs.readFileSync(d+"/manifest.json"))}catch{return {}}};const a=r(k),b=r(n);for(const f in b)fs.renameSync(n+"/"+f,k+"/"+f);fs.writeFileSync(k+"/manifest.json",JSON.stringify({...a,...b},null,1))' "$out" "$KEEP/$lang"
    rm -rf "$out"; show
    grep -q '^다음에' "$KEEP/round.log" || [ $code -ge 128 ] || break
  done
done
