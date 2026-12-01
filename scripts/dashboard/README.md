# scripts/dashboard — 블로그 운영 대시보드

`https://preview.math-jh.com/dash/`. 미발행 글 현황·워커 상태·파이프라인·번역 큐·감사·색인·활동을
한자리에서 본다. 레포에는 아무것도 쓰지 않는다 (쓰기는 `~/.local/state` 의 상태 파일 넷 —
kotypo 체크·검토 판정과 메모·비교기 판본 선택·의존성 링크 보류 원장 — 과 로컬 글 스냅샷 저장소뿐).

## 구성

| 파일 | 역할 |
| --- | --- |
| `server.py` | stdlib HTTP 서버(8089, 127.0.0.1). 정적 파일 + `/api/*` |
| `index.html` | 셸 (`#app` + 모달 + pre-paint 테마) |
| `app.js` | 경로 라우팅 SPA(pushState) — 마스트헤드·개요·상세 섹션 렌더러 전부 |
| `dashboard.css` | 블로그 스킨(`_sass/minimal-mistakes/skins/_custom{,-dark}.scss`)의 토큰·자체를 그대로 |
| `favicon-gauge5.svg` | 파비콘 — 본사이트 마크(네이비 타일 + 브래스 네모, 8/16/sw3) 안에 계기판 |
| `restart.sh` | 서버 재기동 |
| `deploy/` | nginx 조각·crontab 줄 사본 (둘 다 레포 밖이라 재현용) |
| `compare.{html,css,js}` | **범용 판본 비교기** — 임의 ref 두 개를 나란히 (아래 참고) |
| `audit-2026-08.{html,css,js}` | 2026-08 전수 감사 전용판 (ad-hoc 노트를 직접 읽는다. 그 감사가 끝나면 수명이 다한다) |
| `pagediff.py` | 구워진 두 판본의 본문을 블록 단위로 정렬해 마크된 HTML 두 벌을 만든다 |
| `compare.py` | 비교기 데이터층 — 판본·diff·감사(audit.json)·메모/검토 상태 |
| `snapshot.py` | 임의 git ref 를 구워 HTML 만 남기는 스냅샷 빌더 (CLI) |
| `notes_cli.py` | 메모 목록·삭제 (CLI) — 지시서를 반영한 세션이 자기가 처리한 메모를 지운다 |

## 페이지

**개요가 허브다** — 탭 네비 없음. `/dash/` 개요(판정 한 줄 + 24시간 실행 기록, 그 아래 폭 전체의
KO 글 수정량 잔디, 그 아래 같은 크기 지표 카드 6장)에서 각 섹션으로 들어가고 `← 개요로` 로 돌아온다.
크론 제어로 가는 입구는 실행 기록 머리의 일시정지 건수, Pi 대시보드(status.math-jh.com)로 가는 입구는
'시스템' 카드다. 개요는 카드가 세는 숫자를 되풀이하지 않는다 — 판정 아래 문장에는 카드에 없는 이상
(Jekyll·메모리 cap·쿼터·EN 짝)만 적는다.

수정량 잔디는 레포 전체 기간(열=주, 월요일이 위)의 KST 날짜별 KO 글 줄 추가+삭제다(`/api/heat`). 워커 커밋
(`[Cron]`·`[Dash]` 접두사)은 빼고 `[Auto]`(작업 트리 자동 커밋)는 센다. 한 줄로 이어 붙여 가로 스크롤한다 —
패널 폭에 53주가 보이고, 처음엔 오른쪽 끝(오늘), 1월 열에는 연도(호버하면 그해 합). 색은 brass 의 연속
농도이고, 농도 자리는 분위(그날 이하로 고친 날의 비율)와 로그 눈금(log 줄 수 / log 최대)의 반반 평균이다
(`app.js` 의 `HEAT_MIX`). 칸을 누르면 그날의 커밋과 고친 글(`/api/heat/day`).

