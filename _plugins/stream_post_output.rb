# frozen_string_literal: true
#
# stream_post_output.rb — 완성된 글 HTML 을 렌더 직후에 쓰고 메모리에서 놓는다.
#
# Jekyll 은 모든 글의 완성 HTML(글마다 ~165KB)을 마지막 write 단계까지 들고 있어서, 글 1000편에서
# 렌더 중 메모리가 127MB 에서 526MB 로 늘었다 (2026-12-23 측정). 글의 output 은 자기 :post_render
# 훅이 끝나면 아무도 읽지 않으므로(피드·목록은 content·excerpt 를 읽는다) 그 자리에서 쓴다.
# 페이지·CSS 는 theme_css.rb 가 site :post_render 에서 읽으니 원래대로 둔다.
#
# 쓰지 못하면(옛 출력이 같은 이름의 디렉토리인 경우 등) output 을 그대로 두어 write 단계가 cleanup
# 뒤에 다시 쓴다. write 단계는 이미 쓴 글을 건너뛴다.
module StreamPostOutput
  module Site
    def render_regenerated(document, payload)
      super
      # 페이지도 이 메서드를 지난다. 글(컬렉션 문서)만 바로 쓴다.
      return unless document.is_a?(Jekyll::Document) && document.output && document.write?

      begin
        document.write(dest)
      rescue SystemCallError => e
        Jekyll.logger.debug "Stream write:", "#{document.relative_path} 는 write 단계로 미룸 (#{e.message})"
        return
      end
      document.output = nil
      document.instance_variable_set(:@streamed, true)
    end
  end

  module Document
    def write(dest)
      return if @streamed

      super
    end
  end
end

Jekyll::Site.prepend(StreamPostOutput::Site)
Jekyll::Document.prepend(StreamPostOutput::Document)
