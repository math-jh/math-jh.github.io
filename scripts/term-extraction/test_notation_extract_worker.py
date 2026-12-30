#!/usr/bin/env python3
"""notation_extract_worker 의 검증, 적용, 게이트, 선정 순서 시험. LLM 은 부르지 않는다.

실행: python3 scripts/term-extraction/test_notation_extract_worker.py
"""
from __future__ import annotations

import sys
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

sys.path.insert(0, str(Path(__file__).resolve().parent))
import notation_extract_worker as nw  # noqa: E402

POST = "/ko/math/ring_theory/test_post"
YML = """# 머리 주석
- category: algebraic_structures
  title: 대수적 구조
  conventions:
  - symbol: A, B
    meaning: ring
    defs:
    - label: §환의 정의
      url: /ko/math/algebraic_structures/rings
  items:
  - symbol: '[A,B]'
    meaning: 교환자
    defs:
    - label: §환의 정의
      url: /ko/math/algebraic_structures/rings
  - symbol: \\Hom(M,N)
    meaning: '$M$에서 $N$으로의 homomorphism들의 모임'
    defs:
    - label: §가군
      url: /ko/math/algebraic_structures/modules
- category: ring_theory
  title: 환론
  conventions:
  - symbol: p
    meaning: 소수
    defs: []
  items:
  - symbol: f^\\ast
    meaning: 당김
    defs:
    - label: §환의 정의
      url: /ko/math/algebraic_structures/rings
  - symbol: Z(A)
    meaning: center
    defs:
    - label: §환의 정의
      url: /ko/math/algebraic_structures/rings
"""
PMAP = {
    POST: {"title": "시험 글", "published": True, "path": "test.md"},
    "/ko/math/algebraic_structures/rings": {"title": "환의 정의", "published": True, "path": "r.md"},
    "/ko/math/algebraic_structures/modules": {"title": "가군", "published": True, "path": "m.md"},
}
OUTSIDE = [r"\Jac_{A}(R)", r"f^*", r"\Hom(M,N)", r"Z(E)", r"Z(A)", r"\x", r"\mathcal{B}(R)=R", r"q"]
IN_DEF1 = [r"\Jac_A(R)"]


def make_doc() -> nw.Doc:
    seqs = [s for r in nw.katex(OUTSIDE) for s in r["seqs"]]
    box = [s for r in nw.katex(IN_DEF1) for s in r["seqs"]]
    return nw.Doc("시험 글", POST, "ring_theory", "", seqs + box,
                  {"def1": box, "def2": []}, {"def1": "정의 1", "def2": "정의 2"})