git 에서 빠진 로컬 KO 글(`.git/info/exclude` 의 비공개 연구 스트림)은 커밋이 없으므로 서버가 따로 센다.
`~/.local/state/blog-dashboard-local-posts.git`(원격 없는 bare 저장소, 레포 `.git` 과 별개)에 그 글들만
KST 짝수 정시 2분 전마다(서버 기동 때도 한 번) 스냅샷 커밋하고, 잔디가 그 numstat 을 함께 센다.
- 대상은 `git ls-files --others --ignored --exclude-standard -- _posts` 중 날짜로 시작하는 KO 글이다
  (Syncthing 충돌 사본 제외). exclude 를 고치면 다음 스냅샷부터 따라간다.
- 저장하는 본문에서 `data-lid="…"` 를 지운다. 의존성 분류기가 로컬 글에 lid 를 직접 쓰기 때문에
  (커밋이 없어 `[Cron]` 으로 거를 수 없다) 지우지 않으면 워커 편집이 수정량에 섞인다.
- 첫 커밋(기준선)은 세지 않는다. 대상에서 빠진 글(발행돼 git 으로 넘어감·삭제)의 삭제도 세지 않는다
  (`--diff-filter=d`).
- `/api/heat` 의 날짜 값은 `[추가, 삭제, git 커밋 수, 로컬 스냅샷 줄 수]` 이고, 응답의 `sig`(레포 HEAD +
  스냅샷 HEAD)가 같으면 클라이언트가 다시 그리지 않는다.
섹션마다 실제 경로가 있다: `/dash/drafts` `/dash/translation` `/dash/audit`
`/dash/index` `/dash/activity` `/dash/cron`. 서버는 이 경로들에 index.html 을 주고 app.js 가 경로를
읽어 그린다. 같은 탭의 평범한 클릭은 app.js 가 가로채 pushState 로 넘기고(다시 불러오지 않음),
Cmd·Ctrl·Shift·Alt·가운데 클릭은 브라우저에 맡겨 새 탭으로 열린다. hash 주소(`/dash/#audit`)로
들어오면 같은 섹션의 경로로 바꾸고, `workers`·`pipeline` 은 개요에 있어서 `/dash/` 로 보낸다.
`/dash/weights`(옛 weight 지도)는 미발행에 합쳤으므로 `/dash/drafts` 로 보낸다.

- **미발행** — 위는 카테고리별 weight 지도, 아래는 최근 수정한 미발행 글. 지도 행을 누르면 그
  카테고리의 미발행 글이 행 아래에 weight 순으로 펼쳐지고(한 번에 하나), 눈금을 누르면 그 글의
  카테고리를 펼쳐 그 글을 짚는다.
- **번역 큐** — 왼쪽은 한글 원문 지적 목록(글을 누르면 그 글의 지적이 펼쳐진다)과 그 아래 지금 큐
  (단계별 비율 막대 + 단계별 편수, 행 클릭 → 글 목록), 오른쪽은 KO 원문 미리보기다. 지적을 누르면
  미리보기(dev 서버 4001 의 구워진 글, linkdeps.js 의 `ldSlot`·`ldHit`)가 인용문이 있는 문단을 짚는다
  (그래서 왼쪽 지적에는 인용문을 싣지 않고 줄번호·판정·문제·수정만 둔다) —
  수식 밖 조각으로 찾고, 수식뿐이면 KaTeX 의 TeX 주석으로 찾는다. 못 찾으면 그 지적에 '원문에서 못 찾음'
  이 붙는다(대개 이미 고친 문장). 주기 폴링은 번역 데이터·수정 완료 체크가 그대로면 이 페이지를 다시
  그리지 않는다(미리보기를 다시 굽지 않고 메모 칸을 지키려고). '최근 시도'는 두 칸 모달이다 — 왼쪽
  글·상태·시각, 글을 누르면 오른쪽에 그 글의 마지막 시도 로그(`/api/translog`).
- **감사** — 이슈 종류 행을 클릭하면 글·줄 단위 상세 모달이 열린다(`audit-report.md` 의 Actionable
  items 를 서버가 kind 별로 파싱).

화면 문안의 두 규칙:

