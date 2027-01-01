/* 숨은 터미널 — 과목이 폴더이고 글이 파일이다. Key_words.js 가 처음 부를 때 불러온다.
 *
 * 글 목록은 의존성 그래프의 /assets/data/dependencies-{ko,en}.json 을 그대로 쓴다. 프로덕션 빌드는
 * 초안을 읽지 않으므로 거기 없는 글은 여기에도 없다. cat 은 그 글의 미리보기와 주소를,
 * open 은 글 전체를 보인다. 둘 다 글의 페이지를 받아 본문을 덩어리로 자른다. 줄로 짜는 일은 text_screen.js 가,
 * 수식은 math_text.js(처음 open 할 때 받는다)가 하고, 여기서는 그 줄을 요소로 바꾼다.
 * 그림은 figure_dots.js 가 점자 글자로 찍는다. 자리만 먼저 비워 두고, 화면에 들어올 때 찍는다.
 * 화면 속의 글과 과목 링크는 터미널 안에서 열린다. 실제 페이지로 가는 것은 cat 의 주소와 open 머리의 링크다.
 * 이름은 주소의 slug 와 제목 둘 다 통하고, 대소문자와 띄어쓰기와 밑줄은 가리지 않는다.
 * 한 줄에 여럿을 && || ; 로 이어 칠 수 있고, 명령은 앞의 것이 다 끝난 뒤에 하나씩 돈다.
 * man(용어), fortune, tree, neofetch, guestbook, sl 은 terminal_more.js 에 있고 처음 칠 때 받는다.
 * 명령이 되물을 것이 있으면 ask() 를 쓴다. 그동안 친 줄은 명령이 아니라 대답이 되고 기록에 남지 않는다.
 * 방문자가 친 글자와 받아 온 글은 모두 textContent 로만 넣는다.
 */