class PlanTest(unittest.TestCase):
    def plan(self, props, refs=None, verdict=None, idx=None):
        _, groups = nw.parse_file(YML)
        with patch.object(nw.tw, "llm_json",
                          side_effect=AssertionError("LLM 호출 없음이어야 한다") if verdict is None
                          else lambda _p: verdict):
            return nw.make_plan(props, make_doc(), groups, refs or {}, idx or {})

    def item(self, symbol, meaning="어떤 ideal", anchor=""):
        return {"kind": "item", "symbol": symbol, "meaning": meaning, "anchor": anchor}

    def assertRejected(self, prop, why, **kw):
        plan = self.plan([prop], **kw)
        self.assertEqual((plan.new, plan.defs), ([], []))
        self.assertEqual(len(plan.review), 1, plan.review)
        self.assertIn(why, plan.review[0])

    def test_good_symbol_gets_anchor_of_its_box(self):
        plan = self.plan([self.item(r"\Jac_A(R)", anchor="#def1")])
        self.assertEqual(plan.new, [(r"\Jac_A(R)", "어떤 ideal", POST + "#def1")])

    def test_anchor_without_the_symbol_falls_back_to_the_post(self):
        plan = self.plan([self.item(r"\Jac_A(R)", anchor="def2")])
        self.assertEqual(plan.new[0][2], POST)

    def test_symbol_not_in_post(self):
        self.assertRejected(self.item(r"\Spec A"), "증명 밖 수식에 없는")

    def test_missing_anchor(self):
        self.assertRejected(self.item(r"\Jac_A(R)", anchor="def9"), "없는 앵커")

    def test_broken_math(self):
        self.assertRejected(self.item(r"\Jac_{A(R)"), "KaTeX 조판 실패")
        self.assertRejected(self.item(r"\nosuchmacro(R)"), "KaTeX 조판 실패")
        self.assertRejected(self.item(r"\Jac_A(R)", r"$\frac{A$의 radical"), "뜻의 수식")

    def test_same_symbol_in_other_spelling(self):
        self.assertRejected(self.item("f^{*}", "다른 뜻"), "이 과목에 같은 기호가 있음")

    def test_skipped_symbol_stays_out(self):
        with tempfile.TemporaryDirectory() as d:
            skip = Path(d) / "notation_skip.yml"
            skip.write_text("skip:\n- category: ring_theory\n  symbol: \\Jac_A(R)\n", encoding="utf-8")
            with patch.object(nw, "SKIP_PATH", skip):
                self.assertRejected(self.item(r"\Jac_{A} (R)"), "빼기로 정한 기호")
            skip.write_text("skip:\n- category: calculus\n  symbol: \\Jac_A(R)\n", encoding="utf-8")
            with patch.object(nw, "SKIP_PATH", skip):
                self.assertEqual(len(self.plan([self.item(r"\Jac_A(R)")]).new), 1)

    def test_same_symbol_twice_in_one_proposal(self):
        plan = self.plan([self.item(r"\Jac_A(R)"), self.item(r"\Jac_{A} (R)", "또 다른 뜻")])
        self.assertEqual(len(plan.new), 1)
        self.assertIn("제안 안의 중복", plan.review[0])

    def test_same_symbol_and_meaning_elsewhere_becomes_a_def(self):
        plan = self.plan([self.item(r"\Hom(M,N)", "$M$에서 $N$으로의 homomorphism들의 모임")])
        self.assertEqual(plan.new, [])
        self.assertEqual(plan.defs[0][:2], ("algebraic_structures", r"\Hom(M,N)"))

    def test_renamed_variables_need_a_verdict(self):
        prop = self.item("Z(E)", "대수의 center")
        self.assertRejected(prop, "비슷한 행", verdict=[{"i": 0, "verdict": "same"}])
        self.assertRejected(prop, "비슷한 행", verdict=[])
        plan = self.plan([prop], verdict=[{"i": 0, "verdict": "different"}])
        self.assertEqual(len(plan.new), 1)

    def test_trivial_equation_and_bare_letter(self):
        self.assertRejected(self.item(r"\x"), "자명한 행")
        self.assertRejected(self.item(r"\mathcal{B}(R)=R"), "등식")
        self.assertRejected(self.item("q"), "로마자 한 글자")

    def test_bad_meaning(self):
        self.assertRejected(self.item(r"\Jac_A(R)", "radical (모든 maximal ideal의 교집합)"), "뜻의 형식")
        self.assertRejected(self.item(r"\Jac_A(R)", "이것은 ideal이다"), "뜻의 형식")
        self.assertRejected(self.item(r"\Jac_A(R)", "$A$가 $R$을 나눈다"), "뜻의 형식")
        self.assertRejected(self.item(r"\Jac_A(R)", "가" * 61), "뜻의 길이")

    def test_meaning_uses_primary_form(self):
        plan = self.plan([self.item(r"\Jac_A(R)", "제이콥슨 근기")],
                         idx={"제이콥슨 근기": "Jacobson radical"})
        self.assertEqual(plan.new[0][1], "Jacobson radical")

    def test_single_backslash_json_is_repaired(self):
        self.assertEqual(nw.unescape_fix("\tau(\nu)\\gcd"), r"\tau(\nu)\gcd")

    def test_add_def(self):
        refs = {"E1": ("ring_theory", "Z(A)", 1)}
        plan = self.plan([{"kind": "add_def", "ref": "E1", "anchor": ""}], refs)
        self.assertEqual(plan.defs, [("ring_theory", "Z(A)", "center", POST)])
        self.assertRejected({"kind": "add_def", "ref": "E7", "anchor": ""}, "없는 행 번호", refs=refs)

    def test_convention(self):
        conv = {"kind": "convention", "symbol": "p", "meaning": "prime", "anchor": ""}
        self.assertEqual(self.plan([conv]).review, [])
        conv = {**conv, "symbol": "q"}
        self.assertRejected(conv, "관례 문자 후보")
        self.assertRejected({**conv, "symbol": r"\Jac_A(R)"}, "글자 하나나 둘")

    def test_cap(self):
        texs = [rf"\Jac_{{{i}}}(R)" for i in range(2, 2 + nw.MAX_NEW + 2)]
        doc = make_doc()
        doc.seqs += [s for r in nw.katex(texs) for s in r["seqs"]]
        _, groups = nw.parse_file(YML)
        plan = nw.make_plan([self.item(t) for t in texs], doc, groups, {}, {})
        self.assertEqual(len(plan.new), nw.MAX_NEW)
        self.assertEqual(sum("상한" in x for x in plan.review), 2)