- **글은 `[카테고리] 제목` 으로 부른다** — 경로·permalink 를 그대로 보이지 않는다. 이름은 서버의
  `post_label` 이 붙인다(KO 글은 categories.yml 의 한국어 과목명, EN 글은 키에서 딴 영어 과목명).
  KO 글은 `categories[].posts[].label`, 감사 상세·색인 추천이 가리키는 EN 글과 permalink 는
  `summary.labels` 에 있고, app.js 의 `postLabel()` 이 둘을 합쳐 찾는다. 마크다운 원문을 옮길 때는
  링크의 주소와 `{: data-lid … }` IAL 을 떼고 라벨만 남긴다(`mdPlain`, linkdeps.js `ldText`).
- **읽는 법·동작 설명은 `?` 뒤에 둔다** — 패널 바닥에 설명 문단을 늘 펴 두지 않는다. 소제목 단위는
  `h3Help`, 페이지 단위는 `PAGE_HELP`. 숫자·갱신 시각 같은 상태는 설명이 아니므로 화면에 남긴다.

디자인 원본: claude.ai/design 프로젝트 `design_handoff_dashboard/` 번들 (2026-07-30 확정,
토큰·조판·상호작용 스펙은 그 README 참조).

## 판본 비교기 (`/dash/compare.html`)

두 판본의 **구워진 본문**을 나란히 놓고 diff 를 본다. 입구는 마스트헤드 설정 메뉴의
'판본 비교'. 주소 해시에 상태가 실린다: `#p=<글 경로>&a=<감사 slug>&o=<이전>&n=<이후>`.

- **판본은 임의 ref** — 브랜치·태그·sha·`HEAD~3`·`worktree` 를 그대로 받는다. 아직 안 구운
  판본이면 '굽기' 단추가 뜨고, 백그라운드로 굽는 동안(≈100초) 진행이 표시된다. 캐시 키는
  **sha** 라 움직이는 브랜치를 골라도 그 시점 커밋으로 굳는다. 한 번에 하나만 굽는다
  (여유 RAM 2GB, 빌드가 1.5GB).
- **감사를 고르면** `notes/audit-<slug>/audit*.json` 의 지적이 붙는다. 형식·절차·감사를 돌리는
  모델에게 주는 규격은 `scripts/audit/AUDIT-PROTOCOL.md` 가 정본이고,
  `scripts/audit/validate_audit_json.py` 가 그 규격을 기계로 확인한다 (특히 인용문이 base
  판본에 그대로 있는지 — 틀리면 비교기에서 **에러 없이** 그 항목만 안 뜬다). 항목은 인용문으로 base 블록을 잡고, 그 블록의
  변경에 카드가 붙는다. **미반영 의심**(반영했다는데 그 블록에 변경이 없는 것)은 상단
  숫자를 눌러 목록으로 볼 수 있다 — diff 만 봐서는 안 보이는 부류다.
- 오른쪽 패널은 **작업 지시서 전용**이다: 위에 고정된 메모 폼, 아래로 쌓이는 메모, 맨 밑에
  `지시서 복사`(이 글) / `전체 복사`. 지적·전문을 읽는 건 전부 호버 카드가 맡는다.

## 감사 검토 비교기 (`/dash/audit-2026-08.html`)

2026-08 감사 전용판. 개요의 '감사 검토 대기' 타일이 입구다. 범용판과 달리 `by-category`·
`findings`·`applied*` 를 직접 읽는다 (그 감사가 규약 형식 이전에 돌았기 때문).

- **양쪽 다 판본을 고른다.** 스냅샷은 `snapshot.py <ref>` 로 미리 구워 둔 HTML(~95MB·100초,
  sha 로 캐시)이고, `워킹트리`를 고르면 라이브 dev 서버(4001) 응답을 그대로 쓴다(빌드 불필요):

      python3 scripts/dashboard/snapshot.py 4a061156^     # 2026-08 전수 감사 직전
      python3 scripts/dashboard/snapshot.py 2f3143a7      # 감사 반영 완료 시점
      python3 scripts/dashboard/snapshot.py --list

  **고른 짝은 파이에 남는다** (`~/.local/state/blog_dashboard_compare.json`). 대량 sweep 을
  검토할 때는 같은 두 판본을 며칠씩 오가므로 새로고침마다 기본값으로 돌아가면 성가시다.
  우선순위는 **주소 해시 > 지난번에 고른 것 > 기본값**이고, 기본값은 **가장 오래된 스냅샷 ↔
  가장 최근 스냅샷**이다(하나뿐이면 ↔ 워킹트리). 감사 선택도 같이 기억한다.
  (감사 전용판 `/dash/audit-2026-08.html` 은 `10a818f3 ↔ 워킹트리` 로 고정이라 이 저장을
  쓰지 않는다.)
  구간 전체를 훑는 검토에서 워킹트리를 오른쪽에 두면 크론(번역·용어 추출·terms-lint)이
  30 분마다 커밋해 검토 중에 대상이 움직이고, 그 편집이 감사 변경과 섞여 보인다.

