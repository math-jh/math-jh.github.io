# frozen_string_literal: true
#
# post_list_filters.rb — 글 페이지마다 다시 계산하던 글 목록을 빌드당 한 번만 만든다.
#
# 사이드바(nav_list)·최근 글(nav_recents)·앞뒤 글(post_pagination)·hero 명도(default)는
# 글마다 site.posts 전체를 where_exp 로 거르고 정렬했다. 결과는 언어와 카테고리에만 달려
# 있는데 비용은 (글 수)² 로 늘었다. 여기서 같은 Jekyll 필터(where_exp·sort)를 그대로 불러
# 결과 배열을 키별로 메모한다 — 고르는 조건과 순서가 옛 템플릿과 같다.
#
#   {{ "/ko/" | posts_in_lang }}                    permalink 에 언어 조각이 있는 글 (site.posts 순서)
#   {{ "/ko/" | recent_posts_in_lang }}             위를 최신순으로
#   {{ cat | category_posts: "/ko/" }}              그중 카테고리가 같은 글, weight 순
#
# 메모는 site 가 reset 될 때마다 비운다 (serve 리빌드가 옛 Document 를 붙잡지 않게).
# 결과 배열은 여러 페이지가 함께 쓰므로 얼려 둔다.
module PostListFilters
  MEMO = {}

  def posts_in_lang(lang_full)
    MEMO[[:lang, lang_full]] ||=
      where_exp(site_posts, "post", "post.permalink contains #{lang_full.inspect}").freeze
  end

  def recent_posts_in_lang(lang_full)
    MEMO[[:recent, lang_full]] ||= sort(posts_in_lang(lang_full), "date").reverse.freeze
  end

  def category_posts(category, lang_full)
    MEMO[[:category, category, lang_full]] ||=
      sort(where(posts_in_lang(lang_full), "categories", category), "weight").freeze
  end

  private

  def site_posts
    @context["site"]["posts"]
  end
end

Liquid::Template.register_filter(PostListFilters)
Jekyll::Hooks.register(:site, :after_reset) { |_site| PostListFilters::MEMO.clear }
