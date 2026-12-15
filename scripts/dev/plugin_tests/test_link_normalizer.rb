# frozen_string_literal: true

# _plugins/link_normalizer.rb 회귀 테스트.
#
# 출처 주석(경로·줄 번호)이 붙은 링크 문장은 실제 글에서 떠 온 조각이고, 그 기대 표시명과
# 분류(bucket)는 scripts/audit/link-overrides.log 에 실제로 찍힌 값과 같다(찍히지 않은 것은
# 바뀌지 않는 링크다). 출처 주석이 없는 짧은 링크는 한 갈래만 짚으려고 만든 입력이다.
# 대상 글은 정규화기가 읽는 부분(제목, fenced_theorem_blocks 가 만든 <ins> 라벨, ## 제목,
# 각주 정의)만 남긴 축약본이다.

require_relative "test_helper"

class LinkNormalizerTest < Minitest::Test
  LN = LinkNormalizer
  Doc = PluginTest::FakeDoc

  # _data/categories.yml subjects 중 여기서 쓰는 항목.
  CATEGORIES = {
    "subjects" => {
      "Math / Linear Algebra" => { "ko" => "선형대수학" },
      "Math / Set Theory" => { "ko" => "집합론" },
      "Math / Algebraic Structures" => { "ko" => "대수적 구조" },
      "Math / Homological Algebra" => { "ko" => "호몰로지 대수학" },
      "Math / Algebraic Topology" => { "ko" => "대수적 위상수학" },
      "Math / Manifolds" => { "ko" => "미분다양체" },
      "Math / Riemannian Geometry" => { "ko" => "리만기하학" },
      "Math / Scheme Theory" => { "ko" => "스킴" },
      "Math / Gromov-Witten Theory" => { "ko" => "그로모프-위튼 이론" },
      "Math / Mirror Symmetry" => { "ko" => "거울대칭" },
      "Misc / LLM Workshop" => { "ko" => "LLM 작업실" },
    },
  }.freeze

  # 링크 대상 글(축약). <ins> 줄은 fenced_theorem_blocks 가 그 글의 ::: 여는 줄에서 만드는 꼴이다.
  TARGETS = [
    Doc.new(url: "/ko/math/set_theory/zfc_axioms", title: "ZFC 공리계", content: [
      "## 역사적 배경",
      '<ins id="ex1">**예시 1 (러셀의 역설)**</ins> 집합 $\mathcal{S}$를',
      "## ZFC 공리계",
    ].join("\n")),
    Doc.new(url: "/ko/math/set_theory/axiom_of_choice", title: "선택공리",
            content: %(<ins id="thm4">**정리 4 (Zorn's lemma)**</ins> 본문)),
    Doc.new(url: "/ko/math/algebraic_structures/abelian_groups", title: "가환군", content: [
      '## 가환군 $\Hom_\Ab(G,H)$',
      "## 텐서곱",
    ].join("\n")),
    Doc.new(url: "/ko/math/manifolds/tangent_space", title: "접공간",
            content: '[^1]: $U$ 위에서만 정의된 함수에 대해서'),
    Doc.new(url: "/en/math/manifolds/tangent_space", title: "Tangent Space",
            content: "[^1]: Even for a function"),
    Doc.new(url: "/en/math/manifolds/differential_forms", title: "Differential Forms",
            content: '<ins id="def1">**Definition 1**</ins> body'),
    Doc.new(url: "/en/math/algebraic_structures/abelian_groups", title: "Abelian Groups",
            content: '<ins id="def2">**Definition 2**</ins> body'),
    Doc.new(url: "/en/math/homological_algebra/derived_categories", title: "Derived Categories",
            content: '<ins id="prop9">**Proposition 9**</ins> body'),
    Doc.new(url: "/en/math/linear_algebra/bilinear_form", title: "Bilinear Forms", content: "## Gram matrix"),
    Doc.new(url: "/en/math/mirror_symmetry/dubrovin_connection", title: "Dubrovin Connection",
            content: '<ins id="conj4">**Claim 4 (Mirror theorem, $D$-module form)**</ins> body'),
    Doc.new(url: "/ko/math/algebraic_topology/cohomology", title: "코호몰로지",
            content: '<ins id="cor10">**따름정리 10 (Künneth)**</ins> 본문'),
    Doc.new(url: "/ko/math/gromov-witten_theory/moduli_of_stable_maps", title: "안정사상들의 모듈라이 공간",
            content: '<ins id="def1">**정의 1**</ins> 본문'),
    Doc.new(url: "/ko/llm_workshop/link_normalizer", title: "내부 링크 표시명 자동 보정", content: ""),
    Doc.new(url: "/ko/math/gromov-witten_theory/perfect_obstruction_theory", title: "Perfect obstruction theory",
            content: "## 벡터다발의 zero locus"),
    Doc.new(url: "/ko/llm_workshop/pi_notifications_bark", title: "알림 스크립트와 Bark 서버",
            content: "## 블로그 PR 알림 크론"),
  ].freeze

  def setup
    site = PluginTest::FakeSite.new(PluginTest::FakePosts.new(TARGETS), {}, { "categories" => CATEGORIES })
    LN.maps = LN::Maps.new(site)
  end

  def teardown
    LN.tracker_io&.close unless LN.tracker_io&.closed?
    LN.maps = nil
    LN.tracker_io = nil
    LN.bucket_counts = nil
  end

  def norm(text, url, path = "src.md")
    LN.normalize(text, path, url)
  end

  def assert_rewrite(src_url, before, after, bucket)
    out, diffs = norm(before, src_url)
    assert_equal after, out
    assert_equal 1, diffs.size
    assert_equal bucket, diffs[0]["bucket"]
    diffs[0]
  end

  def assert_untouched(src_url, text)
    out, diffs = norm(text, src_url)
    assert_equal text, out
    assert_empty diffs
  end

  # ── 다른 글 참조 ──────────────────────────────────────────────────────────

  def test_cross_category_label_is_enriched
    # _posts/Math/Linear_Algebra/ko/2021-10-10-Basis.md L183
    d = assert_rewrite("/ko/math/linear_algebra/basis",
                       '[\[집합론\] §선택공리, ⁋정리 4](/ko/math/set_theory/axiom_of_choice#thm4){: data-lid="i5jpn" }를 필요로 하므로 이 카테고리에서는 다루지 않는다. ',
                       %([\\[집합론\\] §선택공리, ⁋정리 4 (Zorn's lemma)](/ko/math/set_theory/axiom_of_choice#thm4){: data-lid="i5jpn" }를 필요로 하므로 이 카테고리에서는 다루지 않는다. ),
                       "cosmetic/label-enrich")
    assert_equal({ "source" => "src.md", "url" => "/ko/math/set_theory/axiom_of_choice#thm4",
                   "original" => '\[집합론\] §선택공리, ⁋정리 4',
                   "canonical" => %(\\[집합론\\] §선택공리, ⁋정리 4 (Zorn's lemma)),
                   "bucket" => "cosmetic/label-enrich" }, d)
  end

  def test_same_category_bracket_is_dropped
    # _posts/Math/Algebraic_Structures/en/2026-03-11-Operations_of_Rings.md L59
    assert_rewrite("/en/math/algebraic_structures/operations_of_rings",
                   'in [\[Algebraic Structures\] §Abelian Groups, ⁋Definition 2](/en/math/algebraic_structures/abelian_groups#def2){: data-lid="qe9a0" }. However, ',
                   'in [§Abelian Groups, ⁋Definition 2](/en/math/algebraic_structures/abelian_groups#def2){: data-lid="qe9a0" }. However, ',
                   "cosmetic/same-cat-omit")
  end

  def test_stale_category_name_is_replaced
    # _posts/Math/Riemannian_Geometry/en/2022-12-16-Riemannian_Metric.md L26
    assert_rewrite("/en/math/riemannian_geometry/Riemannian_metric",
                   '[\[Differentiable Manifolds\] §Differential Forms, ⁋Definition 1](/en/math/manifolds/differential_forms#def1){: data-lid="wo700" }, we see that ',
                   '[\[Manifolds\] §Differential Forms, ⁋Definition 1](/en/math/manifolds/differential_forms#def1){: data-lid="wo700" }, we see that ',
                   "title-drift/category-renamed")
  end

  def test_missing_label_anchor_drops_tail_but_keeps_url
    # _posts/Math/Scheme_Theory/en/2026-09-03-Deformation_Theory.md L581
    assert_rewrite("/en/math/scheme_theory/deformation_theory",
                   '([\[Homological Algebra\] §Derived Categories, ⁋Proposition 10](/en/math/homological_algebra/derived_categories#prop10){: data-lid="bz5fv" }). We denote this by',
                   '([\[Homological Algebra\] §Derived Categories](/en/math/homological_algebra/derived_categories#prop10){: data-lid="bz5fv" }). We denote this by',
                   "anchor-dropped")
  end

  def test_explicit_box_label_replaces_author_text
    # 대상은 명시형 박스 `::: misc Claim 4 (Mirror theorem, $D$-module form) {#conj4}` 이다.
    # _posts/Math/Mirror_Symmetry/en/2026-05-24-Gauss_Manin_Connection.md L18
    assert_rewrite("/en/math/mirror_symmetry/gauss-manin_connection",
                   '[§Dubrovin Connection, ⁋Conjecture 4](/en/math/mirror_symmetry/dubrovin_connection#conj4){: data-lid="qcy8y" }. To this end, ',
                   '[§Dubrovin Connection, ⁋Claim 4 (Mirror theorem, $D$-module form)](/en/math/mirror_symmetry/dubrovin_connection#conj4){: data-lid="qcy8y" }. To this end, ',
                   "title-drift/label-renamed")
  end

  def test_h2_section_reference
    # _posts/Math/Algebraic_Structures/ko/2024-05-12-Operations_of_Modules.md L139 — 이미 정본이다.
    assert_untouched("/ko/math/algebraic_structures/operations_of_modules",
                     '[§가환군, §§텐서곱](/ko/math/algebraic_structures/abelian_groups#텐서곱){: data-lid="u9eaz" }의 내용들을 복구하게 되는데, 위의 isomorphism들은 해당 글에')
    # _posts/Math/Linear_Algebra/en/2026-06-28-Quadratic_Forms.md L46 — 대상 ## 제목의 대소문자를 따른다.
    assert_rewrite("/en/math/linear_algebra/quadratic_forms",
                   'in [§Bilinear Forms, §§Gram Matrix](/en/math/linear_algebra/bilinear_form#gram-matrix){: data-lid="tw4ac" }, ',
                   'in [§Bilinear Forms, §§Gram matrix](/en/math/linear_algebra/bilinear_form#gram-matrix){: data-lid="tw4ac" }, ',
                   "title-drift/label-renamed")
  end

  # ── 각주 ────────────────────────────────────────────────────────────────

  def test_footnote_tail_is_kept_when_footnote_exists
    # _posts/Math/Manifolds/ko/2022-06-19-Vector_Fields.md L63
    assert_untouched("/ko/math/manifolds/vector_fields",
                     '([§접공간, 각주 1](/ko/math/manifolds/tangent_space#fn:1){: data-lid="h3g4f" })')
  end

  def test_footnote_tail_is_stripped_when_footnote_is_gone
    assert_rewrite("/ko/math/manifolds/vector_fields",
                   "([§접공간, 각주 2](/ko/math/manifolds/tangent_space#fn:2))",
                   "([§접공간](/ko/math/manifolds/tangent_space#fn:2))",
                   "title-drift/footnote-stripped")
  end

  def test_pilcrow_before_footnote_tail_is_dropped
    # ⁋ 는 박스 라벨 표지라 각주 꼬리 앞의 ⁋ 만 떼고 꼬리는 남긴다(KO 판 `각주 1` 과 같은 꼴).
    # _posts/Math/Manifolds/en/2022-06-19-Vector_Fields.md L65
    assert_rewrite("/en/math/manifolds/vector_fields",
                   '([§Tangent Space, ⁋footnote 1](/en/math/manifolds/tangent_space#fn:1){: data-lid="h3g4f" })',
                   '([§Tangent Space, footnote 1](/en/math/manifolds/tangent_space#fn:1){: data-lid="h3g4f" })',
                   "cosmetic")
    assert_rewrite("/en/math/manifolds/vector_fields",
                   "([§Tangent Space, ⁋footnote 2](/en/math/manifolds/tangent_space#fn:2))",
                   "([§Tangent Space](/en/math/manifolds/tangent_space#fn:2))",
                   "title-drift/footnote-stripped")
  end

  # ── 같은 글 안 참조·과목홈·범위 밖 링크 ─────────────────────────────────────

  def test_in_document_label_is_enriched
    # _posts/Math/Set_Theory/ko/2021-08-07-ZFC_Axioms.md L65
    assert_rewrite("/ko/math/set_theory/zfc_axioms",
                   '다음 공리는 특히 [예시 1](#ex1){: data-lid="0o7xn" }을 방지해준다는 점에서 기억할 만하다.',
                   '다음 공리는 특히 [예시 1 (러셀의 역설)](#ex1){: data-lid="0o7xn" }을 방지해준다는 점에서 기억할 만하다.',
                   "cosmetic/label-enrich")
    # 다른 글의 같은 앵커는 보지 않는다.
    assert_untouched("/ko/math/set_theory/axiom_of_choice", "[예시 1](#ex1)")
  end

  def test_in_document_h2_reference_keeps_marker
    # _posts/Math/Gromov_Witten_Theory/ko/2026-09-18-Perfect_Obstruction_Theory.md L226
    assert_untouched("/ko/math/gromov-witten_theory/perfect_obstruction_theory",
                     '[§§벡터다발의 zero locus](#벡터다발의-zero-locus){: data-lid="kwjq5" }의 Kuranishi 그림과 같은 현상이다.')
    assert_rewrite("/ko/math/set_theory/zfc_axioms", "[§§역사](#역사적-배경)", "[§§역사적 배경](#역사적-배경)",
                   "title-drift/section-renamed")
  end

  def test_plain_text_link_to_in_document_heading_is_left_as_written
    # _posts/Misc/LLM_Workshop/2026-09-01-Pi_Notifications_Bark.md L29
    assert_untouched("/ko/llm_workshop/pi_notifications_bark",
                     "8월 28일에 사용자의 지시로 생긴 [PR 알림 크론](#블로그-pr-알림-크론)이 그 호출부였다.")
  end

  def test_category_landing_page
    # _posts/Math/Set_Theory/ko/2021-08-07-ZFC_Axioms.md L36
    assert_untouched("/ko/math/set_theory/zfc_axioms", '[집합론](/ko/set_theory) 카테고리의 글들은 공리적 집합론을 ')
    assert_rewrite("/en/math/set_theory/zfc_axioms", "[set theory](/en/set_theory)", "[Set Theory](/en/set_theory)",
                   "title-drift/section-renamed")
  end

  def test_plain_text_link_to_post_is_left_as_written
    # 표시 기호(\[…\]·§·⁋·§§)가 없는 링크 글자는 문장의 일부라 그대로 둔다.
    # _posts/Misc/LLM_Workshop/2026-07-03-Fenced_Theorem_Blocks.md L136
    assert_untouched("/ko/llm_workshop/fenced_theorem_blocks",
                     "[링크 정규화기](/ko/llm_workshop/link_normalizer)는")
  end

  def test_hyphenated_category_slug
    # 과목 슬러그에 `-` 가 든 그로모프-위튼 이론. 다른 과목에서 들어오는 링크는 괄호를 지키고,
    # 같은 과목 안에서는 뗀다.
    assert_equal "gromov-witten_theory", LN.category_slug_from_url("/ko/math/gromov-witten_theory/moduli_of_stable_maps")
    assert_untouched("/ko/math/scheme_theory/deformation_theory",
                     '[\[그로모프-위튼 이론\] §안정사상들의 모듈라이 공간, ⁋정의 1](/ko/math/gromov-witten_theory/moduli_of_stable_maps#def1)')
    assert_rewrite("/ko/math/gromov-witten_theory/gw_invariants",
                   '[\[그로모프-위튼 이론\] §안정사상들의 모듈라이 공간, ⁋정의 1](/ko/math/gromov-witten_theory/moduli_of_stable_maps#def1)',
                   "[§안정사상들의 모듈라이 공간, ⁋정의 1](/ko/math/gromov-witten_theory/moduli_of_stable_maps#def1)",
                   "cosmetic/same-cat-omit")
  end

  def test_log_shows_code_spans_as_written
    d = assert_rewrite("/ko/math/set_theory/zfc_axioms",
                       "[§코호몰로지, ⁋`따름정리 10`](/ko/math/algebraic_topology/cohomology#cor10)",
                       "[§코호몰로지, ⁋따름정리 10 (Künneth)](/ko/math/algebraic_topology/cohomology#cor10)",
                       "title-drift/label-renamed")
    assert_equal "§코호몰로지, ⁋`따름정리 10`", d["original"]
  end

  def test_links_outside_scope_are_ignored
    assert_untouched("/ko/math/set_theory/zfc_axioms",
                     "[Sage](https://www.sagemath.org/) [그림](/assets/images/x.svg) [없는 글](/ko/math/set_theory/nope)")
  end

  # ── 코드 마스킹 ─────────────────────────────────────────────────────────

  # _posts/Misc/LLM_Workshop/2026-05-28-Link_Normalizer.md L28-33 (L33 은 앞 두 문장만)
  WORKSHOP_CODE = [
    "```markdown",
    '([\[대수적 위상수학\] §코호몰로지, ⁋따름정리 10](/ko/math/algebraic_topology/cohomology#cor10))',
    "```",
    '{: data-filename="수학 글의 교차참조 · 형식 예시"}',
    "",
    '`\[카테고리\]`, `§글제목`, `⁋라벨` 세 부분으로 이루어진다. 같은 카테고리 안의 글이면 `\[카테고리\]`를 생략하고, 같은 글 안의 참조는 `[명제 4](#prop4)`처럼 짧아진다.',
  ].freeze

  def test_code_is_masked_but_live_link_is_rewritten
    live = '([\[대수적 위상수학\] §코호몰로지, ⁋따름정리 10](/ko/math/algebraic_topology/cohomology#cor10))'
    text = (WORKSHOP_CODE + ["", live]).join("\n")
    out, diffs = norm(text, "/ko/llm_workshop/link_normalizer")
    expected = (WORKSHOP_CODE +
                ["", '([\[대수적 위상수학\] §코호몰로지, ⁋따름정리 10 (Künneth)](/ko/math/algebraic_topology/cohomology#cor10))'])
    assert_equal expected.join("\n"), out
    assert_equal 1, diffs.size
  end

  def test_mask_code_round_trip
    text = ["~~~", "[a](#x)", "```", "~~~", "  ```ruby", "x", "  ```", "`[b](#y)` and `c`", "끝"].join("\n") + "\n"
    masked, stash = LN.mask_code(text)
    # 펜스 안 7줄(``` 는 ~~~ 를 닫지 못한다)과 인라인 코드 2개가 가려진다.
    assert_equal 9, stash.size
    refute_includes masked, "[a](#x)"
    refute_includes masked, "[b](#y)"
    assert masked.end_with?("끝\n")
    assert_equal text, LN.unmask_code(masked, stash)
  end

  # ── Maps ────────────────────────────────────────────────────────────────

  def test_maps_are_keyed_by_normalized_url
    m = LN.maps
    assert_equal "선택공리", m.title_by_url["/ko/math/set_theory/axiom_of_choice"]
    assert_equal "Claim 4 (Mirror theorem, $D$-module form)",
                 m.label_by_anchor["/en/math/mirror_symmetry/dubrovin_connection#conj4"]
    assert_equal "텐서곱", m.h2_by_anchor["/ko/math/algebraic_structures/abelian_groups#텐서곱"]
    assert m.footnote_anchors["/ko/math/manifolds/tangent_space#fn:1"]
    assert_equal "/ko/math/x/y", LN::Maps.normalize_url("/ko/math/x/y.html")
    assert_equal "/ko/math/x/y", LN::Maps.normalize_url("/ko/math/x/y/")
  end

  def test_category_names_from_subjects
    m = LN.maps
    # 슬러그 규칙은 hide_empty_subject_pages.rb 의 slug_for 와 같다(실제 permalink 의 과목 구간).
    assert_equal "Gromov-Witten Theory", m.category_by_lang["en"]["gromov-witten_theory"]
    assert_equal "그로모프-위튼 이론", m.category_by_lang["ko"]["gromov-witten_theory"]
    assert_equal "LLM 작업실", m.category_by_lang["ko"]["llm_workshop"]
    assert_equal "Set Theory", m.category_by_lang["en"]["set_theory"]
  end

  def test_header_ids
    m = LN.maps
    ids = ->(lines) { m.header_ids(lines.join("\n")).map(&:last) }
    assert_equal ["gram-matrix"], ids.(["## Gram matrix"])
    assert_equal ["극한의-보편성질"], ids.(["## 극한의 보편성질"])
    # 수식 안의 `_` 는 남는다. _posts/Math/Algebraic_Structures/ko/2024-07-04-Abelian_Groups.md L116
    assert_equal ["가환군-hom_abgh"], ids.(['## 가환군 $\Hom_\Ab(G,H)$'])
    # `--` 는 kramdown 이 대시로 바꾼 뒤 지운다.
    # _posts/Math/Algebraic_Varieties/ko/2026-03-25-Line_Bundles.md L247
    assert_equal ["divisor--line-bundle-correspondence"], ids.(["## Divisor -- Line Bundle correspondence"])
    # 같은 글에서 되풀이되는 id 는 단계와 상관없이 -1, -2 가 붙고, 코드펜스 안의 # 줄은 제목이 아니다.
    assert_equal %w[예시 예시-1 예시-2], ids.(["## 예시", "```sh", "# 예시", "```", "### 예시", "## 예시"])
    assert_equal "텐서곱", m.h2_by_anchor["/ko/math/algebraic_structures/abelian_groups#텐서곱"]
    assert_equal '가환군 $\Hom_\Ab(G,H)$', m.h2_by_anchor["/ko/math/algebraic_structures/abelian_groups#가환군-hom_abgh"]
  end

  def test_category_slug_from_url
    assert_equal "set_theory", LN.category_slug_from_url("/ko/math/set_theory/zfc_axioms")
    assert_equal "set_theory", LN.category_slug_from_url("/ko/set_theory")
    assert_equal "llm_workshop", LN.category_slug_from_url("/ko/llm_workshop/link_normalizer")
    assert_equal "mirror_symmetry", LN.category_slug_from_url("/en/math/mirror_symmetry/gauss-manin_connection")
    assert_equal "gromov-witten_theory", LN.category_slug_from_url("/en/gromov-witten_theory")
    assert_nil LN.category_slug_from_url("#ex1")
  end

  # ── Triage ──────────────────────────────────────────────────────────────

  def test_triage_buckets
    cases = [
      # link-overrides.log 에 실제로 찍힌 쌍
      ["예시 1", "예시 1 (러셀의 역설)", "cosmetic/label-enrich"],
      ['\[Algebraic Structures\] §Abelian Groups, ⁋Definition 2', "§Abelian Groups, ⁋Definition 2",
       "cosmetic/same-cat-omit"],
      ["§Series of a Group, ⁋Proposition 7", "§Series of Groups, ⁋Proposition 7", "title-drift/section-renamed"],
      ['\[Differentiable Manifolds\] §Differential Forms', '\[Manifolds\] §Differential Forms',
       "title-drift/category-renamed"],
      ["§차원, ⁋정의 2 직후", "§차원, ⁋정의 2", "title-drift/label-renamed"],
      # 플러그인 머리 주석의 예
      ["Proposition 6 (1)", "Proposition 6", "cosmetic/label-trim"],
      ["§접공간, 각주 2", "§접공간", "title-drift/footnote-stripped"],
      ["§접공간,  ⁋정의 1", "§접공간, ⁋정의 1", "cosmetic"],
      # 각주 꼬리 앞의 ⁋
      ["§Tangent Space, ⁋footnote 1", "§Tangent Space, footnote 1", "cosmetic"],
      ["§Tangent Space, ⁋footnote 2", "§Tangent Space", "title-drift/footnote-stripped"],
      ["§Tangent Space, ⁋Definition 3", "§Tangent Space", "anchor-dropped"],
    ]
    cases.each do |original, canonical, bucket|
      assert_equal bucket, LN::Triage.classify(original, canonical), original
    end
  end

  # ── Jekyll 훅 연동 ───────────────────────────────────────────────────────

  def with_env(value)
    old = ENV["JEKYLL_ENV"]
    ENV["JEKYLL_ENV"] = value
    yield
  ensure
    ENV["JEKYLL_ENV"] = old
  end

  # ::: 원문을 넣는다. fenced_theorem_blocks 의 :site, :pre_render 훅(priority high)이 먼저
  # <ins> 로 바꿔 놓아야 정규화기의 Maps 가 라벨을 읽는다. 첫 박스는 여는 줄과 첫 줄만 떠 왔다.
  # _posts/Math/Set_Theory/ko/2021-08-07-ZFC_Axioms.md L25-26, L32, L65
  # _posts/Math/Set_Theory/ko/2021-08-23-Axiom_of_Choice.md L74 `::: 정리 4 (Zorn's lemma)` (본문은 줄임)
  # _posts/Math/Linear_Algebra/ko/2021-10-10-Basis.md L183
  def hook_site(dir)
    posts = [
      Doc.new(url: "/ko/math/set_theory/zfc_axioms", title: "ZFC 공리계",
              relative_path: "_posts/Math/Set_Theory/ko/2021-08-07-ZFC_Axioms.md", content: [
                "::: 예시 1 (러셀의 역설)",
                '집합 $\mathcal{S}$를 $x\not\in x$를 만족하는 모든 $x$들의 모임으로 정의하자. 그럼 $\mathcal{S}$는 자기 자신의 원소이거나, 자기 자신의 원소가 아니다.',
                ":::",
                "",
                '다음 공리는 특히 [예시 1](#ex1){: data-lid="0o7xn" }을 방지해준다는 점에서 기억할 만하다.',
              ].join("\n")),
      Doc.new(url: "/ko/math/set_theory/axiom_of_choice", title: "선택공리",
              content: "::: 정리 4 (Zorn's lemma)\n본문\n:::"),
      Doc.new(url: "/ko/math/linear_algebra/basis", title: "벡터공간의 기저",
              relative_path: "_posts/Math/Linear_Algebra/ko/2021-10-10-Basis.md",
              content: '[\[집합론\] §선택공리, ⁋정리 4](/ko/math/set_theory/axiom_of_choice#thm4){: data-lid="i5jpn" }를 필요로 하므로'),
    ]
    PluginTest::FakeSite.new(PluginTest::FakePosts.new(posts), {}, { "categories" => CATEGORIES }, dir)
  end

  def run_hooks(site, extra_docs = [])
    Jekyll::Hooks.trigger(:site, :pre_render, site, {})
    (site.posts.docs + extra_docs).each { |d| Jekyll::Hooks.trigger(:documents, :pre_render, d, {}) }
    Jekyll::Hooks.trigger(:site, :post_write, site)
  end

  def test_production_hooks_rewrite_posts_and_write_tracker_log
    Dir.mktmpdir do |dir|
      site = hook_site(dir)
      page = Doc.new(url: "/search/", content: "[예시 1](#ex1)")
      with_env("production") { run_hooks(site, [page]) }

      zfc, _choice, basis = site.posts.docs
      assert_includes zfc.content, '[예시 1 (러셀의 역설)](#ex1){: data-lid="0o7xn" }'
      assert_equal %([\\[집합론\\] §선택공리, ⁋정리 4 (Zorn's lemma)](/ko/math/set_theory/axiom_of_choice#thm4){: data-lid="i5jpn" }를 필요로 하므로),
                   basis.content
      assert_equal "[예시 1](#ex1)", page.content

      log = File.read(File.join(dir, "scripts/audit/link-overrides.log")).split("\n")
      assert_equal [
        '{"source":"_posts/Math/Set_Theory/ko/2021-08-07-ZFC_Axioms.md","url":"#ex1","original":"예시 1",' \
        '"canonical":"예시 1 (러셀의 역설)","bucket":"cosmetic/label-enrich"}',
        '{"source":"_posts/Math/Linear_Algebra/ko/2021-10-10-Basis.md","url":"/ko/math/set_theory/axiom_of_choice#thm4",' \
        '"original":"\\\\[집합론\\\\] §선택공리, ⁋정리 4","canonical":"\\\\[집합론\\\\] §선택공리, ⁋정리 4 (Zorn\'s lemma)",' \
        '"bucket":"cosmetic/label-enrich"}',
        # 대시보드 link_norm 워커가 이 마지막 줄을 읽는다(scripts/audit/link_normalizer_run.sh).
        '{"summary":true,"total":2,"cosmetic":0,"cosmetic/label-enrich":2,"cosmetic/label-trim":0,' \
        '"cosmetic/same-cat-omit":0,"title-drift":0,"title-drift/section-renamed":0,' \
        '"title-drift/category-renamed":0,"title-drift/label-renamed":0,"title-drift/footnote-stripped":0,' \
        '"anchor-dropped":0}',
      ], log
      assert_nil LN.tracker_io
    end
  end

  def test_hooks_do_nothing_outside_production
    Dir.mktmpdir do |dir|
      site = hook_site(dir)
      basis_before = site.posts.docs[2].content
      with_env("development") { run_hooks(site) }

      assert_same basis_before, site.posts.docs[2].content
      refute File.exist?(File.join(dir, "scripts/audit/link-overrides.log"))
    end
  end
end