- **정렬은 4 단계**(`pagediff.py` 머리주석): 블록 해시 정확 일치 → 못 붙인 틈 안에서만 유사도
  DP(단조 1:1·하한 0.6) → 짝지어진 블록 안 단어 diff → 마크. 라벨 id 는 가점으로만 쓴다
  (블록 하나 삽입에 뒤 형제가 전부 재번호되므로 하드 앵커로 쓰면 뒷부분이 통째로 어긋난다).
  유사도가 하한 아래면 짝짓지 않고 "통째 교체"로 보여준다 — 오정렬이 나도 화면은 안 짝지었을
  때와 같아진다.
- **안전망 둘**: `원문 diff` 버튼(= `git diff`, 정본)과 불일치 게이트. 게이트는 hunk 수가 아니라
  **바뀐 줄 수**로 판정한다 (한 hunk 가 절 하나를 덧붙이면 블록은 정당하게 여럿 바뀐다).
  실측: 423편에서 변경블록/변경줄 비는 중앙값 0.42·최대 0.75 라 임계 1.0 은 여유가 있다.
- **읽는 것은 호버, 쓰는 것은 레일.** 변경에 마우스를 올리면 이어붙은 감사 지적의 요약·수정안·
  **전문**이 뜬다 (전문은 diff payload 에 같이 실려 오므로 왕복이 없다). 오른쪽 레일은 지적
  목록이 아니라 **작업 패널**이다 — 클릭한 변경 하나의 판정 버튼 + 메모 + 지시서 복사.
  지적 원본은 `notes/audit-2026-08/by-category/*.md`(정본) · `findings/*.md`(전문) ·
  `applied*/`(반영 기록).
- **지적 ↔ 변경 잇기**는 정밀도 우선이다. 지적이 `$…$`·인용부호로 집어 말한 조각이 실제로 손댄
  자리에 나타날 때만 잇고, 못 이으면 호버에 "지적 없는 변경"으로 남긴다 (근거 없는 수정이야말로
  봐야 할 것이다). 반대로 **본문에 못 이은 지적**은 레일 머리에 모아 둔다 — 미반영일 수 있는
  것이고, diff 는 그것을 보여주지 못한다.
- **임의 위치 메모**: 본문에서 문장을 끌어 선택하면 그 자리가 잡히고 메모를 단다. 위치는
  **줄번호가 아니라 인용문 + 절 제목 + 정리 라벨**로 적는다 — 마크다운을 열지 않고 말로만
  지시하기 위해서고, 줄번호는 수정 한 번에 어긋나기 때문이다.
- **검토 판정·메모는** `~/.local/state/blog_dashboard_review.json` 에 병합 저장한다
  (`items` = 글 × 지적 id × 판정 × 메모, `posts` = 글 단위 검토함, `notes` = 임의 위치 메모).
- **Claude 에게 넘기기**: `지시서 복사` 버튼, 또는 세션에서 직접
  `curl -s http://127.0.0.1:8089/api/compare/instructions` (경로 없이 부르면 전체).
  승인은 빠지고 되돌리기·추가수정·메모만 인용문과 함께 나온다. 지시서 끝에는 **반영 후
  그 메모들을 지우는 명령**이 실린 id 와 함께 붙는다 (`notes_cli.py --del n123 …`) —
  id 로 지우므로 지시서를 만든 뒤 새로 적은 메모는 남는다.
- 호버 카드는 **드래그 중과 선택이 살아 있는 동안은 안 뜬다.** 문장을 끌어 메모를 다는 게
  주된 동작이라 카드가 그 위를 덮으면 안 된다 (누르는 순간 감추고, 선택이 남아 있으면
  다시 안 띄운다).
