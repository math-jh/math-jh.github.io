---
# Liquid 처리용 front matter — 본문의 Liquid include 태그가 테마 코어를 삽입한다
---
/* Fig_page.js — 그림 하나짜리 페이지(/fig, _pages/common/fig.html)의 동작.
 *
 * 인쇄본의 QR 이 여는 주소 (만드는 쪽은 _plugins/figure_page.rb):
 *   /fig?Math/Calculus/Taylor_Theorem-1@048643786b    이름과 인쇄한 판본의 커밋
 *   /fig?Math/Calculus/Taylor_Theorem-1@048643786b!   그 커밋의 그림을 바로 보인다 (이 페이지의 링크가 쓴다)
 *   /fig?Math/Calculus/Taylor_Theorem-1               이름만
 *
 * 순서:
 *   1. 지금 사이트의 그림(assets/data/fig/<이름>.json)이 있으면 그것을 보인다. SHA 가 있으면 그 커밋의
 *      스펙과 견주어, 그림이 달라졌을 때 알리고 인쇄한 때의 것으로 가는 링크를 단다. 그림을 더하거나
 *      빼면 번호가 밀려 같은 이름이 다른 그림이 될 수 있어서다.
 *   2. 없으면 그 커밋의 스펙(YAML)을 GitHub 에서 받아 그린다. YAML 파서는 이때만 부른다.
 *
 * 그리기는 글과 같은 assets/js/interactive/core.js 가 한다. core.js 는 불린 순간에 있는 .ix[data-ix]
 * 를 한 번 훑으므로, 자리를 먼저 만들고 부른다. 판본을 바꿀 때는 주소를 바꿔 새로 연다.
 *
 * 주소와 GitHub 에서 온 값은 textContent 와 속성으로만 넣는다.
 */
