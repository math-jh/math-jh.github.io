/* 고정폭 글자 화면 — 숨은 터미널(terminal.js)의 첫 화면, 폴더, 글을 정해진 칸 수의 줄로 조판한다.
 *
 * DOM 을 모르는 순수 함수만 있어 node 로 바로 시험할 수 있다. 자료와 칸 수를 받아 줄의 배열을 돌려주고,
 * 한 줄은 조각 { t: 글자, c: 색 이름, href: 주소, out, run } 의 배열이다. 색 이름은 text dim brass link frame 다섯이고,
 * 그림이 들어올 빈자리는 색 이름이 dots 다. out 이면 터미널을 떠나 실제 페이지로 가는 링크다. run 이면 누를 때 그 명령을 친 것과 같다. 줄에 id 가 있으면 글 안의 링크(#def1)가 찾아올 자리다.
 * 한글과 한자는 두 칸, 글자 위에 얹히는 부호는 0칸, 나머지는 한 칸으로 센다.
 * 수식은 math_text.js 를 받아 와서 넘겨준 때(open)만 조판하고, 없으면 LaTeX 원문으로 둔다.
 */
(function (root) {
  'use strict';

  // ── 칸 ──

  function cells(ch) {
    var c = ch.codePointAt(0);
    if ((c >= 0x300 && c <= 0x36f) || (c >= 0x20d0 && c <= 0x20ff)) return 0;
    return (c >= 0x1100 && c <= 0x115f) || (c >= 0x2e80 && c <= 0x303e) || (c >= 0x3041 && c <= 0xa4cf) ||
      (c >= 0xac00 && c <= 0xd7a3) || (c >= 0xf900 && c <= 0xfaff) || (c >= 0xfe30 && c <= 0xfe6f) ||
      (c >= 0xff00 && c <= 0xff60) || (c >= 0xffe0 && c <= 0xffe6) || (c >= 0x1f300 && c <= 0x1faff) ||
      (c >= 0x20000 && c <= 0x3fffd) ? 2 : 1;
  }
  function size(text) { return Array.from(text).reduce(function (n, ch) { return n + cells(ch); }, 0); }
  function space(n) { return new Array(Math.max(0, n) + 1).join(' '); }
  function rule(n) { return new Array(Math.max(0, n) + 1).join('─'); }
  function lineSize(line) { return line.reduce(function (n, s) { return n + size(s.t); }, 0); }
  function seg(t, c, href) { return href ? { t: t, c: c || 'link', href: href } : { t: t, c: c || 'text' }; }

  // 글자나 조각(들)을 폭에 맞춰 줄로 나눈다. 낱말 사이에서 끊고, 한 줄보다 긴 낱말은 밑줄이나 빗금 뒤에서,
  // 없으면 글자 사이에서 끊는다. \u2028 은 원문이 정한 줄바꿈(<br>)이다.
  var BLANK = seg(' ');
  function lay(cell, width) {
    var runs = typeof cell === 'string' ? [seg(cell)] : Array.isArray(cell) ? cell : [cell];
    if (runs.length === 1 && !/[\n\u2028]/.test(runs[0].t) && size(runs[0].t) <= width) return [[runs[0].t.indexOf('\u00a0') < 0 ? runs[0] : seg(runs[0].t.replace(/\u00a0/g, ' '), runs[0].c, runs[0].href)]]; // 들어가면 띄어쓰기를 그대로 둔다
    var out = [], now = [], used = 0, word = [], long = 0, gap = null;
    function put(list, run, t) {
      var last = list[list.length - 1];
      t = t.replace(/\u00a0/g, ' ');
      if (last && last.from === run) last.t += t;
      else list.push({ t: t, c: run.c, href: run.href, out: run.out, run: run.run, from: run });
    }
    function turn() { out.push(now); now = []; used = 0; }
    function flush() {
      if (!word.length) return;
      if (used && used + (gap ? 1 : 0) + long > width) turn();
      else if (used && gap) { put(now, now[now.length - 1].from === gap && word[0].from === gap ? gap : BLANK, ' '); used++; }
      gap = null;
      if (long <= width - used) { word.forEach(function (w) { put(now, w.from, w.t); }); used += long; }
      else {
        word.forEach(function (w) {
          Array.from(w.t).forEach(function (ch) {
            if (used && used + cells(ch) > width) {
              var last = now[now.length - 1], at = Math.max(last.t.lastIndexOf('_'), last.t.lastIndexOf('/')) + 1, rest = '';
              if (last.from === w.from && at > last.t.length / 2) { rest = last.t.slice(at); last.t = last.t.slice(0, at); }
              turn();
              if (rest) { put(now, w.from, rest); used = size(rest); }
            }
            put(now, w.from, ch);
            used += cells(ch);
          });
        });
      }
      word = [];
      long = 0;
    }
    runs.forEach(function (run) {
      run.t.split(/([ \t\n\r]+|\u2028)/).forEach(function (part) {
        if (!part) return;
        if (part === '\u2028') { flush(); turn(); gap = null; return; }
        if (/^[ \t\n\r]/.test(part)) { flush(); gap = gap || run; return; }
        put(word, run, part);
        long += size(part);
      });
    });
    flush();
    if (now.length || !out.length) out.push(now);
    return out;
  }
  function wrap(text, width) { return lay(text, width).map(function (l) { return l.map(function (x) { return x.t; }).join(''); }); }

  // ── 상자와 표 ──

  // 줄들을 상자에 넣는다. 제목은 윗변에 적히고, 길면 나머지가 상자 안으로 이어진다.
  function frame(title, lines, width) {
    var head = title && title.length ? lay(title, width - 6) : [[]], first = head[0].map(brass), long = lineSize(first);
    var top = [seg('┌─', 'frame')].concat(long ? [seg(' ')].concat(first, seg(' ')) : [], seg(rule(width - 3 - (long ? long + 2 : 0)) + '┐', 'frame'));
    return [top].concat(head.slice(1).map(function (l) { return l.map(brass); }).concat(lines).map(function (line) {
      return keep(line, [seg('│ ', 'frame')].concat(line, seg(space(width - 4 - lineSize(line)) + ' '), seg('│', 'frame')));
    }), [[seg('└' + rule(width - 2) + '┘', 'frame')]]);
  }
  function brass(s) { return s.href ? s : seg(s.t, 'brass'); }
  function keep(from, line) { if (from.id) line.id = from.id; return line; }

  // rows: 칸(글자나 조각이나 조각들)의 배열, 또는 { group: 묶음 이름 }. 넘치면 가장 넓은 열부터 줄이고 줄을 바꾼다.
  function table(rows, width) {
    var body = rows.filter(Array.isArray).map(function (r) { return r.map(function (c) { return typeof c === 'string' ? [seg(c)] : Array.isArray(c) ? c : [c]; }); });
    var n = body[0].length, wide = [], over, i;
    for (i = 0; i < n; i++) wide.push(Math.max.apply(null, body.map(function (r) { return lineSize(r[i]); })));
    over = wide.reduce(function (a, b) { return a + b; }, 3 * n + 1) - width;
    while (over-- > 0) wide[wide.indexOf(Math.max.apply(null, wide))]--;
    function edge(left, mid, right) {
      return left + wide.map(function (w) { return rule(w + 2); }).join(mid) + right;
    }
    var out = [], at = 0;
    if (Array.isArray(rows[0])) out.push([seg(edge('┌', '┬', '┐'), 'frame')]);
    rows.forEach(function (row, k) {
      if (!Array.isArray(row)) {                   // 묶음 이름은 가로줄 위에 적는다. 표의 첫 줄이면 윗변이 된다.
        var line = k ? edge('├', '┼', '┤') : edge('┌', '┬', '┐'), label = ' ' + row.group + ' ';
        out.push([seg(line.slice(0, 2), 'frame'), seg(label, 'dim'), seg(line.slice(2 + size(label)), 'frame')]);
        return;
      }
      var parts = body[at++].map(function (c, j) { return lay(c, wide[j]); });
      var tall = Math.max.apply(null, parts.map(function (p) { return p.length; }));
      for (var y = 0; y < tall; y++) {
        var cut = [seg('│ ', 'frame')];
        parts.forEach(function (p, j) {
          var piece = p[y] || [];
          cut = cut.concat(piece, seg(space(wide[j] - lineSize(piece)) + ' '), seg(j < n - 1 ? '│ ' : '│', 'frame'));
        });
        out.push(cut);
      }
    });
    out.push([seg(edge('└', '┴', '┘'), 'frame')]);
    return out;
  }

  // ── 수식 ──

  // 조각들 속의 \( \) 를 한 줄 글자로 바꾸고, 줄을 따로 차지할 것에서 나눈다: [{ runs } 나 { math }]
  function split(runs, math) {
    var out = [{ runs: [] }];
    runs.forEach(function (run) {
      run.t.split(/(\\\([\s\S]*?\\\)|\\\[[\s\S]*?\\\]|\$[^$]+\$)/).forEach(function (part, i) {
        if (!part) return;
        var text = part;
        if (i % 2) {
          var source = (part[0] === '$' ? part.slice(1, -1) : part.slice(2, -2)).trim();
          text = part[1] === '[' ? null : math && math.inline(source);
          // 행렬처럼 여러 줄이라야 하는 것은 글줄에서 빼내 따로 보인다
          if (part[1] === '[' || (math && text === null && /\\begin/.test(source))) { out.push({ math: source }, { runs: [] }); return; }
          if (text == null) text = '$' + source + '$';
          else if (size(text) <= 20) text = text.replace(/ /g, '\u00a0'); // 짧은 수식은 줄 끝에서 갈라지지 않게
        }
        out[out.length - 1].runs.push({ t: text, c: run.c, href: run.href, out: run.out });
      });
    });
    out.forEach(function (x) { if (x.runs && x.runs[0]) x.runs[0].t = x.runs[0].t.replace(/^[ \t\n\r]+/, ''); });
    return out.filter(function (x) { return x.math != null || x.runs.some(function (r) { return r.t.trim(); }); });
  }
  function flat(runs, math) { return split(runs, math).reduce(function (all, x) { return all.concat(x.runs || seg('$' + x.math + '$')); }, []); }
  function display(source, width, math) {
    var rows = math && math.display(source, width - 2);
    if (rows) return rows.map(function (t) { return t ? [seg('  ' + t)] : []; });
    return source.split('\n').filter(function (l) { return l.trim(); }).reduce(function (all, l) { return all.concat(indent(lay(l.trim(), width - 4), '    ', '    ')); }, []);
  }

  // ── 화면 ──

  var GLYPH = {
    B: [' ____  ', '| __ ) ', '|  _ \\ ', '| |_) |', '|____/ '], L: [' _     ', '| |    ', '| |    ', '| |___ ', '|_____|'],
    A: ['    _    ', '   / \\   ', '  / _ \\  ', ' / ___ \\ ', '/_/   \\_\\'], C: ['  ____ ', ' / ___|', '| |    ', '| |___ ', ' \\____|'],
    K: [' _  __', '| |/ /', '| \' / ', '| . \\ ', '|_|\\_\\'], O: ['  ___  ', ' / _ \\ ', '| | | |', '| |_| |', ' \\___/ '],
    X: ['__  __', '\\ \\/ /', ' \\  / ', ' /  \\ ', '/_/\\_\\']
  };
  function logo(width) {
    if (width < 57) return [[seg('B L A C K '), seg('B O X', 'brass')]];
    return [0, 1, 2, 3, 4].map(function (y) {
      function row(word) { return Array.from(word).map(function (ch) { return GLYPH[ch][y]; }).join(''); }
      return [seg(row('BLACK')), seg(row('BOX'), 'brass')];
    });
  }

  function say(lang, korean, english) { return lang === 'en' ? english : korean; }
  function posts(lang, n) { return say(lang, n + '편', n + (n === 1 ? ' post' : ' posts')); }

  // info: { lang, folders, posts, here: { name, title, posts } 나 null, commands: [이름] }
  function home(info, width) {
    var lang = info.lang, here = info.here;
    var columns = [
      [say(lang, '지금 있는 곳', 'You are in'), here ? here.title : say(lang, '맨 위', 'the top'), here ? '~/' + here.name : '~', here ? posts(lang, here.posts) : ''],
      [say(lang, '실린 것', 'On the shelves'), say(lang, '과목 ' + info.folders, info.folders + ' subjects'), say(lang, '글 ' + info.posts, posts(lang, info.posts)), ''],
      [say(lang, '명령', 'Commands')].concat([0, 1, 2, 3].map(function (i) { return info.commands.slice(i * 4, i * 4 + 4).join('  '); }))
    ];
    var box = width < 60
      ? table(columns.map(function (c, i) { return [seg(c[0], 'brass'), c.slice(1).filter(Boolean).join(i < 2 ? ', ' : ' ')]; }), width)
      : table([0, 1, 2, 3, 4].map(function (y) { return columns.map(function (c) { return seg(c[y] || '', y ? 'text' : 'brass'); }); }), width);
    return logo(width).concat([[]], box);
  }

  // 과목 목록. groups: [{ title, folders: [{ name, title, posts, url }] }]
  function shelf(groups, width) {
    var bars = width >= 72, rows = [];
    groups.forEach(function (g) {
      rows.push({ group: g.title });
      g.folders.forEach(function (f) {
        var count = f.posts < 10 ? ' ' + f.posts : String(f.posts);
        rows.push([seg(f.name + '/', 'brass'), seg(f.title, 'link', f.url), bars ? count + ' ' + new Array(Math.ceil(f.posts / 3) + 1).join('■') : count]);
      });
    });
    return table(rows, width);
  }

  // 한 과목의 글. folder: { name, title, posts: [{ name, title, url }] }
  function folder(f, lang, width) {
    var rows = f.posts.map(function (p, i) {
      var name = seg(p.name, 'brass'), title = seg(p.title, 'link', p.url);
      return width < 60 ? [name, title] : [seg(String(i + 1), 'dim'), name, title];
    });
    return [[seg(f.title, 'brass'), seg('  /' + f.name + '  ' + posts(lang, f.posts.length), 'dim')]].concat(table(rows, width));
  }

  // 두 열짜리 목록: [이름, 설명, 주소]
  function pairs(items, width) {
    return table(items.map(function (i) { return [seg(i[0], 'brass'), i[2] ? seg(i[1], 'link', i[2]) : i[1]]; }), width);
  }

  function plainLines(text, width, color) { return lay(seg(text, color), width); }
  function indent(lines, head, rest) {
    return lines.map(function (l, i) { return keep(l, [seg(i ? rest : head, 'dim')].concat(l)); });
  }

  // ── 글 ──

  // 본문 덩어리. runs 는 조각들(수식은 원문), blocks 는 속의 덩어리들, id 는 링크가 찾아올 이름
  //   head { runs }  text { runs }  box { runs, blocks }  proof { runs, blocks }  list { items: [{ mark, id, blocks }] }
  //   quote { blocks }  table { head, rows: [[runs]] }  figure { text, plan }  code { text }  rule
  // figure 의 plan(폭) 은 점으로 찍을 그림의 크기 { w, h, legend } 를 준다. 없거나 null 이면 설명을 상자에 넣는다
  function block(b, width, lang, math) {
    var lines, inner;
    width = Math.max(12, width);
    switch (b.kind) {
      case 'head':
        lines = lay(flat(b.runs, math), width).map(function (l) { return l.map(brass); }).concat([[seg(rule(width), 'frame')]]);
        break;
      case 'box': lines = frame(flat(b.runs, math), stack(b.blocks, width - 4, lang, math), width); break;
      case 'proof':
        inner = flat(b.runs, math);
        lines = [[seg('─ ', 'frame')].concat(inner, seg(' ' + rule(width - 3 - lineSize(inner)), 'frame'))].concat(stack(b.blocks, width, lang, math), [[seg(space(width - 1) + '∎', 'dim')]]);
        break;
      case 'list':
        lines = b.items.reduce(function (all, item) {
          var part = indent(stack(item.blocks, width - size(item.mark) - 1, lang, math), item.mark + ' ', space(size(item.mark) + 1));
          if (item.id && part[0]) part[0].id = item.id;
          return all.concat(part);
        }, []);
        break;
      case 'quote': lines = stack(b.blocks, width - 2, lang, math).map(function (l) { return keep(l, [seg('│ ', 'frame')].concat(l)); }); break;
      case 'table': lines = table(b.rows.map(function (row, i) { return row.map(function (c) { c = flat(c, math); return i || !b.head ? c : c.map(brass); }); }), width); break;
      case 'figure':
        var pic = b.plan && b.plan(width), y;
        if (pic) {
          lines = [];
          for (y = 0; y < pic.h; y++) lines.push([seg(space((width - pic.w) >> 1)), { t: space(pic.w), c: 'dots', pic: pic, y: y }]);
          pic.legend.forEach(function (l) {
            lines = lines.concat(lay([{ t: '──', c: l.c }, seg('\u00a0' + l.t.replace(/ /g, '\u00a0'))], width - 4).map(function (r) { return [seg(space(Math.max(0, width - lineSize(r)) >> 1))].concat(r); }));
          });
          if (b.text) lines = lines.concat(lay(flat([seg(b.text, 'dim')], math), width - 4).map(function (r) { return [seg(space((width - lineSize(r)) >> 1))].concat(r); }));
          break;
        }
        lines = frame([seg(say(lang, '그림', 'Figure'))], lay(flat([seg(b.text || say(lang, '설명이 없는 그림입니다.', 'A figure without a description.'), 'dim')], math), width - 4), width); break;
      case 'code': lines = b.text.replace(/\n$/, '').split('\n').reduce(function (all, l) { return all.concat(indent(lay(l, width - 2), '  ', '  ')); }, []); break;
      case 'rule': lines = [[seg(rule(width), 'frame')]]; break;
      default:
        lines = split(b.runs, math).reduce(function (all, x, i) {
          return all.concat(i ? [[]] : [], x.math != null ? display(x.math, width, math) : lay(x.runs, width));
        }, []);
    }
    if (b.id && lines[0]) lines[0].id = b.id;
    return lines;
  }
  function stack(blocks, width, lang, math) {
    return blocks.reduce(function (all, b, i) { return all.concat(i ? [[]] : [], block(b, width, lang, math)); }, []);
  }

  function heading(p, width) {
    var lines = plainLines(p.subject + '  ' + p.path, width - 4, 'dim');
    return p.date ? lines.concat(plainLines(p.date, width - 4, 'dim')) : lines;
  }

  // cat: 미리보기. p: { title, subject, path, date, url, address, summary, before: [{ title, url }], blocks }
  function preview(p, lang, width) {
    var inner = width - 4, head = heading(p, width);
    function names(title, items) { if (items.length) head = head.concat([[]], [[seg(title, 'dim')]], items); }
    if (p.summary) head = head.concat([[]], lay(flat([seg(p.summary)]), inner));
    var parts = p.blocks.filter(function (b) { return b.kind === 'head'; });
    var first = p.blocks.filter(function (b) { return b.kind === 'text'; })[0];
    names(say(lang, '먼저 볼 글', 'Read first'), p.before.reduce(function (all, b) { return all.concat(indent(lay(seg(b.title, 'link', b.url), inner - 2), '- ', '  ')); }, []));
    names(say(lang, '차례', 'Sections'), parts.reduce(function (all, b) { return all.concat(indent(lay(flat(b.runs), inner - 2), '- ', '  ')); }, []));
    if (!parts.length && first) head = head.concat([[]], lay(flat(first.runs), inner).slice(0, 5));
    return frame([seg(p.title)], head, width).concat(lay({ t: p.address, c: 'link', href: p.url, out: true }, width));
  }

  // open: 글 전체. 머리는 바로 주고, 본문은 덩어리 번호로 하나씩 조판한다. 긴 글을 여러 번에 나누어 그리기 위해서다
  function article(p, lang, width, math) {
    var way = { t: say(lang, '글 페이지로 가기', 'Go to the actual page'), c: 'link', href: p.url, out: true };
    return {
      count: p.blocks.length,
      head: frame([seg(p.title)], heading(p, width).concat([[way]]), width),
      part: function (i) { return [[]].concat(block(p.blocks[i], width, lang, math)); }
    };
  }

  var api = { cells: cells, size: size, lay: lay, wrap: wrap, frame: frame, table: table, block: block, home: home, shelf: shelf, folder: folder, pairs: pairs, preview: preview, article: article };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.TextScreen = api;
})(this);