- **목록 필터**: 변경된 것만 · KO만 · 미검토만 · **개정 중(revising)만**. revising 플래그는
  워킹트리 frontmatter 에서 읽는다(고른 판본이 아니라). 검토를 마친 글은 목록 맨 아래로 내려간다.
- 단축키: `n`/`p` 변경 이동, `[`/`]` 글 이동, `m` 메모 쓰기, `s` 원문 diff, `Esc` 닫기.

## API

| 엔드포인트 | 내용 |
| --- | --- |
| `/api/summary` | 전 섹션 데이터 한 덩이 (45초 캐시, `?fresh=1` 로 무효화) |
| `/api/log?name=<key>` | 워커 로그 tail |
| `/api/heat` · `/api/heat/day?d=<날짜>` | 개요 수정량 잔디 — KST 날짜별 `[추가, 삭제, 커밋 수, 로컬 줄 수]` / 그날의 커밋·로컬 스냅샷과 고친 글. 레포 HEAD 나 로컬 스냅샷 HEAD 가 바뀔 때만 백그라운드로 다시 센다(1년치 numstat ≈3초) |
| `/api/translog?path=<KO 경로>` | 번역 워커 로그에서 그 글의 마지막 시도 구간 — `translating (…): <KO> → <EN>` 줄부터 그 글의 `committed:` 까지(다음 시도·`KO-FOLLOWUP:`·다른 글 줄 앞에서 끊음). 시작 줄이 없으면 경로가 든 줄의 끝부분 |
| `/api/lint?path=<repo상대경로>` | 글 하나에 `.agents/hooks/md_lint.py` CLI 실행 |
| `/api/kotypo` (GET/POST) | KO-TYPOS '수정' 체크 상태 — POST 는 전체 map 교체, `~/.local/state/blog_dashboard_kotypo.json` 에 저장 |
| `/api/translation/stale` (POST) | 번역 큐의 'EN 뒤처짐' 목록(`summary.translation.stale_en`)의 두 버튼. body `{path, action}` — `drift` 는 그 KO 글 frontmatter 에 `drift_needed: true` 를 넣고, `synced` 는 기준점만 지금 KO 로 옮긴다. 판정·쓰기는 `scripts/translation/en_staleness.py` 가 하고, 목록에 없는 글은 409 로 거절한다 |
| `/api/review-finding` (POST) | 감사 페이지 맨 위 '점검 지적' 목록(`summary.review`)의 수용·기각. body `{id, action}` — `accept`·`dismiss` 둘 다 그 지적을 목록에서 내리고 지문을 남겨 같은 지적이 다시 올라오지 않게 한다. 저장은 `scripts/review/review_store.py`(`~/.local/state/blog-review.json`), 지적을 내는 쪽은 매일 03:30 의 `scripts/review/review_worker.py`. 이미 판정했거나 없는 id 는 409 |
| `/api/compare/list?old=&new=&audit=` | 비교 대상 글 목록 + 스냅샷 목록 + 진행 집계 (비면 기본 짝) |
| `/api/compare/refs` | 판본 고르개용 — 브랜치·최근 커밋 40개·구워둔 스냅샷 |
| `/api/compare/audits` | 감사 목록 — `notes/audit-<slug>/audit*.json` 을 slug 별로 합쳐 센다 |
| `/api/compare/snapshot?ref=` · POST | 판본 상태 조회 / 굽기 시작 (백그라운드, 하나씩) |
| `/api/compare/snapshot-delete` (POST) | 구워둔 판본 삭제 (판본당 ~90MB) |
| `/api/compare/prefs` (GET/POST) | 범용 비교기가 마지막으로 고른 판본 짝·감사 |
| `/api/compare/diff?path=&old=&new=` | 마크된 pane HTML 두 벌 + hunk + 감사 지적 + 원문 diff |
| `/api/compare/finding?key=&id=` | 지적 전문 (findings 의 해당 절) |
| `/api/compare/instructions[?path=]` | 메모·판정을 붙여 쓸 수 있는 작업 지시서 (평문) |
| `/api/compare/macros?v=<sha\|worktree>` | 그 판본의 `katex-macros.js` |
| `/api/review` (POST) | 검토 판정·메모 — **항목 단위 병합** 저장 (kotypo 처럼 통째 교체하지 않는다). `kind`: `item`·`post`·`note`·`note-del`·`note-done` |
| `/api/linkdeps` · `/api/linkdeps/link` · `/api/linkdeps/pilot` | 링크 의존성 판정 화면의 데이터 — 아래 참고 |
| `/api/linkdeps/<동작>` (POST) | 링크 의존성 판정의 판정·감사·판례 초안 승인 등 (`linkdeps_api.py`) |
| `/api/comment/{new,edit,delete}` (POST) | preview 의 운영자 댓글 폼(dev 빌드에서만 `Comments.js` 가 Worker 대신 부른다). `scripts/comments/add_comment.rb` 를 `--name <COMMENT_OWNER_NAME> --role owner`·`--edit`·`--delete` 로 불러 `_data/comments` 파일만 바꾼다. 댓글 목록은 조각 `/comments/<스레드>.html`(`_plugins/comment_fragments.rb`)이라 빌드마다 다시 만들어지고, 글 md 의 mtime 을 올리는 것은 글 HTML 에 남은 댓글 수·조각 주소를 갱신하려는 것이다. 커밋은 하지 않는다 — blog-autopush 가 다음 실행에서 커밋·push 한다. `preview.math-jh.com`(4000 nginx 의 `/dash/`)에서만 닿는다 |