class FileTest(unittest.TestCase):
    def gate(self, new, plan):
        with patch.object(nw, "permalink_map", return_value=PMAP), \
                patch.object(nw, "anchors_of", return_value={"def1"}):
            return nw.write_gate(YML, new, plan)

    def test_real_file_round_trips(self):
        text = nw.NOTATIONS_PATH.read_text(encoding="utf-8")
        head, groups = nw.parse_file(text)
        self.assertEqual(nw.render_file(head, groups), text)

    def test_apply_only_adds_lines(self):
        plan = nw.Plan(new=[(r"\Jac_A(R)", "Jacobson radical", POST + "#def1"),
                            ("f_\\ast", "pushforward", POST)],
                       defs=[("ring_theory", "Z(A)", "center", POST)])
        new = nw.apply_plan(YML, plan, make_doc())
        self.assertEqual(self.gate(new, plan), [])
        self.assertIn("  - symbol: f^\\ast\n", new)
        self.assertLess(new.index("f^\\ast"), new.index("\\Jac"))
        self.assertLess(new.index("\\Jac"), new.index("Z(A)"))
        self.assertTrue(new.endswith(f"    - label: §시험 글\n      url: {POST}\n"))

    def test_new_category_goes_in_order(self):
        doc = make_doc()
        doc.cat = "group_theory"
        plan = nw.Plan(new=[("G^{(n)}", "derived series", POST)])
        new = nw.apply_plan(YML, plan, doc)
        self.assertEqual(self.gate(new, plan), [])
        self.assertLess(new.index("category: group_theory"), new.index("category: ring_theory"))

    def test_gate_catches_damage(self):
        plan = nw.Plan(new=[("J", "ideal", POST + "#def1")])
        good = nw.apply_plan(YML, plan, make_doc())
        self.assertEqual(self.gate(good, plan), [])
        for bad in (
            good.replace("meaning: center", "meaning: 중심"),           # 기존 뜻이 바뀜
            good.replace("  - symbol: Z(A)\n    meaning: center\n", ""),   # 기존 행이 사라짐
            good.replace(POST, "/ko/math/ring_theory/nowhere"),            # 없는 주소
            good.replace("#def1", "#def8"),                                # 없는 앵커
            good.replace("§시험 글", "§옛 제목"),                          # 라벨이 제목과 다름
            good.replace("meaning: ideal", "note: ideal"),                 # 스키마
            good + "x: [",                                                 # YAML 이 깨짐
        ):
            self.assertNotEqual(bad, good)
            self.assertTrue(self.gate(bad, plan))

    def test_label_step_touches_labels_only(self):
        pmap = {**PMAP, "/ko/math/algebraic_structures/modules":
                {"title": "가군의 정의", "published": True, "path": "m.md"}}
        del pmap["/ko/math/algebraic_structures/rings"]
        with patch.object(nw, "anchors_of", return_value=set()):
            new, n, dead = nw.fix_labels(YML, pmap)
        self.assertEqual(n, 1)
        self.assertEqual(new, YML.replace("§가군\n", "§가군의 정의\n"))
        self.assertTrue(all("없는 주소" in x for x in dead) and dead)

    def test_failed_gate_leaves_the_file(self):
        with tempfile.TemporaryDirectory() as tmp:
            yml = Path(tmp) / "notations.yml"
            yml.write_text(YML, encoding="utf-8")
            post = Path(tmp) / "p.md"
            post.write_text("---\ntitle: x\n---\n" + "본문 " * 200, encoding="utf-8")
            with patch.object(nw, "NOTATIONS_PATH", yml), \
                    patch.object(nw, "BLOG_ROOT", Path(tmp)), \
                    patch.object(nw, "load_doc", return_value=make_doc()), \
                    patch.object(nw, "write_gate", return_value=["시험"]), \
                    patch.object(nw, "load_terms", return_value=[]), \
                    patch.object(nw.tw, "llm_json", return_value=[
                        {"kind": "item", "symbol": r"\Jac_A(R)", "meaning": "ideal", "anchor": ""}]):
                with self.assertRaises(RuntimeError):
                    nw.process_post("p.md", dry=False)
            self.assertEqual(yml.read_text(encoding="utf-8"), YML)


