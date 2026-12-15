# frozen_string_literal: true

# _plugins/theme_css.rb 회귀 테스트.
#
# 갈래별 동작은 짧은 CSS 로 하나씩 보고, 마지막에 실제 컴파일 결과(main.css·main_dark.css)
# 에서 떠 온 규칙 묶음 전체를 병합해 출력 바이트를 통째로 고정한다.

require_relative "test_helper"

class ThemeCssTest < Minitest::Test
  T = ThemeCss
  L = ":where(html:not([data-theme=dark]))"
  D = ":where(html[data-theme=dark])"

  def setup
    T.instance_variable_set(:@cached, nil)
  end

  def teardown
    T.instance_variable_set(:@cached, nil)
  end

  def merged(light, dark)
    T.merge(light, dark)[0]
  end

  def vars(light_values, dark_values)
    l = light_values.each_with_index.map { |v, i| "--tv-#{i + 1}:#{v}" }.join(";")
    d = dark_values.each_with_index.map { |v, i| "--tv-#{i + 1}:#{v}" }.join(";")
    ":root{#{l}}:root[data-theme=dark]{#{d}}"
  end

  # ── 값만 다른 선언 → var() ────────────────────────────────────────────────

  def test_identical_sheets_pass_through
    css, stats = T.merge("a{color:red}", "a{color:red}")
    assert_equal "a{color:red}", css
    assert_equal Encoding::UTF_8, css.encoding
    assert_equal "var 0개(선언 0곳) · 두 벌 0개 · 한쪽 전용 0개 · 24B → 12B", stats
  end

  def test_value_pairs_become_numbered_vars_and_are_reused
    css, stats = T.merge("a{color:#111;margin:0}b{color:#111}c{background:#222}",
                         "a{color:#eee;margin:0}b{color:#eee}c{background:#ddd}")
    assert_equal vars(%w[#111 #222], %w[#eee #ddd]) +
                 "a{color:var(--tv-1);margin:0}b{color:var(--tv-1)}c{background:var(--tv-2)}", css
    assert_match(/\Avar 2개\(선언 3곳\) · 두 벌 0개 · 한쪽 전용 0개 · /, stats)
  end

  def test_var_block_goes_after_leading_statements
    assert_equal %(@charset "UTF-8";) + vars(%w[#111], %w[#eee]) + "a{color:var(--tv-1)}",
                 merged(%(@charset "UTF-8";a{color:#111}), %(@charset "UTF-8";a{color:#eee}))
  end

  def test_important_is_kept_outside_var
    assert_equal vars(%w[#111], %w[#eee]) + "a{color:var(--tv-1) !important}",
                 merged("a{color:#111 !important}", "a{color:#eee !important}")
  end

  def test_nested_at_rules_and_keyframes_take_vars
    assert_equal vars(%w[#111], %w[#eee]) + "@media print{a{color:var(--tv-1)}}",
                 merged("@media print{a{color:#111}}", "@media print{a{color:#eee}}")
    assert_equal vars(%w[.1], %w[.2]) + "@keyframes k{0%{opacity:var(--tv-1)}100%{opacity:1}}",
                 merged("@keyframes k{0%{opacity:.1}100%{opacity:1}}", "@keyframes k{0%{opacity:.2}100%{opacity:1}}")
  end

  def test_parser_respects_strings_comments_and_parens
    same = %(a::after{content:"};{ →"}/* } { */b{background:url(data:image/svg+xml;base64,AA==)}) +
           %(c::before{content:'\\'}'}@font-face{font-family:x;src:url(x.woff2)})
    assert_equal same, merged(same, same)
    assert_equal vars(['url(data:a;b)'], ['url(data:c;d)']) + %(a{content:"x;y";background:var(--tv-1)}),
                 merged(%(a{content:"x;y";background:url(data:a;b)}), %(a{content:"x;y";background:url(data:c;d)}))
  end

  # ── var 로 못 바꾸는 규칙 → 라이트판·다크판 두 벌 ─────────────────────────────

  def test_rules_that_cannot_take_vars_are_forked
    {
      "!important 가 한쪽에만" => ["a{color:#111 !important}", "a{color:#eee}"],
      "CSS 전역 키워드" => ["a{color:inherit}", "a{color:#eee}"],
      "선언 수가 다름" => ["a{color:#111}", "a{color:#eee;border:0}"],
      "같은 속성이 둘(폴백)" => ["a{color:#111;color:#222}", "a{color:#eee;color:#ddd}"],
    }.each do |why, (light, dark)|
      css, stats = T.merge(light, dark)
      assert_equal "#{L} #{light}#{D} #{dark}", css, why
      assert_match(/ · 두 벌 1개 · /, stats, why)
    end
  end

  def test_fork_scopes_html_and_root_in_place
    light = "html,:root .x,:is(p,q) a,html-foo{color:#111;color:#222}"
    dark  = "html,:root .x,:is(p,q) a,html-foo{color:#eee;color:#ddd}"
    assert_equal "html:where(:not([data-theme=dark])),:root:where(:not([data-theme=dark])) .x," \
                 "#{L} :is(p,q) a,#{L} html-foo{color:#111;color:#222}" \
                 "html:where([data-theme=dark]),:root:where([data-theme=dark]) .x," \
                 "#{D} :is(p,q) a,#{D} html-foo{color:#eee;color:#ddd}", merged(light, dark)
  end

  def test_one_sided_tail_rules_are_scoped_to_their_theme
    css, stats = T.merge("a{x:1}", "a{x:1}b{y:2}@media (min-width:1px){c{z:3}}/* 꼬리 */")
    assert_equal "a{x:1}#{D} b{y:2}@media (min-width:1px){#{D} c{z:3}}/* 꼬리 */", css
    assert_match(/ · 한쪽 전용 2개 · /, stats)
    assert_equal "a{x:1}#{L} c{z:3}", merged("a{x:1}c{z:3}", "a{x:1}")
  end

  # ── BOM·꼬리 주석 ─────────────────────────────────────────────────────────

  def test_bom_and_sourcemap_trailer
    bom = "﻿"
    assert_equal bom + vars(%w[#111], %w[#eee]) + "a{color:var(--tv-1)}",
                 merged(bom + "a{color:#111}\n/*# sourceMappingURL=main.css.map */",
                        bom + "a{color:#eee}\n/*# sourceMappingURL=main_dark.css.map */")
    assert_equal bom + "a{x:1}", merged(bom + "a{x:1}", "a{x:1}")
  end

  # ── 빌드를 멈추는 경우 ─────────────────────────────────────────────────────

  def assert_merge_error(light, dark, pattern)
    err = assert_raises(T::Error) { T.merge(light, dark) }
    assert_match pattern, err.message
  end

  def test_errors_stop_the_build
    assert_merge_error("a{x:1}b{y:2}", "a{x:1}c{y:2}", /\A최상위 에서 라이트\/다크 규칙 구조가 어긋난다: "b" ≠ "c"\z/)
    assert_merge_error("@media print{a{x:1}}", "@media print{b{x:1}}", /\A최상위 > @media print 에서 /)
    assert_merge_error("@font-face{src:url(a)}", "@font-face{src:url(b)}",
                       /\A최상위 > @font-face: 선언 블록 at-rule 은 테마별로 다를 수 없다\z/)
    assert_merge_error("@keyframes k{0%{opacity:.1}}", "@keyframes k{0%{opacity:.2;color:red}}",
                       /\A최상위 > @keyframes k > 0%: @keyframes 단계는 두 벌로 나눌 수 없다\z/)
    assert_merge_error("@keyframes k{0%{opacity:.1}}", "@keyframes k{0%{opacity:.1}50%{opacity:.5}}",
                       /\A최상위 > @keyframes k: @keyframes 안에서 한쪽에만 있는 단계\z/)
    assert_merge_error("a{x:1}", "a{x:1}@keyframes k{0%{opacity:0}}", /@keyframes 는 테마 범위로 감쌀 수 없다/)
    assert_merge_error("a{x:1}/* 열린 주석", "a{x:1}", /닫히지 않은 주석/)
    assert_merge_error("a{x:1}}", "a{x:1}", /짝 없는 '}'/)
    assert_merge_error('a{content:"x}', 'a{content:"x}', /닫히지 않은 문자열/)
    assert_merge_error("a{x:1}b", "a{x:1}b", /끝나지 않은 문장/)
  end

  # ── 실제 컴파일 결과 ──────────────────────────────────────────────────────

  # _site/assets/css 의 main.css·main_dark.css 컴파일 결과에서 최상위 노드 일부를 같은 순서로
  # 떠 왔다. 마지막 @media print 는 자식 중 @page 와 두 규칙만 남겼고, 다크 쪽 끝 두 규칙은
  # main_dark.scss 인라인 꼬리(다크 전용)다. 끝에 각자의 sourceMappingURL 주석을 붙인다.
  LIGHT = [
    '.page__content .notice,.page__content .notice--primary,.page__content .notice--info,.page__content .notice--warning,.page__content .notice--success,.page__content .notice--danger{color:#1a2233}',
    '.page__footer{color:#fff !important}',
    '@supports not selector(::-webkit-scrollbar){html{scrollbar-color:#c9c2b2 rgba(0,0,0,0)}pre{scrollbar-color:#c9c2b2 rgba(0,0,0,0);scrollbar-width:thin}.sidebar.sticky{scrollbar-color:rgba(0,0,0,0) rgba(0,0,0,0)}.sidebar.sticky:hover{scrollbar-color:#bfa46a rgba(0,0,0,0)}.katex-display,figure.diagram{scrollbar-color:#bfa46a rgba(0,0,0,0);scrollbar-width:thin}}',
    'button:focus,a:focus{outline:thin dotted #0a1120;outline:5px auto #0a1120;outline-offset:-2px}',
    'html{box-sizing:border-box;background-color:#edeae1;font-size:13px}',
    '@-webkit-keyframes intro{0%{opacity:.01}100%{opacity:1}}',
    '@keyframes intro{0%{opacity:.01}100%{opacity:1}}',
    '.toc__menu>li>a::before{content:"";position:absolute;top:50%;left:var(--toc-rail-axis);width:.3rem;height:.3rem;background-color:#d7d2c5;background-color:color-mix(in srgb, #d7d2c5, #ad7a2e calc(var(--toc-marker-intensity, 0) * 100%));transform:translate(-50%, -50%) rotate(45deg);pointer-events:none}',
    '@supports(pointer-events: none){.greedy-nav__toggle:before{content:"";position:fixed;top:0;left:0;width:100%;height:100%;opacity:0;background-color:#edeae1;-webkit-transition:all .2s ease-in-out;transition:all .2s ease-in-out;pointer-events:none}}',
    '@media print,(min-width: 768px){@supports(text-justify: inter-character){.page__content--justified:lang(ko) p,.page__content--justified:lang(ko) li{text-align:justify;text-justify:inter-character}.page__content--justified:lang(ko) .toc__menu li{text-align:start;text-justify:auto}.page__content--justified:lang(ko) [lang=en]{hyphens:auto;text-justify:inter-word}.page__content--justified:lang(ko) [lang=en].ko-follows::after{content:"";display:inline-block}}}',
    '@media print{@page{size:A4;margin:25mm 40mm 28mm}.definition .thm-head::after{color:#4d6c8c}.qed-mark{border:calc(0.65em/2) solid #646972;background:none;transition:none}}',
    '/*# sourceMappingURL=main.css.map */',
  ].freeze

  DARK = [
    '.page__content .notice,.page__content .notice--primary,.page__content .notice--info,.page__content .notice--warning,.page__content .notice--success,.page__content .notice--danger{color:#e7e3d8}',
    '.page__footer{color:#fff !important}',
    '@supports not selector(::-webkit-scrollbar){html{scrollbar-color:#2c3340 rgba(0,0,0,0)}pre{scrollbar-color:#2c3340 rgba(0,0,0,0);scrollbar-width:thin}.sidebar.sticky{scrollbar-color:rgba(0,0,0,0) rgba(0,0,0,0)}.sidebar.sticky:hover{scrollbar-color:#8f7434 rgba(0,0,0,0)}.katex-display,figure.diagram{scrollbar-color:#8f7434 rgba(0,0,0,0);scrollbar-width:thin}}',
    'button:focus,a:focus{outline:thin dotted #05080f;outline:5px auto #05080f;outline-offset:-2px}',
    'html{box-sizing:border-box;background-color:#0b0d12;font-size:13px}',
    '@-webkit-keyframes intro{0%{opacity:.01}100%{opacity:1}}',
    '@keyframes intro{0%{opacity:.01}100%{opacity:1}}',
    '.toc__menu>li>a::before{content:"";position:absolute;top:50%;left:var(--toc-rail-axis);width:.3rem;height:.3rem;background-color:#20242d;background-color:color-mix(in srgb, #20242d, #d2a24e calc(var(--toc-marker-intensity, 0) * 100%));transform:translate(-50%, -50%) rotate(45deg);pointer-events:none}',
    '@supports(pointer-events: none){.greedy-nav__toggle:before{content:"";position:fixed;top:0;left:0;width:100%;height:100%;opacity:0;background-color:#0b0d12;-webkit-transition:all .2s ease-in-out;transition:all .2s ease-in-out;pointer-events:none}}',
    '@media print,(min-width: 768px){@supports(text-justify: inter-character){.page__content--justified:lang(ko) p,.page__content--justified:lang(ko) li{text-align:justify;text-justify:inter-character}.page__content--justified:lang(ko) .toc__menu li{text-align:start;text-justify:auto}.page__content--justified:lang(ko) [lang=en]{hyphens:auto;text-justify:inter-word}.page__content--justified:lang(ko) [lang=en].ko-follows::after{content:"";display:inline-block}}}',
    '@media print{@page{size:A4;margin:25mm 40mm 28mm}.definition .thm-head::after{color:#89afd6}.qed-mark{border:calc(0.65em/2) solid #a4abb8;background:none;transition:none}}',
    'img.invert{filter:invert(1) hue-rotate(180deg)}',
    'figure.diagram [stroke="#6b3a00"]{stroke:rgb(76.3529411765%,64%,42.431372549%)}',
    '/*# sourceMappingURL=main_dark.css.map */',
  ].freeze

  # html 배경색과 .greedy-nav__toggle 배경색은 같은 (라이트, 다크) 쌍이라 --tv-4 를 같이 쓴다.
  # outline·background-color 를 두 번 적는 폴백 규칙 둘은 두 벌로 갈린다.
  EXPECTED = [
    ':root{--tv-1:#1a2233;--tv-2:#c9c2b2 rgba(0,0,0,0);--tv-3:#bfa46a rgba(0,0,0,0);--tv-4:#edeae1;--tv-5:#4d6c8c;--tv-6:calc(0.65em/2) solid #646972}',
    ':root[data-theme=dark]{--tv-1:#e7e3d8;--tv-2:#2c3340 rgba(0,0,0,0);--tv-3:#8f7434 rgba(0,0,0,0);--tv-4:#0b0d12;--tv-5:#89afd6;--tv-6:calc(0.65em/2) solid #a4abb8}',
    '.page__content .notice,.page__content .notice--primary,.page__content .notice--info,.page__content .notice--warning,.page__content .notice--success,.page__content .notice--danger{color:var(--tv-1)}',
    '.page__footer{color:#fff !important}',
    '@supports not selector(::-webkit-scrollbar){html{scrollbar-color:var(--tv-2)}',
    'pre{scrollbar-color:var(--tv-2);scrollbar-width:thin}',
    '.sidebar.sticky{scrollbar-color:rgba(0,0,0,0) rgba(0,0,0,0)}',
    '.sidebar.sticky:hover{scrollbar-color:var(--tv-3)}',
    '.katex-display,figure.diagram{scrollbar-color:var(--tv-3);scrollbar-width:thin}}',
    ':where(html:not([data-theme=dark])) button:focus,:where(html:not([data-theme=dark])) a:focus{outline:thin dotted #0a1120;outline:5px auto #0a1120;outline-offset:-2px}',
    ':where(html[data-theme=dark]) button:focus,:where(html[data-theme=dark]) a:focus{outline:thin dotted #05080f;outline:5px auto #05080f;outline-offset:-2px}',
    'html{box-sizing:border-box;background-color:var(--tv-4);font-size:13px}',
    '@-webkit-keyframes intro{0%{opacity:.01}',
    '100%{opacity:1}}',
    '@keyframes intro{0%{opacity:.01}',
    '100%{opacity:1}}',
    ':where(html:not([data-theme=dark])) .toc__menu>li>a::before{content:"";position:absolute;top:50%;left:var(--toc-rail-axis);width:.3rem;height:.3rem;background-color:#d7d2c5;background-color:color-mix(in srgb, #d7d2c5, #ad7a2e calc(var(--toc-marker-intensity, 0) * 100%));transform:translate(-50%, -50%) rotate(45deg);pointer-events:none}',
    ':where(html[data-theme=dark]) .toc__menu>li>a::before{content:"";position:absolute;top:50%;left:var(--toc-rail-axis);width:.3rem;height:.3rem;background-color:#20242d;background-color:color-mix(in srgb, #20242d, #d2a24e calc(var(--toc-marker-intensity, 0) * 100%));transform:translate(-50%, -50%) rotate(45deg);pointer-events:none}',
    '@supports(pointer-events: none){.greedy-nav__toggle:before{content:"";position:fixed;top:0;left:0;width:100%;height:100%;opacity:0;background-color:var(--tv-4);-webkit-transition:all .2s ease-in-out;transition:all .2s ease-in-out;pointer-events:none}}',
    '@media print,(min-width: 768px){@supports(text-justify: inter-character){.page__content--justified:lang(ko) p,.page__content--justified:lang(ko) li{text-align:justify;text-justify:inter-character}',
    '.page__content--justified:lang(ko) .toc__menu li{text-align:start;text-justify:auto}',
    '.page__content--justified:lang(ko) [lang=en]{hyphens:auto;text-justify:inter-word}',
    '.page__content--justified:lang(ko) [lang=en].ko-follows::after{content:"";display:inline-block}}',
    '}',
    '@media print{@page{size:A4;margin:25mm 40mm 28mm}',
    '.definition .thm-head::after{color:var(--tv-5)}',
    '.qed-mark{border:var(--tv-6);background:none;transition:none}}',
    ':where(html[data-theme=dark]) img.invert{filter:invert(1) hue-rotate(180deg)}',
    ':where(html[data-theme=dark]) figure.diagram [stroke="#6b3a00"]{stroke:rgb(76.3529411765%,64%,42.431372549%)}',
  ].freeze

  def test_real_sheet_excerpt
    css, stats = T.merge(LIGHT.join, DARK.join)
    assert_equal EXPECTED.join, css
    assert_equal "var 6개(선언 9곳) · 두 벌 2개 · 한쪽 전용 2개 · 4267B → 3077B", stats
  end

  # ── Jekyll 훅 ───────────────────────────────────────────────────────────

  def post_render_site(dark_theme: true, dark_output: "a{color:#eee}")
    pages = [
      PluginTest::FakePage.new("/assets/css/main.css", "a{color:#111}"),
      PluginTest::FakePage.new("/assets/css/main_dark.css", dark_output),
      PluginTest::FakePage.new("/assets/css/theme.css", ""),
    ]
    PluginTest::FakeSite.new(nil, { "dark_theme" => dark_theme }, {}, nil, pages)
  end

  def test_post_render_hook_fills_theme_css
    site = post_render_site
    Jekyll::Hooks.trigger(:site, :post_render, site)
    assert_equal vars(%w[#111], %w[#eee]) + "a{color:var(--tv-1)}", site.pages[2].output

    off = post_render_site(dark_theme: false)
    Jekyll::Hooks.trigger(:site, :post_render, off)
    assert_equal "", off.pages[2].output
  end

  def test_post_render_hook_fails_without_inputs
    site = post_render_site(dark_output: nil)
    err = assert_raises(T::Error) { Jekyll::Hooks.trigger(:site, :post_render, site) }
    assert_match(/theme\.css 를 만들 입력이 없다/, err.message)
  end

  def test_cached_merge_reuses_result_for_same_inputs
    first = T.cached_merge(+"a{color:#111}", +"a{color:#eee}")
    assert_same first, T.cached_merge(+"a{color:#111}", +"a{color:#eee}")
    refute_same first, T.cached_merge(+"a{color:#222}", +"a{color:#eee}")
  end
end
