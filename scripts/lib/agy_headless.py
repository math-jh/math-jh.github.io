"""Shared arguments for headless Antigravity CLI (agy) calls from cron workers.

Every cron worker calls agy with the *default* agent and the tool lockdown
below. Do not pass ``--agent <custom agent>``.

Why not a custom agent: starting with agy 1.5.17 (installed here
2026-11-25 16:59 KST), a conversation run by a custom agent draws Gemini
quota at 4x the default agent's rate for the same tokens
(google-antigravity/antigravity-cli#1890, closed as "intentional"). The
custom agents (``~/.gemini/config/agents/blog-*/agent.md``) did two jobs, and
this module takes both over:

1. Tool lockdown. The global ``~/.gemini/antigravity-cli/settings.json`` has
   ``toolPermission: always-proceed``, so the default agent would run shell
   and file tools without asking. ``--settings`` overrides it for this
   session only (it is never saved): ``strict`` plus a deny rule for every
   tool class. A headless run has nobody to approve, so the tool call is
   refused and the model answers in text. Measured 2026-11-29 on 1.5.20: with
   these settings a prompt asking for ``touch`` and a file write did neither
   and replied BLOCKED; without them, both files appeared.
2. System prompt. The agent file's body is put in front of the user prompt.
   The agent files stay where they are, because the Gemini API route
   (``gemini-credit generate --system-file``) still reads them as its system
   prompt. ``system_text`` strips them exactly as gemini-credit's
   ``system_text`` does.

Cost of the switch: the default agent's fixed context is about 7k input
tokens more per call than the custom agent's (17.2k vs 10.2k for a one-line
prompt, measured 2026-11-29), which is small next to a 4x rate.
"""

from __future__ import annotations

import json
from pathlib import Path

# Literal first line of every bot conversation. reap-claude-sessions.py uses
# it to recognise agy conversations as bot conversations (contract
# cron-session-prefix), so it must stay first, before the system prompt.
CRON_PREFIX = "[cron]\n\n"

NO_TOOLS_SETTINGS = json.dumps({
    "toolPermission": "strict",
    "permissions": {"deny": [
        "command(*)", "read_file(*)", "write_file(*)", "mcp(*)", "read_url(*)",
    ]},
}, separators=(",", ":"))


def no_tools_args() -> list[str]:
    """``--settings`` arguments that lock every tool out for this session."""
    return ["--settings", NO_TOOLS_SETTINGS]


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
