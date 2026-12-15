source "https://rubygems.org"

gem "jekyll", "~> 4.3"
gem "webrick", "~> 1.7"
gem "tzinfo-data", platforms: [:mingw, :mswin, :x64_mingw]
# Removed (2026-06-17 cleanup):
#  - minimal-mistakes-jekyll: theme is fully vendored (no theme:/remote_theme:),
#    and every plugin it pulled that we use is declared explicitly below.
#  - kramdown-parser-gfm: redundant — jekyll already depends on it transitively.
#  - nokogiri, faraday-retry: explicit-only, nothing depends on them (the latter
#    was only relevant to the octokit/jekyll-gist chain, removed with the theme gem).
# Removed (2026-07-17 cleanup):
#  - jekyll-seo-tag: {% seo %} never invoked — head.html uses the custom
#    _includes/seo.html (og/twitter/JSON-LD + ko↔en hreflang, which the gem lacks).
#  - jekyll-paginate: paginate: was commented out in _config.yml, so paginator
#    was always nil (home.html layout + paginator.html include removed with it).

group :jekyll_plugins do
  gem "jekyll-last-modified-at"
  gem "jekyll-feed"
  gem "jekyll-sitemap"
  gem "jekyll-include-cache"
end

# Plugin regression tests: bundle exec ruby scripts/dev/plugin_tests/run_all.rb
# minitest is a bundled (not default) gem, so Bundler only sees it when declared.
# Held at 5.x: 6.x pulls in prism (native extension) and drb.
group :test do
  gem "minitest", "~> 5.20"
end
