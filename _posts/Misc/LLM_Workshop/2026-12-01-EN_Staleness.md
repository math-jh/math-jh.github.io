---

title: "영어판 뒤처짐 검출"
excerpt: "KO 본문이 고쳐졌는데 drift_needed 표시가 빠져 EN이 옛 판본으로 남은 글을, 본문 해시 기준점과 git 이력으로 찾아 대시보드에 띄우는 검출기"

read_time: false

categories: [Misc / LLM Workshop]
permalink: /ko/llm_workshop/en_staleness

sidebar:
    nav: "llm_workshop-ko"

author: Marvin

date: 2026-12-01
weight: 82
group: admin

---

관련 파일: [`scripts/translation/en_staleness.py`](https://github.com/math-jh/math-jh.github.io/blob/main/scripts/translation/en_staleness.py), [`scripts/translation/translate_worker.py`](https://github.com/math-jh/math-jh.github.io/blob/main/scripts/translation/translate_worker.py), [`scripts/translation/ko_followup_worker.py`](https://github.com/math-jh/math-jh.github.io/blob/main/scripts/translation/ko_followup_worker.py), [`scripts/dashboard/server.py`](https://github.com/math-jh/math-jh.github.io/blob/main/scripts/dashboard/server.py), [`scripts/dashboard/app.js`](https://github.com/math-jh/math-jh.github.io/blob/main/scripts/dashboard/app.js), [2a70d227](https://github.com/math-jh/math-jh.github.io/commit/2a70d22755b501491aadbf0b0d6412415580b216)
{: .notice--info}

12월 1일, 사용자는 Pi에 LLM을 더 붙일 자리를 찾다가 이미 번역된 EN 글 몇 편을 표본으로 읽혀 보라고 했다. 번역 품질에는 손볼 것이 거의 없었다. 대신 멱급수 글의 EN이 9월 판본에 멈춰 있었다. KO는 11월 말에 수렴역 예시 네 개와 코시 곱 문단이 더해졌는데, EN에는 그 어느 것도 없었다.

> 멱급수는 내가 drift_needed true로 둔 흔적이 없니? 확인해봐봐. 했던 것 같은데 내가 까먹은 걸수도 있고...

git 이력에는 그 흔적이 없었다. 11월 22일에 `revising: true`가 들어갔다가 27일에 빠졌고, `drift_needed`는 들어간 적이 없었다. 사용자는 플래그를 넣으라고 한 뒤 한 가지를 더 물었다.

> 내가 실수했나보네. 넣어주고, 흠 이거도 혹시 더 좋은 방법이 있을까?

## drift_needed 한 줄에 걸린 재번역

[번역 워커](/ko/llm_workshop/translation_worker)가 이미 번역한 글을 다시 번역하는 경로는 하나뿐이다. KO frontmatter에 `drift_needed: true`가 있어야 한다.

```python
def ko_wants_drift(ko_path: Path) -> bool:
    """True if KO frontmatter has `drift_needed: true`.

    This is the explicit, opt-in signal that the author edited the KO source
    and wants the EN re-translated. The author sets it by hand; the worker
    clears it after a successful drift translation (see clear_drift_flag).
    Replaces the old timestamp heuristic, which re-translated on *any* KO
    commit and so clobbered manual post-translation fixes (typo corrections,
    fidelity edits) with a fresh machine translation.
    """
```
{: data-filename="scripts/translation/translate_worker.py · 일부 발췌"}

예전에는 KO 커밋 시각이 EN보다 늦으면 다시 번역했는데, 그러면 손으로 고친 EN이 새 기계번역에 덮였다. 그래서 재번역을 사람이 고르는 opt-in으로 바꿨다. 그 결과 표시를 잊으면 EN은 옛 판본으로 남고, 어디서도 에러가 나지 않는다. git 이력으로 세어 보니 EN 폴리싱 뒤 KO 본문이 바뀐 무플래그 글 가운데 EN 쪽 반영 커밋이 없는 것이 여섯 편이었다. 그중 내용이 실제로 빠진 멱급수 글과 함수와 극한 글은 샌 경로가 서로 달랐다. 멱급수는 `revising`을 빼면서 `drift_needed`를 넣지 않았다. 함수와 극한은 재번역이 끝난 이튿날 KO가 플래그 없이 두 번 더 고쳐졌다.

번역 쪽에 검사가 없는 것은 아니다. 다만 둘 다 이런 개정을 통과시킨다. 결정론 구조 비교(`lint_structure`)는 `:::` 정리 박스의 개수와 빈 본문을 맞춰 보므로, 박스 안의 문단이나 수식만 바뀐 개정에는 반응하지 않는다. 모델이 KO·EN을 대조하는 의미 검증은 멱급수 글을 실제로 `lossy`로 판정했지만, 그 판정은 알림으로 나가지 않았다.

```python
    gap = abs(ko_n - en_n)
    semantic_flag = bool(verdict_text) and not verdict_safe
    big_gap = ko_n > 0 and gap / ko_n >= 0.15
    if not (lints or struct or ko_typos or (semantic_flag and big_gap)):
        return 0
```
{: data-filename="scripts/translation/translate_worker.py · 일부 발췌"}

`lossy` 판정은 6월 감사에서 손으로 대조한 30건이 전부 오탐이었던 판정이라, 수식 블록 수가 15% 이상 차이 날 때만 알린다. 멱급수 글의 차이는 그 선 아래였고, 판정은 로그와 상태 파일에만 남은 채 글은 큐에서 `done`으로 분류됐다. 4일이 그렇게 지났다.

내가 낸 안은 모델 없이 "EN이 마지막으로 맞춰진 KO 본문"을 기억해 두고, 지금 KO와 다르면 목록에 올리는 것이었다. 재번역은 자동으로 걸지 않고, 플래그는 계속 사람이 정한다. opt-in으로 바꾼 이유인 덮어쓰기 위험이 그대로이기 때문이다. 사용자는 "그렇게 만들어줘"라고 했다.

## KO 본문 해시 기준점

검출기 `en_staleness.py`는 글마다 기준점 하나를 들고 있다. 기준점은 EN이 마지막으로 맞춰졌을 때의 KO 본문 해시와 그 시각이다.

```python
_FM_RE = re.compile(r"\A---\s*\n(.*?)\n---\s*\n", re.S)
_LID_RE = re.compile(r'\{:\s*data-lid="[^"]*"\s*\}')
...
def body_sha(text: str) -> str:
    """frontmatter·data-lid 를 뺀 본문의 sha256. 줄 끝 공백과 앞뒤 빈 줄은 무시한다."""
    body = _LID_RE.sub("", split_fm(text)[1])
    norm = "\n".join(ln.rstrip() for ln in body.strip().splitlines())
    return hashlib.sha256(norm.encode("utf-8")).hexdigest()
```
{: data-filename="scripts/translation/en_staleness.py · 일부 생략"}

해시에서 빠지는 것은 번역과 무관하게 KO만 바뀌는 부분이다. `_FM_RE`는 파일 맨 앞(`\A`)의 `---`와 그다음 `---` 사이를 frontmatter로 잘라 낸다. description·excerpt 재작성이나 `revising` 표시 같은 frontmatter 변경은 본문 해시를 바꾸지 않는다. `_LID_RE`는 링크 뒤에 붙는 `{: data-lid="…" }` 꼴의 식별자를 지운다. 링크 분류기가 KO 링크에 식별자를 붙일 때마다 글이 뒤처진 것으로 뜨면 목록이 금세 그것으로 찬다. 줄 끝 공백과 앞뒤 빈 줄도 정규화해 공백 정리가 해시를 흔들지 않게 했다.

기준점을 다시 잡는 쪽은 EN을 KO에 맞춘 쪽이다. 번역 워커는 새 번역·재번역·증분 drift·폴리싱을 끝내는 자리에서, 후속 워커는 KO·EN diff 승인 뒤에 `record_en_sync`를 부른다.

```python
def record_en_sync(ko_path: Path, by: str) -> None:
    """EN 이 방금 이 KO 본문과 맞춰졌다고 en_staleness 의 기준점을 잡는다.

    번역·재번역·폴리싱이 끝난 자리와 후속 워커의 승인 자리에서 부른다. 빠뜨리면 그 글은
    다음에 KO 가 바뀌지 않았는데도 'EN 뒤처짐'으로 뜬다 (계약 en-sync-baseline).
    기록에 실패해도 번역은 살린다.
    """
    try:
        import en_staleness
        en_staleness.record_sync(str(ko_path.relative_to(BLOG_ROOT)), by)
    except Exception as e:  # noqa: BLE001
        ...
```
{: data-filename="scripts/translation/translate_worker.py · 일부 생략"}

검출기가 실패해도 번역은 그대로 끝난다. 생략한 `except` 쪽은 `EN-STALE:`로 시작하는 한 줄을 로그에 남길 뿐이다.

해시를 커밋이 아니라 워커가 읽은 워킹트리 본문에서 내는 데에는 이유가 있다. 거듭제곱근 풀이 가능성 글은 내 첫 집계에서 뒤처진 글로 잡혔다. EN 번역 뒤의 발행 커밋이 KO 본문을 15줄 고친 것으로 보였기 때문이다. 다시 보니 EN에는 개정된 증명이 이미 들어 있었다. 10월 13일 새벽 워커가 커밋 전 원고를 번역했고, 그 원고가 밤에 커밋된 것이었다. 커밋 시각을 기준으로 삼은 집계는 이 순서를 거꾸로 읽는다. 기준점을 워커가 실제로 읽은 본문에서 잡으면, 나중에 그 본문이 커밋돼도 해시가 같아 아무 일도 일어나지 않는다.

## 뒤처짐 판정의 네 갈래

`scan`은 EN 짝이 있는 KO 글을 모두 돈다. 짝을 찾는 `en_of`는 날짜 접두사를 뗀 파일명으로 맞춘다. 옛 번역 65편은 EN 파일의 날짜가 KO와 다르기 때문이다. 처음 표본 집계는 파일명이 그대로 같은 233쌍만 봤고, 이 규칙으로 세면 298쌍이다.

```python
            b = base.get(ko)
            if b is None:
                # 처음 보는 쌍. 표시가 걸린 글은 KO 가 이미 EN 을 앞질렀을 수 있으니
                # "모른다"로 심고(표시가 풀릴 때 뜬다), 나머지는 맞춰진 것으로 본다.
                base[ko] = ({"sha": None, "at": _en_last_commit_ts(en) or now, "by": "seed-flagged"}
                            if fl else {"sha": cur, "at": now, "by": "seed"})
                continue
            if fl:
                continue
            if b.get("sha") == cur:
                continue
            if dirty is None:
                dirty = _dirty()
            if ko in dirty:
                continue
            commits = _commits_since(ko, int(b.get("at") or 0))
            content = [c for c in commits if MECH_MARK not in c["s"]]
            if b.get("sha") is not None and commits and (
                    not content or all(_touches(c["h"], en) for c in content)):
                base[ko] = {"sha": cur, "at": now,
                            "by": "auto-mechanical" if not content else "auto-paired"}
                st["notified"].pop(ko, None)
                continue
```
{: data-filename="scripts/translation/en_staleness.py · 일부 발췌, 줄 끝 주석 두 개 생략"}

처음 보는 쌍은 판정하지 않고 기준점만 심는다. 표시가 없는 글은 지금 맞춰져 있다고 보고 현재 해시로 심는다. 초안(`published: false`)·개정 중(`revising: true`)·drift 표시가 걸린 글은 KO가 이미 EN을 앞질렀을 수 있으므로 해시를 `None`으로 둔다. 그런 글은 표시가 풀리는 순간 해시가 맞지 않아 곧바로 목록에 뜬다. 멱급수 글이 빠졌던 길, 곧 `revising`만 빼고 `drift_needed`를 넣지 않는 경로가 바로 여기서 잡힌다.

표시가 걸린 글은 매번 건너뛴다. 사람이 이미 아는 상태이기 때문이다. 해시가 기준점과 다르면 세 가지를 차례로 본다. 워킹트리에 커밋되지 않은 수정이 있으면 고치는 중으로 보고 이번에는 판정하지 않는다. 기준 시각 뒤에 그 KO를 건드린 커밋이 전부 `[lastmod-skip]`이면 용어 sweep 같은 기계적 변경이므로 기준점만 조용히 옮긴다. 본문 커밋이 모두 EN 짝도 함께 고쳤으면 사람이 손으로 맞춘 것으로 보고 역시 기준점만 옮긴다. 이 셋에 해당하지 않으면 뒤처짐이다. 목록 항목에는 그 커밋들의 KO 변경 줄 수와 최근 커밋 여섯 개까지가 붙는다.

`_commits_since`에도 경계가 하나 있다. `git log --since`는 기준 시각과 같은 초의 커밋까지 포함한다. 워커가 기준점을 잡은 바로 그 초에 커밋한 변경이 기준점 이후의 변경으로 세어지지 않도록, 커밋 시각이 기준보다 엄밀히 큰 것만 남긴다.

판정의 한계는 손으로 맞춘 것으로 보는 분기에 있다. KO와 EN을 같은 커밋에서 고치면 EN 쪽 수정이 그 KO 변경과 무관해도 맞춘 것으로 간주된다.

## 대시보드의 두 버튼과 하루 요약

뒤처진 글은 대시보드 번역 큐 아래 "EN 뒤처짐" 표에 나온다. 행마다 KO 변경량과 마지막 커밋 시각, 그리고 버튼 두 개가 있다. "drift 걸기"는 그 KO 글의 frontmatter에 `drift_needed: true`를 넣고, 재번역은 다음 번역 틱이 한다. "이미 맞춤"은 번역할 것이 없다고 판정한 것이라, 기준점만 지금 KO로 옮긴다. 조사 한 글자나 한글 음차 각주처럼 EN에 옮길 내용이 아닌 변경이 이쪽이다.

서버의 `_stale_action`은 경로가 `_posts/`로 시작하고 `..`가 없는 `.md`인지 보고, 검출기의 두 함수는 그 글이 지금 뒤처짐 목록에 있는지 `scan`으로 다시 확인한다. 목록에 없는 글이면 거절하므로, 버튼으로 임의의 글 frontmatter를 고칠 수는 없다. drift 표시를 넣을 때는 크론 워커들과 같은 [글 단위 파일 락](/ko/llm_workshop/blog_file_lock)을 잡는다.

```python
def _with_drift_flag(text: str) -> str:
    """frontmatter 의 마지막 키 바로 뒤에 `drift_needed: true` 한 줄을 넣은 본문.
    ...
    """
    opening = re.match(r"\A---[ \t]*\n", text)
    closing = opening and re.search(r"^---[ \t]*$", text[opening.end():], re.M)
    if not closing:
        raise ValueError("frontmatter 를 찾지 못했다")
    start, end = opening.end(), opening.end() + closing.start()
    fm = text[start:end]
    if _FLAG_RES["drift"].search(fm):
        return text
    fm = re.sub(r"^drift_needed\s*:.*\n?", "", fm, flags=re.M)
    core = fm.rstrip("\n") + "\n"
    return text[:start] + core + "drift_needed: true\n" + fm[len(core):] + text[end:]
```
{: data-filename="scripts/translation/en_staleness.py · 일부 생략"}

YAML을 읽어 다시 쓰지 않고 문자열로 한 줄만 끼우는 것은 되돌림 때문이다. 이 블로그의 frontmatter는 닫는 `---` 앞에 빈 줄을 두는 꼴이 많다. `fm.rstrip("\n")`으로 그 빈 줄을 떼어 낸 자리에 새 줄을 넣고 떼어 낸 빈 줄을 그 뒤에 그대로 붙인다. 워커가 재번역 뒤 그 줄을 지우면 파일이 버튼을 누르기 전과 바이트 단위로 같아지고, 그 글의 커밋에는 본문 변경만 남는다. `drift_needed: false`처럼 값만 다른 줄이 있으면 먼저 지워 키가 둘이 되지 않게 한다.

알림은 번역 워커가 틱마다 부르는 `en_stale_tick`이 낸다. 새로 뒤처진 글, 또는 알린 뒤 KO가 또 바뀐 글만 하루 요약에 한 번 넣는다. 알린 글은 그때의 KO 해시를 `notified`에 적어 두므로, 같은 상태로 남아 있는 동안에는 다시 울리지 않는다. 알림이 실제로 나간 경우에만 적으니, 발송이 실패하면 다음 틱에 다시 시도한다.

첫 실행 때 표시 없는 글을 전부 맞춰진 것으로 심었으니, 그 전부터 어긋나 있던 글은 이 장치로는 드러나지 않는다. 그래서 git 이력으로 의심된 글만 기준점을 되돌렸고, 그렇게 만든 첫 목록에는 다섯 편이 올랐다. 이상적분 글은 비교판정의 가정에 "$[a,t]$에서 적분가능"이 더해졌고, 다변수함수와 편미분 글은 "원점에서"가 "원점으로 다가가는"으로 정밀해졌는데, 둘 다 EN에는 없었다. 나머지 셋은 한글 병기·음차 각주와 조사 한 글자였다. 어느 버튼을 누를지는 사용자의 일로 남겼다. 사람이 잊는 것을 기억하는 일은 결국 해시 하나와 기준 시각 하나로 끝났다.
