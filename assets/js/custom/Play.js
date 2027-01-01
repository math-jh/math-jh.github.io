/* Play.js — 놀이터(/{ko,en}/play)의 오늘의 글과 다음 기념일, 낱말 게임(/ko/play/word).
 *
 * 날마다 하나를 고를 때는 후보마다 hash(날짜 + 후보)를 내어 가장 큰 것을 쓴다. 글이나 용어가
 * 새로 늘어도 그 새 후보가 뽑히는 날이 아니면 그날의 답이 바뀌지 않는다. 지난 30일의 1등은
 * 건너뛰어 같은 것이 금방 다시 나오지 않는다. 날짜는 방문자의 현지 날짜이고, ?day=YYYY-MM-DD 로 다른 날을 볼 수 있다.
 */
(function () {
  'use strict';

  var now = new Date();
  function two(n) { return ('0' + n).slice(-2); }
  var day = (/[?&]day=(\d{4}-\d\d-\d\d)(?:&|$)/.exec(location.search) || [])[1] ||
    now.getFullYear() + '-' + two(now.getMonth() + 1) + '-' + two(now.getDate());

  function hash(text) { // FNV-1a, 끝에 비트를 한 번 더 섞는다
    var h = 2166136261;
    for (var i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619);
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return (h ^ (h >>> 16)) >>> 0;
  }
  function top(list, key, date, skip) {
    var best = null, high = -1;
    list.forEach(function (item) {
      if (skip && skip.indexOf(item) >= 0) return;
      var h = hash(date + '|' + key(item));
      if (h > high) { high = h; best = item; }
    });
    return best;
  }
  function pick(list, key) {
    var recent = [], date = new Date(day + 'T00:00:00Z');
    for (var i = 0; i < 30; i++) {
      date.setUTCDate(date.getUTCDate() - 1);
      recent.push(top(list, key, date.toISOString().slice(0, 10)));
    }
    return top(list, key, day, recent);
  }
  function json(id) { return JSON.parse(document.getElementById(id).textContent); }
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function math(node) {
    if (window.renderMathInElement) window.renderMathInElement(node, { delimiters: window.KATEX_DELIMITERS, macros: window.KATEX_MACROS, throwOnError: false });
  }

  // 차례의 줄 하나를 채운다: 갈 곳, 이름, 곁들이는 말
  function fill(row, href, what, note) {
    var cell = row.querySelector('.play__what');
    row.querySelector('.play__name').href = href;
    cell.textContent = what;
    if (note) cell.appendChild(el('span', 'play__note', note));
    math(cell);
  }

  // ── 차례(/ko/play): 오늘의 글과 다음 기념일 ──
  var postRow = document.querySelector('.js-play-post'), dayRow = document.querySelector('.js-play-day');
  if (postRow) {
    var post = pick(json('play-posts'), function (p) { return p[0]; });
    if (post) fill(postRow, post[0], post[1], post[2]);
  }
  if (dayRow) {
    var days = json('play-days').sort(), today = day.slice(5);
    var next = days.filter(function (d) { return d[0] >= today; })[0] || days[0];
    fill(dayRow, (location.pathname.indexOf('/en/') === 0 ? '/en' : '/ko') + '/play/days?date=' + next[0], next[2], next[1]);
    // 새해 이야기는 그해가 되어야 나온다(Doodle.js 의 setYear). 그 전에는 날만 알리고 링크를 걸지 않는다
    if (next[3] === 'newyear' && next[0] !== today) {
      var link = dayRow.querySelector('.play__name');
      link.replaceWith(el('span', 'play__name', link.textContent));
    }
  }

  // ── 오늘의 용어 ──
  // 정답은 찾아보기의 한 낱말짜리 용어이고, 칠 수 있는 것은 찾아보기의 용어에 들어 있는 낱말이다
  // (short exact sequence 의 exact 도 된다). 한글은 자모로 풀어 쓴 여섯 칸이고, 겹글자는
  // 기본 자모로 나눈다: ㄲ = ㄱㄱ, ㅐ = ㅏㅣ, ㄳ = ㄱㅅ.
  var TRIES = 6;
  var SAY = { hit: '맞음', near: '다른 자리', miss: '없음' };
  var LEAD = 'ㄱ ㄱㄱ ㄴ ㄷ ㄷㄷ ㄹ ㅁ ㅂ ㅂㅂ ㅅ ㅅㅅ ㅇ ㅈ ㅈㅈ ㅊ ㅋ ㅌ ㅍ ㅎ'.split(' ');
  var VOWEL = 'ㅏ ㅏㅣ ㅑ ㅑㅣ ㅓ ㅓㅣ ㅕ ㅕㅣ ㅗ ㅗㅏ ㅗㅏㅣ ㅗㅣ ㅛ ㅜ ㅜㅓ ㅜㅓㅣ ㅜㅣ ㅠ ㅡ ㅡㅣ ㅣ'.split(' ');
  var TAIL = ' ㄱ ㄱㄱ ㄱㅅ ㄴ ㄴㅈ ㄴㅎ ㄷ ㄹ ㄹㄱ ㄹㅁ ㄹㅂ ㄹㅅ ㄹㅌ ㄹㅍ ㄹㅎ ㅁ ㅂ ㅂㅅ ㅅ ㅅㅅ ㅇ ㅈ ㅊ ㅋ ㅌ ㅍ ㅎ'.split(' ');
  function jamo(word) {
    return word.replace(/[가-힣]/g, function (c) {
      var n = c.charCodeAt(0) - 0xAC00;
      return LEAD[Math.floor(n / 588)] + VOWEL[Math.floor(n % 588 / 28)] + TAIL[n % 28];
    });
  }
  function latin(word) { return word.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase(); }
  function plain(text) { return text.replace(/\$[^$]*\$/g, ' '); }

  var GAMES = {
    en: {
      keys: ['QWERTYUIOP', 'ASDFGHJKL', '+ZXCVBNM-'],
      words: function (t) { return (plain(t.e).match(/[A-Za-z\u00c0-\u024f]+/g) || []).map(latin); },
      answer: function (t) { return /^[A-Za-z]{5,8}$/.test(t.e) ? t.e.toUpperCase() : null; },
      rule: function (n) { return '영어 용어를 여섯 번 안에 맞혀 보세요. 오늘은 ' + n + '글자입니다.'; },
      typed: function (e) { return /^Key[A-Z]$/.test(e.code) ? e.code[3] : ''; }
    },
    ko: {
      keys: ['ㅂㅈㄷㄱㅅㅛㅕㅑ', 'ㅁㄴㅇㄹㅎㅗㅓㅏㅣ', '+ㅋㅌㅊㅍㅠㅜㅡ-'],
      words: function (t) { return (plain(t.k).match(/[가-힣]+/g) || []).map(jamo); },
      answer: function (t) {
        var first = t.k.split(',').map(function (k) { return k.trim(); }).filter(function (k) { return /^[가-힣]+$/.test(k) && jamo(k).length === 6; })[0];
        return first ? jamo(first) : null;
      },
      rule: function () { return '한글 용어를 여섯 번 안에 맞혀 보세요. 자음과 모음을 풀어 쓰고, ㄲ은\u00a0ㄱㄱ, ㅐ는\u00a0ㅏ\u2060ㅣ로 적습니다.'; },
      // 두벌식 자리. Shift 를 누르면 된소리와 ㅒ, ㅖ
      typed: function (e) {
        if (!/^Key[A-Z]$/.test(e.code)) return '';
        var k = { Q: 'ㅂ', W: 'ㅈ', E: 'ㄷ', R: 'ㄱ', T: 'ㅅ', Y: 'ㅛ', U: 'ㅕ', I: 'ㅑ', O: 'ㅏㅣ', P: 'ㅓㅣ', A: 'ㅁ', S: 'ㄴ', D: 'ㅇ', F: 'ㄹ', G: 'ㅎ', H: 'ㅗ', J: 'ㅓ', K: 'ㅏ', L: 'ㅣ', Z: 'ㅋ', X: 'ㅌ', C: 'ㅊ', V: 'ㅍ', B: 'ㅠ', N: 'ㅜ', M: 'ㅡ' }[e.code[3]];
        if (!e.shiftKey) return k;
        return { Q: 'ㅂㅂ', W: 'ㅈㅈ', E: 'ㄷㄷ', R: 'ㄱㄱ', T: 'ㅅㅅ', O: 'ㅑㅣ', P: 'ㅕㅣ' }[e.code[3]] || k;
      }
    }
  };

  var board = document.querySelector('.js-word');
  if (!board) return;
  var say = document.querySelector('.js-word-message');
  var keys = document.querySelector('.js-word-keys');
  var rule = document.querySelector('.js-word-rule');
  var tabs = document.querySelectorAll('.js-word-tab');
  var terms, mode, game, term, answer, allowed, guesses, typed, over;

  function stored(name) { try { return JSON.parse(localStorage.getItem(name)); } catch (e) { return null; } }
  function store(name, value) { try { localStorage.setItem(name, JSON.stringify(value)); } catch (e) { /* 저장 없이 논다 */ } }

  // 글자마다 hit(자리까지 맞음) · near(다른 자리에 있음) · miss. 같은 글자가 여럿이면 답에 있는 수만큼만 near.
  function judge(guess) {
    var left = {}, out = [];
    answer.split('').forEach(function (c, i) {
      if (guess[i] === c) out[i] = 'hit'; else left[c] = (left[c] || 0) + 1;
    });
    guess.split('').forEach(function (c, i) {
      if (out[i]) return;
      if (left[c]) { left[c]--; out[i] = 'near'; } else out[i] = 'miss';
    });
    return out;
  }

  function draw() {
    var known = {}, rank = { miss: 1, near: 2, hit: 3 };
    board.textContent = '';
    board.style.setProperty('--n', answer.length);
    for (var r = 0; r < TRIES; r++) {
      var row = el('div', 'play-word__row'), guess = guesses[r], marks = guess && judge(guess);
      for (var i = 0; i < answer.length; i++) {
        var c = guess ? guess[i] : (r === guesses.length && !over && typed[i]) || '';
        var cell = el('span', 'play-word__cell' + (marks ? ' is-' + marks[i] : c ? ' is-typed' : ''), c);
        if (marks) {
          cell.setAttribute('role', 'img');
          cell.setAttribute('aria-label', c + ' ' + SAY[marks[i]]);
          if (!known[c] || rank[marks[i]] > rank[known[c]]) known[c] = marks[i];
        }
        row.appendChild(cell);
      }
      board.appendChild(row);
    }
    keys.querySelectorAll('[data-key]').forEach(function (b) {
      var mark = known[b.getAttribute('data-key')];
      b.classList.remove('is-hit', 'is-near', 'is-miss');
      if (mark) b.classList.add('is-' + mark);
    });
  }

  function finish() {
    var won = guesses[guesses.length - 1] === answer;
    if (!won && guesses.length < TRIES) return;
    over = true;
    keys.hidden = true;
    say.textContent = '';
    say.appendChild(document.createTextNode(won ? guesses.length + '번 만에 맞혔습니다. ' : '답은 다음과 같습니다. '));
    say.appendChild(el('b', '', mode === 'ko' ? term.k + ' (' + term.e + ')' : term.e + (term.k ? ' (' + term.k + ')' : '')));
    say.appendChild(el('br'));
    term.d.forEach(function (d, i) {
      if (i) say.appendChild(document.createTextNode(', '));
      var link = el('a', '', d[0]);
      link.href = d[1];
      say.appendChild(link);
    });
    math(say);
  }

  function press(key) {
    if (over) return;
    say.textContent = '';
    if (key === '-') typed = typed.slice(0, -1);
    else if (key === '+') {
      if (typed.length < answer.length) { say.textContent = answer.length + '칸을 채워 주세요.'; return; }
      if (!allowed[typed]) { say.textContent = '찾아보기에 없는 낱말입니다.'; return; }
      if (guesses.indexOf(typed) >= 0) { say.textContent = '이미 써 본 낱말입니다.'; return; }
      guesses.push(typed);
      typed = '';
      store('play-word-' + mode, { day: day, answer: answer, guesses: guesses });
      draw();
      finish();
      return;
    } else typed = (typed + key).slice(0, answer.length);
    draw();
  }

  function layKeys() {
    keys.textContent = '';
    keys.hidden = false;
    game.keys.forEach(function (line) {
      var row = el('div', 'play-word__keyrow');
      line.split('').forEach(function (k) {
        var wide = k === '+' || k === '-';
        var b = el('button', 'play-word__key' + (wide ? ' play-word__key--wide' : ''), k === '+' ? '입력' : k === '-' ? '지움' : k);
        b.type = 'button';
        b.setAttribute('data-key', k);
        b.addEventListener('click', function () { press(k); b.blur(); });
        row.appendChild(b);
      });
      keys.appendChild(row);
    });
  }

  function start(which) {
    mode = GAMES[which] ? which : 'en';
    game = GAMES[mode];
    allowed = Object.create(null);
    terms.forEach(function (t) { game.words(t).forEach(function (w) { allowed[w] = true; }); });
    term = pick(terms.filter(function (t) { return t.d && game.answer(t); }), function (t) { return t.i; });
    answer = game.answer(term);
    var saved = stored('play-word-' + mode);
    guesses = saved && saved.day === day && saved.answer === answer ? saved.guesses : [];
    typed = '';
    over = false;
    say.textContent = '';
    rule.textContent = game.rule(answer.length);
    tabs.forEach(function (tab) { tab.setAttribute('aria-pressed', tab.getAttribute('data-mode') === mode); });
    layKeys();
    draw();
    if (guesses.length) finish();
  }

  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      if (!terms) return;
      store('play-word-mode', tab.getAttribute('data-mode'));
      start(tab.getAttribute('data-mode'));
      tab.blur();
    });
  });

  fetch(board.getAttribute('data-terms'))
    .then(function (res) { if (!res.ok) throw new Error(res.status); return res.json(); })
    .then(function (list) {
      terms = list;
      start(stored('play-word-mode'));
      document.addEventListener('keydown', function (e) {
        if (e.ctrlKey || e.metaKey || e.altKey) return;
        if (e.target.closest && e.target.closest('input, textarea, select, button, a, [contenteditable]')) return;
        var c = e.code === 'Enter' || e.code === 'NumpadEnter' ? '+' : e.code === 'Backspace' ? '-' : game.typed(e);
        if (!c) return;
        press(c);
        e.preventDefault();
      });
    })
    .catch(function () { say.textContent = '용어를 불러오지 못했습니다. 새로 고쳐 주세요.'; keys.hidden = true; });
})();