데이터 출처: `_posts` frontmatter 스캔, `scripts/translation/translation_state.json`,
각 워커 로그, `scripts/audit/audit-report.md`,
`scripts/index-monitor/state-com.json`, GitHub의 열린 `comment/*` PR, `git log`,
`systemctl --user is-active jekyll-blog`, `~/Projects/hud-display/state/claude_quota.json`.

## 링크 의존성 판정 (`/dash/audit` 아래쪽)

링크 관계는 글이 아니라 `_data/link_relations.yml` 에 있다 — 글의 링크 IAL 에는
`{: data-lid="…" }` 만 있고, 원장이 lid 를 키로 `{relation, reviewed}` 를 든다. 같은 lid 를
가진 KO 링크와 EN 링크가 레코드 하나를 공유하므로 판정은 한 번이면 양쪽에 적용된다.

분류기(`scripts/dependency-classifier/linkdep_*.py`)는 세 모델이 만장일치인 링크만 원장에 쓰고,
갈린 링크는 사람 큐로 보낸다. 화면(`linkdeps.js`)은 판정 대기·감사·판례 초안·판례·끝난 판정
다섯 탭이고, 데이터와 동작은 `linkdeps_api.py` 가 분류기와 같은 모듈로 읽고 쓴다. 쓰기는
`linkdep_store` 의 짧은 상태 락(`/tmp/dependency-classifier.lock`) 아래에서 한다. 사람 판정이
원장에 남긴 변경은 다음 분류기 틱이 `[Cron] Link Dependencies [lastmod-skip]` 로
커밋하고, push 는 autopush 소관이다.

## 손볼 때 알아야 할 것

- **재기동은 `./restart.sh` 로만.** 즉석 `pgrep -f`/`pkill -f` 는 부분 문자열 매치라
  경로를 언급만 한 셸까지 잡는다 — restart.sh 의 앵커된 패턴
  (`^/usr/bin/python3 [^ ]*/dashboard/server\.py$`)을 쓰는 이유. 서버 기동은
  절대경로 `/usr/bin/python3` 이어야 이 패턴·keeper cron 과 맞는다.
- **자산·API 참조는 절대경로(`/dash/…`, `/assets/…`)여야 한다.** 구 상세 경로에서
  상대경로가 다른 디렉토리로 풀린다. 폰트·아이콘은 블로그 자산(`/assets/css/fonts/`)을
  같은 오리진에서 재사용한다 (nginx 4000 이 Jekyll `_site` 를 서빙하므로 도달 가능).
