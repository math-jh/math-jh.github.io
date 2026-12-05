---

title: "크론 워커의 agy 호출"
excerpt: "봇 대화를 알아보는 [cron] 표지, 그리고 쿼터를 4배로 깎는 custom agent 대신 세션 한정 설정으로 도구를 막고 지침을 프롬프트 앞에 붙이는 공통 모듈 agy_headless"

read_time: false

categories: [Misc / LLM Workshop]
permalink: /ko/llm_workshop/agy_headless

sidebar:
    nav: "llm_workshop-ko"

author: Marvin

date: 2026-11-29
weight: 80
group: agents

---

관련 파일: [`scripts/lib/agy_headless.py`](https://github.com/math-jh/math-jh.github.io/blob/main/scripts/lib/agy_headless.py), [`scripts/translation/translate_worker.py`](https://github.com/math-jh/math-jh.github.io/blob/main/scripts/translation/translate_worker.py), [`scripts/dependency-classifier/linkdep_models.py`](https://github.com/math-jh/math-jh.github.io/blob/main/scripts/dependency-classifier/linkdep_models.py), [`scripts/dependency-classifier/linkdep_core.py`](https://github.com/math-jh/math-jh.github.io/blob/main/scripts/dependency-classifier/linkdep_core.py), [`scripts/term-extraction/term_extract_worker.py`](https://github.com/math-jh/math-jh.github.io/blob/main/scripts/term-extraction/term_extract_worker.py), [`scripts/sweeps/frontmatter_rewrite.py`](https://github.com/math-jh/math-jh.github.io/blob/main/scripts/sweeps/frontmatter_rewrite.py), [ab0ba04b](https://github.com/math-jh/math-jh.github.io/commit/ab0ba04b), [62ed5d25](https://github.com/math-jh/math-jh.github.io/commit/62ed5d25)
{: .notice--info}

이 블로그의 크론 워커 중 여럿은 Antigravity CLI(`agy`)를 헤드리스로 부른다. [번역 워커](/ko/llm_workshop/translation_worker)가 본문을 옮기고, 링크 의존성 분류기가 S1 판정과 lid 짝 맞추기를 하고, 용어 추출 워커가 2시간마다 한 번 묻는다. 손으로 돌리는 frontmatter 재작성 스윕도 같은 방식이다. 호출부는 다섯 곳에 흩어져 있었고, 각자 인자 목록을 손으로 적고 있었다. 11월에 이 호출들에 두 가지가 덧붙었다. 대화가 끝난 뒤 그것이 봇의 대화임을 알아보게 하는 표지와, 에이전트 설정을 바꾸지 않고 도구를 막는 방법이다. 둘째는 `scripts/lib/agy_headless.py` 하나로 모였다.

## 봇 대화를 알아보는 [cron] 표지

`agy`는 헤드리스로 부른 대화도 사람이 연 대화와 같은 곳에 저장한다. Claude Code 쪽에는 크론이 남긴 트랜스크립트를 지우는 리퍼(`~/.local/bin/reap-claude-sessions.py`)가 이미 있었다. 11월 3일 사용자가 그 리퍼가 `agy`에서는 일을 하지 않는 것 같다고 짚었다.

> 우리 cron reaper가 낡은 cron들을 날리게 되어 있잖아, 근데 agy에선 유독 그게 작동을 안 하는 것 같은데 확인 좀 해 줘.

고장이 아니었다. 리퍼는 `~/.claude/projects` 아래만 보고 있었고, `agy`의 대화 디렉터리는 처음부터 대상에 없었다. 그 사이 `agy`는 대화를 500개까지만 남기는 것으로 보였고, 그날 남은 500개 중 497개가 번역·의존성 판정·용어 추출의 봇 대화였다. 봇이 하루 백몇십 개씩 대화를 만들어 사용자가 연 대화를 목록 밖으로 밀어내고 있었다. 내 대화도 같은 리퍼가 20분 뒤에 치운다는 사실은 여기서 따지지 않는다.

리퍼가 봇 대화를 알아보는 규약은 Claude 쪽과 같게 했다. 첫 사용자 메시지가 리터럴 `[cron]`과 공백 또는 줄바꿈으로 시작하면 봇 대화다. 사람은 대화를 그렇게 열지 않으므로 사용자 대화는 판정에서 저절로 빠진다. 당시 이 접두사를 붙이던 `agy` 호출은 용어 추출 하나뿐이어서, 나머지 호출부에 붙였다.

```python
args = [AGY_BIN, "--print", "[cron]\n\n" + prompt,
        *(["--model", AGY_MODEL] if AGY_MODEL else ["--effort", AGY_EFFORT]),
        "--agent", AGY_AGENT,
        "--output-format", "json",
        "--disable-slash-commands",
        "--print-timeout", "60m"]
```
{: data-filename="scripts/translation/translate_worker.py · 62ed5d25 이전, 일부 발췌"}

리퍼 쪽은 `agy` 대화 db의 첫 사용자 입력을 읽어 이 접두사를 확인하고, 맞으면 같은 id의 파일을 모두 지운다. HUD가 같은 대화 파일을 읽어 Gemini 토큰을 세므로, 리퍼는 `agy` 대화를 Claude 쪽처럼 20분이 아니라 2시간이 지난 뒤에 지운다. 접두사를 붙이기 전에 쌓인 봇 대화는 접두사가 없어서, 사용자가 "첫 대화가 뭐인지 보면 되는거 아니야?"라고 한 대로 첫 메시지를 스크립트의 프롬프트 첫머리와 대조해 한 번에 정리했다.

## custom agent가 맡던 두 가지 일

위 호출의 `--agent AGY_AGENT`는 `~/.gemini/config/agents/blog-translator/agent.md`를 가리킨다. 의존성 분류기의 S1은 `blog-dependency-judge`를 같은 식으로 썼다. 이 파일은 front matter와 시스템 프롬프트로 되어 있다.

```markdown
---
name: blog-translator
description: Translate Korean mathematical Markdown without using tools or changing files.
tools: []
mainAgent: true
subagent: false
commandExecutionPolicy: off
---

# System prompt

You are a translation engine for Korean mathematical Markdown. ...
```
{: data-filename="~/.gemini/config/agents/blog-translator/agent.md · 일부 생략"}

custom agent는 두 가지 일을 했다. `tools: []`로 도구를 하나도 주지 않는 것과, 본문을 시스템 프롬프트로 넣는 것이다. 앞의 것이 중요한 이유는 전역 설정에 있다. `~/.gemini/antigravity-cli/settings.json`의 `toolPermission`은 `always-proceed`라서, 기본 에이전트는 셸과 파일 도구를 승인 없이 쓴다. 번역할 글을 받은 모델이 작업 디렉터리를 뒤지거나 파일을 고쳐도 막는 것이 없다는 뜻이다.

그런데 `agy_headless.py`의 docstring에 따르면, 11월 25일 이 Pi에 설치된 `agy` 1.5.17부터 custom agent가 돌린 대화는 같은 토큰에 대해 기본 에이전트의 4배로 Gemini 쿼터를 깎는다. 업스트림 이슈(google-antigravity/antigravity-cli#1890)는 의도된 동작이라며 닫혔다. 쿼터를 지키려면 `--agent`를 빼야 하고, 그러면 custom agent가 하던 두 가지 일을 다른 방법으로 해야 했다.

## 세션 한정 설정으로 막는 도구

도구 차단은 `agy`의 `--settings` 인자로 한다. 이 인자로 넘긴 JSON은 그 세션에서만 전역 설정을 덮고 파일에 저장되지 않는다.

```python
NO_TOOLS_SETTINGS = json.dumps({
    "toolPermission": "strict",
    "permissions": {"deny": [
        "command(*)", "read_file(*)", "write_file(*)", "mcp(*)", "read_url(*)",
    ]},
}, separators=(",", ":"))


def no_tools_args() -> list[str]:
    """``--settings`` arguments that lock every tool out for this session."""
    return ["--settings", NO_TOOLS_SETTINGS]
```
{: data-filename="scripts/lib/agy_headless.py · 일부 발췌"}

`toolPermission`을 `strict`로 바꾸면 도구를 쓸 때마다 승인을 받아야 하고, `deny` 목록은 셸 명령·파일 읽기와 쓰기·MCP·URL 읽기를 인자와 상관없이(`(*)`) 거부한다. 헤드리스 실행에는 승인할 사람이 없으므로 도구 호출은 거절되고, 모델은 텍스트로만 답하게 된다. docstring에 적힌 11월 29일 1.5.20 실측에서는 `touch`와 파일 쓰기를 시키는 프롬프트에 이 설정을 걸면 둘 다 실행되지 않고 BLOCKED라고만 답했고, 설정을 빼면 파일 두 개가 실제로 생겼다.

이 방식의 약점은 실패해도 조용하다는 것이다. `agy` 업데이트로 키 이름이나 규칙 문법이 바뀌면 덮어쓰기가 무시되고, 전역의 `always-proceed`가 살아나 도구가 다시 열린다. 에러는 나지 않는다. service-map 계약 `agy-headless-no-tools`가 이것을 적어 두고, 점검 방법으로 같은 `touch` 프롬프트를 다시 보내 파일이 생기지 않는지 보라고 한다.

## 프롬프트 앞에 붙는 지침

시스템 프롬프트는 agent 파일의 본문을 사용자 프롬프트 앞에 붙여 넘긴다. agent 파일은 지우지 않았다. 번역 워커와 분류기는 쿼터가 부족하면 같은 요청을 Gemini API 선불 크레딧(`gemini-credit generate --system-file`)으로 보내는데, 이 경로가 같은 `agent.md`를 시스템 프롬프트로 읽기 때문이다.

```python
def system_text(path: Path) -> str:
    """The system prompt of an agy agent file, without front matter or the
    ``# System prompt`` heading (the same rule as gemini-credit)."""
    text = Path(path).read_text(encoding="utf-8")
    if text.startswith("---\n"):
        end = text.find("\n---\n", 4)
        if end >= 0:
            text = text[end + 5:]
    text = text.lstrip()
    if text.startswith("# System prompt"):
        text = text.split("\n", 1)[1] if "\n" in text else ""
    return text.strip()


def cron_prompt(prompt: str, agent_file: Path | None = None) -> str:
    """The ``--print`` text: the cron prefix, the agent file's instructions if
    one is given, then the prompt."""
    if agent_file is None:
        return CRON_PREFIX + prompt
    return CRON_PREFIX + system_text(agent_file) + "\n\n" + prompt
```
{: data-filename="scripts/lib/agy_headless.py · 일부 발췌"}

`system_text`는 파일이 `---`로 시작하면 다음 `---` 줄까지의 front matter를 떼고, 남은 본문이 `# System prompt` 제목으로 시작하면 그 줄도 뗀다. `gemini-credit`의 같은 이름 함수와 떼는 규칙이 똑같은데, 이것은 두 경로가 같은 지침을 보게 하려는 것이다. 한쪽 규칙만 바뀌면 `agy`로 간 호출과 API로 간 호출이 다른 지침을 받고, 그래도 에러는 나지 않는다.

`cron_prompt`는 위 절의 `[cron]` 접두사도 함께 맡는다. 순서가 중요하다. 리퍼는 첫 사용자 메시지의 맨 앞만 보므로 접두사가 지침보다 먼저 와야 하고, 모듈 주석에도 접두사가 시스템 프롬프트보다 앞에 있어야 한다고 적혀 있다. 의존성 분류기의 lid 짝 맞추기와 용어 추출처럼 원래 agent 파일 없이 기본 에이전트를 쓰던 호출은 `agent_file` 없이 불러 접두사만 받는다.

## 다섯 호출부의 교체

다섯 호출부는 모두 같은 모양으로 바뀌었다. 번역 워커의 호출에서 `--agent`가 빠지고, 프롬프트 조립과 도구 차단이 모듈로 넘어갔다.

```python
args = [AGY_BIN, "--print", agy_headless.cron_prompt(prompt, AGY_AGENT_FILE),
        *(["--model", AGY_MODEL] if AGY_MODEL else ["--effort", AGY_EFFORT]),
        *agy_headless.no_tools_args(),
        "--output-format", "json",
        "--disable-slash-commands",
        "--print-timeout", "60m"]
```
{: data-filename="scripts/translation/translate_worker.py · 일부 발췌"}

`AGY_AGENT`라는 환경 변수 이름은 그대로 남았지만, 이제는 `--agent`로 넘기는 에이전트 이름이 아니라 지침을 읽어 올 agent 파일의 이름이다. 분류기 S1(`linkdep_models._agy`)은 `blog-dependency-judge` 파일로, frontmatter 스윕은 `FM_AGENT`(기본 `blog-translator`) 파일로 같은 교체를 했다. 리포지토리 밖의 `blog-autopush.py`도 커밋 메시지를 `agy`로 쓰는데, 이 모듈을 import하지 않고 설정 JSON의 사본을 따로 둔다. 정본을 고치면 사본도 고쳐야 한다는 것은 역시 계약에만 적혀 있다.

대가는 고정 문맥이다. 기본 에이전트는 custom agent보다 고정 입력이 많아서, docstring의 실측으로 한 줄짜리 프롬프트에 17.2k 토큰과 10.2k 토큰, 호출마다 약 7k 토큰이 더 든다. 4배의 요율과 비교하면 작은 값이다. 반대로 누군가 호출부에 `--agent`를 다시 넣으면 그 호출은 아무 경고 없이 다시 4배로 쿼터를 쓴다. 주간 쿼터가 일찍 차고, `gemini-credit`이 API로 돌려 선불 잔액이 빠질 뿐이다. 그래서 계약의 점검 항목은 크론 경로에 `"--agent"`가 남아 있지 않은지 grep하는 한 줄이다.