(function () {
  'use strict';

  {% include js/theme-core.js %}
  themeApply(themeGetMode());

  // figure_page.rb 의 NAME_RE 와 같은 규칙
  var ADDRESS = /^((?:[A-Za-z0-9_-]+\/){0,6}[A-Za-z0-9_-]+)(?:@([0-9a-f]{7,40})(!)?)?$/;
  var LANG = /^ko\b/i.test(navigator.language || '') ? 'ko' : 'en';
  var TEXT = {
    ko: {
      current: '지금 사이트에 있는 그림입니다.',
      same: '인쇄된 것과 같은 그림입니다.',
      changed: '인쇄한 뒤에 바뀐 그림입니다. 여기 보이는 것은 지금 판본입니다.',
      old: '인쇄한 때의 그림입니다 (판본 {sha}).',
      gone: '지금은 사이트에 없는 그림이라 인쇄한 때의 것을 보여 줍니다 (판본 {sha}).',
      missing: '그림을 찾지 못했습니다: {name}',
      bad: '그림 주소가 올바르지 않습니다.',
      network: '그림을 불러오지 못했습니다. 연결을 확인하고 다시 열어 주세요.',
      still: '이 그림은 움직이지 않는 상태로만 보여 줄 수 있습니다.',
      seeOld: '인쇄한 때의 그림 보기',
      seeCurrent: '지금 그림 보기',
      post: { ko: '이 그림이 있는 글: ', en: '영어 글: ' },
      home: '블로그 홈'
    },
    en: {
      current: 'This is the figure currently on the site.',
      same: 'This is the same figure as the printed one.',
      changed: 'This figure has changed since it was printed. The current version is shown here.',
      old: 'This is the figure as it was printed (version {sha}).',
      gone: 'This figure is no longer on the site, so the printed version is shown (version {sha}).',
      missing: 'Figure not found: {name}',
      bad: 'This figure address is not valid.',
      network: 'The figure could not be loaded. Check your connection and open the page again.',
      still: 'This figure can only be shown as a still image.',
      seeOld: 'See the figure as printed',
      seeCurrent: 'See the current figure',
      post: { ko: 'Post in Korean: ', en: 'Post with this figure: ' },
      home: 'Blog home'
    }
  }[LANG];

  function text(key, values) {
    return TEXT[key].replace(/\{(\w+)\}/g, function (_, k) { return values[k]; });
  }

  // 주소에서 이름과 SHA 를 뽑는다. QR 앱이나 메신저가 덧붙인 &utm_… 과 %2F 꼴을 견딘다.
  function parse(search) {
    var raw = search.replace(/^\?/, '').split('&')[0].replace(/=$/, '');
    try { raw = decodeURIComponent(raw); } catch (e) { return null; }
    var m = raw.length <= 200 && raw.match(ADDRESS);
    return m ? { name: m[1], sha: m[2] || null, old: !!m[3] } : null;
  }

  function $(id) { return document.getElementById(id); }

  // 글 제목의 $…$ 는 수식으로
  function rich(el, s) {
    el.replaceChildren();
    s.replace(/\$\$/g, '$').split(/(\$[^$]+\$)/).forEach(function (part) {
      if (!part) return;
      var span = document.createElement('span');
      if (window.katex && part.length > 2 && part[0] === '$' && part[part.length - 1] === '$') {
        window.katex.render(part.slice(1, -1), span, { macros: Object.assign({}, window.KATEX_MACROS), throwOnError: false, strict: false });
      } else span.textContent = part;
      el.appendChild(span);
    });
  }

  function addLink(href, label, title) {
    var li = document.createElement('li');
    var a = document.createElement('a');
    a.href = href;
    if (label) li.appendChild(document.createTextNode(label));
    rich(a, title);
    li.appendChild(a);
    $('fig-links').appendChild(li);
  }

  var message = '', stillOnly = false;
  function status(next) {
    message = next;
    $('fig-status').textContent = message + (stillOnly ? ' ' + TEXT.still : '');
  }

  function toBase64(spec) {
    var bin = '';
    new TextEncoder().encode(JSON.stringify(spec)).forEach(function (b) { bin += String.fromCharCode(b); });
    return btoa(bin);
  }

  // 그림 자리를 만들고 엔진을 부른다. still 은 엔진이 그리지 못할 때 대신 보일 정적 그림의 주소.
  function draw(spec, opts) {
    var figure = document.createElement('figure');
    figure.className = 'diagram align-center';
    figure.style.width = opts.width || '26em';
    if (opts.alt) { figure.setAttribute('role', 'img'); figure.setAttribute('aria-label', opts.alt); }
    var root = document.createElement('div');
    root.className = 'ix';
    root.dataset.ix = toBase64(spec);
    root.appendChild(figure);
    $('fig-figure').replaceChildren(root);

    function fallback() {
      var img = document.createElement('img');
      img.className = 'fig-page__still';
      img.alt = opts.alt || '';
      img.src = opts.still;
      figure.replaceChildren(img);
      stillOnly = true;
      status(message);
    }
    new MutationObserver(function (_, watcher) {
      if (root.classList.contains('ix-failed')) { watcher.disconnect(); fallback(); }
    }).observe(root, { attributes: true, attributeFilter: ['class'] });
    import('/assets/js/interactive/core.js').catch(fallback);
  }

  // 지금 사이트의 그림. 없으면 null, 연결 문제면 예외.
  function fetchCurrent(name) {
    return fetch('/assets/data/fig/' + name + '.json').then(function (r) {
      if (r.status === 404) return null;
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    });
  }

  // 그 커밋의 스펙 원문. 두 곳 다 404 면 null, 한 곳이라도 연결이 안 되고 나머지도 못 주면 예외.
  function fetchPrinted(at) {
    var repo = document.body.dataset.repo;
    var path = '/assets/images/' + at.name + '.yml';
    var urls = ['https://raw.githubusercontent.com/' + repo + '/' + at.sha + path,
                'https://cdn.jsdelivr.net/gh/' + repo + '@' + at.sha + path];
    var trouble = null;
    return urls.reduce(function (before, url) {
      return before.then(function (found) {
        if (found != null) return found;
        return fetch(url).then(function (r) {
          if (r.ok) return r.arrayBuffer();
          if (r.status !== 404) trouble = new Error('HTTP ' + r.status);
          return null;
        }, function (e) { trouble = e; return null; });
      });
    }, Promise.resolve(null)).then(function (found) {
      if (found == null && trouble) throw trouble;
      return found;
    });
  }

  function parseYaml(buffer) {
    return import('/assets/js/vendor/js-yaml/js-yaml.esm.min.js').then(function (yaml) {
      var spec = yaml.load(new TextDecoder().decode(buffer));
      if (!spec || typeof spec !== 'object' || Array.isArray(spec)) throw new Error('스펙이 맵이 아니다');
      return spec;
    });
  }

  // git 이 파일 내용에 붙이는 이름 (figure_page.rb 의 blob)
  function blobName(buffer) {
    var head = new TextEncoder().encode('blob ' + buffer.byteLength + '\0');
    var all = new Uint8Array(head.length + buffer.byteLength);
    all.set(head);
    all.set(new Uint8Array(buffer), head.length);
    return crypto.subtle.digest('SHA-1', all).then(function (d) {
      return Array.from(new Uint8Array(d), function (b) { return b.toString(16).padStart(2, '0'); }).join('');
    });
  }

  // 주석이나 줄바꿈만 다른 파일은 같은 그림이다
  function samePicture(buffer, current) {
    return blobName(buffer).then(function (blob) {
      if (blob === current.blob) return true;
      return parseYaml(buffer).then(function (spec) { return JSON.stringify(spec) === JSON.stringify(current.spec); });
    });
  }

  function addPosts(posts) {
    posts.slice().sort(function (a, b) { return (b.lang === LANG) - (a.lang === LANG); }).forEach(function (p) {
      addLink(p.url, TEXT.post[p.lang], p.title);
    });
  }

  // 지금은 없는 그림: 이름이 곧 글의 주소이므로(Math/Calculus/Taylor_Theorem-1 → /ko/math/calculus/taylor_theorem)
  // 그 글이 아직 있으면 링크를 단다. 글 제목은 그 페이지에서 읽는다.
  function findPosts(name) {
    var path = name.replace(/-\d+$/, '').toLowerCase();
    return Promise.all(['ko', 'en'].map(function (lang) {
      var url = '/' + lang + '/' + path;
      return fetch(url).then(function (r) { return r.ok ? r.text() : null; }).then(function (html) {
        var tag = html && html.match(/<title>[^<]*<\/title>/);
        if (!tag) return null;
        var title = new DOMParser().parseFromString(tag[0], 'text/html').title;
        return { lang: lang, title: title.replace(/ - [^-]*$/, ''), url: url };
      }).catch(function () { return null; });
    })).then(function (found) { return found.filter(Boolean); });
  }

  function setTitle(title) {
    rich($('fig-title'), title);
    $('fig-title').hidden = false;
    document.title = title.replace(/\$/g, '') + ' - ' + document.title;
  }

  // 제목은 독자의 언어로 된 글의 것, 없으면 다른 언어의 것
  function titleFrom(posts) {
    var post = posts.find(function (p) { return p.lang === LANG; }) || posts[0];
    if (post) setTitle(post.title);
  }

  function showCurrent(at, fig) {
    titleFrom(fig.posts);
    status(TEXT.current);
    draw(fig.spec, { width: fig.width, alt: fig.alt[LANG] || fig.alt.ko || fig.alt.en, still: '/assets/images/' + fig.file + '.svg' });
    addPosts(fig.posts);
    if (!at.sha) return;
    fetchPrinted(at).then(function (buffer) {
      return buffer && samePicture(buffer, fig).then(function (same) {
        status(same ? TEXT.same : TEXT.changed);
        if (!same) addLink('/fig?' + at.name + '@' + at.sha + '!', '', TEXT.seeOld);
      });
    }).catch(function (e) { console.warn('[fig] 인쇄한 판본과 견주지 못했다:', e); });
  }

  function showPrinted(at, buffer, fig) {
    return parseYaml(buffer).then(function (spec) {
      var short = at.sha.slice(0, 8);
      status(text(fig ? 'old' : 'gone', { sha: short }));
      draw(spec, { width: fig && fig.width, still: 'https://cdn.jsdelivr.net/gh/' + document.body.dataset.repo + '@' + at.sha + '/assets/images/' + at.name + '.svg' });
      if (fig) {
        addLink('/fig?' + at.name + '@' + at.sha, '', TEXT.seeCurrent);
        titleFrom(fig.posts);
        addPosts(fig.posts);
        return null;
      }
      return findPosts(at.name).then(function (posts) {
        titleFrom(posts);
        addPosts(posts);
        if (!posts.length) addLink('/' + LANG + '/', '', TEXT.home);
      });
    });
  }

  function run() {
    document.documentElement.lang = LANG;
    var at = parse(location.search);
    if (!at) { status(TEXT.bad); addLink('/' + LANG + '/', '', TEXT.home); return; }
    fetchCurrent(at.name).then(function (fig) {
      if (fig && !at.old) return showCurrent(at, fig);
      return (at.sha ? fetchPrinted(at) : Promise.resolve(null)).then(function (buffer) {
        if (buffer) return showPrinted(at, buffer, fig);
        status(text('missing', { name: at.name }));
        if (fig) addLink('/fig?' + at.name, '', TEXT.seeCurrent);
        addLink('/' + LANG + '/', '', TEXT.home);
        return null;
      });
    }).catch(function (e) {
      console.error('[fig]', e);
      status(TEXT.network);
    });
  }

  // katex 가 defer 라 그것까지 돈 뒤에 시작한다
  document.addEventListener('DOMContentLoaded', run);
})();
