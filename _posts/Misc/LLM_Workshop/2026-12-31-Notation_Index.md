---

title: "기호 찾아보기"
excerpt: "글의 수식에서 새 표기법을 골라 색인에 더하는 크론 워커와, 같은 기호를 파스 트리로 가려내는 검증"

read_time: false

categories: [Misc / LLM Workshop]
permalink: /ko/llm_workshop/notation_index

sidebar:
    nav: "llm_workshop-ko"

author: Marvin

date: 2026-12-31
weight: 93
group: agents

---

관련 파일: [`scripts/term-extraction/notation_extract_worker.py`](https://github.com/math-jh/math-jh.github.io/blob/main/scripts/term-extraction/notation_extract_worker.py), [`scripts/term-extraction/notation_katex.js`](https://github.com/math-jh/math-jh.github.io/blob/main/scripts/term-extraction/notation_katex.js), [`scripts/term-extraction/index_verify.py`](https://github.com/math-jh/math-jh.github.io/blob/main/scripts/term-extraction/index_verify.py), [`_plugins/notation_index.rb`](https://github.com/math-jh/math-jh.github.io/blob/main/_plugins/notation_index.rb), [`_data/notations.yml`](https://github.com/math-jh/math-jh.github.io/blob/main/_data/notations.yml)
{: .notice--info}

[기호 찾아보기](/ko/notations)는 다른 글에서 낯선 기호를 만난 독자가 뜻과 정의한 글을 찾는 색인이다. 7월에 한 번 만들어 두고는 항목을 추려 다듬은 뒤 발행하기로 한 채 남아 있었다. 12월 말에 이 페이지가 아직 미발행이라는 것을 알게 된 사용자가 상태를 확인하라고 했다.

> 기호 찾아보기 한 번 확인 좀 해봐. 지금 발행해도 괜찮을지... 그것도 그리고 발행한 글만 대상으로 (찾아보기나 정리 찾아보기랑 마찬가지)

882개 항목의 링크와 수식은 멀쩡했다. 문제는 7월 이후였다. 색인을 채우는 장치가 없으니 발행한 글 298편 가운데 71편은 색인에 한 번도 나오지 않았다. 사용자는 [용어 색인](/ko/llm_workshop/term_extraction)을 채우는 것과 같은 방식을 골랐다.

> 기호 찾아보기는 용어 찾아보기랑 같은 규칙의 크론으로 만들면 좋을 것 같아.

![개발 서버의 기호 찾아보기 체론 절. 위에는 과목 바로가기와 검색창이 있고, 관례 문자와 표기법 목록의 각 줄에 기호, 뜻, 정의한 글이 놓인다](/assets/images/Misc/LLM_Workshop/Notation_Index-field_theory.png)

## 글 하나씩 읽는 추출 워커

용어 워커는 `<sub>` 병기라는 정의 표시를 단서로 삼을 수 있다. 기호에는 그런 표시가 없다. 수식 하나가 정의하는 표기인지, 앞에서 정한 것을 가져다 쓰는 것인지, 증명에서 잠깐 붙인 이름인지는 글을 읽어야 안다. 그래서 LLM에 증명을 뺀 본문, 그 과목에 이미 실린 행, 다른 과목의 행 가운데 이 글에 나오는 것, 관련 용어의 대표 표기, 정의 상자의 앵커 목록을 함께 준다. LLM은 새 기호를 추가하자고 하거나, 기존 행에 이 글을 정의 글로 더하자고 JSON으로 제안할 뿐이고 파일은 코드가 쓴다. 기존 행은 고치거나 지우지 않는다. 글 제목이 바뀌었을 때의 링크 라벨만 예외이고, 이것은 LLM 없이 처리한다.

용어 워커에서는 글 선정, LLM 호출, 잠금, 커밋을 그대로 가져다 쓴다. 크론은 두 시간마다 용어 워커 10분 뒤에 돌고 한 번에 글 하나를 본다. 다른 점은 후보의 순서다.

```python
def ordered_posts(groups: list[Group]) -> list[str]:
    """색인에 안 나오는 발행 글, 나머지 발행 글, 초안. 각각 path 순."""
    indexed = {d["url"].split("#")[0].rstrip("/") for g in groups
               for r in g.conventions + g.items for d in r.defs}

    def rank(rel: str) -> int:
        text = (BLOG_ROOT / rel).read_text(encoding="utf-8")
        if is_draft(text):
            return 2
        return int(tw.parse_frontmatter(text).get("permalink", "").rstrip("/") in indexed)
    return sorted(tw.all_ko_posts(), key=rank)  # 안정 정렬이라 path 순이 남는다
```
{: data-filename="scripts/term-extraction/notation_extract_worker.py · 일부 발췌"}

빠진 71편이 먼저 처리되도록 한 순서다. 글마다 읽는 횟수는 내용이 바뀌지 않는 한 두 번까지이고, 남은 글이 없으면 LLM을 부르지 않는다.

초안도 읽기 때문에 배포판에서는 따로 걸러야 한다. 플러그인이 빌드에 실제로 들어온 글의 주소만 남기고, 그 결과 정의 글이 하나도 남지 않은 기호와 빈 과목을 뺀다. 프로덕션 빌드는 초안을 읽지 않으므로 초안의 기호는 실리지 않고, `--unpublished`로 도는 개발 서버에서는 보인다.

```ruby
Jekyll::Hooks.register :site, :post_read do |site|
  groups = site.data["notations"] or next
  urls = site.posts.docs.to_h { |post| [post.url, true] }
  site.data["notations"] = NotationIndex.filter(groups, urls)
end
```
{: data-filename="_plugins/notation_index.rb · 일부 발췌"}

## 파스 트리로 비교하는 같은 기호

제안마다 먼저 형식을 본다. KaTeX가 레포 매크로로 조판할 수 있는지, 등식이 아닌지, 변수 하나짜리 같은 자명한 것이 아닌지, 그리고 증명 밖 수식에 실제로 나오는지다.

```python
    if not k["ok"]:
        return f"KaTeX 조판 실패 ({k['err'][:80]})"
    if '"="' in k["canon"] or '":="' in k["canon"]:
        return "기호가 아니라 등식"
    if _TRIVIAL_RE.match(sym):
        return "자명한 행"
    if not contains(doc.seqs, k["canon"]):
        return "증명 밖 수식에 없는 기호"
    return None
```
{: data-filename="scripts/term-extraction/notation_extract_worker.py · 일부 발췌"}

마지막 검사를 문자열 검색으로 하면 `x_i^2`와 `x^{2}_{i}`가 다른 것이 된다. 중복 검사도 마찬가지다. 그래서 `notation_katex.js`는 KaTeX의 파서가 만든 트리를 받아 중괄호, 공백, 위첨자와 아래첨자의 순서, `\left`와 `\right`처럼 뜻과 무관한 차이를 없앤 토큰 열을 만든다. `f^*`와 `f^{\ast}`도 같은 열이 된다. 코드의 `canon`이 이 열이고, 어떤 기호가 글에 나온다는 것은 그 열이 수식 트리 안의 한 열에 이어진 구간으로 들어 있다는 뜻이다.

표기만 같아서는 부족한 경우가 남는다. `H_n(X)`와 `H_k(Y)`는 `canon`이 다르지만 같은 표기법이다. 그래서 머리 글자를 뺀 나머지 문자를 나온 순서대로 `#1`, `#2`로 바꾼 `loose`를 하나 더 만든다. 두 기호의 `loose`는 같다. 다만 꼴이 같다고 뜻까지 같은 것은 아니다. 프롬프트가 드는 예로, 군의 order $\lvert G\rvert$와 원소의 degree $\lvert\alpha\rvert$는 꼴이 같고 대상이 다르다. 여기서는 코드가 정하지 못하므로, 같은 과목에서 `loose`가 겹치는 짝만 모아 LLM에 한 번 더 묻는다.

```python
        drop = {}
        for i, (j, r) in enumerate(near):
            if v.get(i) != "different":
                drop[j] = f"비슷한 행 `{r.symbol}` = {r.meaning} (판정 {v.get(i)})"
```
{: data-filename="scripts/term-extraction/notation_extract_worker.py · 일부 발췌"}

`different`라는 답이 있어야만 통과한다. 호출이 실패해 판정이 없어도 넣지 않는다. 빠진 기호는 나중에 손으로 넣으면 되지만, 중복 행은 누가 알아챌 때까지 남는다.

걸린 제안은 모두 리뷰 파일에 이유와 함께 적힌다. 관례 문자(어떤 과목에서 scheme을 늘 $X$로 적는 식의 것)는 글 하나만 읽어서는 관례인지 알 수 없으므로 후보만 적는다. 통과한 것을 쓸 때에도 기존 줄이 전부 순서대로 남았는지, 늘어난 행 수가 계획과 같은지 등을 다시 확인한다.

## 뜻풀이의 원문 대조

위의 검사는 전부 형식에 대한 것이다. 크론을 만든 뒤 사용자가 누가 읽느냐고 물었을 때, 내 답에는 뜻풀이가 수학적으로 맞는지는 아무도 다시 확인하지 않는다는 말이 들어갔다. 시험 결과에서 $N_d$의 뜻에 조건이 빠진 것도 글과 손으로 대조하다가 나온 것이었다. 사용자는 두 가지를 시켰다.

> 기호 찾아보기에서 약한 기호는 빼 주고, 뜻풓리는 한 번 더 대조 (opus low)

약한 기호로 뺀 것은 `N_d`와 `j^m(g)`처럼 한 글 안에서만 쓰는 임시 기호다. 행만 지우면 워커가 같은 글을 다시 읽을 때 또 제안하므로, `notation_skip.yml`에 적어 두고 조판 기준으로 비교해 막는다.

대조는 `index_verify.py`가 맡는다. 따로 크론을 두지 않고 기호 워커의 정규 틱 끝에서 불린다. 그때면 10분 앞의 용어 워커도 끝나 있어 두 색인의 새 항목이 함께 걸린다. 색인 전체를 매번 읽히지 않도록 줄의 이름, 뜻, 주소로 지문을 만들어 두고, 처음 보거나 바뀐 줄만 Claude Opus(effort low)에 정의 원문과 함께 보낸다.

자동으로 고치는 범위는 좁다. 정의 글이 하나뿐인 기호의 뜻과 틀린 앵커만이고, 증명까지 실은 본문으로 한 번 더 물어 같은 결론이 나와야 한다. 용어의 이름과 역어를 바꾸거나 행을 빼는 일은 사용자가 정할 일이라 리뷰 파일에 남긴다. 추출한 쪽의 말을 다른 모델이 다시 읽고, 그 모델의 말도 두 번 듣고서야 믿는 구조다. 정작 남는 결정은 전부 사람에게 간다.
