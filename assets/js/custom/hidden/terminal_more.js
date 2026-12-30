/* 숨은 터미널의 명령 가운데 자료를 더 받아야 하는 것: man fortune tree neofetch guestbook sl.
 * 그 명령을 처음 칠 때(man 은 이름을 채우려고 "man " 까지 쳤을 때) terminal.js 가 불러온다.
 *
 *   man        /assets/data/terms.json (찾아보기와 같은 색인) + man.json (다른 이름, 참고). 뜻은 정의가 있는 글에서 오려 온다
 *   fortune    아무 글이나 하나 받아 그 안의 정의나 정리 상자 하나
 *   tree       의존성 그래프의 required 관계. terminal.js 가 이미 받아 둔 것을 쓴다
 *   neofetch   /assets/data/terminal.json
 *   guestbook  방명록 페이지에서 보낼 곳, 스레드 키, Turnstile 키, 안내 문구를 읽는다. 보내는 내용은 Comments.js 와 같다
 *
 * 여러 파일에 걸친 메모와 기각한 명령은 _includes/CLAUDE.md 에 있다.
 * dev 서버는 초안도 읽으므로 terminal.json 의 drafts 로 거른다. 프로덕션에서는 그 목록이 비어 있다.
 * A 는 terminal.js 가 넘겨주는 도구 모음이다. 명령은 true/false 나 그 약속을 주고, job.stop 이면 그만둔다.
 */