class DocTest(unittest.TestCase):
    def test_proofs_and_code_are_not_searched(self):
        text = ("---\ntitle: 시험 글\npermalink: /ko/math/ring_theory/test_post\n---\n"
                "본문 $\\Jac(R)$ 와 `$\\Spec A$`.\n\n::: 정의 1\n$$\\Spec(R)$$\n:::\n\n"
                "::: 증명\n$\\Ann(M)$ 를 쓴다.\n:::\n")
        with tempfile.TemporaryDirectory() as tmp:
            (Path(tmp) / "p.md").write_text(text, encoding="utf-8")
            with patch.object(nw, "BLOG_ROOT", Path(tmp)), \
                    patch.object(nw.tw, "BLOG_ROOT", Path(tmp)):
                spans = nw.math_spans(text)
                doc = nw.load_doc("p.md")
        self.assertEqual([s[1] for s in spans], [r"\Jac(R)", r"\Spec(R)", r"\Ann(M)"])
        def has(tex, where):
            return nw.contains(where, nw.katex([tex])[0]["canon"])
        self.assertTrue(has(r"\Jac(R)", doc.seqs))
        self.assertTrue(has(r"\Jac", doc.seqs))
        self.assertFalse(has("M", doc.seqs))
        self.assertTrue(has("R", doc.boxes["def1"]))
        self.assertNotIn("쓴다", doc.body)


class OrderTest(unittest.TestCase):
    def test_unindexed_published_then_published_then_drafts(self):
        with tempfile.TemporaryDirectory() as tmp:
            for name, link, extra in (("a", "/ko/x/a", "published: false\n"),
                                      ("b", "/ko/x/b", ""), ("c", "/ko/x/c", "")):
                (Path(tmp) / name).write_text(
                    f"---\ntitle: t\npermalink: {link}\n{extra}---\n본문\n", encoding="utf-8")
            groups = [nw.Group("x", "x", items=[nw.make_row("b", "m", "§t", "/ko/x/b#def1")])]
            with patch.object(nw, "BLOG_ROOT", Path(tmp)), \
                    patch.object(nw.tw, "all_ko_posts", return_value=["a", "b", "c"]):
                order = nw.ordered_posts(groups)
        self.assertEqual(order, ["c", "b", "a"])
        self.assertEqual(nw.tw.select_post({"posts": {}}, set(), order), ("c", "first"))


class CommitTest(unittest.TestCase):
    def test_someone_elses_edit_stays_out_of_the_commit(self):
        review = nw.BLOG_ROOT / "scripts/term-extraction/notation_extraction_review.md"
        calls = []
        with patch.object(nw, "REVIEW_PATH", review), \
                patch.object(nw.tw, "commit_outputs", side_effect=lambda t, p, d, log: calls.append(p)):
            nw.commit("t", "d", yml_was_dirty=False, enabled=True)
            nw.commit("t", "d", yml_was_dirty=True, enabled=True)
            nw.commit("t", "d", yml_was_dirty=False, enabled=False)
        rel = str(review.relative_to(nw.BLOG_ROOT))
        self.assertEqual(calls, [["_data/notations.yml", rel], [rel]])


if __name__ == "__main__":
    unittest.main()
