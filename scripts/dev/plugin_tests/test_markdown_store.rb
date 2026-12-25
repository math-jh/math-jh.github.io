# frozen_string_literal: true

# _plugins/markdown_store.rb 회귀 테스트. 저장소는 임시 디렉토리로 돌리고 실제 캐시는 건드리지 않는다.

require "tmpdir"
require_relative "test_helper"
require File.expand_path("../../../_plugins/markdown_store.rb", __dir__)

class MarkdownStoreTest < Minitest::Test
  S = MarkdownStore

  def with_store
    old = S.instance_variable_get(:@root)
    Dir.mktmpdir do |dir|
      S.instance_variable_set(:@root, dir)
      yield File.join(dir, "fp")
    end
  ensure
    S.instance_variable_set(:@root, old)
  end

  def test_second_fetch_reads_the_same_bytes_without_converting
    with_store do |dir|
      calls = 0
      out = "<p>가 \\(x\\)\r\n끝</p>\n"
      first = S.fetch(dir, "입력") { calls += 1; out }
      second = S.fetch(dir, "입력") { calls += 1; "다른 값" }
      assert_equal out, first
      assert_equal out, second
      assert_equal Encoding::UTF_8, second.encoding
      assert_equal 1, calls
    end
  end

  def test_different_input_or_converter_is_converted_again
    with_store do |dir|
      S.fetch(dir, "가") { "1" }
      assert_equal "2", S.fetch(dir, "나") { "2" }
      assert_equal "3", S.fetch("#{dir}2", "가") { "3" }
    end
  end

  def test_unwritable_store_still_converts
    with_store do |dir|
      File.write(dir, "디렉토리가 아니라 파일")
      assert_equal "ok", S.fetch(dir, "가") { "ok" }
    end
  end

  def test_prune_drops_only_unused_files
    with_store do |dir|
      S.fetch(dir, "옛것") { "old" }
      old = Dir[File.join(S.root, "*", "*", "*")].first
      File.utime(Time.now, Time.now - (S::KEEP_DAYS + 1) * S::DAY, old)
      S.fetch(dir, "새것") { "new" }
      S.prune
      refute File.exist?(old)
      assert_equal "new", S.fetch(dir, "새것") { flunk "지워졌다" }
    end
  end

  def test_fingerprint_follows_kramdown_options
    base = { "markdown" => "kramdown", "kramdown" => { "smart_quotes" => "a" } }
    refute_equal S.fingerprint(base), S.fingerprint(base.merge("kramdown" => { "smart_quotes" => "b" }))
  end
end