window.TerminalMore = function (A) {
  'use strict';

  var T = A.T, say = A.say, el = A.el, KO = A.LANG === 'ko';
  function s(t, c) { return { t: t, c: c || 'text' }; }
  function go(t, href, run) { return { t: t, c: 'link', href: href, run: run }; }
  function pad(n) { return new Array(Math.max(0, n) + 1).join(' '); }
  function pick(list) { return list[Math.floor(Math.random() * list.length)]; }
  // 줄들 앞에 여백이나 가지를 붙인다. 링크가 찾아올 이름(id)은 지킨다
  function shift(lines, head, rest) {
    return lines.map(function (l, i) {
      var out = [s(i && rest != null ? rest : head, 'frame')].concat(l);
      if (l.id) out.id = l.id;
      return out;
    });
  }

  // ── 자료 ──

  var kept = {};
  function get(url, how) {                         // 한 번 받은 것은 다시 받지 않는다. 실패는 기억하지 않는다
    return kept[url] = kept[url] || fetch(url).then(function (r) {
      if (!r.ok) throw new Error(url + ' ' + r.status);
      return r[how]();
    }).catch(function (e) { delete kept[url]; throw e; });
  }
  function facts() { return get('/assets/data/terminal.json', 'json'); }
  function body(url) {
    return fetch(url).then(function (r) {
      if (!r.ok) throw new Error(url + ' ' + r.status);
      return r.text();
    }).then(function (html) {
      var page = new DOMParser().parseFromString(html, 'text/html').querySelector('.page__content');
      if (!page) throw new Error('본문 없음');
      return page;
    });
  }
  // 글에서 요소 하나를 오려 덩어리로. 글 안의 링크(#def1)는 그 글의 주소를 붙여야 여기서도 통한다
  function clip(node, url) {
    var holder = document.createElement('div');
    holder.appendChild(node.cloneNode(true));
    holder.querySelectorAll('a[href^="#"]').forEach(function (a) { a.setAttribute('href', url + a.getAttribute('href')); });
    return A.cutUp(holder);
  }
  function drawn(blocks, width) {
    return blocks.reduce(function (all, b, i) { return all.concat(i ? [[]] : [], T.block(b, width, A.LANG, A.math())); }, []);
  }
  // 받는 동안 자리를 잡아 두고, 다 되면 그 자리에 그린다. work 는 줄의 배열(이나 약속), 또는 false 를 준다
  function later(job, work) {
    var block = A.print(el('p', 'dim', '…'));
    return Promise.resolve().then(work).then(function (lines) {
      if (job.stop || !lines) { block.remove(); return false; }
      block.textContent = '';
      A.put(block, lines);
      A.refresh(job.echo);
      return true;
    }).catch(function (e) {
      block.remove();
      if (job.stop) return false;
      console.warn('terminal', e);
      A.fail(say('자료를 받아 오지 못했습니다. 다시 치시면 다시 해 보겠습니다.', 'the data could not be fetched. Type it again and I will try again.'));
      A.refresh(job.echo);
      return false;
    });
  }

  // ── man ──

  var terms = null, names = [];                    // terms: [{ id, en, ko, names, main, at: [{ url, id, title }] }]
  // 표제어의 수식을 자판으로 칠 수 있는 글자로: $\mathfrak{a}$-adic → a-adic
  function typed(text) { return String(text || '').replace(/\\[a-zA-Z]+\s*\{([^{}]*)\}/g, '$1').replace(/[$\\{}]/g, '').normalize('NFC').trim(); }
  function pretty(text) {
    return String(text || '').replace(/\$([^$]+)\$/g, function (all, x) { return (A.math() && A.math().inline(x)) || typed(x); });
  }
  function index() {
    if (terms) return Promise.resolve(terms);
    return Promise.all([get('/assets/data/terms.json', 'json'), get('/assets/data/man.json', 'json'), facts()]).then(function (got) {
      var draft = new Set(got[2].drafts), by = {}, list = [];
      A.posts().forEach(function (p) { by[p.url] = p; });
      got[0].forEach(function (t) {
        var all = t.d || [], more = got[1][t.i] || { a: [], s: [] };
        var at = all.map(function (d) {
          var cut = d[1].split('#'), here = KO ? cut[0] : cut[0].replace(/^\/ko\//, '/en/'), post = by[here];
          return draft.has(cut[0]) ? null : { url: post ? here : cut[0], id: cut[1], title: post ? '[' + post.dir.title + '] §' + post.title : d[0] };
        }).filter(Boolean);
        if (all.length && !at.length) return;      // 초안에만 나오는 용어
        list.push({ id: t.i, en: t.e, ko: t.k, main: KO && t.p === 'ko' && t.k ? t.k : t.e, at: at, see: more.s,
          names: [t.e, t.k].concat(more.a).map(typed).filter(Boolean) });
      });
      terms = list;
      names = list.reduce(function (all, t) { return all.concat(t.names); }, []);
      return terms;
    });
  }
  function call(t) { return 'man ' + typed(t.main); }
  function shelf(t) { return '/ko/terms#' + t.id; }
  function listed(found) {
    return T.table(found.slice(0, 24).map(function (t) { return [go(pretty(t.main), shelf(t), call(t)), pretty(t.main === t.en ? t.ko : t.en)]; }), A.columns());
  }

  // 글에서 그 용어가 정의되는 곳: 이탤릭으로 적힌 말과 그 <sub> 병기에서 찾고, 정의 상자 안의 것이 먼저다
  function defined(page, t, id) {
    var want = t.names.map(A.plain), boxed = null, hit = null, near = null;
    page.querySelectorAll('em').forEach(function (em) {
      if (boxed) return;
      var sub = em.querySelector('sub'), first = em.cloneNode(true);
      first.querySelectorAll('sub').forEach(function (x) { x.remove(); });
      var said = [first.textContent, sub && sub.textContent].filter(Boolean).map(function (x) { return A.plain(typed(x.replace(/\\[()]/g, ''))); });
      if (said.some(function (x) { return want.indexOf(x) >= 0; })) { if (em.closest('div.definition')) boxed = em; else hit = hit || em; }
      else if (!near && said.some(function (x) { return want.some(function (w) { return w.length > 3 && x.indexOf(w) >= 0; }); })) near = em;
    });
    var node = (id && page.querySelector('[id="' + CSS.escape(id) + '"]')) || boxed || hit || near;
    return node && (node.closest(BOXES) || node.closest('p, li'));
  }
  var BOXES = 'div.definition, div.proposition, div.example, div.remark, div.misc';
  function label(node) { return node.querySelector('.thm-n[id]'); }

  function man(name, job) {
    return later(job, function () {
      return Promise.all([index(), A.loadMath()]).then(function () {
        var key = A.plain(typed(name)), width = A.columns();
        var exact = terms.filter(function (t) { return t.names.some(function (n) { return A.plain(n) === key; }); });
        var heads = exact.filter(function (t) { return A.plain(typed(t.main)) === key; });
        if (heads.length) exact = heads;           // 다른 용어의 별칭보다 표제어가 먼저다
        if (exact.length > 1) return [[s(say('같은 이름이 여럿입니다.', 'More than one entry has that name.'), 'dim')]].concat(listed(exact));
        if (!exact.length) {
          var close = key ? terms.filter(function (t) { return t.names.some(function (n) { return A.plain(n).indexOf(key) >= 0; }); }) : [];
          if (!close.length) { A.fail(say('그 설명서는 아무도 쓰지 않았습니다. 아마 제가 쓰게 될 겁니다.', 'nobody wrote that manual. I expect I will be asked to.')); return null; }
          return [[s(say('그 이름 그대로는 없고, 비슷한 것이 있습니다.', 'No entry by that exact name. These are close.'), 'dim')]].concat(listed(close),
            close.length > 24 ? [[s(say('그 밖에 ' + (close.length - 24) + '개', close.length - 24 + ' more'), 'dim')]] : []);
        }
        return manual(exact[0], width);
      });
    });
  }
  function manual(t, width) {
    var from = t.at[0];
    return (from ? body(from.url).then(function (page) {
      var node = defined(page, t, from.id);
      if (!node) return null;
      var blocks = clip(node, from.url), tag = label(node);
      return Promise.resolve(A.ready(blocks)).then(function () { return { blocks: blocks, id: tag ? tag.id : from.id }; });
    }).catch(function (e) { console.warn('terminal', e); return null; }) : Promise.resolve(null)).then(function (found) {
      var title = pretty(t.main), top = (T.size(title) > width / 3 ? '' : title + '(7)'), middle = say('용어 찾아보기', 'Index of Terms');
      var space = width - 2 * T.size(top) - T.size(middle);
      var out = [[s(space < 4 ? top + pad(width - T.size(top) - T.size(middle)) + middle : top + pad(space >> 1) + middle + pad(space - (space >> 1)) + top, 'dim')]];
      function part(name, lines) { out = out.concat([[], [s(name, 'brass')]], shift(lines, '    ')); }
      var inner = width - 4, other = t.main === t.en ? t.ko : t.en, alias = [];
      t.names.forEach(function (n) { if (n !== typed(t.en) && n !== typed(t.ko) && alias.indexOf(n) < 0) alias.push(n); });
      part(say('이름', 'NAME'), T.lay(s([title, pretty(other)].filter(Boolean).concat(alias).join(', ')), inner));
      if (found) part(say('설명', 'DESCRIPTION'), drawn(found.blocks, inner));
      if (t.at.length) {
        part(say('나오는 글', 'FILES'), t.at.reduce(function (all, a, i) {
          var id = a.id || (!i && found && found.id);
          return all.concat(T.lay(go(a.title, a.url + (id ? '#' + id : '')), inner));
        }, []));
      }
      var see = t.see.map(function (id) { return terms.filter(function (x) { return x.id === id; })[0]; }).filter(Boolean);
      if (!see.length && from) see = terms.filter(function (x) { return x !== t && x.at[0] && x.at[0].url === from.url; }).slice(0, 6);
      var also = [];
      see.forEach(function (x) { also.push(go((pretty(x.main) + '(7)').replace(/ /g, '\u00a0'), shelf(x), call(x)), s(', ')); });
      also.push({ t: say('찾아보기의 이 항목', 'this entry in the index').replace(/ /g, '\u00a0'), c: 'link', href: shelf(t), out: true });
      part(say('함께 보기', 'SEE ALSO'), T.lay(also, inner));
      return out;
    });
  }

  // ── fortune ──

  function fortune(arg, job) {
    var at = arg ? A.resolve(arg) : { dir: null };
    if (!at) return A.missing(arg);
    return later(job, function () {
      return Promise.all([facts(), A.loadMath()]).then(function (got) {
        var draft = new Set(got[0].drafts), pool = (at.post ? [at.post] : at.dir ? at.dir.posts : A.posts()).filter(function (p) { return !draft.has(p.url); });
        return (function again(tries) {
          if (!pool.length || !tries || job.stop) {
            if (!job.stop) A.fail(say('거기서는 뽑을 것이 없습니다.', 'there is nothing to draw from in there.'));
            return null;
          }
          var post = pool.splice(Math.floor(Math.random() * pool.length), 1)[0];
          return body(post.url).then(function (page) {
            var boxes = Array.prototype.filter.call(page.querySelectorAll('div.definition, div.proposition'), function (b) { return label(b) && b.textContent.length < 900; });
            if (!boxes.length) return again(tries - 1); // 상자가 없는 글도 있다
            var box = pick(boxes), blocks = clip(box, post.url), id = label(box).id;
            return Promise.resolve(A.ready(blocks)).then(function () {
              return drawn(blocks, A.columns()).concat(T.lay([s('[' + post.dir.title + '] ', 'dim'), go(post.title, post.url + '#' + id)], A.columns()));
            });
          });
        })(8);
      });
    });
  }

  // ── tree ──

  function tree(arg, job) {
    var limit = 2, name = arg.replace(/(^|\s)-L\s*(\d+)(?=\s|$)/i, function (all, a, n) { limit = Math.max(1, Math.min(9, +n)); return ' '; }).trim();
    var at = name ? A.resolve(name) : { post: A.posts().filter(function (p) { return p.url === location.pathname.replace(/(\.html|\/)$/, ''); })[0] };
    if (!at) return A.missing(name);
    if (!at.post) {
      return A.fail(name ? say('폴더 안은 ls로 보십시오. 이것은 글 하나를 읽기 전에 필요한 글을 봅니다.', 'ls is for folders. This one shows what a post needs you to have read.')
        : say('어느 글을 읽으실 생각인지 적어 주십시오.', 'tell me which post you mean to read.'));
    }
    return later(job, function () {
      return facts().then(function (f) {
        var draft = new Set(f.drafts), by = {}, order = {}, width = A.columns(), root = at.post, open = {}, seen = {}, cut = 0, twice = 0, out = [];
        A.posts().forEach(function (p, i) { by[p.url] = p; order[p.url] = i; });
        function needs(url) {
          return (A.before[url] || []).map(function (b) { return b.url; }).filter(function (u, i, all) { return by[u] && u !== url && !draft.has(u) && all.indexOf(u) === i; })
            .sort(function (a, b) { return order[a] - order[b]; });
        }
        function title(p) { return [go(p.title, p.url)].concat(p.dir === root.dir ? [] : [s('\u00a0 ' + p.dir.title, 'dim')]); }
        function walk(url, depth, lead) {
          var next = needs(url);
          next.forEach(function (u, i) {
            var last = i === next.length - 1, below = needs(u), text = title(by[u]), deep = depth >= limit, again = seen[u] && (open[u] || deep || !below.length);
            seen[u] = true;
            if (again) { twice++; text.push(s('\u00a0 ↑', 'dim')); }
            else if (below.length && deep) { cut++; text.push(s('\u00a0 +' + below.length, 'brass')); }
            var rest = lead + (last ? '    ' : '│   ');
            out = out.concat(shift(T.lay(text, Math.max(12, width - lead.length - 4)), lead + (last ? '└── ' : '├── '), rest));
            if (again || deep) return;
            open[u] = true;
            walk(u, depth + 1, rest);
          });
        }
        open[root.url] = true;
        walk(root.url, 1, '');
        var all = {}, todo = needs(root.url);      // 끝까지 거슬러 올라간 것
        while (todo.length) { var u = todo.pop(); if (!all[u] && u !== root.url) { all[u] = true; todo = todo.concat(needs(u)); } }
        var total = Object.keys(all).length, shown = Object.keys(seen).length;
        if (!total) return [[s(root.title, 'brass')], [s(say('먼저 읽어야 할 글은 없습니다. 바로 읽으셔도 됩니다.', 'Nothing comes before it. You may simply start.'), 'dim')]];
        var note = say('여기 보이는 글 ' + shown + '편, 끝까지 거슬러 올라가면 ' + total + '편.', shown + ' shown here, ' + total + ' all the way down.');
        if (twice) note += say(' ↑는 위에 이미 나온 글.', ' ↑ marks a post already listed above.');
        if (cut) note += say(' +는 그 글에 먼저 필요한 글의 수이고, 더 보려면 tree -L ' + (limit + 1) + ' ' + root.name, ' + counts what that post needs in turn. For more, tree -L ' + (limit + 1) + ' ' + root.name);
        return [[s(root.title, 'brass'), s('  ' + A.pathOf(root), 'dim')]].concat(out, [[]], T.lay(s(note, 'dim'), width));
      });
    });
  }

  // ── neofetch ──

  // 점으로 찍은 상자. 왼쪽 면은 성기게, 윗면은 더 성기게 채우고 오른쪽 면은 비워 둔다
  function cube() {
    var W = 40, H = 44, dots = [], y, x;
    for (y = 0; y < H; y++) dots.push(new Uint8Array(W));
    function edge(a, b) {
      var n = Math.max(Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1])), i;
      for (i = 0; i <= n; i++) dots[Math.round(a[1] + (b[1] - a[1]) * i / n)][Math.round(a[0] + (b[0] - a[0]) * i / n)] = 1;
    }
    var top = [20, 0], left = [1, 10], right = [39, 10], mid = [20, 20], low = [20, 43], leftLow = [1, 33], rightLow = [39, 33];
    for (y = 0; y < H; y++) {
      for (x = 2; x < 39; x++) {
        var bend = Math.abs(x - 20) * 10 / 19;     // 가운데에서 멀어질수록 모서리가 오르내리는 양
        if (y > bend + 1 && y < 19 - bend && x % 4 === 0 && y % 4 === 2) dots[y][x] = 1;
        else if (x < 19 && y > 21 - bend && y < 42 - bend && (x + y) % 4 === 0 && y % 2 === 0) dots[y][x] = 1;
      }
    }
    [[top, left], [top, right], [left, mid], [right, mid], [mid, low], [left, leftLow], [right, rightLow], [leftLow, low], [rightLow, low]].forEach(function (e) { edge(e[0], e[1]); });
    var BIT = [[1, 8], [2, 16], [4, 32], [64, 128]], rows = [];
    for (y = 0; y < H; y += 4) {
      var row = '';
      for (x = 0; x < W; x += 2) {
        var c = 0;
        for (var j = 0; j < 4; j++) for (var i = 0; i < 2; i++) if (dots[y + j][x + i]) c |= BIT[j][i];
        row += String.fromCharCode(0x2800 + c);
      }
      rows.push(row);
    }
    return rows;
  }
  function age(born) {
    var a = born.split('-').map(Number), now = new Date(), years = now.getFullYear() - a[0], day = new Date(a[0] + years, a[1] - 1, a[2]);
    if (day > now) day = new Date(a[0] + --years, a[1] - 1, a[2]);
    var days = Math.round((new Date(now.getFullYear(), now.getMonth(), now.getDate()) - day) / 864e5);
    return say(years + '년 ' + days + '일', years + ' years, ' + days + ' days');
  }
  function neofetch(arg, job) {
    return later(job, function () {
      return facts().then(function (all) {
        var f = all[A.LANG], draft = new Set(all.drafts), width = A.columns(), subjects = new Set();
        A.posts().forEach(function (p) { if (!draft.has(p.url)) subjects.add(p.dir); });
        var mode = (/(?:^|; )MTHEME=(light|dark)/.exec(document.cookie) || [])[1], dark = document.documentElement.getAttribute('data-theme') === 'dark';
        var rows = [
          [say('나이', 'Age'), age(f.born)],
          [say('과목', 'Subjects'), String(subjects.size)],
          [say('글', 'Posts'), String(f.posts)],
          [say('정리', 'Theorems'), f.theorems.toLocaleString('en-US')],
          [say('고침', 'Updated'), f.updated],
          [say('테마', 'Theme'), (dark ? say('어둡게', 'dark') : say('밝게', 'light')) + (mode ? '' : say(' (기기를 따라)', ' (follows the device)'))],
          [say('화면', 'Terminal'), say(width + '칸', width + ' columns')]
        ];
        var wide = Math.max.apply(null, rows.map(function (r) { return T.size(r[0]); })), host = location.host === 'math-jh.com' ? location.host : 'math-jh.com';
        var info = [[s('Black Box', 'brass')], [s(host, 'dim')], [s(new Array(T.size(host) + 1).join('─'), 'frame')]].concat(rows.map(function (r) {
          return [s(r[0] + pad(wide - T.size(r[0]) + 2), 'brass'), s(r[1])];
        }));
        var box = cube();
        if (width < 56) return box.map(function (r) { return [s(pad((width - 20) >> 1) + r)]; }).concat([[]], info);
        return box.map(function (r, y) { return [s(r), s('    ')].concat(info[y] || []); });
      });
    });
  }

  // ── sl ──

  function sl(arg, job) {
    // 완전열 한 줄. 맨 앞의 0 이 기관차다
    var train = [
      '    (  )                                                                              ',
      '   __||__      ______________      ______________      ______________      _______  ',
      '  |      |    |              |    |              |    |              |    |       | ',
      ' _|  0   |──→─|      A       |──→─|      B       |──→─|      C       |──→─|   0   | ',
      '|________|    |______________|    |______________|    |______________|    |_______| ',
      ' (o)--(o)       (o)      (o)        (o)      (o)        (o)      (o)       (o) (o)  '
    ];
    var block = A.print(), car = el('div', 'train'), still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    A.paint(train.map(function (r) { return [s(r)]; })).forEach(function (r) { car.appendChild(r); });
    car.setAttribute('role', 'img');
    car.setAttribute('aria-label', say('0→A→B→C→0 이 적힌 기차', 'a train reading 0→A→B→C→0'));
    block.appendChild(car);
    block.classList.add('terminal__rail');
    A.refresh();
    if (still || !car.animate) { car.classList.add('terminal__train--still'); return true; }
    var from = block.clientWidth, to = car.scrollWidth, run = car.animate([{ transform: 'translateX(' + from + 'px)' }, { transform: 'translateX(' + -to + 'px)' }], { duration: (from + to) / A.unit() * 42, fill: 'both' });
    var stopped = setInterval(function () { if (job.stop) run.cancel(); }, 100);
    return run.finished.then(function () { return true; }, function () { return false; }).then(function (good) {
      clearInterval(stopped);
      block.remove();
      if (good) A.marvin(say('완전열이 지나갔습니다. 남은 것은 없습니다. ls를 치려던 것이라면 다시 치십시오.', 'that was an exact sequence. Nothing is left over. If you meant ls, type it again.'));
      A.refresh();
      return good;
    });
  }

  // ── guestbook ──

  var HOME = '/' + A.LANG + '/guestbook', receipt = null; // receipt: 방금 남긴 글을 승인 전에 거둘 때 쓰는 토큰
  function board() {                               // 방명록 페이지가 정본이다. 매번 새로 읽는다
    return fetch(HOME).then(function (r) {
      if (!r.ok) throw new Error(HOME + ' ' + r.status);
      return r.text();
    }).then(function (html) {
      var root = new DOMParser().parseFromString(html, 'text/html').querySelector('.js-comment-system');
      var list = root.querySelector('.js-comments'), widget = root.querySelector('.js-comment-turnstile');
      var b = { text: root.dataset, thread: root.dataset.thread, endpoint: (root.dataset.endpoint || '').replace(/\/$/, ''), owner: (root.dataset.ownerEndpoint || '').replace(/\/$/, ''),
        sitekey: widget && widget.dataset.sitekey, action: widget && widget.dataset.action, empty: list.textContent.trim(), entries: [] };
      if (!list.dataset.src) return b;
      return fetch(list.dataset.src, { credentials: 'same-origin' }).then(function (r) {
        if (!r.ok) throw new Error(list.dataset.src + ' ' + r.status);
        return r.text();
      }).then(function (part) {
        b.entries = Array.prototype.map.call(new DOMParser().parseFromString(part, 'text/html').querySelectorAll('.comment-thread'), function (thread) {
          var all = Array.prototype.map.call(thread.querySelectorAll('.js-comment'), entry);
          return { first: all[0], replies: all.slice(1) };
        }).filter(function (x) { return x.first; });
        return b;
      });
    });
  }
  function entry(node) {
    var name = node.querySelector('.comment__author [itemprop="name"]'), role = node.querySelector('.comment__role:not([hidden])'), time = node.querySelector('time'), text = node.querySelector('.comment__message, .comment__deleted');
    var at = time && new Date(time.getAttribute('datetime')), two = function (n) { return (n < 10 ? '0' : '') + n; };
    return {
      name: name ? name.textContent.trim() + (role ? ' (' + role.textContent.trim() + ')' : '') : '-',
      day: at && !isNaN(at) ? at.getFullYear() + '-' + two(at.getMonth() + 1) + '-' + two(at.getDate()) : '',
      hour: at && !isNaN(at) ? two(at.getHours()) + ':' + two(at.getMinutes()) : '',
      line: text ? text.textContent.trim().replace(/\s+/g, ' ') : '', body: text
    };
  }
  function short(text, width) {
    var out = '', n = 0;
    Array.from(text).some(function (ch) { n += T.cells(ch); if (n > width) { out += '…'; return true; } out += ch; });
    return out;
  }

  function guestbook(arg, job) {
    if (/^(write|new|쓰기|w)$/i.test(arg)) return write(job);
    if (/^(undo|거두기)$/i.test(arg)) return withdraw(job);
    if (arg && !/^\d+$/.test(arg)) return A.fail(say('guestbook, guestbook 번호, guestbook write 셋 중 하나입니다.', 'it is guestbook, guestbook number, or guestbook write.'));
    return later(job, function () {
      return Promise.all([board(), arg && A.loadMath()]).then(function (got) {
        var b = got[0], width = A.columns(), total = b.entries.length;
        if (arg) {
          var x = b.entries[arg - 1];
          if (!x) { A.fail(say(arg + '번 글은 없습니다.', 'there is no entry ' + arg + '.')); return null; }
          return [x.first].concat(x.replies).reduce(function (all, e, i) {
            var inner = width - (i ? 4 : 0), lines = T.frame([s((i ? say('답글', 'Reply') : 'No. ' + arg) + '  ' + e.name)], T.lay(s([e.day, e.hour].join(' '), 'dim'), inner - 4)
              .concat([[]], e.body ? drawn(clip(e.body, HOME), inner - 4) : []), inner);
            return all.concat(i ? shift(lines, '    ') : lines);
          }, []);
        }
        var head = [say('번호', 'No.'), say('글쓴이', 'Name')].concat(width < 60 ? [] : [say('날짜', 'Date')], say('내용', 'Message')).map(function (h) { return s(h, 'brass'); });
        var rows = b.entries.map(function (x, i) {
          var no = String(i + 1), count = x.replies.length ? ' [' + x.replies.length + ']' : '', name = short(x.first.name, 16);
          var link = go(short(x.first.line, width < 60 ? 18 : 34) + count, HOME, 'guestbook ' + no);
          return width < 60 ? [s(no, 'dim'), name, link] : [s(no, 'dim'), name, s(x.first.day, 'dim'), link];
        }).reverse();                              // 새 글이 위
        if (!rows.length) rows = [head.map(function (h, i) { return i === head.length - 1 ? s(b.empty, 'dim') : s('-', 'dim'); })];
        var keys = [go(say('글 남기기', 'sign it'), HOME, 'guestbook write'), s('  guestbook write', 'dim')];
        var way = [{ t: say('방명록 페이지로 가기', 'the guestbook page'), c: 'link', href: HOME, out: true }, s(say('  답글과 고치기는 거기서', '  for replies and edits'), 'dim')];
        return [[s(say('방명록', 'Guestbook'), 'brass'), s(say('  글 ' + total + '건', '  ' + total + (total === 1 ? ' entry' : ' entries')), 'dim')]].concat(T.table([head].concat(rows), width), T.lay(keys, width), T.lay(way, width));
      });
    });
  }

  // Turnstile: 방명록 페이지와 같은 설정으로 이 자리에 띄운다. 확인이 필요한 사람에게만 보인다
  function gate(b, place) {
    var g = { token: '', id: null };
    var src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
    if (!window.turnstile && !document.querySelector('script[src*="challenges.cloudflare.com/turnstile"]')) {
      var tag = document.createElement('script');
      tag.src = src;
      tag.onerror = function () { tag.remove(); };
      document.head.appendChild(tag);
    }
    wait(function () { return window.turnstile; }, 15000).then(function (ready) {
      if (!ready || !place.isConnected) return;
      function drop() { g.token = ''; }
      g.id = window.turnstile.render(place, { sitekey: b.sitekey, action: b.action, theme: 'dark', appearance: 'interaction-only',
        callback: function (token) { g.token = token; }, 'expired-callback': drop, 'error-callback': drop });
    });
    g.reset = function () { g.token = ''; if (g.id != null) window.turnstile.reset(g.id); };
    g.close = function () { if (g.id != null) window.turnstile.remove(g.id); g.id = null; };
    return g;
  }
  function wait(ready, most) {
    return new Promise(function (resolve) {
      var from = Date.now();
      (function look() {
        if (ready()) resolve(true);
        else if (Date.now() - from > most) resolve(false);
        else setTimeout(look, 150);
      })();
    });
  }
  function yes(text) { return /^\s*(y|yes|ㅛ|네|예|응)\s*$/i.test(text); }
  function post(url, body, head) {
    return fetch(url, { method: 'POST', headers: Object.assign({ 'content-type': 'application/json' }, head), body: JSON.stringify(body) }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (result) {
        if (!r.ok || !result.ok) throw Object.assign(new Error(result.code || result.error || 'failed'), { said: result.error });
        return result;
      });
    });
  }

  function write(job) {
    var note = A.print(el('p', 'dim', '…')), g = null, begun = 0;
    function quit() { if (g) g.close(); return false; }
    // 물음 하나. 맞을 때까지 다시 묻고, Ctrl+C 면 null
    function ask(name, option, wrong) {
      return A.ask(name, option).then(function (text) {
        if (text === null || job.stop) return null;
        var why = wrong && wrong(option && option.secret ? text : text.trim());
        if (!why) return option && option.secret ? text : text.trim();
        A.marvin(why);
        A.refresh();
        return ask(name, option, wrong);
      });
    }
    function lines(sofar) {                        // 내용은 여러 줄이고, 마침표만 있는 줄에서 끝난다
      return A.ask(sofar.length ? '>' : say('내용>', 'message>')).then(function (text) {
        if (text === null || job.stop) return null;
        if (text.trim() !== '.') return lines(sofar.concat(text));
        var all = sofar.join('\n').trim();
        if (all && all.length <= 8000) return all;
        A.marvin(all ? say('8000자를 넘습니다. 처음부터 다시 적어 주십시오.', 'that is over 8000 characters. Start the message again.') : say('내용이 비어 있습니다.', 'the message is empty.'));
        A.refresh();
        return lines([]);
      });
    }
    return board().then(function (b) {
      if (job.stop) return false;
      note.textContent = '';
      if (!b.owner && (!b.endpoint || !b.sitekey)) { note.appendChild(el('p', '', b.text.configError)); return false; }
      [say('방명록에 남깁니다. 승인된 뒤에 보입니다. Ctrl+C로 그만둡니다.', 'Signing the guestbook. It shows once approved. Ctrl+C gives up.'),
        b.owner ? say('미리보기에서는 운영자로 남습니다.', 'On the preview this posts as the owner.') : say('암호는 나중에 고치거나 지울 때 쓰고, 메일은 답글을 알릴 때만 씁니다.', 'The password is for editing or deleting later, the email only for telling you about replies.'),
        say('내용은 여러 줄을 적을 수 있고, 마침표 하나만 친 줄에서 끝납니다.', 'The message may run over several lines and ends at a line with a single full stop.')
      ].forEach(function (t) { note.appendChild(el('p', 'dim', t)); });
      begun = Date.now();
      var form = { name: '', password: '', email: '' };
      return (b.owner ? Promise.resolve('') : ask(say('이름>', 'name>'), null, function (t) { return !t ? say('이름은 있어야 합니다.', 'a name is needed.') : t.length > 60 ? say('60자까지입니다.', 'at most 60 characters.') : ''; }).then(function (t) {
        if (t === null) return null;
        form.name = t;
        return ask(say('암호>', 'password>'), { secret: true }, function (p) { return p.length < 4 || p.length > 128 ? say('4자에서 128자 사이여야 합니다.', 'between 4 and 128 characters.') : ''; });
      }).then(function (t) {
        if (t === null) return null;
        form.password = t;
        return ask(say('메일(없으면 엔터)>', 'email (or Enter)>'), null, function (m) { return m && (m.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m)) ? say('메일 주소의 꼴이 아닙니다.', 'that is not an email address.') : ''; });
      })).then(function (t) {
        if (t === null) return null;
        form.email = t;
        return lines([]);
      }).then(function (message) {
        if (message === null) return quit();
        if (!b.owner) {
          var place = el('div');
          A.print(place);
          g = gate(b, place);
        }
        return (function send(question) {
          return A.ask(question).then(function (text) {
            if (text === null || job.stop) return quit();
            if (!yes(text)) { A.marvin(say('남기지 않았습니다.', 'nothing was sent.')); A.refresh(); return quit(); }
            return (b.owner
              ? post(b.owner + '/new', { thread: b.thread, message: message, replying_to: '', mentions: [] }, { 'X-Dash-Action': '1' })
              : wait(function () { return g.token || job.stop; }, 20000).then(function (ready) {
                if (job.stop) throw new Error('stop');
                if (!ready) throw Object.assign(new Error('turnstile'), { said: say('사람인지 확인하는 일이 끝나지 않았습니다. 위에 확인 칸이 있으면 눌러 주십시오.', 'the human check has not finished. If there is a box above, tick it.') });
                var elapsed = Date.now() - begun;
                if (elapsed < 3000) throw Object.assign(new Error('fast'), { said: b.text.tooFast });
                return post(b.endpoint + '/v1/comment', { turnstile_token: g.token, honeypot: '', elapsed_ms: elapsed, name: form.name, password: form.password, email: form.email,
                  message: message, thread: b.thread, replying_to: '', mentions: [] });
              })).then(function (result) {
              quit();
              receipt = result.delete_token ? { token: result.delete_token, board: b } : null;
              A.print(b.owner ? say('처리했습니다. 미리보기에는 잠시 뒤 반영됩니다.', 'Done. The preview picks it up shortly.') : b.text.success);
              if (receipt) A.print(el('p', 'dim', say('승인 전에 거두려면 guestbook undo', 'To take it back before approval, guestbook undo')));
              A.refresh();
              return true;
            }).catch(function (e) {
              if (job.stop) return quit();
              A.print(e.said || b.text.error);
              A.refresh();
              if (g) g.reset();                    // 토큰은 한 번 쓰면 끝이다. 적은 것은 그대로 두고 다시 묻는다
              return send(say('다시 보낼까요? (y/n)', 'Try again? (y/n)'));
            });
          });
        })(say('남길까요? (y/n)', 'Send it? (y/n)'));
      });
    }).catch(function (e) {
      console.warn('terminal', e);
      quit();
      if (!job.stop) A.fail(say('방명록을 펴지 못했습니다.', 'the guestbook would not open.'));
      A.refresh();
      return false;
    });
  }
  function withdraw(job) {
    if (!receipt) return A.fail(say('이 화면에서 방금 남기신 것이 없습니다.', 'nothing has been left from this screen just now.'));
    var text = receipt.board.text;
    return A.ask(say('거둘까요? (y/n)', 'Take it back? (y/n)')).then(function (t) {
      if (t === null || job.stop || !yes(t)) return false;
      return post(receipt.board.endpoint + '/v1/delete', { token: receipt.token, confirm: true }).then(function () {
        receipt = null;
        A.print(text.pendingDeleteDone);
        A.refresh();
        return true;
      }, function () { A.print(text.pendingDeleteError); A.refresh(); return false; });
    });
  }

  return { man: man, fortune: fortune, tree: tree, neofetch: neofetch, guestbook: guestbook, sl: sl, index: index, names: function () { return names; } };
};
