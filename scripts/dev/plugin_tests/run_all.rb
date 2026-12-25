# frozen_string_literal: true

# _plugins 회귀 테스트 전체 실행기.
#
#   bundle exec ruby scripts/dev/plugin_tests/run_all.rb
#
# 다루는 플러그인 (파일 하나씩 따로 돌릴 수도 있다: bundle exec ruby scripts/dev/plugin_tests/test_theme_css.rb)
#   fenced_theorem_blocks.rb  ::: 박스 → Style A HTML, 펜스·raw 구간, 증명, theorem_kinds, serve 메모
#   link_normalizer.rb        교차참조 표시명 정규화, 분류(bucket), 코드 마스킹, production 훅과 추적 로그
#   markdown_store.rb         변환 결과 디스크 보관: 재사용, 지문, 정리, 저장 실패 때의 변환
#   theme_css.rb              라이트/다크 시트 병합(var·두 벌·꼬리), 빌드 중단 조건, post_render 훅
#
# 사이트를 빌드하지 않는다(jekyll build·serve·full-rebuild.sh 를 부르지 않는다). 몇 초 안에 끝난다.
# 시드는 minitest 기본대로 매번 무작위다 — 실패를 재현할 때는 출력된 --seed 를 넘긴다.

Dir[File.join(__dir__, "test_*.rb")].sort.each { |f| require f unless File.basename(f) == "test_helper.rb" }
