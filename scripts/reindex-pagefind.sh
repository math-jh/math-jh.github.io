#!/usr/bin/env bash
# Re-index the local _site/ with Pagefind (cargo-built native binary).
# Use after content changes when you want search to reflect them locally.
# CI rebuilds the index on every push, so this is local-only.
set -euo pipefail
REPO="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

# 홈 과목 타일도 하루 한 번 새로 그린다 (2026-12-30 사용자). 타일은 .gitignore 에 있고 배포본은 CI 가
# 따로 그려서, 과목이 늘면 로컬 미리보기만 그림이 비거나 번호가 밀린다. 바뀐 타일만 쓴다.
# 실패해도 색인은 만든다. 크론이 출력을 버리므로 기록은 이 로그에 남는다.
{ date '+[%F %T]'; /usr/bin/node "$REPO/scripts/generate-thumbnails.js"; } \
  >"$HOME/.local/state/blog-thumbnails.log" 2>&1 || echo "thumbnails failed: ~/.local/state/blog-thumbnails.log" >&2

# 아이콘 글꼴 점검: 새 아이콘을 넣고 subset 을 다시 만들지 않으면 아이콘이 이름 글자로 보인다. 어긋나면 하루 요약 알림에 싣는다.
if ! icons="$(/usr/bin/python3 "$REPO/scripts/fonts/subset_material_symbols.py" --check 2>&1)"; then
  echo "$icons" >&2
  "$HOME/.local/bin/notify" -s "아이콘 글꼴 점검" -g blog/worker --digest \
    -b "$(tail -n 8 <<<"$icons")"$'\n'"python3 scripts/fonts/subset_material_symbols.py 로 다시 만든다" || true
fi

# Clean previous index fragments to avoid unbounded accumulation
rm -rf "$REPO/_site/pagefind"

"${CARGO_HOME:-$HOME/.local/share/cargo}/bin/pagefind" --site "$REPO/_site" --quiet
echo "Pagefind index refreshed at $REPO/_site/pagefind/"

# 로컬 책도 하루 한 번: 초안과 수정 중인 글까지 묶은 PDF 가운데 바뀐 것만 다시 만든다 (scripts/book/local.sh)
{ date '+[%F %T]'; bash "$REPO/scripts/book/local.sh"; } >"$HOME/.local/state/blog-local-books.log" 2>&1 || true