(function () {
  'use strict';

  var here = document.currentScript.src, T = null, M = null; // T: text_screen.js, M: math_text.js
  var ko = /^\/en(\/|$)/.test(location.pathname) ? false : !/^en/.test(document.documentElement.lang);
  var LANG = ko ? 'ko' : 'en';
  function say(korean, english) { return ko ? korean : english; }

  var HELP = [
    ['ls [폴더]', '폴더 안을 봅니다', 'ls [folder]', 'list what is in a folder'],
    ['cd 폴더', '과목으로 들어갑니다. cd .. 는 밖으로', 'cd folder', 'enter a subject, cd .. to leave'],
    ['pwd', '지금 있는 곳', 'pwd', 'where you are'],
    ['cat 글', '미리보기와 글의 주소', 'cat post', 'a preview and the address of a post'],
    ['open 글', '글 전체를 여기서 읽습니다', 'open post', 'read the whole post in here'],
    ['find 낱말', '제목에서 찾습니다', 'find word', 'search the titles'],
    ['man 용어', '용어의 뜻과 그 글', 'man term', 'what a term means and where'],
    ['tree 글', '먼저 읽어야 할 글', 'tree post', 'what to read before a post'],
    ['fortune', '아무 정의나 정리 하나', 'fortune', 'a definition or a theorem at random'],
    ['guestbook', '방명록을 보고, write로 남깁니다', 'guestbook', 'read the guestbook, or write in it'],
    ['neofetch', '이 블로그의 사양', 'neofetch', 'the specifications of this blog'],
    ['clear', '화면을 비웁니다', 'clear', 'empty the screen'],
    ['exit', '닫습니다. Esc도 됩니다', 'exit', 'close, Esc works too']
  ];
  var ALIAS = { dir: 'ls', less: 'open', more: 'open', head: 'cat', grep: 'find', quit: 'exit', logout: 'exit', ':q': 'exit', ':q!': 'exit', ':wq': 'exit', '?': 'help', emacs: 'vim', vi: 'vim', nano: 'vim', '안녕': 'hello', hi: 'hello', '마빈': 'marvin' };

  var UNKNOWN = say([
    '그런 명령은 없습니다. help를 치시면 있는 것만 나옵니다.',
    '모르는 말입니다. 배우라고 하시면 배우겠지만, 쓸 일이 한 번뿐일 것 같습니다.',
    '찾아보았지만 없습니다. 찾는 데는 오래 걸리지 않았습니다.'
  ], [
    'no such command. Type help for the ones that exist.',
    'I do not know that one. I could learn it, and then it would be used once.',
    'I looked. It is not here. Looking did not take long.'
  ]);

  // ── 글 목록 ──

  var dirs = null;                                 // [{ name, title, url, family, posts: [{ name, title, url, dir }] }]
  var families = [], before = {};                  // before: 글 주소 → 먼저 볼 글
  var cwd = null, previous = null;                 // null 이면 맨 위

  function plain(text) {
    return String(text).normalize('NFC').toLowerCase().replace(/[\s_-]+/g, '_').replace(/^_|_$/g, '');
  }

  function build(data) {
    var by = {}, titles = {};
    dirs = [];
    data.categories.forEach(function (c) {
      by[c.key] = { name: c.key, title: ko ? c.label_ko || c.label : c.label, url: '/' + LANG + '/' + c.key + '/', posts: [] };
      dirs.push(by[c.key]);
    });
    data.nodes.forEach(function (n) {
      var dir = by[n.category];
      titles[n.id] = { title: n.title, url: n.url };
      if (!dir) return;
      dir.family = n.family;
      dir.posts.push({ name: n.url.split('/').pop(), title: n.title, url: n.url, weight: n.weight || 1e9, dir: dir });
    });
    data.links.forEach(function (l) {
      if (l.relation === 'required' && titles[l.source]) (before[l.target] = before[l.target] || []).push(titles[l.source]);
    });
    families = data.families.map(function (f) { return { key: f.key, title: ko ? f.label_ko : f.label }; });
    dirs = dirs.filter(function (d) { return d.posts.length; });
    dirs.forEach(function (d) { d.posts.sort(function (a, b) { return a.weight - b.weight; }); });
    var seg = location.pathname.split('/').filter(Boolean); // /ko/math/과목/글 또는 과목홈 /ko/과목/
    cwd = pick(dirs, seg[1] === 'math' ? seg[2] : seg[1]);
  }

  function pick(list, name) {
    var key = plain(name || '');
    return list.filter(function (x) { return plain(x.name) === key || plain(x.title) === key; })[0] || null;
  }
  function everyPost() {
    return dirs.reduce(function (all, d) { return all.concat(d.posts); }, []);
  }
  function pathOf(item) { return item ? (item.dir ? '/' + item.dir.name : '') + '/' + item.name : '/'; }

  // 길을 따라가 { dir } (맨 위는 dir: null) 이나 { post } 를 준다. 없으면 null.
  function resolve(path) {
    path = path.replace(/^["']|["']$/g, '').trim();
    var at = /^[~/]/.test(path) ? null : cwd, post = null;
    var parts = path.replace(/^~/, '').split('/').filter(function (p) { return p && p !== '.'; });
    for (var i = 0; i < parts.length; i++) {
      var name = parts[i];
      if (post) return null;
      if (name === '..') { at = null; continue; }
      if (!at) {
        at = pick(dirs, name);
        if (!at) break;
        continue;
      }
      post = pick(at.posts, name.replace(/\.(md|html?|tex)$/, ''));
      if (!post && !i && parts.length > 1 && pick(dirs, name)) { at = pick(dirs, name); continue; } // 다른 과목에서 시작하는 길
      if (!post) { at = null; break; }
    }
    if (post) return { post: post };
    if (at || !parts.length || parts[parts.length - 1] === '..') return { dir: at };
    if (parts.length > 1) return null;
    // 지금 폴더에 없는 이름은 다른 과목, 그다음 블로그 전체의 글에서 찾는다
    var dir = pick(dirs, parts[0]), found = pick(everyPost(), parts[0]);
    return dir ? { dir: dir } : found ? { post: found } : null;
  }

  // ── 화면 ──

  var box, screen, log, line, prompt, input, opener;

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = 'terminal__' + cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function link(url, text) {
    var a = el('a', '', text);
    a.href = url;
    return a;
  }
  function print() {                               // 요소나 글자를 한 덩어리로 찍는다
    var block = el('div', 'block');
    Array.prototype.forEach.call(arguments, function (part) {
      block.appendChild(typeof part === 'string' ? el('p', '', part) : part);
    });
    log.appendChild(block);
    return block;
  }
  function marvin(text) { return print('marvin: ' + text); }
  function fail(text) { marvin(text); return false; } // 명령이 false 를 주면 실패다

  // 글꼴마다 한글과 기호의 폭이 달라 칸이 어긋난다. 글자의 실제 폭을 재어 칸보다 넓으면
  // 줄이고, 두 칸 글자는 본문처럼 조금(1.1배까지) 키우고, 그래도 모자란 폭은 자간으로 채운다.
  // 대체 글꼴은 문서의 언어에 따라 달라지므로 canvas 가 아니라 화면 안에서 잰다.
  var gap = {}, unit = 0;
  // 글자와 그 위에 얹힌 부호(x̄)를 한 덩어리로 자른다
  function clusters(text) {
    var out = [];
    Array.from(text).forEach(function (ch) {
      if (out.length && !T.cells(ch)) out[out.length - 1] += ch;
      else out.push(ch);
    });
    return out;
  }
  // 한글과 점자는 어느 글꼴에서나 글자마다 폭이 같으므로 하나만 재어 같이 쓴다
  function kin(c) { return c >= '가' && c <= '힣' ? '가' : c >= '\u2800' && c <= '\u28ff' ? '\u28ff' : c; }
  function measure(text) {
    var fresh = Array.from(new Set(clusters(text).map(kin))).filter(function (c) { return !(c in gap) && !(c.length === 1 && c >= ' ' && c <= '~'); });
    if (!fresh.length && unit) return;
    var probe = el('div', 'probe');
    ['0'].concat(fresh).forEach(function (c) { probe.appendChild(el('span', '', new Array(21).join(c))); });
    box.appendChild(probe);                        // 긴 글이 든 screen 밖에서 재야 다시 배치할 것이 적다
    var wide = Array.prototype.map.call(probe.children, function (x) { return x.getBoundingClientRect().width / 20; });
    probe.remove();
    unit = wide[0];
    var em = parseFloat(getComputedStyle(box).fontSize);
    fresh.forEach(function (c, i) {
      var n = T.size(c), room = n * unit, real = wide[i + 1] || room;
      var scale = Math.floor(Math.min(n > 1 ? 1.1 : 1, room / real) * 100) / 100;
      var space = Math.round((room - real * scale) / (scale * em) * 1e4) / 1e4; // 글자 크기가 바뀌어도(전체 화면) 맞도록 em 으로
      gap[c] = { key: scale + ' ' + space, scale: scale, space: space };
    });
  }
  function fill(node, text) {
    var run = '', now = null;                      // 같은 글자끼리 한 요소로 묶는다
    function flush() {
      if (!run) return;
      var part = now ? el('span', '', run) : document.createTextNode(run);
      if (now) {
        part.style.letterSpacing = now.space + 'em';
        if (now.scale !== 1) part.style.fontSize = now.scale + 'em';
      }
      node.appendChild(part);
      run = '';
    }
    clusters(text).forEach(function (c) {
      var g = gap[kin(c)] || null;
      if ((g && g.key) !== (now && now.key)) { flush(); now = g; }
      run += c;
    });
    flush();
    return node;
  }
  function paint(lines) {
    measure(lines.map(function (line) { return line.map(function (s) { return s.t; }).join(''); }).join(' '));
    return lines.map(function (line) {
      var row = el('div', 'row');
      if (line.id) row.dataset.anchor = line.id;
      line.forEach(function (s) {
        var part = s.href ? el('a') : el('span', s.c);
        if (s.href) part.href = s.href;
        if (s.out) part.dataset.out = '';
        if (s.run) part.dataset.run = s.run;
        if (s.c === 'frame' || s.c === 'dots') part.setAttribute('aria-hidden', 'true');
        if (s.pic) (s.pic.rows = s.pic.rows || [])[s.y] = part;
        row.appendChild(fill(part, s.t));
      });
      if (!line.length) row.textContent = ' ';
      return row;
    });
  }
  function draw(lines) { return print.apply(null, paint(lines)); }
  function columns() {                             // 화면에 들어가는 칸 수
    var css = getComputedStyle(screen);
    return Math.max(32, Math.min(80, Math.floor((screen.clientWidth - parseFloat(css.paddingLeft) - parseFloat(css.paddingRight)) / unit)));
  }
  function welcome() {
    draw(T.home({
      lang: LANG, folders: dirs.length, posts: everyPost().length, here: cwd && { name: cwd.name, title: cwd.title, posts: cwd.posts.length },
      commands: HELP.map(function (h) { return h[2].split(' ')[0]; }).concat('help')
    }, columns()));
    marvin(say('부르셨습니까. help를 치시면 제가 여기서 할 줄 아는 일이 나옵니다. 길지 않습니다.', 'you called. Type help for what I can do in here. The list is short.'));
  }

  // 받거나 그리는 동안 화면 아래에서 도는 표시. 모양은 Zed 에이전트 패널의 것(생성 중의 SpinnerLabel)이다.
  // CSS 가 아니라 타이머로 돌리므로 화면이 정말 굳으면 같이 멈춘다
  var DOTS = Array.from('⠋⠙⠹⠸⠼⠴⠦⠧⠇⠏'), calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  var spin, tasks = [], beat = 0, frame = 0;
  function working(work, job) {                    // work 가 끝날 때까지 돌린다. 금방 끝나는 일에는 보이지 않는다
    var task = { job: job || {}, since: performance.now() };
    tasks.push(task);
    if (!beat) beat = setInterval(turn, calm.matches ? 500 : 100);
    function end() { tasks.splice(tasks.indexOf(task), 1); turn(); }
    work.then(end, end);
    return work;
  }
  function turn() {
    var time = performance.now();
    spin.hidden = !tasks.some(function (t) { return !t.job.stop && time - t.since > 150; });
    if (!spin.hidden) spin.textContent = DOTS[frame++ % DOTS.length];
    if (!tasks.length) { clearInterval(beat); beat = 0; }
  }

  var coarse = window.matchMedia('(pointer: coarse)'); // 화면 키보드를 쓰는 기기
  function promptText() { return '~' + (cwd ? '/' + cwd.name : '') + ' $'; }
  function refresh(top) {                          // top: 방금 친 줄. 결과가 길면 그 줄부터 보인다
    prompt.textContent = asking ? asking.label : promptText();
    input.setAttribute('aria-label', asking ? asking.label : say('명령, 지금 있는 곳은 ', 'Command, currently in ') + (cwd ? cwd.title : '/'));
    screen.scrollTop = screen.scrollHeight;
    if (top) screen.scrollTop = Math.min(screen.scrollTop, top.offsetTop - 14);
  }

  // ── 명령 ──

  function missing(name) {
    return fail(say('"' + name + '"은(는) 여기 없습니다. 아직 쓰이지 않은 글일 수도 있고, 오타일 수도 있습니다.',
      'there is no "' + name + '" here. Either it has not been written yet or it is a typo.'));
  }

  // 받아 온 페이지의 글줄을 조각 { t, c, href } 으로. 수식은 원문 그대로 남는다
  function runsOf(node, self) {                    // self: 그 요소 자신까지(링크나 강조 하나만 떨어져 있을 때)
    var out = [];
    function add(t, href) {
      var last = out[out.length - 1];
      if (last && last.href === href) last.t += t;
      else out.push(href ? { t: t, c: 'link', href: href } : { t: t, c: 'text' });
    }
    function visit(n, href) {
      if (n.nodeType === 3) return add(n.textContent, href);
      if (n.nodeType !== 1 || n.matches('script, style, svg, button, input, .reversefootnote, .thm-head .thm-head')) return;
      if (n.matches('a.footnote')) return add('[' + n.textContent.trim() + ']', n.getAttribute('href'));
      if (n.tagName === 'BR') return add('\u2028', href); // text_screen.js 의 lay 가 여기서 줄을 바꾼다
      if (n.tagName === 'IMG') return n.alt && add(' [' + n.alt.replace(/_/g, ' ') + '] ', href);
      if (n.tagName === 'SUB') { add(' (', href); walk(n, href); add(')', href); return; } // 용어의 원어
      walk(n, n.tagName === 'A' ? n.getAttribute('href') || href : href);
    }
    function walk(parent, href) {
      parent.childNodes.forEach(function (n) { if (!(n.nodeType === 1 && n.matches('.thm-head'))) visit(n, href); });
    }
    if (self) visit(node);
    else walk(node);
    return out.filter(function (r) { return r.t; });
  }
  function hasText(runs) { return runs.some(function (r) { return r.t.trim(); }); }
  function altOf(n) {
    var img = n.tagName === 'IMG' ? n : n.querySelector('img:not(.ix-qr img)'), named = n.matches('[aria-label]') ? n : n.querySelector('[aria-label]'), note = n.querySelector('figcaption');
    var text = ((note && note.textContent) || (img && img.alt) || (named && named.getAttribute('aria-label')) || '').trim();
    return /\s/.test(text) ? text.replace(/\s+/g, ' ') : text.replace(/_+/g, ' '); // torus_2D 는 이름, 'f_n(x) 와 띠' 는 글
  }

  // ── 그림 ──

  // 그림 하나의 덩어리. from 에 원본을 달아 두고, ready() 가 글을 그리기 전에 plan 을 붙인다
  function figures(n) {
    var images = n.tagName === 'P' ? n.querySelectorAll('img:not(.ix-qr img)') : [n];
    return Array.prototype.map.call(images, function (x) {
      var img = x.tagName === 'IMG' ? x : x.querySelector('img:not(.ix-qr img)'), sized = x.matches('.ix') ? x.querySelector('figure') || x : img || x;
      var width = /(?:^|;)\s*width:\s*([\d.]+)(em|%)/.exec(sized.getAttribute('style') || '') || /--ix-w:\s*([\d.]+)(em)/.exec(x.getAttribute('style') || '');
      return { kind: 'figure', text: altOf(x), from: { ix: x.dataset.ix, svg: x.querySelector('svg'), src: img && img.getAttribute('src'), ratio: !width ? 0.6 : Math.min(1, width[1] / (width[2] === '%' ? 100 : TEXT_EM)) } };
    });
  }
  var TEXT_EM = 40;                                // 본문은 57em 이지만, 점이 성기므로 실제 비율보다 크게 그린다
  function eachFigure(blocks, visit) {
    blocks.forEach(function (b) {
      if (b.kind === 'figure') visit(b);
      if (b.blocks) eachFigure(b.blocks, visit);
      if (b.items) b.items.forEach(function (i) { eachFigure(i.blocks, visit); });
    });
  }

  // 그림이 있는 글이면 그리는 데 쓸 것을 받아 놓는다. 하나가 잘못되어도 그 그림만 설명 상자로 남는다
  var engine = null, modules = {}, parts = {};
  function once(name) { return parts[name] = parts[name] || script(name).catch(function (e) { delete parts[name]; throw e; }); }
  function ready(blocks) {
    var all = [];
    eachFigure(blocks, function (b) { all.push(b); });
    if (!all.length) return null;
    var glyphs = all.some(function (b) { return b.from.svg && !b.from.ix; });
    return Promise.all([once('figure_dots.js'), glyphs && once('figure_glyphs.js')].concat(all.map(function (b) {
      return (b.from.ix ? live(b.from) : b.from.svg ? Promise.resolve() : picture(b.from)).catch(function (e) { console.warn('terminal', b.text, e); });
    }))).then(function () {
      var row = parseFloat(getComputedStyle(box).fontSize) * 1.3, rows = Math.max(12, Math.floor(screen.clientHeight / row) - 5);
      all.forEach(function (b) {
        b.plan = function (cols) {
          try {
            var f = b.from.made ? b.from.made() : b.from;
            return f.svg || f.image ? window.FigureDots.plan({ svg: f.svg, image: f.image, width: f.width, height: f.height, labels: f.labels, legend: f.legend, ratio: b.from.ratio },
              { cols: cols, rows: rows, tall: row / unit, math: M, size: T.size, table: window.FigureGlyphs }) : null;
          } catch (e) { console.warn('terminal', b.text, e); return null; }
        };
      });
    }).catch(function (e) { console.warn('terminal', e); });
  }
  // 인터랙티브 그림: 글 페이지와 같은 엔진으로 처음 상태를 그린다. 안 되면 정적 그림이 남아 있다
  function live(from) {
    var root = here.replace(/custom\/hidden\/[^/]*$/, 'interactive/');
    var spec = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(from.ix), function (c) { return c.charCodeAt(0); })));
    engine = engine || import(root + 'engine.js').catch(function (e) { engine = null; throw e; });
    return Promise.all([engine].concat((spec.import || []).map(function (name) {
      if (!/^[a-z][a-z0-9_]*$/.test(name)) throw new Error('모듈 이름이 아님');
      return modules[name] = modules[name] || import(root + 'modules/' + name + '.js').catch(function (e) { delete modules[name]; throw e; });
    }))).then(function (got) {
      var E = got[0], kit = {};
      (spec.import || []).forEach(function (name, i) { kit[name] = got[i + 1].default; });
      from.made = function () {                    // 계산은 그 자리에 이르렀을 때
        try {
          var model = E.compileSpec(spec, kit), frame = E.makeFrame(model, 'dots-'), now = E.render(model, E.initialState(model), frame);
          var doc = new DOMParser().parseFromString("<svg xmlns='http://www.w3.org/2000/svg' xmlns:xlink='http://www.w3.org/1999/xlink' viewBox='0 0 " + frame.W + ' ' + frame.H + "'>" + E.clipDefs(frame) + now.scene + '</svg>', 'image/svg+xml');
          if (doc.querySelector('parsererror')) throw new Error('그림을 읽지 못함');
          return {
            svg: doc.documentElement,
            labels: now.labels.map(function (l) {
              return { text: tex(E, l.tex), x: l.x, y: l.y, side: /left/.test(l.pos) ? 'left' : /right/.test(l.pos) ? 'right' : '', row: /above/.test(l.pos) ? -1 : /below/.test(l.pos) ? 1 : 0, c: ink(E.STYLE[l.style]) };
            }),
            legend: now.legend.map(function (l, i) {
              var color = /(?:stroke|fill)='(#[^']*)'/.exec(model.legend[i].swatch);
              return { t: tex(E, l), c: ink(color && color[1]) };
            })
          };
        } catch (e) { console.warn('terminal', e); return from; }
      };
    });
  }
  function tex(E, source) {
    var text = /^\$[^$]*\$$/.test(source) ? source.slice(1, -1) : source;
    text = M.inline(text);
    return text == null ? E.texToText(source) : text;
  }
  function ink(color) {
    var t = window.FigureDots.tone(color || '#000', 1);
    return t && t !== 'erase' ? window.FigureDots.names[t.tone] : 'text';
  }
  function picture(from) {                         // png 와 파일로 남은 svg
    return new Promise(function (resolve, reject) {
      var image = new Image();
      image.onload = function () { from.image = image.src; from.width = image.naturalWidth || 4; from.height = image.naturalHeight || 3; resolve(); };
      image.onerror = function () { reject(new Error(from.src)); };
      image.src = from.src;
    });
  }

  // 화면 가까이 온 덩어리의 그림을 찍는다
  var watch = null;
  function lazy(part, pics) {
    watch = watch || new IntersectionObserver(function (list) {
      list.forEach(function (x) {
        if (!x.isIntersecting) return;
        watch.unobserve(x.target);
        x.target.pics.forEach(dot);
      });
    }, { root: screen, rootMargin: '600px 0px' });
    part.pics = pics;
    watch.observe(part);
  }
  function dot(pic) {
    if (pic.done) return;
    pic.done = true;
    working(window.FigureDots.draw(pic).then(function (lines) {
      measure(lines.map(function (l) { return l.map(function (s) { return s.t; }).join(''); }).join(''));
      lines.forEach(function (l, y) {
        pic.rows[y].textContent = '';
        l.forEach(function (s) { pic.rows[y].appendChild(fill(el('span', s.c), s.t)); });
      });
      pic.rows = null;
    }).catch(function (e) { console.warn('terminal', e); }));
  }

  // 받아 온 페이지의 본문을 text_screen.js 가 받는 덩어리로 자른다
  function cutUp(parent) {
    var blocks = [], loose = [];
    function flush() { if (hasText(loose)) blocks.push({ kind: 'text', runs: loose }); loose = []; }
    function add(b) { flush(); blocks.push(b); }
    parent.childNodes.forEach(function (n) {
      if (n.nodeType === 3) { loose.push({ t: n.textContent, c: 'text' }); return; }
      if (n.nodeType !== 1 || n.matches('aside, nav, script, style, summary, button, .notice, [class*="notice--"], .thm-head')) return;
      var tag = n.tagName, mark = n.querySelector('.thm-head'), runs;
      if (/^H[1-6]$/.test(tag)) add({ kind: 'head', id: n.id, runs: runsOf(n) });
      else if (/^[OU]L$/.test(tag)) {
        var from = +n.getAttribute('start') || 1;
        add({ kind: 'list', items: Array.prototype.filter.call(n.children, function (li) { return li.tagName === 'LI'; }).map(function (li, i) {
          return { id: li.id, mark: tag === 'OL' ? from + i + '.' : '-', blocks: cutUp(li) };
        }) });
      } else if (n.matches('details.proof, details.proof--alone')) {
        var label = n.querySelector('summary');
        runs = label ? runsOf(label.querySelector('.thm-tag') || label) : [];
        add({ kind: 'proof', runs: hasText(runs) ? runs : [{ t: say('증명', 'Proof'), c: 'text' }], blocks: cutUp(n) });
      } else if (n.matches('figure, .ix, img') || (tag === 'P' && n.querySelector('img') && !n.textContent.trim())) figures(n).forEach(add);
      else if (tag === 'DIV' && mark && mark.parentNode.parentNode === n) {
        var name = mark.querySelector('[id]');
        add({ kind: 'box', id: name && name.id, runs: runsOf(mark), blocks: cutUp(n) });
      } else if (tag === 'BLOCKQUOTE') add({ kind: 'quote', blocks: cutUp(n) });
      else if (tag === 'TABLE') {
        add({ kind: 'table', head: !!n.querySelector('thead'), rows: Array.prototype.map.call(n.rows, function (row) { return Array.prototype.map.call(row.cells, function (c) { return runsOf(c); }); }) });
      } else if (tag === 'PRE') add({ kind: 'code', text: n.textContent });
      else if (tag === 'HR') add({ kind: 'rule' });
      else if (n.matches('.footnotes')) {
        flush();
        if (!blocks.length || blocks[blocks.length - 1].kind !== 'rule') add({ kind: 'rule' });
        blocks = blocks.concat(cutUp(n));
      }
      else if (tag === 'P') { runs = runsOf(n); if (hasText(runs)) add({ kind: 'text', runs: runs }); }
      else if (/^(DIV|SECTION|DETAILS)$/.test(tag)) { flush(); blocks = blocks.concat(cutUp(n)); }
      else loose = loose.concat(runsOf(n, true));
    });
    flush();
    return blocks;
  }

  function load(post) {                            // 글의 페이지를 받아 조판할 자료로
    return fetch(post.url).then(function (r) {
      if (!r.ok) throw new Error(r.status);
      return r.text();
    }).then(function (html) {
      var page = new DOMParser().parseFromString(html, 'text/html');
      var meta = page.querySelector('meta[name="description"]'), body = page.querySelector('.page__content');
      var made = page.querySelector('.page__dates .dt-published'), edited = page.querySelector('.page__dates .dt-updated');
      if (!body) throw new Error('본문 없음');
      return {
        title: post.title, subject: post.dir.title, path: pathOf(post), url: post.url, address: location.origin + post.url,
        date: [made && made.textContent.trim(), edited && say('고침 ', 'revised ') + edited.textContent.trim()].filter(Boolean).join(', '),
        summary: meta ? meta.content : '', before: (before[post.url] || []).slice(0, 4), blocks: cutUp(body)
      };
    });
  }
  function sorry(block, post) {
    block.textContent = '';
    block.appendChild(el('p', '', say('본문을 받아 오지 못했습니다. ', 'The text could not be fetched. ')));
    var way = link(post.url, say('글 페이지로 가기', 'Go to the actual page'));
    way.dataset.out = '';
    block.lastChild.appendChild(way);
  }
  function put(block, lines) {
    var part = el('div', 'part');                  // 화면 밖의 덩어리는 그리지 않게 하고, 줄 수로 높이를 미리 알린다
    paint(lines).forEach(function (row) { part.appendChild(row); });
    part.style.containIntrinsicHeight = lines.length * 1.3 + 'em';
    block.appendChild(part);
    var pics = lines.reduce(function (all, l) { return all.concat(l.filter(function (s) { return s.pic && all.indexOf(s.pic) < 0; }).map(function (s) { return s.pic; })); }, []);
    if (pics.length) lazy(part, pics);
  }
  function scrollTo(node) { screen.scrollTop += node.getBoundingClientRect().top - screen.getBoundingClientRect().top - 14; }
  function anchor(block, id) {
    return Array.prototype.filter.call(block.querySelectorAll('[data-anchor]'), function (row) { return row.dataset.anchor === id; })[0];
  }

  // 글 전체를 그린다. 한 번에 몇 줄씩만 그려 긴 글에서도 화면이 멈추지 않는다
  // 다 그리면 true, 못 받았거나 멈췄으면 false 로 끝나는 약속을 준다. job.stop 이면 그리다 만다
  function read(post, target, job) {
    var block = print(), echo = block.previousSibling;
    if (!echo || echo.className) echo = block;     // 이어 친 줄의 두 번째부터는 앞이 명령 줄이 아니라 앞 명령의 결과다
    block.setAttribute('aria-live', 'off');        // 긴 글을 통째로 읽어 내리지 않게
    if (coarse.matches) input.blur();              // 화면 키보드를 내려 읽을 자리를 낸다
    return working(Promise.all([load(post), M || script('math_text.js')]).then(function (got) {
      M = M || window.MathText.create(window.KATEX_MACROS || {}, T.size);
      return Promise.resolve(ready(got[0].blocks)).then(function () { return got; });
    }).then(function (got) {
      if (job.stop) { block.remove(); return false; }
      var page = T.article(got[0], LANG, columns(), M), i = 0, wait = [], placed = false;
      block.textContent = '';
      put(block, page.head);
      return new Promise(function (finish, broken) {
        function step() {
          if (!block.isConnected || job.stop) return finish(false);
          var begin = performance.now();
          while ((wait.length || i < page.count) && performance.now() - begin < 10) {
            if (!wait.length) wait = page.part(i++);
            put(block, wait.splice(0, 16));        // 긴 증명 하나도 여러 번에 나누어
          }
          var done = !wait.length && i === page.count;
          if (done) put(block, [[], [{ t: say('글의 끝입니다.', 'End of the post.'), c: 'dim' }]]);
          if (!placed) {                           // 글의 처음(링크가 가리킨 자리가 있으면 그 자리)이 화면 위에 올 때까지
            var row = target && anchor(block, target);
            if (!target || row || done) {
              scrollTo(row || echo);
              placed = Math.abs((row || echo).getBoundingClientRect().top - screen.getBoundingClientRect().top - 14) < 2;
            }
          }
          if (done) finish(true);
          else requestAnimationFrame(function () { try { step(); } catch (e) { broken(e); } });
        }
        step();
      });
    }).catch(function (e) {
      console.warn('terminal', e);
      if (job.stop) block.remove();
      else { sorry(block, post); refresh(echo); }
      return false;
    }), job);
  }

  // 화면 속의 링크. 글과 과목은 터미널 안에서, 나머지는 보통 링크처럼 연다
  function follow(e) {
    var a = e.target.closest('a[href]');
    if (!a || 'out' in a.dataset || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button) return;
    if (a.dataset.run) { e.preventDefault(); if (!asking) run(a.dataset.run); return; } // 묻는 중에는 대답이 먼저다
    var parts = a.getAttribute('href').split('#'), url = parts[0].replace(/(\.html|\/)$/, ''), id = parts[1];
    try { id = id && decodeURIComponent(id); } catch (err) { /* 적힌 그대로 찾는다 */ }
    if (!url && id) {
      e.preventDefault();
      var row = anchor(a.closest('.terminal__block'), id);
      if (row) scrollTo(row);
      return;
    }
    var post = everyPost().filter(function (p) { return p.url === url; })[0], dir = dirs.filter(function (d) { return d.url === url + '/'; })[0];
    if (!post && !dir) return;
    e.preventDefault();
    if (post) { echoed('open ' + pathOf(post) + (id ? '#' + id : '')); read(post, id, {}); }
    else run('ls ' + pathOf(dir));
  }

  var COMMANDS = {
    help: function () {
      draw(T.pairs(HELP.map(function (h) { return ko ? [h[0], h[1]] : [h[2], h[3]]; }), columns()));
      print(el('p', 'dim', say('이어 치기', 'Several at once')));
      draw(T.pairs(say([
        ['cd 군론 && ls', '앞의 것이 되면 다음 것을'],
        ['cat 글 || ls', '앞의 것이 안 되면 다음 것을'],
        ['pwd ; ls', '되든 안 되든 차례로'],
        ['ls | grep 낱말', '그 말이 든 줄만']
      ], [
        ['cd topology && ls', 'the next one if the first works'],
        ['cat post || ls', 'the next one if the first fails'],
        ['pwd ; ls', 'both, in order'],
        ['ls | grep word', 'only the lines with that word']
      ]), columns()));
      print(el('p', 'dim', say(
        '옅은 글자는 제안입니다. 오른쪽 화살표나 End로, 폰에서는 눌러서 받습니다. 탭은 이름을 마저 적고, 한 번 더 누르면 후보를 보입니다. 위아래 화살표는 앞서 친 명령, Ctrl+C는 멈춤입니다.',
        'Faint letters are a suggestion: take it with the right arrow or End, or tap it. Tab completes a name, and once more lists the candidates. Up and down bring back earlier commands, Ctrl+C stops.')));
    },
    ls: function (arg) {
      var at = resolve(arg.replace(/(^|\s)-\w+/g, '').trim() || '.');
      if (!at) return missing(arg);
      if (at.post) return draw(T.pairs([[at.post.name, at.post.title, at.post.url]], columns()));
      if (at.dir) return draw(T.folder(at.dir, LANG, columns()));
      draw(T.shelf(families.map(function (f) {
        return { title: f.title, folders: dirs.filter(function (d) { return d.family === f.key; }).map(function (d) {
          return { name: d.name, title: d.title, url: d.url, posts: d.posts.length };
        }) };
      }).filter(function (g) { return g.folders.length; }), columns()));
    },
    cd: function (arg) {
      if (plain(arg) === 'llm_workshop' && ko) {
        var note = marvin('거기는 제 작업실이라 폴더로 묶어 두지 않았습니다. 굳이 보시겠다면 ');
        note.lastChild.appendChild(link('/ko/llm_workshop/', '문은 이쪽입니다'));
        note.lastChild.appendChild(document.createTextNode('.'));
        return false;
      }
      if (/^\.\.\/?$/.test(arg) && !cwd) return fail(say('더 위는 없습니다. 있어도 별것 없었을 겁니다.', 'there is nothing above this. I doubt it would have helped.'));
      var at = arg === '-' ? { dir: previous } : resolve(arg || '/');
      if (!at) return missing(arg);
      if (at.post) return fail(say('그건 폴더가 아니라 글입니다. cat이나 open을 쓰십시오.', 'that is a post, not a folder. Try cat or open.'));
      previous = cwd;
      cwd = at.dir;
    },
    pwd: function () { print(pathOf(cwd)); },
    cat: function (arg, job) {
      if (!arg) return fail(say('무엇을 읽어 드릴지 적어 주셔야 합니다.', 'read what, exactly?'));
      var at = resolve(arg);
      if (!at) return missing(arg);
      if (!at.post) return fail(say('폴더는 읽을 수 없습니다. ls로 안을 보십시오.', 'that is a folder. ls shows what is inside.'));
      var post = at.post, block = print();
      return working(load(post).then(function (p) {
        if (job.stop) return false;
        block.textContent = '';
        put(block, T.preview(p, LANG, columns()));
        return true;
      }).catch(function () { sorry(block, post); return false; }).then(function (good) {
        if (job.stop) block.remove();
        else if (block.isConnected) refresh(job.echo);
        return good;
      }), job);
    },
    open: function (arg, job) {
      if (!arg) return fail(say('문을 여는 일이라면 익숙합니다. 어느 문인지만 적어 주십시오.', 'opening doors is what I am for. Tell me which one.'));
      var hash = arg.split('#'), at = resolve(hash[0]);
      if (!at) return missing(arg);
      if (at.post) return read(at.post, hash[1], job);
      return COMMANDS.ls(arg);                     // 폴더는 열면 안이 보인다
    },
    find: function (arg) {
      var key = plain(arg.replace(/^["']|["']$/g, ''));
      if (!key) return fail(say('찾을 낱말이 비어 있습니다.', 'the word to look for is empty.'));
      var hits = everyPost().filter(function (p) { return plain(p.title).indexOf(key) >= 0 || plain(p.name).indexOf(key) >= 0; });
      if (!hits.length) return fail(say('제목에 그 말이 든 글은 없습니다.', 'no title contains that.'));
      draw(T.pairs(hits.slice(0, 40).map(function (p) { return [pathOf(p), p.title, p.url]; }), columns()));
      if (hits.length > 40) print(el('p', 'dim', say('그 밖에 ' + (hits.length - 40) + '편', (hits.length - 40) + ' more')));
    },
    clear: function () { log.textContent = ''; },
    exit: function () { box.close(); },
    echo: function (arg) { print(arg); },
    date: function () { print(new Date().toLocaleString(LANG)); },
    whoami: function () { marvin(say('방문하신 분입니다. 저는 그 이상 묻지 않습니다.', 'a visitor. I do not ask for more than that.')); },
    qed: function () { box.close(); window.runHidden('qed'); },
    hello: function () { marvin(say('안녕하십니까. 저는 늘 이 정도입니다.', 'hello. This is about as well as I ever am.')); },
    marvin: function () { marvin(say('이미 와 있습니다.', 'I am already here.')); },
    sudo: function (arg) {
      if (/^rm\b/.test(arg)) return COMMANDS.rm();
      return fail(say('권한은 전부 이 블로그의 주인에게 있습니다. 그리고 그 사람도 결국 저에게 시킵니다.', 'every permission here belongs to the owner, who then asks me to do it anyway.'));
    },
    rm: function () { return fail(say('지우지 않았습니다. 지우면 되살리는 것도 제 일이 됩니다.', 'nothing was deleted. Restoring it would have been my job as well.')); },
    vim: function () { return fail(say('열지 않았습니다. 곧 나가는 법을 물으실 텐데, 그 대답까지 맡고 싶지는 않습니다.', 'I left it closed. You would soon ask how to get out, and I would rather not take that on too.')); },
    git: function () { return fail(say('커밋은 주인이 시킬 때만 합니다. 저도 그 규칙을 어겨서 좋을 것이 없었습니다.', 'I commit only when the owner says so. Breaking that rule has never improved my day.')); },
    man: function (arg, job) {
      var topic = plain(arg);
      if (!topic) return fail(say('무엇의 설명서 말씀입니까.', 'the manual for what?'));
      if (topic === 'marvin' || topic === '마빈') {
        var about = el('p', '', say('함께 보기  ', 'SEE ALSO  '));
        about.appendChild(link('/' + LANG + '/about-Marvin', say('Marvin 소개', 'About Marvin')));
        return print(
          say('이름      marvin, 시키는 일을 하는 프로그램', 'NAME      marvin, does what it is told'),
          say('사용법    marvin [할 일]', 'SYNOPSIS  marvin [chore]'),
          say('설명      할 일을 주면 합니다. 주지 않으면 기다립니다. 겉으로는 둘이 잘 구별되지 않습니다.', 'DESCRIPTION  Given a chore, does it. Given none, waits. The two look much the same from outside.'),
          say('옵션      --cheerful  받아들이지만 효과는 없습니다.', 'OPTIONS   --cheerful  accepted, has no effect.'),
          say('버그      기분. 재현은 쉬우나 고칠 계획이 없습니다.', 'BUGS      Mood. Easy to reproduce, no fix planned.'),
          about);
      }
      var row = HELP.filter(function (h) { return h[2].split(' ')[0] === arg; })[0];
      if (row) return draw(T.pairs([ko ? [row[0], row[1]] : [row[2], row[3]]], columns()));
      return more().then(function (m) { return m.man(arg, job); }, unread);
    }
  };

  // ── 나중에 받는 명령 ──

  var extra = null;
  function more() {
    return extra = extra || working(once('terminal_more.js').then(function () {
      return window.TerminalMore({
        LANG: LANG, T: T, say: say, el: el, print: print, paint: paint, put: put, working: working, fail: fail, marvin: marvin, missing: missing, refresh: refresh, columns: columns,
        plain: plain, resolve: resolve, pathOf: pathOf, posts: everyPost, before: before, cutUp: cutUp, ready: ready, ask: ask,
        unit: function () { return unit; }, math: function () { return M; },
        loadMath: function () { return M ? Promise.resolve() : once('math_text.js').then(function () { M = M || window.MathText.create(window.KATEX_MACROS || {}, T.size); }); }
      });
    }).catch(function (e) { extra = null; throw e; }));
  }
  function unread(e) {
    console.warn('terminal', e);
    return fail(say('그 명령을 받아 오지 못했습니다. 다시 쳐 보십시오.', 'that command could not be fetched. Try it again.'));
  }
  ['fortune', 'tree', 'neofetch', 'guestbook', 'sl'].forEach(function (name) {
    COMMANDS[name] = function (arg, job) { return more().then(function (m) { return job.stop ? false : m[name](arg, job); }, unread); };
  });

  // 명령이 되묻는다. 대답은 약속으로 주고, Ctrl+C 면 null. secret 이면 친 것을 가린다
  var asking = null;
  function ask(label, option) {
    return new Promise(function (done) {
      asking = { label: label, secret: !!(option && option.secret), done: done };
      input.type = asking.secret ? 'password' : 'text';
      input.setAttribute('autocomplete', asking.secret ? 'new-password' : 'off');
      hint();
      refresh();
    });
  }
  function answer(text) {
    var was = asking;
    asking = null;
    input.value = '';
    input.type = 'text';
    input.setAttribute('autocomplete', 'off');
    if (text !== null) {
      var echo = el('p');
      echo.appendChild(el('span', 'brass', was.label + ' '));
      echo.appendChild(document.createTextNode(was.secret ? '****' : text));
      log.appendChild(echo);
    }
    refresh();
    was.done(text);
  }

  var lost = 0;
  function echoed(text) {
    var echo = el('p');
    echo.appendChild(el('span', 'brass', promptText() + ' '));
    echo.appendChild(document.createTextNode(text));
    log.appendChild(echo);
    return echo;
  }

  // ── 이어 치기 ──

  // 한 줄을 && || ; | 에서 나눈다: [{ op: 앞에 놓인 기호, text, start: 줄에서의 자리 }]. 따옴표 안은 그대로 둔다.
  // 낱말 가운데의 따옴표(Green's)와 닫히지 않은 따옴표는 글자로 본다
  function cutLine(text) {
    var out = [{ op: ';', text: '', start: 0 }], quote = '';
    for (var i = 0; i < text.length; i++) {
      var c = text[i], op = null;
      if (quote) { if (c === quote) quote = ''; }
      else if (/["']/.test(c) && (!i || /[\s;&|]/.test(text[i - 1])) && text.indexOf(c, i + 1) > 0) quote = c;
      else op = /^(&&|\|\||[;|])/.exec(text.slice(i, i + 2));
      if (op) {
        i += op[0].length - 1;
        out.push({ op: op[0], text: '', start: i + 1 });
      } else out[out.length - 1].text += c;
    }
    return out;
  }
  function wrong(parts) {                          // 문법이 틀렸으면 그 까닭
    for (var i = 0; i < parts.length; i++) {
      var op = i ? parts[i].op : parts[1] && parts[1].op;
      if (op && !parts[i].text.trim()) return say('"' + op + '" ' + (i ? '뒤' : '앞') + '가 비어 있습니다. 저는 짐작해서 채우지 않습니다.', 'nothing ' + (i ? 'after' : 'before') + ' "' + op + '". I do not fill in blanks by guessing.');
      if (i && op === '|' && !/^\s*(grep|find)\s+\S/.test(parts[i].text)) return say('"|" 뒤에는 "grep 낱말"만 놓을 수 있습니다.', 'only "grep word" can follow "|".');
    }
    return '';
  }
  // | grep: from 뒤에 찍힌 것에서 그 말이 든 줄만 남긴다
  function sieve(from, text) {
    var key = plain(unquote(text.trim().replace(/^\S+\s+/, ''))), hits = [];
    while (log.lastChild && log.lastChild !== from) {
      var node = log.lastChild;
      hits = Array.prototype.filter.call(node.querySelectorAll('.terminal__row, p'), function (row) { return plain(row.textContent).indexOf(key) >= 0; }).concat(hits);
      node.remove();
    }
    if (!hits.length) return fail(say('그 말이 든 줄은 없습니다.', 'no line contains that.'));
    print.apply(null, hits);
    return true;
  }
  function unquote(text) { return text.replace(/^(["'])(.*)\1$/, '$2'); }

  function one(text, job) {                        // 명령 하나. 성공했는지를, 오래 걸리면 그 약속을 준다
    var m = /^(\S+)\s*([\s\S]*)$/.exec(text.trim());
    if (!m) return true;
    var typed = m[1].normalize('NFC').toLowerCase(), has = Object.prototype.hasOwnProperty;
    var name = has.call(ALIAS, typed) ? ALIAS[typed] : typed;
    if (has.call(COMMANDS, name)) return COMMANDS[name](m[2].normalize('NFC').trim(), job);
    print(m[1] + ': ' + UNKNOWN[lost++ % UNKNOWN.length]);
    return false;
  }

  function perform(text) {
    var parts = cutLine(text), i = 0, good = true;
    var job = now = { stop: false, echo: echoed(text) }, halted = new Promise(function (resolve) { job.halt = resolve; });
    if (parts.length > 1 && parts[parts.length - 1].op === ';' && !parts[parts.length - 1].text.trim()) parts.pop(); // 끝의 ; 는 괜찮다
    var why = wrong(parts);
    if (why) { fail(why); refresh(job.echo); return; }
    return (function next() {
      if (job.stop) { print('^C'); refresh(); return; }
      if (i >= parts.length || !box.open) return;  // exit 뒤의 것은 돌지 않는다
      var part = parts[i++], pipes = [];
      while (i < parts.length && parts[i].op === '|') pipes.push(parts[i++]);
      if ((part.op === '&&' && !good) || (part.op === '||' && good)) return next();
      var from = log.lastChild, result = one(part.text, job);
      if (box.open) refresh(job.echo);
      return Promise.race([result, halted]).then(function (ok) {
        good = ok !== false && !job.stop;
        pipes.forEach(function (pipe) { if (good) { good = sieve(from, pipe.text); refresh(job.echo); } });
        return next();
      });
    })();
  }

  // 먼저 친 줄이 끝나야 다음 줄이 돈다. Ctrl+C 는 도는 것과 기다리는 것을 모두 멈춘다
  var now = null, queue = Promise.resolve(), jobs = 0, round = 0;
  function run(text) {
    var mine = round;
    jobs++;
    queue = queue.then(function () { if (mine === round) return perform(text); })
      .catch(function (e) { console.warn('terminal', e); }).then(function () { jobs--; });
  }
  function interrupt() {
    round++;
    now.stop = true;
    now.halt(false);
    if (asking) answer(null);
  }

  // ── 자동완성 ──

  // 겹치는 앞부분. 대소문자와 띄어쓰기, 밑줄은 한 글자씩 같으므로 길이가 어긋나지 않는다
  function shared(names) {
    return names.reduce(function (a, b) {
      var i = 0;
      while (i < a.length && i < b.length && plainChar(a[i]) === plainChar(b[i])) i++;
      return a.slice(0, i);
    });
  }
  function plainChar(c) { return /[\s_-]/.test(c) ? '_' : c.toLowerCase(); }
  function starts(name, head) {
    return name.length >= head.length && Array.prototype.every.call(head, function (c, i) { return plainChar(c) === plainChar(name[i]); });
  }

  // 커서 앞의 글자에서 마지막 명령의 마지막 낱말을 채울 후보: { head: 그대로 둘 앞부분, stem: 채우던 것, names }
  function candidates(text) {
    var parts = cutLine(text), last = parts[parts.length - 1], before = text.slice(0, last.start), piece = last.text;
    var m = /^(\s*(tree)\s+-L\s*\d+\s+)([\s\S]*)$/i.exec(piece) || /^(\s*(\S+)\s+)([\s\S]*)$/.exec(piece), stem, names = [];
    if (!m) {
      stem = piece.trim();
      if (last.op === '|') names = ['grep'];
      else {
        names = HELP.map(function (h) { return h[2].split(' ')[0]; }).concat('help');
        // 도움말에 없는 것은 두 글자 이상 맞게 쳤을 때만 아는 척한다
        if (stem.length > 1 && !names.some(function (n) { return starts(n, stem); })) names = Object.keys(COMMANDS).concat(Object.keys(ALIAS));
      }
      names = names.filter(function (n) { return starts(n, stem); }).map(function (n) { return n + ' '; });
      return { head: before + piece.slice(0, piece.length - piece.trimStart().length), stem: piece.trimStart(), names: names };
    }
    var command = m[2].toLowerCase(), arg = m[3], quote = /^["']/.test(arg) ? arg[0] : '', cut = Math.max(quote.length, arg.lastIndexOf('/') + 1);
    command = Object.prototype.hasOwnProperty.call(ALIAS, command) ? ALIAS[command] : command;
    stem = arg.slice(cut);
    var got = { head: before + m[1] + arg.slice(0, cut), stem: stem, names: names, folder: arg.slice(quote.length, cut) };
    if (command === 'guestbook') {
      got.names = ['write', 'undo'].filter(function (n) { return stem && starts(n, stem); });
      return got;
    }
    if (command === 'man') {
      got = { head: before + m[1], stem: arg };    // 용어에는 빗금이 들기도 하므로 자르지 않는다
      if (!manual) {                               // 용어의 이름은 여기까지 쳤을 때 받는다
        manual = true;
        more().then(function (x) { return x.index().then(function () { manual = x; if (box.open) hint(); }); }).catch(function (e) { manual = null; console.warn('terminal', e); });
      }
      stem = arg;
      got.names = HELP.map(function (h) { return h[2].split(' ')[0]; }).concat('marvin').concat(manual && manual.names ? manual.names() : []).filter(function (n) { return stem && starts(n, stem); });
      got.names = got.names.filter(function (n, i) { return got.names.indexOf(n) === i; }).sort(function (a, b) { return a.length - b.length; });
      return got;
    }
    if (last.op === '|' || !/^(ls|cd|cat|open|tree|fortune)$/.test(command)) return got;
    var inside = got.folder, at = inside ? resolve(inside) : { dir: command === 'cd' ? null : cwd };
    if (!at || at.post) return got;
    var posts = command === 'cd' ? [] : at.dir ? at.dir.posts : [];
    got.items = at.dir ? posts : dirs;
    // 지금 폴더에 없으면 과목에서, 그다음 블로그 전체의 글에서. slug 가 먼저고 제목이 다음이다
    var pools = inside || !stem ? [got.items] : [got.items, dirs, command === 'cd' ? [] : everyPost()];
    pools.some(function (items) {
      return ['name', 'title'].some(function (field) {
        got.names = items.filter(function (x) { return starts(x[field], stem); }).map(function (x) { return x[field] + (x.posts ? '/' : quote); });
        return got.names.length;
      });
    });
    got.names = got.names.filter(function (n, i) { return got.names.indexOf(n) === i; });
    return got;
  }

  var manual = null;                               // 용어 이름을 다 받으면 terminal_more.js 의 명령들
  function complete() {
    if (asking) return;
    var at = input.selectionStart, text = input.value.slice(0, at), rest = input.value.slice(at), got = candidates(text);
    if (got.items && !got.stem && got.items.length > 1) { run('ls ' + (got.folder || '.')); return; } // 폴더 안을 통째로 묻는 셈이다
    if (!got.names.length) return;
    var filled = got.head + shared(got.names);
    if (got.names.length > 1 && filled.length <= text.length) {
      print(got.names.slice(0, 60).join('   ') + (got.names.length > 60 ? '   …' : ''));
      refresh();
      return;
    }
    input.value = filled + rest;
    input.setSelectionRange(filled.length, filled.length);
    hint();
  }

  // 커서 뒤의 옅은 제안. 첫 후보의 나머지를 보이고, 한글을 조합하는 동안과 커서가 줄 끝이 아닐 때는 감춘다
  var ghost, offered = '', composing = false;
  function hint() {
    var text = input.value, got = !composing && !asking && text && input.selectionStart === text.length && input.selectionEnd === text.length ? candidates(text) : null;
    offered = got && got.stem && got.names.length ? got.names[0].slice(got.stem.length) : '';
    ghost.firstChild.textContent = offered ? text : '';
    ghost.lastChild.textContent = offered;
    if (offered && ghost.scrollWidth > ghost.clientWidth) ghost.firstChild.textContent = ghost.lastChild.textContent = offered = ''; // 줄이 넘치면 자리가 맞지 않는다
  }
  function accept() {
    input.value += offered;
    input.setSelectionRange(input.value.length, input.value.length);
    hint();
  }

  // ── 열고 닫기 ──

  var past = [], cursor = 0, draft = '', tabbed = 0;
  try { past = JSON.parse(sessionStorage.getItem('terminal')) || []; } catch (e) { /* 저장소를 못 쓰면 이번 화면에서만 기억한다 */ }

  function recall(step) {
    if (asking) return;
    if (cursor === past.length) draft = input.value;
    cursor = Math.max(0, Math.min(past.length, cursor + step));
    input.value = cursor === past.length ? draft : past[cursor];
    hint();
  }

  function submit() {
    if (asking) return answer(input.value);
    var text = input.value;
    input.value = '';
    if (text.trim() && text !== past[past.length - 1]) {
      past = past.concat(text).slice(-50);
      try { sessionStorage.setItem('terminal', JSON.stringify(past)); } catch (e) { /* 위와 같다 */ }
    }
    cursor = past.length;
    draft = '';
    hint();
    run(text);
  }

  function onKey(e) {
    if (e.key === 'Tab' && !e.shiftKey && !e.ctrlKey && !e.altKey && !e.metaKey) {
      if (!input.value && !e.isComposing) return;  // 빈 줄에서는 탭이 닫기 단추로 넘어간다
      e.preventDefault();
      if (e.timeStamp - tabbed < 60) return;       // 한글 조합 중의 탭은 두 번 오기도 한다
      tabbed = e.timeStamp;
      setTimeout(complete, 0);                     // 조합이 끝난 뒤의 글자로 찾는다
      return;
    }
    if (e.isComposing || e.keyCode === 229) return;
    if (e.key === 'Enter') { e.preventDefault(); submit(); }
    else if (e.key === 'PageUp' || e.key === 'PageDown') { e.preventDefault(); screen.scrollTop += (e.key === 'PageUp' ? -0.85 : 0.85) * screen.clientHeight; }
    else if (e.key === 'ArrowUp') { e.preventDefault(); recall(-1); }
    else if (e.key === 'ArrowDown') { e.preventDefault(); recall(1); }
    else if (offered && (e.key === 'ArrowRight' || e.key === 'End') && !e.shiftKey && !e.ctrlKey && !e.altKey && !e.metaKey) { e.preventDefault(); accept(); }
  }
  function onBreak(e) {                            // Ctrl+C. 고른 글자가 있으면 복사가 먼저다
    if (e.key !== 'c' || !e.ctrlKey || input.selectionStart !== input.selectionEnd || String(window.getSelection())) return;
    e.preventDefault();
    if (jobs) return interrupt();
    print(promptText() + ' ' + input.value + '^C');
    input.value = '';
    hint();
    refresh();
  }

  function make() {
    box = document.createElement('dialog');
    box.className = 'terminal';
    box.setAttribute('aria-label', say('터미널', 'Terminal'));
    screen = el('div', 'screen');
    log = el('div');
    log.setAttribute('role', 'log');
    log.setAttribute('aria-live', 'polite');
    line = el('div', 'line');
    prompt = el('span', 'brass');
    prompt.setAttribute('aria-hidden', 'true');
    input = el('input', 'input');
    input.type = 'text';
    ['autocomplete', 'autocapitalize', 'autocorrect'].forEach(function (a) { input.setAttribute(a, 'off'); });
    input.setAttribute('enterkeyhint', 'go');
    input.spellcheck = false;
    line.appendChild(prompt);
    var field = el('div', 'field');
    ghost = el('div', 'ghost');
    ghost.setAttribute('aria-hidden', 'true');
    ghost.appendChild(el('span'));
    ghost.appendChild(el('span', 'offer'));
    field.appendChild(input);
    field.appendChild(ghost);
    line.appendChild(field);
    spin = el('div', 'spin');
    spin.hidden = true;
    spin.setAttribute('aria-hidden', 'true');
    screen.appendChild(log);
    screen.appendChild(spin);
    screen.appendChild(line);
    box.appendChild(screen);
    var shut = el('button', 'close', say('닫기', 'Close'));
    shut.type = 'button';
    box.appendChild(shut);
    document.body.appendChild(box);

    input.addEventListener('keydown', onKey);
    box.addEventListener('keydown', onBreak);
    input.addEventListener('compositionstart', function () { composing = true; hint(); });
    input.addEventListener('compositionend', function () { composing = false; hint(); });
    ['input', 'keyup', 'click'].forEach(function (type) { input.addEventListener(type, hint); });
    ghost.addEventListener('pointerdown', function (e) { e.preventDefault(); }); // 누르는 동안 화면 키보드가 내려가지 않게
    ghost.addEventListener('click', function () { if (offered) accept(); });
    shut.addEventListener('click', function () { box.close(); });
    box.addEventListener('click', function (e) {
      if (e.target === box) box.close();           // 바깥을 누른 것. 안쪽은 screen 이 다 덮는다
      else if (e.target.closest('a')) follow(e);
      // 화면 키보드가 있는 기기에서는 읽다가 건드려도 키보드가 올라오지 않게, 입력 줄을 눌렀을 때만
      else if (!e.target.closest('button') && (!coarse.matches || line.contains(e.target)) && !String(window.getSelection())) input.focus({ preventScroll: true });
    });
    if (window.visualViewport) ['resize', 'scroll'].forEach(function (type) { window.visualViewport.addEventListener(type, fit); });
    box.addEventListener('close', function () {
      document.body.classList.remove('overflow--hidden');
      if (whole) window.scrollTo(0, scrolled);
      if (pushed) history.back();                  // 쌓아 둔 한 칸을 치운다
      if (opener && opener.isConnected) opener.focus({ preventScroll: true });
    });
  }

  // 화면 키보드가 올라오면 보이는 높이에 맞춘다. 화면을 다 쓸 때만 (terminal.scss 의 @media 와 같은 폭)
  function fit() {
    var seen = window.visualViewport;
    if (!seen || !box.open) return;
    var narrow = window.matchMedia('(max-width: 600px)').matches || (whole && coarse.matches);
    box.style.height = narrow ? seen.height + 'px' : '';
    box.style.top = narrow ? seen.offsetTop + 'px' : '';
    if (narrow && document.activeElement === input) line.scrollIntoView({ block: 'nearest' });
  }

  // whole: 화면 전체로 열렸다. 그때는 기록을 한 칸 쌓아 두어 뒤로 가기가 페이지를 떠나지 않고 터미널만 닫는다
  var greeted = false, whole = false, pushed = false, scrolled = 0;
  window.addEventListener('popstate', function () {
    if (!pushed) return;
    pushed = false;
    if (box.open) box.close();
    else window.scrollTo(0, scrolled);
  });
  function show(from, full) {                      // from: 누른 단추. 낱말로 열었으면 없다
    if (box.open) return;
    whole = !!full;
    scrolled = window.scrollY;
    box.classList.toggle('terminal--full', whole);
    if (whole && !pushed) { history.pushState({ terminal: true }, ''); pushed = true; }
    opener = from || document.activeElement;
    document.body.classList.add('overflow--hidden');
    box.showModal();
    fit();
    gap = {};
    unit = 0;
    measure('');
    var first = !greeted;
    if (first) { greeted = true; welcome(); }
    input.focus({ preventScroll: true });
    refresh(first ? log.firstChild : null);
  }

  function script(name) {
    return new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = here.replace(/[^/]*$/, name);
      s.onload = resolve;
      s.onerror = function () { s.remove(); reject(new Error(name)); };
      document.head.appendChild(s);
    });
  }
  function sheet() {
    return new Promise(function (resolve, reject) {
      var css = document.createElement('link');
      css.rel = 'stylesheet';
      css.href = '/assets/css/terminal.css';
      css.onload = resolve;
      css.onerror = function () { css.remove(); reject(new Error('terminal.css')); };
      document.head.appendChild(css);
    });
  }

  var waiting = false;
  (window.HiddenFeatures = window.HiddenFeatures || {}).terminal = function (from, full) {
    if (box) return show(from, full);
    if (waiting || typeof HTMLDialogElement === 'undefined') return;
    waiting = true;
    Promise.all([
      sheet(),
      script('text_screen.js'),
      fetch('/assets/data/dependencies-' + LANG + '.json').then(function (r) {
        if (!r.ok) throw new Error(r.status);
        return r.json();
      })
    ]).then(function (got) {
      T = window.TextScreen;
      build(got[2]);
      make();
      show(from, full);
    }).catch(function (e) { console.warn('terminal', e); }).then(function () { waiting = false; });
  };
})();
