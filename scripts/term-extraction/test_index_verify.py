#!/usr/bin/env python3
"""index_verify 의 지문, 고치기 게이트, 실패 처리 시험. LLM 은 부르지 않는다.

실행: python3 scripts/term-extraction/test_index_verify.py
"""
from __future__ import annotations

import sys
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

import yaml

sys.path.insert(0, str(Path(__file__).resolve().parent))
import index_verify as iv  # noqa: E402

U = "/ko/math/ring_theory/a"
TERMS = f"""# 머리
A:
- id: ideal
  en: ideal
  ko: 아이디얼
  primary: en
  defs:
  - label: '[환론] §가'
    url: {U}#def1
- id: ideal_2
  en: ideal two
  ko: 둘째
  primary: en
  defs:
  - label: '[환론] §가'
    url: {U}#def1
"""
NOTS = f"""# 머리
- category: ring_theory
  title: 환론
  items:
  - symbol: Z(A)
    meaning: $A$의 unit들의 모임
    defs:
    - label: §가
      url: {U}#def1
"""


class Base(unittest.TestCase):
    def setUp(self):
        d = tempfile.TemporaryDirectory()
        self.addCleanup(d.cleanup)
        d = Path(d.name)
        self.t, self.n = d / "terms.yml", d / "notations.yml"
        self.t.write_text(TERMS, encoding="utf-8")
        self.n.write_text(NOTS, encoding="utf-8")
        self.logs: list[str] = []
        for obj, name, val in (
                (iv, "TERMS_PATH", self.t), (iv, "NOTATIONS_PATH", self.n),
                (iv.nw, "NOTATIONS_PATH", self.n), (iv.nw, "BACKUP_PATH", d / "bak"),
                (iv, "STATE_PATH", d / "state.json"), (iv, "REVIEW_PATH", d / "review.md"),
                (iv, "permalink_map", lambda: {U: {"path": "a.md"}}),
                (iv, "body", lambda path, proofs=False: "본문"),
                (iv, "quota_ok", lambda: True), (iv, "BLOG_ROOT", d),
                (iv.tw, "dirty_paths", lambda _p: []),
                (iv.nw, "anchors_of", lambda _p: {"def1", "def2"}),
                (iv, "log", self.logs.append)):
            p = patch.object(iv if obj is iv else obj, name, val)
            p.start()
            self.addCleanup(p.stop)

    def go(self, *answers, **kw):
        calls = []

        def ask(prompt):
            calls.append(prompt)
            a = answers[len(calls) - 1]
            if isinstance(a, Exception):
                raise a
            return a
        with patch.object(iv, "ask", ask):
            iv.run(commit=False, **kw)
        return calls


class RunTest(Base):
    def test_seen_rows_are_not_asked_again(self):
        self.assertEqual(len(self.go([])), 1)
        self.assertEqual(len(self.go()), 0)

    def test_changed_row_is_asked_alone(self):
        self.go([])
        self.t.write_text(TERMS.replace("ko: 둘째", "ko: 두 번째"), encoding="utf-8")
        calls = self.go([])
        self.assertIn("두 번째", calls[0])
        self.assertNotIn("아이디얼 ", calls[0].split("### 색인의 줄")[1])

    def test_failure_is_retried_next_time(self):
        self.go(RuntimeError("한도"))
        self.assertEqual(len(self.go([])), 1)
        self.assertEqual(iv.load_state()["fails"], {})

    def test_repeated_failure_rests(self):
        for _ in range(iv.FAIL_LIMIT):
            self.go(RuntimeError("한도"))
        self.assertEqual(self.go(), [])

    def test_no_quota_means_no_call(self):
        with patch.object(iv, "quota_ok", lambda: False):
            self.assertEqual(self.go(), [])
        self.assertEqual(iv.load_state()["done"], {})

    def test_step_never_raises(self):
        with patch.object(iv, "load_rows", side_effect=ValueError("깨진 yml")):
            iv.verify_step()
        self.assertIn("건너뜀", self.logs[-1])

    def test_meaning_fixed_after_second_opinion(self):
        self.go([{"id": "R2", "kind": "wrong_meaning", "sure": True, "note": "n"}],
                {"ok": True, "value": "$A$의 center"})
        self.assertEqual(self.n.read_text(encoding="utf-8"),
                         NOTS.replace("$A$의 unit들의 모임", "$A$의 center"))

    def test_meaning_shared_by_two_posts_is_not_fixed(self):
        two = NOTS + "    - label: §나\n      url: /ko/math/ring_theory/b\n"
        self.n.write_text(two, encoding="utf-8")
        calls = self.go([{"id": "R2", "kind": "wrong_meaning", "sure": True, "note": "n"}])
        self.assertEqual(len(calls), 1)
        self.assertEqual(self.n.read_text(encoding="utf-8"), two)

    def test_second_opinion_disagrees(self):
        self.go([{"id": "R2", "kind": "wrong_meaning", "sure": True, "note": "n"}], {"ok": False})
        self.assertEqual(self.n.read_text(encoding="utf-8"), NOTS)
        self.assertIn("wrong_meaning |", iv.REVIEW_PATH.read_text(encoding="utf-8"))

    def test_names_and_unsure_go_to_review(self):
        calls = self.go([{"id": "R0", "kind": "wrong_name", "sure": True, "note": "n"},
                         {"id": "R2", "kind": "wrong_meaning", "sure": False, "note": "n"}])
        self.assertEqual(len(calls), 1)
        self.assertEqual(self.t.read_text(encoding="utf-8"), TERMS)
        self.assertIn("wrong_meaning? |", iv.REVIEW_PATH.read_text(encoding="utf-8"))

    def test_term_anchor_changes_one_entry(self):
        self.go([{"id": "R0", "kind": "wrong_anchor", "sure": True, "note": "n"}],
                {"ok": True, "value": "#def2"})
        got = yaml.safe_load(self.t.read_text(encoding="utf-8"))["A"]
        self.assertEqual([e["defs"][0]["url"] for e in got], [U + "#def2", U + "#def1"])

    def test_unknown_anchor_is_refused(self):
        self.go([{"id": "R0", "kind": "wrong_anchor", "sure": True, "note": "n"}],
                {"ok": True, "value": "def9"})
        self.assertEqual(self.t.read_text(encoding="utf-8"), TERMS)

    def test_dry_run_writes_nothing(self):
        self.go([{"id": "R2", "kind": "wrong_meaning", "sure": True, "note": "n"}],
                {"ok": True, "value": "$A$의 center"}, dry=True)
        self.assertEqual(self.n.read_text(encoding="utf-8"), NOTS)
        self.assertFalse(iv.STATE_PATH.exists())


if __name__ == "__main__":
    unittest.main()