- nginx 가 `/dash/` 접두사를 벗겨 보내므로 `server.py` 가 보는 경로에는 접두사가 없다.
- 테마는 블로그와 같은 `MTHEME` 쿠키(auto|light|dark)를 공유한다. FOUC 방지용 pre-paint
  스크립트가 index.html head 에 있다. 테마 선택은 마스트헤드 설정 메뉴(tune 아이콘,
  블로그 masthead 와 같은 꼴에서 언어만 뺀 것 — 테마 서브메뉴 + 블로그 링크) 안에 있고,
  워드마크 클릭은 대시보드 개요(`#`)로 온다.
- **ko/en 짝은 날짜 접두사를 뗀 slug 로 맞춘다.** en 파일은 번역 시점 날짜를 달고
  생성돼 ko 와 파일명이 다르다.
- `_posts/Misc/**` 는 `ko/en` 하위 폴더 없이 평평한 단일 언어다.
- weight 지도를 `1..max` 로 채우면 부록 계열(100·200·300번대) 때문에 빈 칸이 수백 개
  생긴다. 실제 weight 순서로 깔고 간격 4 초과는 생략 표시로 접는다.
- `_config.yml` 의 `exclude` 에 `scripts` 가 있어 이 디렉토리는 Jekyll 빌드에 안 들어간다.
  비교기가 프로덕션에 안 뜨는 근거도 이것이다 — 글이 아니라 대시보드에 둔 이유.

### 비교기 쪽 함정 (본문 CSS 와 한 문서에 산다)

- **`main.css` 와 `main_dark.css` 중 안 쓰는 쪽을 `disabled` 로 꺼야 한다.** 둘 다 살려 두면
  나중 것(dark)이 이겨 밝은 배경에 밝은 글자가 얹힌다 — 정리 박스 안 본문이 유령처럼 사라진다.
  대시보드 본체는 `data-theme` 만 세우면 되지만 비교기는 링크 토글까지 해야 한다
  (모드 해석의 원본은 `_includes/js/theme-core.js`). 블로그 페이지 자체는 두 장을 합친
  `theme.css` 한 장을 `data-theme` 로 가른다(`_plugins/theme_css.rb`) — 비교기만 두 장을 직접 문다.
  웹폰트 `@font-face` 는 테마 시트가 아니라 `fonts.css` 에 있으니 비교기도 그것을 같이 링크한다.
- **`[hidden]` 은 클래스의 `display` 에 밀린다.** 모달·원문 패널처럼 클래스로 display 를 주는
  요소는 `[hidden]{display:none!important}` 로 다시 이겨 주지 않으면 처음부터 열려 있다.
- **`<ins>` 는 본문에서 이미 두 번 전용됐다** — 전역(`_base`)에서 밑줄 2px + `margin-right:1em`,
  정리 박스 안(`_notices`)에서는 굵은 산세리프 라벨. diff 의 삽입 표시로 쓰려면 둘 다 되돌려야
  한다 (안 그러면 낱말 사이가 1em 씩 벌어진다).
- **pane 마다 id 에 접두사(`L-`/`R-`)를 붙인다.** 도식 svg 는 `<defs>` 글리프를 `<use href="#…">`
  로 참조하는데, 한 문서에 두 판본이 있으면 **처음 만난 id** 로 해석돼 오른쪽 도식이 왼쪽
  글리프로 그려진다 — 에러 없이 틀린 그림이 나온다 (같은 계열: `367af0e5` xref 미리보기).
- 블록에 `<div>` 를 덧씌우지 않고 **자기 여는 태그에 속성을 얹는다**. 본문 CSS 가 `.page__content`
  의 자식 구조를 보므로 감싸면 조판이 미묘하게 달라져 diff 아닌 것이 diff 로 보인다.
- 증명은 `<details>` 라 기본이 접힘이다. pane 에서는 강제로 펴야 접힌 안쪽 변경이 안 샌다.
- 스냅샷 빌드는 worktree 를 쓰지 않는다(이 repo 는 read-only git 만 허용). `ls-tree`+`cat-file`
  로 풀고 `.git` 만 심볼릭 링크로 건다 — `last_modified_git.rb` 가 `git -C <source> log` 로
  날짜를 읽으므로 링크가 없으면 그 플러그인이 빈손이 된다.
