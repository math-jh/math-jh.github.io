# frozen_string_literal: true

# _plugins/fenced_theorem_blocks.rb 회귀 테스트.
#
# 출처 주석(경로·줄 번호)이 붙은 입력은 실제 글에서 그대로 떠 온 줄이고, 출처 주석이 없는
# 짧은 입력은 한 갈래(인용 첫 줄, 빈 본문, 펜스 길이 등)만 짚으려고 만든 것이다. 글이
# 나중에 바뀌어도 여기 사본은 그대로 두므로, 테스트가 깨지면 원인은 플러그인 쪽이다.
# 기대값은 손으로 적은 리터럴이며 플러그인을 불러 만들지 않는다.

require "open3"
require "rbconfig"
require_relative "test_helper"

class FencedTheoremBlocksTest < Minitest::Test
  F = FencedTheoremBlocks
  OPEN = %(<details class="proof" open markdown="1">)

  def setup
    PluginTest.reset_log
    F::CONVERT_MEMO.clear
  end

  def teardown
    F::CONVERT_MEMO.clear
  end

  def convert_lines(lines)
    F.convert(lines.join("\n"))
  end

  # ── 유도형 박스 ──────────────────────────────────────────────────────────

  # _posts/Math/Calculus/ko/2026-06-22-Series.md L20-22
  SERIES_DEF1 = [
    '::: 정의 1',
    '수열 $(a_n)$의 *부분합<sub>partial sum</sub>* $s_N=\sum_{n=1}^N a_n$이 이루는 수열 $(s_N)$이 $S$로 수렴하면 *무한급수<sub>infinite series</sub>* $\sum a_n$이 $S$로 *수렴<sub>converge</sub>*한다고 하고 $\sum a_n=S$로 적는다. $(s_N)$이 발산하면 급수가 *발산<sub>diverge</sub>*한다고 한다.',
    ':::',
  ].freeze

  def test_derived_label_joins_first_body_line
    expected = [
      '<div class="definition" markdown="1">',
      '',
      '<ins id="def1">**정의 1**</ins> ' + SERIES_DEF1[1],
      '',
      '</div>',
    ]
    assert_equal expected.join("\n"), convert_lines(SERIES_DEF1)
  end

  # _posts/Math/Set_Theory/ko/2021-08-07-ZFC_Axioms.md L25-32
  ZFC_EX1 = [
    '::: 예시 1 (러셀의 역설)',
    '집합 $\mathcal{S}$를 $x\not\in x$를 만족하는 모든 $x$들의 모임으로 정의하자. 그럼 $\mathcal{S}$는 자기 자신의 원소이거나, 자기 자신의 원소가 아니다.',
    '',
    '- $\mathcal{S}$가 자기 자신의 원소라 가정하자. 그럼 $\mathcal{S}$의 정의 ($x\not\in x$)를 $\mathcal{S}$도 만족해야 하므로, $\mathcal{S}\not\in\mathcal{S}$이다. 이는 $\mathcal{S}$가 자기 자신의 원소라는 가정에 모순이므로, $\mathcal{S}$는 자기 자신의 원소가 될 수 없다.',
    '- 그러므로 $\mathcal{S}$는 자기 자신의 원소가 아니어야 한다. 즉 $\mathcal{S}\not\in\mathcal{S}$여야 한다. 그런데 이 또한 모순이다. $\mathcal{S}$는 $x\not\in x$를 만족하는 모든 원소들의 모임이므로, 이를 만족하는 $\mathcal{S}$도 $\mathcal{S}$에 속해있어야 하기 때문이다.',
    '',
    '따라서, $\mathcal{S}$가 자기 자신의 원소이든 아니든, 어떤 경우에도 모순이 생기게 된다. 이를 *러셀의 역설*이라 부른다.',
    ':::',
  ].freeze

  def test_named_label_keeps_inner_lines_verbatim
    expected = [
      '<div class="example" markdown="1">',
      '',
      '<ins id="ex1">**예시 1 (러셀의 역설)**</ins> ' + ZFC_EX1[1],
      *ZFC_EX1[2..6],
      '',
      '</div>',
    ]
    assert_equal expected.join("\n"), convert_lines(ZFC_EX1)
  end

  # _posts/Math/Algebraic_Structures/en/2026-03-11-Isomorphism_Theorems.md L75-77
  ISO_THM5 = [
    '::: Theorem 5 (The second isomorphism theorem)',
    'Let a group $G$, a subgroup $K$, and a normal subgroup $N$ be given. Then $K/(N\cap K)\cong NK/N$ holds.',
    ':::',
  ].freeze

  def test_english_kind_maps_to_same_class_and_prefix
    expected = [
      '<div class="proposition" markdown="1">',
      '',
      '<ins id="thm5">**Theorem 5 (The second isomorphism theorem)**</ins> ' + ISO_THM5[1],
      '',
      '</div>',
    ]
    assert_equal expected.join("\n"), convert_lines(ISO_THM5)
  end

  # 첫 줄이 리스트면 라벨 문단과 떼어 놓는다(kramdown 은 문단을 리스트로 끊지 못한다).
  # _posts/Math/Set_Theory/en/2026-03-06-Retraction_and_Section.md L111-116
  RETRACTION_PROP4 = [
    '::: Proposition 4',
    '1. Let $A,B,C$ be sets, and consider a surjection $g:A\rightarrow B$ and a function $f:A\rightarrow C$. Then the existence of $h:B\rightarrow C$ satisfying $f=h\circ g$ is equivalent to $(g(x)=g(y))\implies(f(x)=f(y))$ holding.  ',
    '   If these conditions are satisfied, then $h$ satisfying $f=h\circ g$ is uniquely determined by $f$, and if $s$ is a section of $g$, then $h=f\circ s$. ',
    '2. Let $A,B,C$ be sets, and consider an injection $g:A\rightarrow B$ and a function $f:C\rightarrow B$. Then the existence of a function $h:C\rightarrow A$ such that $f=g\circ h$ is equivalent to $f(C)\subseteq g(A)$.  ',
    '   If these conditions are satisfied, then $h$ is uniquely determined by $f$, and if $r$ is a retraction of $g$, then $h=r\circ f$.',
    ':::',
  ].freeze

  def test_numbered_list_first_line_is_split_from_label
    expected = [
      '<div class="proposition" markdown="1">',
      '',
      '<ins id="prop4">**Proposition 4**</ins>',
      '',
      *RETRACTION_PROP4[1..4],
      '',
      '</div>',
    ]
    assert_equal expected.join("\n"), convert_lines(RETRACTION_PROP4)
  end

  # 블록 머리 다섯 줄만 떠 오고 닫는 펜스를 붙였다. 공백뿐인 줄('    ', '  ')이 섞여 있다.
  # _posts/Math/Calculus/ko/2026-06-22-Series.md L26-31
  SERIES_EX2_HEAD = [
    '::: 예시 2',
    '- *기하급수* $\sum r^n$은 부분합',
    '    ',
    '    $$s_N=\sum_{n=0}^N r^n=\frac{1-r^{N+1}}{1-r} \qquad (r \neq 1)$$',
    '  ',
    '    으로 정의되는 무한급수로, 위의 식은 $(1-r)s_N=(1-r)(1+r+\cdots+r^N)=1-r^{N+1}$을 통해 확인할 수 있다. 만일 $\lvert r\rvert<1$이면 $r^{N+1} \rightarrow 0$이므로 이 무한합이 $1/(1-r)$로 수렴하는 것을 안다. 만일 $\lvert r\rvert \geq 1$이면 이 수열이 위로 유계가 아니거나 진동하므로 발산한다는 것을 증명할 수 있다. ',
  ].freeze

  def test_bullet_list_first_line_is_split_from_label
    expected = [
      '<div class="example" markdown="1">',
      '',
      '<ins id="ex2">**예시 2**</ins>',
      '',
      *SERIES_EX2_HEAD[1..5],
      '',
      '</div>',
    ]
    assert_equal expected.join("\n"), convert_lines(SERIES_EX2_HEAD + [':::'])
  end

  def test_blockquote_first_line_is_split_from_label
    src = ['::: 참고 3', '> 인용으로 시작하는 본문', ':::']
    expected = [
      '<div class="remark" markdown="1">',
      '',
      '<ins id="rmk3">**참고 3**</ins>',
      '',
      '> 인용으로 시작하는 본문',
      '',
      '</div>',
    ]
    assert_equal expected.join("\n"), convert_lines(src)
  end

  def test_blank_edges_are_stripped_and_empty_body_leaves_trailing_space
    padded = ['::: 보조정리 7', '', '본문', '   ', ':::']
    assert_equal [
      '<div class="proposition" markdown="1">', '', '<ins id="lem7">**보조정리 7**</ins> 본문', '', '</div>',
    ].join("\n"), convert_lines(padded)

    empty = ['::: Corollary 8', ':::']
    assert_equal [
      '<div class="proposition" markdown="1">', '', '<ins id="cor8">**Corollary 8**</ins> ', '', '</div>',
    ].join("\n"), convert_lines(empty)
  end

  # ── 명시형 박스 ──────────────────────────────────────────────────────────

  # _posts/Math/Set_Theory/ko/2021-09-04-Cardinals.md L26-33
  CARDINALS_EXPLICIT = [
    '::: misc The Axiom of Choice. {#axiom-choice}',
    '임의의 집합은 choice function을 갖는다.',
    ':::',
    '',
    '',
    '::: proposition 정리 (Zermelo) {#thm-2}',
    '임의의 집합 $A$에 well-order를 줄 수 있다.',
    ':::',
  ].freeze

  def test_explicit_form_takes_label_and_id_verbatim
    expected = [
      '<div class="misc" markdown="1">',
      '',
      '<ins id="axiom-choice">**The Axiom of Choice.**</ins> 임의의 집합은 choice function을 갖는다.',
      '',
      '</div>',
      '',
      '',
      '<div class="proposition" markdown="1">',
      '',
      '<ins id="thm-2">**정리 (Zermelo)**</ins> 임의의 집합 $A$에 well-order를 줄 수 있다.',
      '',
      '</div>',
    ]
    assert_equal expected.join("\n"), convert_lines(CARDINALS_EXPLICIT)
  end

  # 라벨에 수식($'$), 본문에 공백 한 칸짜리 줄·인용·Liquid 태그가 있다.
  # _posts/Math/Set_Theory/ko/2021-08-15-Sum_of_Sets.md L115-123
  SUM_OF_SETS_DEF6 = [
    "::: definition 정의 6$'$ {#def6-1}",
    '주어진 집합들의 family $(A_i)$의 *합*은 다음과 같은 조건',
    ' ',
    '> 임의의 집합 $B$와 $f_i:A_i\rightarrow B$가 주어질 때마다, 유일한 함수 $f:\sum A_i\rightarrow B$가 존재하여 $f_i=f\circ\iota_i$가 성립한다.',
    '',
    '{% diagram Math/Set_Theory/Sum_of_Sets-1.svg width="13.60em" alt="universal_property_of_sum" %}',
    '',
    '을 만족하는 집합 $\sum A_i$와 $\iota_i:A_i\rightarrow \sum A_i$들의 모임이다.',
    ':::',
  ].freeze

  def test_explicit_form_with_math_in_label
    expected = [
      '<div class="definition" markdown="1">',
      '',
      %(<ins id="def6-1">**정의 6$'$**</ins> ) + SUM_OF_SETS_DEF6[1],
      *SUM_OF_SETS_DEF6[2..7],
      '',
      '</div>',
    ]
    assert_equal expected.join("\n"), convert_lines(SUM_OF_SETS_DEF6)
  end

  def test_explicit_form_is_checked_before_derived_form
    # 유도형으로도 읽히는 라벨이지만 명시형이 이긴다 — id 를 유도하지 않는다.
    src = ['::: proposition 명제 5 {#prop-def3}', '본문', ':::']
    assert_includes convert_lines(src), '<ins id="prop-def3">**명제 5**</ins> 본문'
  end

  # ── 증명 ────────────────────────────────────────────────────────────────

  # 박스 닫는 ::: 와 ::: Proof 사이에 빈 줄이 없다.
  # _posts/Math/Algebraic_Structures/en/2026-03-11-Direct_Products.md L47-52
  DIRECT_PRODUCTS_COR2 = [
    '::: Corollary 2',
    'For a family $(G_i)$ of groups, the product of this family is uniquely determined up to a unique isomorphism. ',
    ':::',
    '::: Proof',
    'A terminal object in any category is uniquely determined up to a unique isomorphism.',
    ':::',
  ].freeze

  def test_attached_proof_follows_box_without_blank_line
    expected = [
      '<div class="proposition" markdown="1">',
      '',
      '<ins id="cor2">**Corollary 2**</ins> ' + DIRECT_PRODUCTS_COR2[1],
      '',
      '</div>',
      OPEN,
      '<summary><span class="thm-tag">Proof</span></summary>',
      '',
      DIRECT_PRODUCTS_COR2[4],
      '',
      '</details>',
    ]
    assert_equal expected.join("\n"), convert_lines(DIRECT_PRODUCTS_COR2)
  end

  # _posts/Math/Set_Theory/ko/2022-11-25-Property_of_Products.md L56-58
  PRODUCTS_PROOF = [
    '::: 증명',
    '$(J_k)_{k\in K}$이 분할이므로, $f_k:J_k\rightarrow \bigcup_{i\in I} A_i$는 쌍마다 서로소인 정의역을 갖는 함수들의 family이고, 따라서 [§집합의 합, ⁋명제 2](/ko/math/set_theory/sum_of_sets#prop2){: data-lid="dcwv6" }를 적용하면 전단사함수를 얻는다.',
    ':::',
  ].freeze

  def test_attached_proof_ko
    expected = [
      OPEN,
      '<summary><span class="thm-tag">증명</span></summary>',
      '',
      PRODUCTS_PROOF[1],
      '',
      '</details>',
    ]
    assert_equal expected.join("\n"), convert_lines(PRODUCTS_PROOF)
  end

  # 두 단독형 증명 모두 여는 줄과 첫 줄만 떠 오고 닫는 펜스를 붙였다.
  # _posts/Math/Set_Theory/ko/2022-11-25-Property_of_Products.md L62-63
  # _posts/Math/Set_Theory/en/2026-03-06-Retraction_and_Section.md L128-129
  def test_standalone_proof_builds_summary_from_target
    ko = ['::: 증명 (명제 3)', '표기법 상의 깔끔함을 위해 일괄적으로', ':::']
    assert_equal [
      '<details class="proof--alone" open markdown="1">',
      '<summary><span class="thm-tag">명제 3의 증명</span></summary>',
      '',
      '표기법 상의 깔끔함을 위해 일괄적으로',
      '',
      '</details>',
    ].join("\n"), convert_lines(ko)

    # 증명 본문은 리스트로 시작해도 따로 떼지 않는다(summary 뒤 빈 줄이 이미 있다).
    en = ['::: Proof (Proposition 4)', '1. First, suppose $f=h\circ g$. If $g(x)=g(y)$, then  ', ':::']
    assert_equal [
      '<details class="proof--alone" open markdown="1">',
      '<summary><span class="thm-tag">Proof of Proposition 4</span></summary>',
      '',
      '1. First, suppose $f=h\circ g$. If $g(x)=g(y)$, then  ',
      '',
      '</details>',
    ].join("\n"), convert_lines(en)
  end

  def test_production_build_emits_collapsed_proof
    script = <<~RUBY
      # encoding: utf-8
      require "jekyll"
      require #{PluginTest.plugin('fenced_theorem_blocks.rb').inspect}
      print FencedTheoremBlocks.convert("::: 증명\\n본문\\n:::")
    RUBY
    out, status = Open3.capture2({ "JEKYLL_ENV" => "production" }, RbConfig.ruby, "-e", script)
    assert status.success?, "하위 프로세스 실패"
    assert_equal [
      '<details class="proof" markdown="1">',
      '<summary><span class="thm-tag">증명</span></summary>',
      '',
      '본문',
      '',
      '</details>',
    ].join("\n"), out.force_encoding("UTF-8")
  end

  # ── 펜스·raw 구간과 인식 실패 ─────────────────────────────────────────────

  # 코드펜스 안의 ::: 는 건드리지 않는다. 바뀐 게 없으면 입력 객체를 그대로 돌려준다.
  # _posts/Misc/LLM_Workshop/2026-07-03-Fenced_Theorem_Blocks.md L100-110
  WORKSHOP_FENCE = [
    '이에 대응하는 펜스 문법은 라벨만으로 이 구분을 유도한다. 바로 앞 박스에 붙는 증명은 `::: 증명`만 적고, 단독형은 `::: 증명 (정리 4)`로 대상을 적으면 파서가 `proof--alone` 클래스와 `<summary>정리 4의 증명</summary>`으로 펼친다. 영어 글은 `::: Proof`와 `::: Proof (Theorem 4)`다.',
    '',
    '```markdown',
    '::: 증명',
    '본문…',
    ':::',
    '',
    '::: 증명 (정리 4)',
    '본문…',
    ':::',
    '```',
  ].freeze

  def test_code_fence_hides_fenced_divs_and_returns_same_object
    src = WORKSHOP_FENCE.join("\n") + "\n"
    assert_same src, F.convert(src)
  end

  def test_fence_kinds_lengths_and_indent
    src = [
      '````markdown',
      '```',
      '::: 정의 1',
      '```',
      ':::',
      '````',
      '   ~~~',
      '::: 정의 2',
      '```',
      ':::',
      '~~~',
      '{% raw %}',
      '::: 정의 3',
      ':::',
      '{% endraw %}',
    ].join("\n")
    # 짧은 ``` 는 ```` 를 닫지 못하고, ``` 는 ~~~ 를 닫지 못하고, 3칸 들여쓴 ~~~ 도 펜스다.
    assert_same src, F.convert(src)
  end

  def test_code_fence_inside_box_does_not_close_box
    src = ['::: 예시 4', '설명', '```text', ':::', '```', ':::', '뒤 문단'].join("\n")
    expected = [
      '<div class="example" markdown="1">',
      '',
      '<ins id="ex4">**예시 4**</ins> 설명',
      '```text',
      ':::',
      '```',
      '',
      '</div>',
      '뒤 문단',
    ].join("\n")
    assert_equal expected, F.convert(src)
  end

  def test_trailing_newline_is_preserved
    assert_equal "<div class=\"definition\" markdown=\"1\">\n\n<ins id=\"def1\">**정의 1**</ins> 본문\n\n</div>\n",
                 F.convert("::: 정의 1\n본문\n:::\n")
  end

  def test_crlf_source_converts_like_lf
    assert_equal F.convert("::: 정의 1\n본문\n:::\n뒤 문단\n"),
                 F.convert("::: 정의 1\r\n본문\r\n:::\r\n뒤 문단\r\n")
  end

  def test_unrecognized_label_is_left_verbatim_with_warning
    src = "::: 주의 3\n본문\n:::"
    assert_same src, F.convert(src)
    assert_match(/unrecognized ::: label .* "주의 3"/, PluginTest::LOG.string)
  end

  def test_unterminated_block_is_left_verbatim_with_warning
    src = ['::: 정의 1', '앞 박스', ':::', '', '::: 정리 2', '닫히지 않은 본문'].join("\n")
    expected = [
      '<div class="definition" markdown="1">',
      '',
      '<ins id="def1">**정의 1**</ins> 앞 박스',
      '',
      '</div>',
      '',
      '::: 정리 2',
      '닫히지 않은 본문',
    ].join("\n")
    assert_equal expected, F.convert(src)
    assert_match(/unterminated ::: block .* "::: 정리 2"/, PluginTest::LOG.string)
  end

  # ── 어휘 상수와 site.data 파생 뷰 ─────────────────────────────────────────

  def test_kind_map_key_order_and_targets
    # 키 순서가 site.data.theorem_kinds 의 JSON 바이트가 된다: 한글 7개 → 영어 7개.
    assert_equal %w[정의 명제 정리 보조정리 따름정리 예시 참고
                    Definition Proposition Theorem Lemma Corollary Example Remark], F::KIND_MAP.keys
    assert_equal ["proposition", "lem"], F::KIND_MAP["보조정리"]
    assert_equal ["remark", "rmk"], F::KIND_MAP["Remark"]
  end

  def test_post_read_hook_exports_theorem_kinds
    site = PluginTest::FakeSite.new(PluginTest::FakePosts.new([]), {}, {})
    Jekyll::Hooks.trigger(:site, :post_read, site)
    kinds = site.data["theorem_kinds"]

    assert_equal %w[labels boxes collapsibles prefixes], kinds.keys
    labels = kinds["labels"]
    assert_equal F::KIND_MAP.keys.sort, labels.sort
    # 정규식 alternation 용이라 긴 것이 앞서고, 길이가 같으면 KIND_MAP 순서를 지킨다
    # (모든 페이지 머리에 실리는 바이트다).
    assert_equal %w[Proposition Definition Corollary Theorem Example Remark Lemma
                    보조정리 따름정리 정의 명제 정리 예시 참고], labels
    assert_equal %w[definition proposition example remark misc], kinds["boxes"]
    assert_equal %w[proof proof--alone details], kinds["collapsibles"]
    assert_equal '{"정의":"def","명제":"prop","정리":"thm","보조정리":"lem","따름정리":"cor","예시":"ex","참고":"rmk",' \
                 '"Definition":"def","Proposition":"prop","Theorem":"thm","Lemma":"lem","Corollary":"cor",' \
                 '"Example":"ex","Remark":"rmk"}', JSON.generate(kinds["prefixes"])
  end

  # ── serve 메모와 :site, :pre_render 훅 ────────────────────────────────────

  def test_convert_memoized_reuses_output_per_path
    src = SERIES_DEF1.join("\n")
    first = F.convert_memoized("a.md", src)
    again = F.convert_memoized("a.md", src.dup)
    assert_equal first, again
    refute_same first, again
    refute again.frozen?, "메모의 출력은 dup 해서 돌려준다"

    plain = +"박스 없는 글"
    assert_same plain, F.convert_memoized("b.md", plain)
    assert_equal :same, F::CONVERT_MEMO["b.md"][1]

    F.convert_memoized("a.md", ISO_THM5.join("\n"))
    assert_equal ISO_THM5.join("\n"), F::CONVERT_MEMO["a.md"][0], "경로마다 마지막 한 쌍만 남는다"
  end

  def pre_render_site(serving:)
    docs = [
      PluginTest::FakeDoc.new(url: "/ko/math/calculus/series", content: SERIES_DEF1.join("\n")),
      PluginTest::FakeDoc.new(url: "/ko/math/x/plain", content: +"박스 없는 글"),
      PluginTest::FakeDoc.new(url: "/ko/math/x/nil", content: nil),
    ]
    site = PluginTest::FakeSite.new(PluginTest::FakePosts.new(docs), { "serving" => serving }, {})
    [site, docs]
  end

  def test_pre_render_hook_replaces_content_of_posts
    [false, true].each do |serving|
      F::CONVERT_MEMO.clear
      site, docs = pre_render_site(serving: serving)
      plain_before = docs[1].content
      Jekyll::Hooks.trigger(:site, :pre_render, site, {})

      assert_match(/\A<div class="definition" markdown="1">\n\n<ins id="def1">/, docs[0].content)
      assert_same plain_before, docs[1].content
      assert_nil docs[2].content
      assert_equal(serving ? 2 : 0, F::CONVERT_MEMO.size, "serving=#{serving}")
    end
  end
end
