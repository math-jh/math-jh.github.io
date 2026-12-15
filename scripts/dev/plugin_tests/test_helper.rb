# frozen_string_literal: true

# _plugins 회귀 테스트의 공용 준비. 실행 방법은 run_all.rb 머리 주석에 있다.
#
# 사이트를 빌드하지 않는다. jekyll 을 require 해 플러그인 파일만 싣고, 모듈 함수는 직접
# 부르고 훅은 Jekyll::Hooks.trigger 로 가짜 site·문서에 건다. _site/ 와
# scripts/audit/ 의 산출물은 읽지 않는다 — CI 에는 없고 dev 서버가 수시로 다시 쓴다.

# fenced_theorem_blocks 의 PROOF_OPEN_ATTR 는 require 시점의 JEKYLL_ENV 로 굳는다.
# 기대값은 development(증명 펼침) 기준이고, production 쪽은 하위 프로세스로 따로 본다.
ENV["JEKYLL_ENV"] = "development"

# 로캘이 C 여도 결과가 같도록 외부 인코딩을 UTF-8 로 고정한다. 플러그인 경고문의
# label.inspect, 로그 StringIO, File.read 로 읽는 추적 로그가 모두 이 값을 따른다.
Encoding.default_external = Encoding::UTF_8

require "minitest/autorun"
require "json"
require "logger"
require "stringio"
require "tmpdir"
require "jekyll"

module PluginTest
  ROOT = File.expand_path("../../..", __dir__)
  LOG = StringIO.new

  def self.plugin(name)
    File.join(ROOT, "_plugins", name)
  end

  def self.reset_log
    LOG.truncate(0)
    LOG.rewind
  end

  # Jekyll::Document 대역. 훅은 doc.content 를 읽고 @content 를 instance_variable_set 으로
  # 갈아 끼우므로, Struct 멤버가 아니라 실제 @content 인스턴스 변수를 가진 객체여야 한다.
  class FakeDoc
    attr_reader :url, :content, :data, :relative_path, :path

    def initialize(url:, content:, title: nil, relative_path: nil)
      @url = url
      @content = content
      @data = { "title" => title }
      @relative_path = relative_path || "_posts#{url}.md"
      @path = File.join(ROOT, @relative_path)
    end
  end

  FakePosts = Struct.new(:docs)
  FakeSite = Struct.new(:posts, :config, :data, :source, :pages)
  FakePage = Struct.new(:url, :output)
end

# 경고 문구를 테스트가 읽을 수 있게 Jekyll 로거를 StringIO 로 돌린다. info 이하는 버린다.
Jekyll.logger = Logger.new(PluginTest::LOG, formatter: proc { |_sev, _time, _prog, msg| "#{msg}\n" })
Jekyll.logger.log_level = :warn

# Jekyll 은 _plugins 를 파일명 순서로 싣는다(fenced → link → theme). 여기서는
# link_normalizer 를 먼저 실어, 두 플러그인의 :site, :pre_render 훅 순서가 싣는 순서가
# 아니라 fenced 쪽 priority(high) 로만 정해지는지를 연동 테스트가 확인하게 한다.
require PluginTest.plugin("link_normalizer.rb")
require PluginTest.plugin("fenced_theorem_blocks.rb")
require PluginTest.plugin("theme_css.rb")
