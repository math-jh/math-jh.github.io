/* Comments_view.js — 댓글을 보여 주는 쪽: 글 밖 조각(/comments/…)으로 둔 댓글 목록과 사이드바
 * '최근 댓글'을 불러와 끼우고, 작성 시각을 방문자 시간대로 고쳐 쓰고, 수식을 렌더하고,
 * #comment-<id> 로 들어온 대상을 보인다. 안내(ⓘ)의 터치용 토글도 여기서 붙인다.
 *
 * 댓글을 쓰는 쪽(작성·답글·멘션·수정·삭제·Turnstile)은 Comments.js 이고, 그쪽이 목록을
 * 불러올 때 window.CommentsView 의 함수를 쓴다. head_scripts 에서 Comments.js 보다 먼저 불린다.
 */
(function () {
  "use strict";

  // --- 안내(ⓘ): 호버·포커스는 CSS 가 연다. 여기서는 터치 기기용 클릭 토글만.
  function initInfoToggles() {
    document.querySelectorAll(".js-comment-info").forEach(function (info) {
      var infoToggle = info.querySelector(".js-comment-info-toggle");
      if (!infoToggle || infoToggle.dataset.bound) return;
      infoToggle.dataset.bound = "true";
      infoToggle.addEventListener("click", function () {
        var open = info.hasAttribute("data-open");
        if (open) info.removeAttribute("data-open");
        else info.setAttribute("data-open", "");
        infoToggle.setAttribute("aria-expanded", open ? "false" : "true");
      });
      document.addEventListener("click", function (event) {
        if (!info.contains(event.target)) {
          info.removeAttribute("data-open");
          infoToggle.setAttribute("aria-expanded", "false");
        }
      });
      document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
          info.removeAttribute("data-open");
          infoToggle.setAttribute("aria-expanded", "false");
        }
      });
    });
  }

  // 댓글 목록과 사이드바 '최근 댓글'은 글 HTML 밖의 조각(/comments/…)에 있다. robots.txt 가
  // 그 경로를 막아 검색엔진은 댓글을 보지 못하고, 브라우저에서는 여기서 불러와 끼운다
  // (_plugins/comment_fragments.rb). data-src 가 없는 목록은 HTML 에 이미 들어 있는 것이다.
  function loadFragment(el) {
    return fetch(el.dataset.src, { credentials: "same-origin" }).then(function (response) {
      if (!response.ok) throw new Error("fragment " + response.status);
      return response.text();
    }).then(function (html) {
      el.innerHTML = html;
      return el;
    });
  }

  // --- 작성 시각: 서버 조판은 KST(site.timezone)이고, 여기서 방문자 시간대로
  // 다시 쓴다. Intl 이 없거나 datetime 이 깨져 있으면 KST 표기가 그대로 남는다.
  // root 는 댓글 영역(.js-comment-system), lang 은 "ko" | "en".
  function localizeDates(root, lang) {
    if (typeof Intl === "undefined" || !Intl.DateTimeFormat) return;
    var formatter;
    var full;
    try {
      formatter = new Intl.DateTimeFormat("en-CA", {
        year: "numeric", month: "2-digit", day: "2-digit",
        hour: "2-digit", minute: "2-digit", hourCycle: "h23"
      });
      full = new Intl.DateTimeFormat(lang === "ko" ? "ko-KR" : "en-US", {
        dateStyle: "long", timeStyle: "long"
      });
    } catch (_error) {
      return;
    }
    root.querySelectorAll(".js-comment-time").forEach(function (node) {
      var value = new Date(node.getAttribute("datetime"));
      if (isNaN(value.getTime())) return;
      var parts = {};
      formatter.formatToParts(value).forEach(function (part) { parts[part.type] = part.value; });
      if (!parts.year || !parts.hour) return;
      node.textContent = parts.year + "-" + parts.month + "-" + parts.day +
        " " + parts.hour + ":" + parts.minute;
      node.title = full.format(value);
    });
  }

  // 조각으로 들어온 목록은 페이지의 KaTeX auto-render(scripts.html, DOMContentLoaded)보다
  // 늦으므로 따로 렌더한다. 옵션은 scripts.html 과 같게 둔다.
  function renderMath(scope) {
    if (typeof window.renderMathInElement !== "function") return;
    window.renderMathInElement(scope, {
      delimiters: window.KATEX_DELIMITERS,
      macros: window.KATEX_MACROS,
      ignoredClasses: ["no-math"],
      strict: false,
      throwOnError: false
    });
  }

  // #comment-<id> 로 들어온 경우(사이드바 최근 댓글·알림 메일) 목록이 들어온 뒤에야 대상이 생긴다.
  function revealTarget() {
    if (location.hash.indexOf("#comment-") !== 0) return;
    var target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (target) target.scrollIntoView();
  }

  document.addEventListener("DOMContentLoaded", function () {
    initInfoToggles();

    // 사이드바 '최근 댓글'은 댓글 영역이 없는 페이지(목록·홈)에도 있으므로 댓글 영역과 따로 불러온다.
    document.querySelectorAll(".js-recent-comments[data-src]").forEach(function (list) {
      loadFragment(list).catch(function () {
        list.innerHTML = '<li><span class="nav__recents-empty">—</span></li>';
      });
    });
  });

  window.CommentsView = {
    loadFragment: loadFragment,
    localizeDates: localizeDates,
    renderMath: renderMath,
    revealTarget: revealTarget
  };
})();
