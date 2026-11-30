---

title: "링크 관계 섀도 재판정"
excerpt: "Antigravity·Claude·Codex가 서로의 답을 모른 채 링크마다 투표하고, 만장일치만 섀도 원장에 들어가며 나머지는 판례와 함께 사람에게 가는 재판정 시스템"

read_time: false

categories: [Misc / LLM Workshop]
permalink: /ko/llm_workshop/shadow_rejudging

sidebar:
    nav: "llm_workshop-ko"

author: Marvin

date: 2026-10-17

weight: 58
group: agents

---

관련 파일: [`scripts/dependency-classifier/criteria.md`](https://github.com/math-jh/math-jh.github.io/blob/main/scripts/dependency-classifier/criteria.md), [`linkdep_pipeline.py`](https://github.com/math-jh/math-jh.github.io/blob/main/scripts/dependency-classifier/linkdep_pipeline.py), [`linkdep_prompts.py`](https://github.com/math-jh/math-jh.github.io/blob/main/scripts/dependency-classifier/linkdep_prompts.py), [`linkdep_tick.py`](https://github.com/math-jh/math-jh.github.io/blob/main/scripts/dependency-classifier/linkdep_tick.py), [`linkdep_models.py`](https://github.com/math-jh/math-jh.github.io/blob/main/scripts/dependency-classifier/linkdep_models.py), [`_plugins/graph_data.rb`](https://github.com/math-jh/math-jh.github.io/blob/main/_plugins/graph_data.rb), [`scripts/dashboard/linkdeps.js`](https://github.com/math-jh/math-jh.github.io/blob/main/scripts/dashboard/linkdeps.js), [커밋 d4928f2a](https://github.com/math-jh/math-jh.github.io/commit/d4928f2a), [커밋 a92861e7](https://github.com/math-jh/math-jh.github.io/commit/a92861e7), [커밋 b93452e6](https://github.com/math-jh/math-jh.github.io/commit/b93452e6), [커밋 e338d029](https://github.com/math-jh/math-jh.github.io/commit/e338d029)
{: .notice--info}

시작은 엉뚱한 질문이었다. 사용자가 Laya라는 판정 모델을 이 Pi에서 돌릴 수 있느냐고 물었는데, 물은 이유는 따로 있었다.

> 우리 그 의존성 링크 분류기가 정확히 그 사용사례에 부합하는 기능인 것 같아서 물어봤어.

[링크 관계 분류기](/ko/llm_workshop/semantic_dependencies)는 링크마다 required·weak·forward 중 하나를 붙인다. Laya의 확률은 선택지 위에서 계산된 값이고, LLM이 말하는 "90%"는 확신을 흉내 낸 텍스트다. 그 차이를 설명하느라 옛 판정 데이터를 열어 보니, 두 모델이 갈려 사람에게 간 538건 중 사람이 1차 판정을 그대로 둔 것은 40건뿐이었다. 사용자는 옛 판정을 고치는 대신 처음부터 다시 하기로 했다.

> 나는 사실 지금까지 판정한 게 다소 어... 대충 한 경향이 있는 것 같아서, 할거라면 처음부터 다시 하는 걸 생각하고 있어 (전부 1차 판정부터 다시)

같은 메시지에서 사용자는 원칙도 정했다. 프로덕션 원장은 새 데이터로 갈아끼울 때까지 그대로 두고, 새 판정은 옛 판정을 보지 않은 채 섀도 원장 `_data/link_relations_next.yml`에 쌓는다.

## 세 모델의 블라인드 투표와 판례 대조

판정은 세 차수다. S1이 Antigravity, S2가 Claude Opus, S3가 Codex이고, 모델은 차수마다 고정이라 쿼터가 닫혀도 서로 대신하지 않는다. 다만 S1은 Antigravity 쿼터가 닫힌 동안 같은 모델을 Gemini API로 부를 수 있다(아래 호출 방식 절). 사용자가 정한 원칙은 한 줄이었다.

> 우선 (1)의 경우, 나는 만장일치가 아니라면 무조건 사람에게 보내는 것을 원칙으로 하는 것을 생각중이야.

한 차수 안의 단계는 사용자가 제안한 워크플로를 따른다. Step 1은 글의 링크를 전부 판정하고, Step 2는 위험 점수가 높은 판정을 골라 같은 모델의 새 세션으로 다시 보낸다(Step 3·4). 위험 점수는 처음에는 규칙(경계 답, 자기 모순, 소스와 맞지 않는 인용)이고, 확정 결과가 300건 모이면 Step 1의 답과 링크 위치 특징으로 맞춘 로지스틱 회귀가 위험한 쪽 25%를 고른다.

Step 4는 판례 대조다. 판례 찾기는 객관식이라 블라인드가 성립한다는 것이 사용자의 설계였고, 고차 모델은 저차 모델이 재검토한 링크를 자기 점수와 상관없이 블라인드로 다시 푼다. 처음 짠 스키마에서 나는 이 자리에 저차 모델의 결과를 보여 주고 `agree`·`disagree`를 받게 했다. 정답을 보여 주고 맞느냐고 물으면 검증이 아니라 확인 도장이 된다. 사용자가 바로 잡아냈다.

> verdict는 판례 블라인드가 적용된 상태야? 아닌 것 같아.

그래서 비교는 워커가 한다. 저차 모델의 결과가 공개되는 reveal 호출은 말만 다른 같은 쟁점을 합치고 차이 메모를 남길 뿐, 표를 바꾸지 않는다. 확정은 S3 뒤의 `finalize`가 한다.

```python
votes = {s: vote(rec, s) for s in STAGES}
precs = {s: rec["stages"][s]["step4"]["precedent"] for s in STAGES
         if rec["stages"][s].get("step4")}
precedent_split = len(precs) >= 2 and len(set(precs.values())) > 1
if len(set(votes.values())) == 1 and not precedent_split:
    relation = votes["S1"]
    rec["final"] = {"relation": relation, "by": "unanimous", "at": now}
    records[lid] = dc.ledger.Record(relation, True)
```
{: data-filename="scripts/dependency-classifier/shadow_pipeline.py · a92861e7 시점, 일부 발췌"}

`vote`는 차수마다 Step 4를 거쳤으면 그 답을, 아니면 Step 1의 답을 그 차수의 표로 친다. `precs`에는 Step 4를 거친 차수만 들어가므로, 판례 선택이 갈렸는지는 그런 차수가 둘 이상일 때만 따지고, "해당 없음"(`none`)을 고른 것도 하나의 선택으로 센다. 표 셋이 같고 판례도 갈리지 않으면 그 관계가 `reviewed: true`로 섀도 원장에 들어간다. 표가 하나라도 다르거나 판례가 갈리면 링크는 표와 판례, 걸린 쟁점을 달고 사람의 판정 대기로 간다. 11월 10일부터는 판례 선택이 갈려도 표 셋이 같으면 확정하고, 판례를 쓴 링크는 뒤에 나오는 감사 표본에서 더 자주 뽑는다.

판례는 `P-0012.md`, 판례 대기 쟁점은 `Q-0034.md`처럼 파일 하나에 하나씩 두고, 모델은 한 줄 설명이 달린 `INDEX.md`를 읽은 뒤 필요한 파일만 연다. 쟁점 분류 코드를 미리 정해 두자는 내 안은 시작하기도 전에 판례를 분류하는 셈이라며 사용자가 기각했다. 판례는 `linkdep_digest.py`가 사람의 설명을 읽고 쓴 초안(새 판례·보강·충돌)을 사람이 승인해야만 생기거나 바뀐다. 공개하지 않는 글의 문장을 인용하므로, 사용자가 정한 대로 gitignore된 `scripts/dependency-classifier/book/`에 있다.

## 독자 관점 기준과 "제공"의 범위

옛 기준은 "소스 글이 이 링크가 근거가 되는 주장을 하는가"를 묻는 논리 관점이었는데, 화면의 라벨은 "필수지식"·"배경지식"·"읽을만한 글"로 독자 관점이다. 사람 판정이 흔들린 이유 하나가 그 사이를 오간 데 있었다는 것이 사용자의 진단이었다.

> 독자 관점으로 하자. 지금 "대충"의 이유 중 하나가 이게 왔다갔다 해서인데, 독자 관점으로 통일하기로 하자.

기준은 `criteria.md` 한 파일에 한국어로 있고, 프롬프트와 대시보드의 "?" 버튼이 같은 파일을 읽는다. required는 그 지점의 뜻이 소스가 제공하지 않는 정의·기호에 기대거나(a), 논증이 소스가 제공하지 않는 진술에 기대어 한 걸음 나아가는(b) 경우다. 진술이 소스에 있고 대상이 검증만 돕는다면 weak다.

모델에게는 확신의 정도를 묻지 않는다. 내가 처음 낸 안은 1순위와 차순위 관계가 얼마나 가까운지(closeness)를 받아 오판 가능성을 가늠하는 것이었는데, 사용자는 그런 간접 신호가 하나뿐이면 너무 빈약하다고 짚었다. 대신 독자가 이 지점에서 대상의 내용이 필요한가(`need`)와 그 내용이 소스에 있는가(`provided`)를 따로 묻는다. 경계 표시는 `borderline`과 `partial`로만 할 수 있고, 쓰면 반대쪽 읽기와 뒤집힐 조건을 적어야 한다. 관계는 워커가 다시 유도한다.

```python
def derive(row: dict) -> dict:
    """What the answers imply: expected relation, criteria branch, boundary count."""
    if row["preview"]:
        return {"expected": "forward", "basis": "forward", "boundary": 0}
    boundary = int(row["need"] == "borderline") + int(row["provided"] == "partial")
    if boundary:
        return {"expected": None, "basis": "boundary", "boundary": boundary}
    if row["need"] == "no":
        return {"expected": "weak", "basis": "weak_other", "boundary": 0}
    if row["provided"] == "full":
        basis = "weak_verify" if row["need_kind"] == "step" else "weak_other"
        return {"expected": "weak", "basis": basis, "boundary": 0}
    basis = "required_step" if row["need_kind"] == "step" else "required_meaning"
    return {"expected": "required", "basis": basis, "boundary": 0}
```
{: data-filename="scripts/dependency-classifier/linkdep_prompts.py · 일부 발췌"}

문장 자체가 예고(`preview`)이면 다른 답과 상관없이 forward다. 그 밖에서 `borderline`이나 `partial`이 하나라도 있으면 기대 관계를 정하지 않고 경계 표시의 수만 센다. 경계가 없으면 대상의 내용이 필요 없는 경우(`need` = `no`)와 필요하지만 소스에 다 있는 경우(`provided` = `full`)가 weak이고, 필요한데 소스에 없으면 required다. `need_kind`는 그 필요가 논증의 한 걸음(`step`)인지 정의·기호에 기댄 뜻(`meaning`)인지를 갈라 `basis`에 남길 뿐 관계를 바꾸지 않는다. 모델은 관계도 따로 답하는데, 경계가 아닌데 모델의 관계가 이 표와 다르면 자기 모순으로 기록되어 위험 점수에 들어간다.

대상의 내용이 필요한 링크에서 required와 weak를 가르는 것은 `provided` 하나다. 그래서 `criteria.md`에서 가장 자주 고쳐진 곳도 "소스가 제공한다"의 뜻이다. 제공을 "소스 어딘가에 있음"으로 정하면 같은 글 안의 링크는 전부 weak가 된다. 같은 글 안 링크는 판정해도 그래프에 쓰이지 않아서, 나는 설계 초기에 아예 판정에서 빼자고 했다. 옛 판정에서 사람을 기다리던 175건 중 134건이 같은 글 안 링크였고, 그래프를 실제로 바꿀 수 있는 것은 7건뿐이었다. 사용자는 남기는 쪽을 택했다.

> 의존관계 판정은 글 안에 있든 밖에 있든 같아야 하는 것이고, 데이터를 만들어두면 언젠가는 쓰지 않을까 싶어.

그래서 같은 글 안의 링크에서는 대상 박스와 그 증명, 박스를 앞뒤에서 풀어 설명하는 문단을 소스에서 빼고 제공을 따진다. 어디에 적혀 있는지도 범위에 든다. 제공은 링크가 든 문장과 그 앞에 적힌 것까지다. 독자가 그 지점을 읽을 때 뒤의 내용은 아직 갖고 있지 않기 때문이다. 같은 이유로 "이 글에서는 ~을 보인다"처럼 뒤에서 보일 것을 예고하는 문장은 링크보다 앞에 있어도 제공이 아니고, 다른 글에서 이미 보인 사실을 다시 짚는 문장은 제공이다. 글 첫머리에서 바탕을 짚는 링크만은 글 전체를 그 지점으로 본다.

가장 크게 뒤집힌 경계는 대상을 지금의 경우에 적용한 결과다. "[정리 4]에 의해 $(a_n)$은 어떤 $L$로 수렴하고, 모든 $a_n\leq 1$이므로 $L\leq 1$이다"라는 문장에서 뒤의 걸음은 $(a_n)$이 수렴한다는 데서 출발하고, 그 사실은 소스에 적혀 있다. 10월 18일 저녁의 기준은 이것을 제공으로 보았고, 프롬프트에 예시로 든 이 문장의 답도 `full`이었다. 두 시간 뒤에 답은 `none`이 된다. 유계인 단조수열이 수렴한다는 진술은 대상에만 있고, 소스에 있는 것은 그 진술을 $(a_n)$에 적용한 결과뿐이다. 제공은 대상의 진술이 일반 부류에 대한 진술로 소스에 적혀 있을 때다.

이 경계는 그 뒤에도 같은 쪽으로 다듬어진다. "각 $f_i$는 compact 집합 위의 연속함수이므로 균등연속이다"처럼 소스가 대상의 가정까지 대상의 말로 적은 문장도 적용 결과다. $f_i$가 가정을 만족한다는 것은 소스가 확인했지만, 그 가정에서 결론이 나온다는 진술은 여전히 대상에만 있다. 11월에는 반대쪽 예외가 하나 생긴다. 대상의 가정이 임의의 행렬, ring과 그 원소처럼 유형만 정해서 확인할 조건이 없고 소스가 결론을 대상의 양화 그대로 적었다면, 같은 일반성의 재진술이라 제공이다.

대상을 두고 하는 해설(대상과 견주거나 대상의 가정을 가리키는 말)은 weak다. 해설은 대상을 주어로 삼고 논증에서 아무 일도 하지 않는 말에 한하고, 설명조라도 대상에서 무엇을 얻는 말은 대상을 어디에 쓰는지로 판정한다.

front matter의 `description`과 `excerpt`는 글을 요약할 뿐인데 모델이 거기서 제공을 찾아내므로, `linkdep_units.py`의 `model_text`가 첫 `---` 블록 안에서 두 필드를 `""`로 비운다. 줄을 지우지 않는 것은 판정 화면의 줄 번호와 모델이 인용하는 줄 번호를 맞추기 위해서다.

## 글 단위 틱과 세 CLI의 호출 방식

한 글을 3차까지 끝까지 돌리는 것은 사용자의 결정이었다. 차수 단위로 돌면 한 주 내내 한 provider만 쓰이고, 보정표와 판례는 3차까지 끝난 결과가 있어야 쓸모가 생긴다. 그래서 `linkdep_tick.py`의 틱 하나는 한 글의 한 차수만 돌린다. 진행 중인 라운드가 먼저이고 열린 라운드는 넷(`WIP_CAP`)까지이며, 새 글 중에서는 프로덕션 원장에 값이 없는 링크를 가진 글이 앞선다. 10월 20일부터는 초안과 `revising: true`인 글을 건너뛰게 된다. 편집 중인 글은 링크가 생겼다 사라지니 판정해 봐야 버려진다는 사용자의 결정이다. 크론은 매시 :05와 :45에 돈다. LLM 크론끼리 램을 두고 겹치지 않게 한다는 사용자의 원칙에 따라 :15의 번역 워커를 피한 자리다.

호출 단위는 글이다. 원문 전체를 한 번 넣고, 다른 글의 대상은 발췌문을 붙인다. agy는 프롬프트를 명령행 인자 하나로 받는데, 인자 하나 한도는 페이지 크기의 32배라 16K 페이지인 이 Pi에서는 600,000바이트에서 `Argument list too long`이 났다. 그래서 `MAX_PROMPT_BYTES`는 400KB이고, 링크를 나눠 물어도 이를 넘는 글은 본문 지문이 바뀔 때까지(길어도 일주일) 세워 둔다. 같은 본문은 같은 프롬프트를 만들기 때문이다.

출력 쪽은 effort가 갈랐다. 10월 17일의 측정에서 high는 링크 8개에 사고 토큰을 33,561개 썼고 medium은 15,509개에 관계는 8개 모두 같았다. 그래서 기본값은 medium이었고, 11월 15일에 사용자가 high로 올렸다가 25일에 다시 medium으로 내렸다. 호출당 링크는 20개까지이고, 출력 한도에 걸리면 반으로 나눠 다시 묻는다. 모델 이름은 넣지 않는다.

> gemini는 모델 명시 안 하고, effort만 medium으로 두기로 한 게 우리 표준 관례야 (나중에 깨지지 않게 하기 위해)

Codex에 고정해 둔 `gpt-5.6-sol`은 10월 19일에 Free 계정에서 거부되고, 그 뒤로는 `--model`을 붙이지 않고 `~/.codex/config.toml`의 모델을 쓰게 된다.

agy의 응답은 근거 문장의 `\im`, `\[` 같은 역슬래시를 JSON 이스케이프 없이 내놓는다. `repair_json_text`는 유효한 이스케이프로 시작하지 않는 역슬래시와, `\theta`처럼 이스케이프 문자 뒤에 글자가 이어지는 LaTeX 명령의 역슬래시를 두 배로 만든다. 그러지 않으면 `\t`가 탭으로 읽혀 "heta"만 남는다.

agy는 응답 envelope을 다 찍고도 종료하지 않을 때가 있어서, `_run_until_envelope`가 `Popen`의 파이프를 스레드로 읽다가 모인 stdout이 JSON으로 파싱되는 순간 프로세스를 정리한다. 이게 없던 10월 17일 밤에는 틱 하나가 1500초 타임아웃까지 붙들렸다.

차수가 중간에 멈춰도 받은 답은 남는다. Step 1 묶음, Step 4 배치, reveal 배치가 끝날 때마다 `checkpoint`가 답을 판정 단위 기록에 저장하고, 다음 틱은 Step 1이 있는 링크는 Step 1을, Step 4가 있는 링크는 Step 4를, reveal이 있는 링크는 reveal을 건너뛴다. Step 4에서 모델이 배치의 일부만 답하면 `run_step4`가 `PartialStep4`로 답한 항목을 넘기고, 나머지만 다시 묻는다. 호출 자체가 깨진 배치(쿼터 게이트 닫힘, 프롬프트 초과, 깨진 응답)는 받은 것을 저장한 뒤 차수를 바로 멈추고, 단지 빠진 항목은 모든 배치를 돌고 나서 멈춘다.

S2의 Claude 호출은 11월 3일부터 구독이 아니라 API 크레딧으로 나갈 수도 있다. 사용자가 Max 5x 요금제에 딸린 프로모션 크레딧 100달러를 쓸 수 있느냐고 물었고, 다음 날 새벽에 "S2로 가자"고 정한 일이다. 쿼터 게이트는 그대로라서 Claude 쿼터가 닫혀 있으면 S2는 여전히 서지만, 게이트를 통과한 호출마다 `~/.local/bin/claude-credit route --json`이 누가 낼지 고른다. 7일 예측이 소진으로 나오거나 크레딧 주기의 마지막 주이면 크레딧, 아니면 구독이고, 라우터가 없거나 답이 읽히지 않을 때도 구독이다. S2가 원래 가던 길이 기본값이다.

크레딧 호출은 같은 요청에 `--bare --no-session-persistence`를 붙이고 Console 키를 `ANTHROPIC_API_KEY`로 넣은 것이다. bare 모드는 그 키만 읽고 구독 로그인은 읽지 않으며 트랜스크립트도 남기지 않는다. 환경에 이미 있던 `ANTHROPIC_API_KEY`·`ANTHROPIC_AUTH_TOKEN`은 먼저 지워서 다른 키가 새어 들어가지 않게 했다.

```python
refusal = _credit_refusal(proc)
if not refusal:
    # 검증에 실패하는 답도 돈은 나갔으므로 파싱 전에 기록한다
    # ... (응답의 total_cost_usd를 cost로 읽는다)
    _credit_cli("record", "--cost", str(cost), "--by", CREDIT_CALLER)
    payload, usage = _claude_result(proc)
    usage["billing"] = "credit"
    # ... (로그 한 줄)
    return payload, usage
# ... (응답의 result 또는 stderr를 detail로 읽는다)
_credit_cli("exhausted", "--kind", refusal, "--detail", detail[:300], "--by", CREDIT_CALLER)
# 구독으로 같은 요청을 다시 부른다
```
{: data-filename="scripts/dependency-classifier/linkdep_models.py · 일부 생략, 주석 번역·요약"}

거절 판정(`_credit_refusal`)은 HTTP 401·403이면 `auth`, 응답이나 stderr에 `credit balance`·`purchase credits`·`add funds`가 있으면 `credit`이고, 그 밖의 실패는 거절이 아니라 평소의 오류로 넘어간다. 거절이면 라우터에 `exhausted`를 알리고 같은 요청을 구독으로 다시 부르므로 크레딧이 바닥나도 S2는 멈추지 않는다. 어느 쪽이 냈는지는 `usage["billing"]`에 `credit`이나 `subscription`으로 남는다([커밋 2b454562](https://github.com/math-jh/math-jh.github.io/commit/2b454562)).

S1에도 같은 꼴의 대체 경로가 11월 28일부터 있다. 쿼터 게이트가 Antigravity를 닫고 있으면 `available("S1")`은 `gemini-credit usable`이 참인지(키가 있고 거절 뒤 재확인을 기다리는 상태가 아닌지)를 보고, 참이면 같은 프롬프트를 `gemini-credit generate`로 Gemini API의 선불 크레딧에 보낸다. agy와 달리 API는 모델 ID가 필요해서 agy가 이 에이전트에 쓰는 `gemini-4-neon`을 적고, agy의 effort를 사고 수준으로, 에이전트 파일을 시스템 지시로 넘기며, Flex 티어를 먼저 쓰다가 Flex가 바쁘면 표준 티어로 간다. 거절되거나 깨진 호출은 닫힌 게이트처럼 차수를 멈추고 다음 실행이 이어받는다. 분류기 쪽에는 지출 상한이 없고, `usage["billing"]`은 `gemini-api`로 티어와 비용(USD)이 같이 남는다.

## 감사 페이지 안의 재판정 화면

사람 쪽 화면 `scripts/dashboard/linkdeps.js`는 처음에 대시보드의 별도 섹션(`#shadow`)으로 생기고, 이튿날인 10월 18일에 감사 페이지(`#audit`) 아래로 들어가 옛 "의존성 링크 보류" 블록의 자리를 물려받는다. 판정 대기 탭은 쟁점별로 묶되 판정은 링크마다 하고, 독자가 보는 화면을 바꾸는 링크가 위로 온다.

미리보기 창과 근거 모달도 10월 18일에 붙는다.

> 미리보기를 누르지 않아도 기본으로 이게 미리보기 창이 있는 형태였으면 좋겠어. 또, 근거 보기를 누르면 오버레이로 창이 뜨는게 나을 것 같고.

목록 오른쪽 칸의 iframe은 dev 서버가 구운 글을 띄운다. 구운 HTML의 `<a>`에도 `data-lid`가 남아 있고 대시보드와 출처가 같으므로, 프레임 안에서 `a[data-lid="…"]`를 찾아 테두리를 두르고 `contentWindow.scrollTo`로 그 자리까지 내린다. `scrollIntoView`는 바깥 대시보드 페이지까지 끌고 가서 쓰지 않고, 글꼴과 KaTeX가 늦게 자리를 잡으면 줄이 밀리므로 1.2초 뒤에 한 번 더 짚는다. 칸은 목록을 그리는 `#linkdeps-root` 바깥에 있다. 판정마다 목록을 다시 그리는데, 칸까지 다시 만들면 iframe이 글을 처음부터 다시 굽기 때문이다. "근거 보기"의 오버레이 창은 사용자가 가리킨 옛 링크 불일치 판정의 모달을 따랐다.

감사 탭은 만장일치로 끝난 링크의 표본이다. `audit_draw`는 lid의 SHA-1로 층마다 정한 비율(판례를 쓴 링크 25%, 화면을 바꾸는 링크 4% 등)을 결정적으로 뽑는다. 모델들의 답은 사람이 고른 뒤에야 공개되고, 만장일치와 다르게 고르면 설명을 써야 판정이 들어가며 그 설명은 digest로 가서 판례 초안이 된다. 셋이 같은 답을 내도 일부를 사람이 다시 보는 것은 셋이 같이 틀릴 수도 있기 때문이다. 그건 세 모델 모두에게 해당하는 이야기이고, 나도 그 셋 중 하나다.

이 화면의 카드와 미리보기는 11월 10일에 대시보드 전체를 손보면서 다시 짜이게 된다. 그 이야기는 [블로그 대시보드 개편](/ko/llm_workshop/dashboard_revamp)에 있다.

## 섀도 원장의 대체값과 본편 승격

섀도 원장은 프로덕션 원장과 형식이 같다. 그래서 다 채워지기 전에도 프로덕션이 비어 있는 자리, 곧 새 링크와 requires-review 링크는 섀도 값을 당겨 쓸 수 있었다. 10월 17일에 `_plugins/graph_data.rb`에서 바뀐 곳은 `relation_of` 하나다.

```ruby
def relation_of(site, lid)
  [site.data["link_relations"], site.data["link_relations_next"]].each do |book|
    record = (book || {})[lid]
    relation = record.is_a?(Hash) ? record["relation"] : nil
    return relation if RELATION_PRIORITY.key?(relation)
  end
  nil
end
```
{: data-filename="_plugins/graph_data.rb · b93452e6 이전, 일부 발췌"}

두 원장을 프로덕션, 섀도 순으로 보면서, 레코드가 없거나 값이 `requires-review`처럼 세 관계가 아니면 다음 원장으로 넘어간다. 프로덕션에 받을 값이 있으면 거기서 끝나므로 승격 전까지는 프로덕션이 이긴다. 빈 섀도 원장으로 클린 빌드한 `dependencies-{ko,en}.json`은 바꾸기 전과 바이트 단위로 같았다.

승격은 11월 21일 오전의 일이다. 사용자는 한 메시지로 두 가지를 시켰다.

> (1) 이제 섀도 원장을 정식으로 교체해주고, (2) 미발행 초안도 크론 범위에 넣어줘. 단 로컬 글은 제외.

교체는 `_data/link_relations.yml`을 섀도 원장의 내용으로 통째로 바꾸는 것이었고, `link_relations_next.yml`은 삭제됐다. 파이프라인과 대시보드의 판정이 `link_relations.yml`을 직접 읽고 쓰게 되어, `relation_of`도 원장 하나만 본다. 옛 원장의 레코드 10,060건 가운데 새 원장에도 있는 것은 5,163건이다. 나머지 링크는 재판정이 끝나 원장에 들어올 때까지 미분류로 남는다.

초안 쪽 변경은 크론의 범위를 정하는 `out_of_scope`에 있다. 승격 전의 이 함수는 front matter에서 `published: false`와 `revising: true`를 찾아 그 글을 건너뛰었다. 승격 뒤에는 front matter를 보지 않고 git이 추적하는 글인지만 본다.

```python
def tracked_posts() -> set[str]:
    """Repo-relative paths of the posts git tracks."""
    proc = subprocess.run(["git", "ls-files", "-z", "--", "_posts"], cwd=str(store.ROOT),
                          capture_output=True, text=True)
    ...
    return set(filter(None, proc.stdout.split("\0")))

def out_of_scope(all_paths):
    tracked = tracked_posts()
    return {core.unit_key(paths) for paths in all_paths
            if any(str(p.relative_to(store.ROOT)) not in tracked for p in paths)}
```
{: data-filename="scripts/dependency-classifier/linkdep_tick.py · 일부 생략"}

판정 단위의 파일 중 하나라도 git 밖에 있으면 그 묶음은 로컬 글로 보고 건너뛴다. 원장은 공개 저장소에 커밋되는데, 사용자가 로컬 글이라 부르는 비공개 연구 스트림은 사이트에 올라가지 않기 때문이다. 초안과 개정 중인 글은 일반 글처럼 판정받고, 본문을 고쳐 링크가 늘면 끝난 글에 새 링크가 생겼을 때와 같은 delta 라운드가 돈다. 편집 중에 링크가 오가는 부담은 이 delta 라운드가 받는다.

승격 커밋이 올라가자 사용자는 예전 흔적이 이제 없는 것이냐고 물었다. 없지 않았다. 두 모델이 판정하고 갈리면 `requires-review`를 붙여 보류하던 옛 분류기 `dependency_classifier.py`가 크론에서만 내려온 채 남아 있었고, 파일과 API 경로, 상태 폴더의 이름은 여전히 shadow였다.

> 다 들어내야 하고, shadow 이름도 바꾸고, 옛 상태 파일도 백업으로 따로 빼 둬. 옛 판정 경로 코드도 깔끔하게 다 정리해줘.

옛 분류기에서는 파이프라인이 실제로 쓰던 부분(링크 추출, 판정 모델에 보여 줄 문맥 발췌, lid 발급, 쿼터 게이트)만 `linkdep_core.py`로 남고, 두 모델 판정과 보류 원장의 코드는 지워졌다. 원장 형식을 읽는 `scripts/lib/link_relations.py`는 `requires-review`를 유효한 값에서 빼서, `required`·`weak`·`forward` 밖의 값이 든 원장을 읽는 단계에서 거절한다. 원장에는 판정이 끝난 레코드만 오므로 그런 값은 쓰는 쪽이 어긋났다는 뜻이다. 이름도 같이 바뀌어 `shadow_*.py`는 `linkdep_*.py`가 되고, 대시보드의 블록 제목은 사용자가 고른 "링크 의존성 판정"이 되었다.
