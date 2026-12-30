/* LaTeX 수식을 고정폭 글자로 조판한다. terminal.js 가 글을 처음 open 할 때 불러온다.
 *
 * create(macros).inline(원문) 은 한 줄 글자를, .display(원문, 폭) 은 줄의 배열을 준다. 조판하지 못하면
 * null 을 주고, 쓰는 쪽은 LaTeX 원문을 그대로 보인다. 모르는 명령을 만나면 그 수식 전체를 포기한다.
 *
 * 읽기(Parser)는 매크로를 풀어 마디의 나무를 만들고, 그리기(Painter)는 마디마다 상자 { w, h, base, rows }
 * 를 만들어 이어 붙인다. base 는 기준선이 지나는 줄이다. flat 이면 모든 상자가 한 줄이어서 분수는 a/b,
 * 첨자는 ^( ) 꼴이 되고, 뜻이 갈릴 자리에는 괄호를 붙인다. DOM 을 모르므로 node 로 시험할 수 있다.
 */
(function (root) {
  'use strict';

  function Fail(why) { this.why = why; }
  function fail(why) { throw new Fail(why); }

  // ── 글자표 ──
  // 긴 화살표(⟹)는 한 칸으로 줄이면 → 와 갈리지 않아 ==> 로 적는다

  function table(text) {
    var out = {};
    text.trim().split(/\s+/).forEach(function (pair) { var i = pair.indexOf(':'); out[pair.slice(0, i)] = pair.slice(i + 1); });
    return out;
  }
  var REL = table('in:∈ ni:∋ subset:⊂ subseteq:⊆ supset:⊃ supseteq:⊇ subsetneq:⊊ supsetneq:⊋ leq:≤ le:≤ geq:≥ ge:≥ leqslant:≤ lt:< gt:> geqslant:≥ neq:≠ ne:≠ notin:∉ ' +
    'equiv:≡ cong:≅ simeq:≃ sim:∼ approx:≈ asymp:≍ propto:∝ to:→ rightarrow:→ longrightarrow:→ leftarrow:← gets:← longleftarrow:← leftrightarrow:↔ mapsto:↦ longmapsto:↦ ' +
    'hookrightarrow:↪ hookleftarrow:↩ twoheadrightarrow:↠ rightrightarrows:⇉ rightleftarrows:⇄ rightleftharpoons:⇌ dashrightarrow:⇢ rightsquigarrow:⇝ leadsto:⇝ ' +
    'implies:==> Longrightarrow:==> Rightarrow:==> Leftarrow:<== iff:<==> Leftrightarrow:<==> Longleftrightarrow:<==> uparrow:↑ downarrow:↓ updownarrow:↕ mid:| nmid:∤ parallel:∥ perp:⊥ ' +
    'll:≪ gg:≫ prec:≺ succ:≻ preceq:⪯ succeq:⪰ dashv:⊣ vdash:⊢ models:⊨ lneq:⪇ gneq:⪈ lhd:⊲ triangleleft:◁ trianglelefteq:⊴ triangleright:▷ coloneqq:≔ sqsubseteq:⊑ ' +
    'circlearrowright:↻ circlearrowleft:↺');
  var BIN = table('cup:∪ cap:∩ setminus:∖ times:× otimes:⊗ oplus:⊕ ominus:⊖ wedge:∧ vee:∨ land:∧ lor:∨ cdot:· circ:∘ ast:∗ star:⋆ bullet:• pm:± mp:∓ div:÷ rtimes:⋊ ltimes:⋉ boxtimes:⊠ boxplus:⊞ ' +
    'sqcup:⊔ sqcap:⊓ amalg:⨿ smile:⌣ frown:⌢ dagger:† odot:⊙ uplus:⊎ intercal:⊺');
  var ORD = table('emptyset:∅ varnothing:∅ infty:∞ forall:∀ exists:∃ nexists:∄ partial:∂ nabla:∇ ell:ℓ hbar:ℏ aleph:ℵ beth:ℶ prime:′ sharp:♯ flat:♭ natural:♮ top:⊤ bot:⊥ angle:∠ triangle:△ square:□ Box:□ ' +
    'neg:¬ lnot:¬ backslash:\\ vert:| Vert:‖ |:‖ imath:ı jmath:ȷ wp:℘ checkmark:✓ llcorner:⌞ lrcorner:⌟ ulcorner:⌜ urcorner:⌝ ' +
    'alpha:α beta:β gamma:γ delta:δ epsilon:ϵ varepsilon:ε zeta:ζ eta:η theta:θ vartheta:ϑ iota:ι kappa:κ lambda:λ mu:μ nu:ν xi:ξ pi:π varpi:ϖ rho:ρ varrho:ϱ sigma:σ varsigma:ς tau:τ upsilon:υ ' +
    'phi:ϕ varphi:φ chi:χ psi:ψ omega:ω Gamma:Γ Delta:Δ Theta:Θ Lambda:Λ Xi:Ξ Pi:Π Sigma:Σ Upsilon:Υ Phi:Φ Psi:Ψ Omega:Ω #:# $:$ %:% &:& _:_');
  var DOTS = table('ldots:… cdots:⋯ dots:… dotsc:… dotsb:⋯ dotsm:⋯ vdots:⋮ ddots:⋱');
  var OPEN = table('langle:⟨ lvert:| lVert:‖ lfloor:⌊ lceil:⌈ lbrace:{ {:{ lbrack:['), CLOSE = table('rangle:⟩ rvert:| rVert:‖ rfloor:⌋ rceil:⌉ rbrace:} }:} rbrack:]');
  var BIG = table('sum:∑ prod:∏ coprod:∐ bigcup:⋃ bigcap:⋂ bigsqcup:⨆ bigoplus:⨁ bigotimes:⨂ bigwedge:⋀ bigvee:⋁ biguplus:⨄');
  var INT = table('int:∫ iint:∬ iiint:∭ oint:∮');
  var ACCENT = table('bar:\u0304 hat:\u0302 tilde:\u0303 dot:\u0307 ddot:\u0308 check:\u030c breve:\u0306 acute:\u0301 grave:\u0300 mathring:\u030a vec:\u20d7 overline:\u0305 widehat:\u0302 widetilde:\u0303 widecheck:\u030c underline:\u0332');
  var FUNCTION = /^(arccos|arcsin|arctan|arg|cos|cosh|cot|coth|csc|deg|dim|exp|hom|ker|lg|ln|log|sec|sin|sinh|tan|tanh)$/;
  var LIMIT = { lim: 'lim', limsup: 'lim sup', liminf: 'lim inf', sup: 'sup', inf: 'inf', max: 'max', min: 'min', det: 'det', gcd: 'gcd', Pr: 'Pr' };
  var LIMIT_ARROW = { varinjlim: '→', varprojlim: '←', injlim: '→', projlim: '←' };
  var SPACE = { ' ': 1, ',': 0, ':': 1, ';': 1, '!': 0, '>': 1, quad: 2, qquad: 4, enspace: 1, thinspace: 0, nobreakspace: 1 };
  var IGNORE = /^(displaystyle|textstyle|scriptstyle|scriptscriptstyle|tiny|scriptsize|footnotesize|small|normalsize|large|Large|nonumber|notag|allowbreak|nobreak|mathstrut|strut)$/;
  var ARROW = { xrightarrow: '→', xleftarrow: '←', xRightarrow: '⇒', xLeftarrow: '⇐', xhookrightarrow: '↪', xmapsto: '↦', xtwoheadrightarrow: '↠' };
  var NOT = table('∈:∉ =:≠ ⊆:⊈ ⊂:⊄ ⊇:⊉ ⊃:⊅ ≅:≇ ≃:≄ ≤:≰ ≥:≱ <:≮ >:≯ ∃:∄ |:∤ ≡:≢ ∼:≁ ≈:≉ →:↛ ==>:=/=> ∋:∌ ∥:∦ ⊢:⊬ ⊨:⊭ ◁:⋪ ⊴:⋬');

  // 유니코드의 수식용 글자. 구역에 빈자리로 남은 것은 따로 적는다
  var FONT = {
    bb: { upper: 0x1d538, lower: 0x1d552, digit: 0x1d7d8, holes: table('C:ℂ H:ℍ N:ℕ P:ℙ Q:ℚ R:ℝ Z:ℤ') },
    cal: { upper: 0x1d49c, lower: 0x1d4b6, holes: table('B:ℬ E:ℰ F:ℱ H:ℋ I:ℐ L:ℒ M:ℳ R:ℛ e:ℯ g:ℊ o:ℴ') },
    frak: { upper: 0x1d504, lower: 0x1d51e, holes: table('C:ℭ H:ℌ I:ℑ R:ℜ Z:ℨ') },
    bf: { upper: 0x1d400, lower: 0x1d41a, digit: 0x1d7ce, holes: {} },
    sf: { upper: 0x1d5a0, lower: 0x1d5ba, digit: 0x1d7e2, holes: {} }
  };
  function styled(text, font) {
    var f = FONT[font];
    if (!f) return text;
    return Array.from(text).map(function (ch) {
      var c = ch.charCodeAt(0);
      if (f.holes[ch]) return f.holes[ch];
      if (ch >= 'A' && ch <= 'Z') return String.fromCodePoint(f.upper + c - 65);
      if (ch >= 'a' && ch <= 'z') return String.fromCodePoint(f.lower + c - 97);
      if (ch >= '0' && ch <= '9' && f.digit) return String.fromCodePoint(f.digit + c - 48);
      if (/[A-Za-z0-9]/.test(ch) || (font !== 'bf' && ch > '~')) fail('글꼴 ' + font);
      return ch;
    }).join('');
  }
  // 유니코드 첨자. q 의 위첨자는 새로 생긴 글자라 글꼴에 거의 없고, 아래첨자는 없는 글자가 더 많다
  function pairs(from, to) { var out = {}; from = Array.from(from); Array.from(to).forEach(function (ch, i) { out[from[i]] = ch; }); return out; }
  var UP = pairs('0123456789+-=()abcdefghijklmnoprstuvwxyz′', '⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻⁼⁽⁾ᵃᵇᶜᵈᵉᶠᵍʰⁱʲᵏˡᵐⁿᵒᵖʳˢᵗᵘᵛʷˣʸᶻ′');
  var DOWN = pairs('0123456789+-=()aehijklmnoprstuvx', '₀₁₂₃₄₅₆₇₈₉₊₋₌₍₎ₐₑₕᵢⱼₖₗₘₙₒₚᵣₛₜᵤᵥₓ');
  function small(text, chars) {                    // 모두 첨자 글자로 되면 그것, 하나라도 없으면 null
    var out = Array.from(text).map(function (ch) { return has(chars, ch) ? chars[ch] : null; });
    return out.length && out.indexOf(null) < 0 ? out.join('') : null;
  }

  var ROOT = { '2': '√', '3': '∛', '4': '∜' };

  // ── 읽기 ──

  function lex(source) {
    var out = [], re = /\\([A-Za-z]+)\s*|\\([\s\S])|%[^\n]*\n?|(\s+)|([\s\S])/gu, m;
    while ((m = re.exec(source))) {
      if (m[1] || m[2]) out.push({ c: m[1] || (/\s/.test(m[2]) ? ' ' : m[2]) });
      else if (m[3]) out.push({ s: 1 });
      else if (m[4]) out.push({ t: m[4] });
    }
    return out;
  }

  function Parser(source, macros) {
    this.q = lex(source).reverse();                // 뒤에서부터 꺼낸다. 매크로를 풀면 여기에 도로 넣는다
    this.macros = macros;
    this.left = 3000;                              // 끝나지 않는 매크로를 막는다
  }
  var NATIVE = /^(not|at|rchi|Spe|et)$/;           // 매크로로 풀면 조판용 장치만 나오는 것은 직접 그린다
  Parser.prototype = {
    peek: function () {
      for (;;) {
        var k = this.q[this.q.length - 1], body = k && k.c && !NATIVE.test(k.c) ? this.macros['\\' + k.c] : k && k.t ? this.macros[k.t] : null;
        if (typeof body !== 'string') return k;
        if (!this.left--) fail('매크로');
        this.q.pop();
        this.expand(body);
      }
    },
    expand: function (body) {
      var n = 0, args = [], out = [], b = lex(body), i;
      (body.replace(/##/g, '').match(/#[1-9]/g) || []).forEach(function (x) { n = Math.max(n, +x[1]); });
      for (i = 0; i < n; i++) args.push(this.raw());
      for (i = 0; i < b.length; i++) {
        if (b[i].t === '#' && b[i + 1] && /[1-9]/.test(b[i + 1].t)) out = out.concat(args[b[++i].t - 1]);
        else if (b[i].t === '#') out.push(b[++i]);
        else out.push(b[i]);
      }
      for (i = out.length; i--;) this.q.push(out[i]);
    },
    next: function () { var k = this.peek(); this.q.pop(); return k; },
    skip: function () { while (this.q.length && this.q[this.q.length - 1].s) this.q.pop(); },
    raw: function () {                             // 인자 하나를 풀지 않은 토큰으로
      this.skip();
      var k = this.q.pop(), out = [], deep = 1;
      if (!k) fail('인자 없음');
      if (k.t !== '{') return [k];
      while ((k = this.q.pop())) {
        if (k.t === '{') deep++;
        if (k.t === '}' && !--deep) return out;
        out.push(k);
      }
      fail('닫히지 않은 묶음');
    },
    word: function () {                            // {…} 속의 글자 그대로
      return this.raw().map(function (k) { return k.s ? ' ' : k.c ? '\\' + k.c + (/^[A-Za-z]/.test(k.c) ? ' ' : '') : k.t; }).join('');
    },
    option: function () {                          // [ … ] 가 있으면 그 속
      this.skip();
      var k = this.q[this.q.length - 1];
      if (!k || k.t !== '[') return null;
      this.q.pop();
      var row = this.row(function (x) { return x.t === ']'; });
      this.next();
      return row;
    },
    arg: function () {
      this.skip();
      var k = this.peek();
      if (!k) fail('인자 없음');
      if (k.t === '{') return this.group();
      var one = this.atom();
      return one ? [one] : [];
    },
    group: function () {
      this.next();
      var row = this.row(function (x) { return x.t === '}'; });
      if (!this.next()) fail('닫히지 않은 묶음');
      return row;
    },
    row: function (stop) {
      var out = [], k, a;
      for (;;) {
        this.skip();
        k = this.peek();
        if (!k || stop(k)) return out;
        if (k.t === '}' || k.t === '&' || k.c === '\\' || k.c === 'end' || k.c === 'right' || k.c === 'middle') return out;
        if (k.t === '^' || k.t === '_' || k.t === '’' || k.t === "'") { out.push(this.scripts({ k: 'none' })); continue; }
        a = this.atom();
        if (!a) continue;
        out.push(this.scripts(a));
      }
    },
    scripts: function (base) {
      var sup = null, sub = null, primes = 0, limits = null, k;
      for (;;) {
        this.skip();
        k = this.peek();
        if (!k) break;
        if (k.c === 'limits' || k.c === 'nolimits') { this.next(); limits = k.c === 'limits'; }
        else if (k.t === "'" || k.t === '’') { this.next(); primes++; }
        else if (k.t === '^' && !sup) { this.next(); sup = this.arg(); }
        else if (k.t === '_' && !sub) { this.next(); sub = this.arg(); }
        else if (k.t === '^' || k.t === '_') fail('첨자가 겹침');
        else break;
      }
      if (limits !== null && (base.k === 'big' || base.k === 'int' || base.k === 'word')) base.limits = limits;
      if (!sup && !sub && !primes) return base;
      if (sup && !sup.length) sup = null;
      if (sub && !sub.length) sub = null;
      if (sup && !sub && sup.length === 1 && sup[0].t === '∘' && /^[0-9]$/.test(base.t || '')) { // 각도
        return { k: 'row', body: [base, { k: 'sym', t: '°', cls: 'ord' }], cls: 'ord' };
      }
      return sup || sub || primes ? { k: 'script', base: base, sup: sup, sub: sub, primes: primes, cls: base.cls } : base;
    },
    letters: function (font) {                     // \mathbf{…} 처럼 글꼴을 바꾸는 명령의 인자
      var row = this.arg();
      if (row.length === 1 && row[0].k === 'sym') return change(row[0]);
      if (row.length && row.every(function (n) { return n.k === 'sym' && !n.rel; })) {
        return { k: 'word', t: row.map(function (n) { return change(n).t; }).join(''), up: font === 'rm' };
      }
      (function each(list) {
        list.forEach(function (n) {
          if (n.k === 'sym') change(n);
          else if (n.k === 'script' || n.k === 'accent') { each([n.base]); }
          else if (n.k === 'row') each(n.body);
          else if (n.k !== 'none' && n.k !== 'space' && !(n.k === 'word' && font === 'rm')) fail('글꼴 속 ' + n.k);
        });
      })(row);
      return { k: 'row', body: row };
      function change(n) {
        if (n.styled) return n;
        n.t = font === 'rm' || font === 'it' ? n.t : styled(n.t, font);
        n.styled = true;
        n.it = font === 'it' && n.it;
        n.up = font === 'rm' && /^[A-Za-z]$/.test(n.t);
        return n;
      }
    },
    delimiter: function () {
      this.skip();
      var k = this.next();
      if (!k) fail('괄호 없음');
      if (k.t === '.') return '';
      var t = k.t || OPEN[k.c] || CLOSE[k.c] || ORD[k.c] || { uparrow: '↑', downarrow: '↓' }[k.c];
      if (k.t === '<') return '⟨';
      if (k.t === '>') return '⟩';
      if (!t) fail('괄호 \\' + k.c);
      return t;
    },
    fence: function (close) {                      // \left … \right, \bigl … \bigr
      var left = this.delimiter(), parts = [], bars = [];
      for (;;) {
        parts.push(this.row(function (k) { return k.c === close; }));
        var k = this.next();
        if (k && k.c === 'middle') { bars.push(this.delimiter()); continue; }
        if (!k || k.c !== close) fail('짝 없는 괄호');
        return { k: 'fence', left: left, right: this.delimiter(), parts: parts, bars: bars, cls: 'inner' };
      }
    },
    text: function (raw) {                         // \text{…$x$…}
      var self = this, out = [];
      raw = raw.replace(/\\(tiny|scriptsize|footnotesize|small|normalsize|rm|bf|it) /g, '').replace(/\\text(?:it|bf|rm) ?\{([^{}$]*)\}/g, '$1');
      raw.split(/\$([^$]*)\$/).forEach(function (part, i) {
        if (i % 2) out.push({ k: 'row', body: self.sub(part) });
        else if (part) {
          if (/\\(?![ ,;{}&%#_$])/.test(part)) fail('글 속의 명령');
          out.push({ k: 'word', t: part.replace(/\\(.)/g, '$1').replace(/[{}]/g, '').replace(/~/g, ' '), text: true });
        }
      });
      return { k: 'row', body: out };
    },
    sub: function (source) {
      var p = new Parser(source, this.macros), row = p.row(function () { return false; });
      if (p.q.length) fail('남은 글자');
      return row;
    },
    grid: function (name) {
      var rows = [[]], self = this, k, align = '';
      if (name === 'array') align = this.word().replace(/[^lcr]/g, '');
      if (name === 'alignedat' || name === 'alignat' || name === 'alignat*') this.word();
      function never() { return false; }
      for (;;) {
        rows[rows.length - 1].push(self.row(never));
        k = self.next();
        if (!k) fail('끝나지 않은 환경');
        if (k.t === '&') continue;
        if (k.c === '\\') { self.option(); rows.push([]); continue; }
        if (k.c === 'end' && self.word() === name) break;
        fail('환경 ' + name);
      }
      var last = rows[rows.length - 1];
      if (rows.length > 1 && last.length === 1 && !last[0].length) rows.pop();
      return { rows: rows, align: align };
    },
    atom: function () {
      var k = this.next(), c = k.c, body, name;
      if (k.t) {
        if (k.t === '{') { this.q.push(k); return { k: 'row', body: this.group(), cls: 'ord' }; }
        if (k.t === '~') return { k: 'space', n: 1 };
        if (/[=<>]/.test(k.t)) return { k: 'sym', t: k.t, cls: 'rel', rel: true };
        if (k.t === ':') return { k: 'sym', t: ':', cls: 'rel', rel: true };
        if (/[+*]/.test(k.t)) return { k: 'sym', t: k.t === '*' ? '∗' : k.t, cls: 'bin', rel: true };
        if (k.t === '-') return { k: 'sym', t: '-', cls: 'bin', rel: true };
        if (/[(\[]/.test(k.t)) return { k: 'sym', t: k.t, cls: 'open' };
        if (/[)\]!?]/.test(k.t)) return { k: 'sym', t: k.t, cls: 'close' };
        if (/[,;]/.test(k.t)) return { k: 'sym', t: k.t, cls: 'punct' };
        if (k.t === '$' || k.t === '#') fail('글자 ' + k.t);
        return { k: 'sym', t: k.t, cls: 'ord', it: /[A-Za-z]/.test(k.t) };
      }
      if (!c) return null;
      if (has(REL, c)) return { k: 'sym', t: REL[c], cls: 'rel', rel: true };
      if (has(BIN, c)) return { k: 'sym', t: BIN[c], cls: 'bin', rel: true };
      if (has(OPEN, c)) return { k: 'sym', t: OPEN[c], cls: 'open' };
      if (has(CLOSE, c)) return { k: 'sym', t: CLOSE[c], cls: 'close' };
      if (has(DOTS, c)) return { k: 'sym', t: DOTS[c], cls: 'dots' };
      if (has(ORD, c)) return { k: 'sym', t: ORD[c], cls: 'ord' };
      if (has(BIG, c)) return { k: 'big', t: BIG[c], cls: 'op', limits: true };
      if (has(INT, c)) return { k: 'int', t: INT[c], cls: 'op', limits: false };
      if (has(LIMIT, c)) return { k: 'word', t: LIMIT[c], cls: 'op', limits: true };
      if (has(LIMIT_ARROW, c)) return { k: 'limarrow', t: LIMIT_ARROW[c], cls: 'op', limits: true };
      if (FUNCTION.test(c)) return { k: 'word', t: c, cls: 'op' };
      if (has(SPACE, c)) return SPACE[c] ? { k: 'space', n: SPACE[c] } : null;
      if (has(ARROW, c)) { var under = this.option(); return { k: 'arrow', t: ARROW[c], over: this.arg(), under: under, cls: 'rel' }; }
      if (has(ACCENT, c)) { body = this.arg(); return { k: 'accent', name: c, mark: ACCENT[c], base: { k: 'row', body: body }, cls: 'ord' }; }
      if (IGNORE.test(c)) return null;
      switch (c) {
        case 'mathbb': return this.letters('bb');
        case 'mathcal': case 'mathscr': return this.letters('cal');
        case 'mathfrak': return this.letters('frak');
        case 'mathbf': case 'boldsymbol': case 'bm': return this.letters('bf');
        case 'mathsf': return this.letters('sf');
        case 'mathrm': case 'mathop': case 'mathnormal': case 'mathit': case 'operatorname':
          var star = c === 'operatorname' && this.q.length && this.q[this.q.length - 1].t === '*' && this.q.pop();
          if (c === 'mathop' || c === 'mathnormal') body = { k: 'row', body: this.arg(), cls: 'ord' };
          else body = this.letters(c === 'mathit' ? 'it' : 'rm');
          if (c === 'mathop' || c === 'operatorname') { body.cls = 'op'; body.limits = !!star; }
          else if (!body.cls) body.cls = 'ord';
          return body;
        case 'mathbin': case 'mathrel': case 'mathopen': case 'mathclose': case 'mathord': case 'mathpunct': case 'mathinner':
          return { k: 'row', body: this.arg(), cls: { mathbin: 'bin', mathrel: 'rel', mathpunct: 'punct', mathopen: 'ord' }[c] || 'ord' };
        case 'text': case 'textrm': case 'mbox': case 'textnormal': case 'textup': body = this.text(this.word()); body.cls = 'text'; return body;
        case 'textit': case 'textbf': body = this.text(this.word()); body.cls = 'text'; return body;
        case 'frac': case 'dfrac': case 'tfrac': case 'cfrac': return { k: 'frac', num: this.arg(), den: this.arg(), cls: 'frac' };
        case 'binom': case 'dbinom': case 'tbinom': return { k: 'binom', num: this.arg(), den: this.arg(), cls: 'inner' };
        case 'sqrt': var index = this.option(); return { k: 'sqrt', index: index, body: this.arg(), cls: 'ord' };
        case 'overset': case 'stackrel': var over = this.arg(); body = this.arg(); return { k: 'stack', over: over, under: null, base: body, cls: clsOf(body) };
        case 'underset': var below = this.arg(); body = this.arg(); return { k: 'stack', over: null, under: below, base: body, cls: clsOf(body) };
        case 'at': var place = this.arg(); body = this.arg(); return { k: 'stack', over: null, under: place, base: body, cls: 'ord' };
        case 'underbrace': case 'overbrace': return { k: 'brace', up: c === 'overbrace', base: this.arg(), cls: 'ord', limits: true };
        case 'substack':
          this.skip();
          this.next();
          var lines = [];
          for (;;) {
            lines.push(this.row(function (x) { return false; }));
            var end = this.next();
            if (end && end.c === '\\') continue;
            if (!end || end.t !== '}') fail('substack');
            return { k: 'lines', rows: lines, cls: 'ord' };
          }
        case 'left': return this.fence('right');
        case 'bigl': case 'Bigl': case 'biggl': case 'Biggl': return this.fence(c.slice(0, -1) + 'r');
        case 'big': case 'Big': case 'bigg': case 'Bigg': case 'bigm': case 'Bigm': case 'biggm': return { k: 'sym', t: this.delimiter(), cls: c.slice(-1) === 'm' ? 'rel' : 'ord' };
        case 'phantom': case 'hphantom': return { k: 'phantom', body: this.arg() };
        case 'vphantom': this.arg(); return null;
        case 'smash': this.option(); return { k: 'row', body: this.arg(), cls: 'ord' };
        case 'textcolor': this.word(); return { k: 'row', body: this.arg(), cls: 'ord' };
        case 'color': this.word(); return null;
        case 'raisebox': this.word(); return this.text(this.word());
        case 'kern': case 'mkern': case 'mskip': case 'hskip': this.length(); return null;
        case 'hspace': this.word(); return { k: 'space', n: 1 };
        case 'char':
          for (body = ''; this.q.length && /^["0-9A-F]$/.test(this.q[this.q.length - 1].t || ''); ) body += this.q.pop().t;
          if (!/^"[0-9A-F]{4}$/.test(body)) fail('char');
          return { k: 'sym', t: String.fromCharCode(parseInt(body.slice(1), 16)), cls: 'ord' };
        case 'rchi': return { k: 'sym', t: 'χ', cls: 'ord' };
        case 'Spe': return { k: 'word', t: 'Spé', cls: 'op' };
        case 'et': return { k: 'word', t: 'ét', cls: 'ord' };
        case 'pmod': return { k: 'mod', body: this.arg(), cls: 'text' };
        case 'bmod': case 'mod': return { k: 'word', t: 'mod', cls: 'bin' };
        case 'colon': return { k: 'sym', t: ':', cls: 'punct' };
        case 'tag': this.tag = this.text(this.word()); return null;
        case 'not':
          body = this.arg()[0];
          while (body && body.k === 'row' && body.body.length === 1) body = body.body[0];
          if (!body || body.k !== 'sym' || !has(NOT, body.t)) fail('not');
          return { k: 'sym', t: NOT[body.t], cls: 'rel', rel: true };
        case 'begin':
          name = this.word();
          if (!/^(p|b|B|v|V|small)?matrix$|^r?cases$|^(aligned|align|gathered|split|array|alignedat|alignat|equation)\*?$/.test(name)) fail('환경 ' + name);
          var g = this.grid(name);
          return { k: 'grid', name: name.replace('*', ''), rows: g.rows, align: g.align, cls: 'inner' };
      }
      fail('\\' + c);
    },
    length: function () {
      this.skip();
      var text = '', k;
      while ((k = this.q[this.q.length - 1]) && k.t && /[-0-9.]/.test(k.t)) text += this.q.pop().t;
      if (!text) fail('길이');
      this.q.pop();
      this.q.pop();
    }
  };
  function has(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }
  function clsOf(row) { return row.length === 1 && row[0].cls || 'ord'; }

  // 곧은 글자(\mathrm{x})와 기운 글자(x)가 한 수식에 같이 있으면 곧은 쪽을 산세리프로 갈라 적는다
  function split(row) {
    var it = {}, up = [];
    (function walk(n) {
      if (!n || typeof n !== 'object') return;
      if (Array.isArray(n)) return n.forEach(walk);
      if (n.k === 'sym' || n.k === 'word') {
        if (n.it) it[n.t] = true;
        if (n.up && n.t.length === 1) up.push(n);
        return;
      }
      ['base', 'body', 'sup', 'sub', 'num', 'den', 'over', 'under', 'index', 'parts', 'rows'].forEach(function (key) { walk(n[key]); });
    })(row);
    up.forEach(function (n) { if (it[n.t]) n.t = styled(n.t, 'sf'); });
  }

  // ── 상자 ──

  var size = null;                                 // text_screen.js 의 칸 세기. create 에서 받는다
  function space(n) { return n > 0 ? new Array(n + 1).join(' ') : ''; }
  function many(ch, n) { return n > 0 ? new Array(n + 1).join(ch) : ''; }
  function box(rows, base, w) {
    if (w == null) w = Math.max.apply(null, rows.map(size));
    return { w: w, h: rows.length, base: base || 0, rows: rows.map(function (r) { return r + space(w - size(r)); }) };
  }
  function line(text) { return { w: size(text), h: 1, base: 0, rows: [text] }; }
  function grow(b, up, down) {                     // 위아래로 빈 줄을 더한다
    var none = space(b.w), top = [], bottom = [];
    while (up-- > 0) top.push(none);
    while (down-- > 0) bottom.push(none);
    return { w: b.w, h: b.h + top.length + bottom.length, base: b.base + top.length, rows: top.concat(b.rows, bottom) };
  }
  function beside(list) {
    list = list.filter(function (b) { return b.w || b.h > 1; });
    if (!list.length) return line('');
    if (list.length === 1) return list[0];
    var up = Math.max.apply(null, list.map(function (b) { return b.base; })), down = Math.max.apply(null, list.map(function (b) { return b.h - b.base; }));
    list = list.map(function (b) { return grow(b, up - b.base, down - (b.h - b.base)); });
    return {
      w: list.reduce(function (n, b) { return n + b.w; }, 0), h: up + down, base: up,
      rows: list[0].rows.map(function (_, y) { return list.map(function (b) { return b.rows[y]; }).join(''); })
    };
  }
  function centered(b, w, side) {
    var room = w - b.w, left = side === 'l' ? 0 : side === 'r' ? room : room >> 1;
    return { w: w, h: b.h, base: b.base, rows: b.rows.map(function (r) { return space(left) + r + space(room - left); }) };
  }
  function above(list, main, side) {               // 위에서 아래로 쌓는다. 기준선은 main 번째 상자의 것
    var w = Math.max.apply(null, list.map(function (b) { return b.w; })), rows = [], base = 0;
    list.forEach(function (b, i) {
      if (i === main) base = rows.length + b.base;
      rows = rows.concat(centered(b, w, side).rows);
    });
    return { w: w, h: rows.length, base: base, rows: rows };
  }
  var TALL = {                                     // 위, 가운데, 아래, 중괄호의 허리
    '(': '⎛⎜⎝', ')': '⎞⎟⎠', '[': '⎡⎢⎣', ']': '⎤⎥⎦', '{': '⎧⎪⎩⎨', '}': '⎫⎪⎭⎬', '|': '│││', '‖': '║║║', '⌊': '⎢⎢⎣', '⌋': '⎥⎥⎦', '⌈': '⎡⎢⎢', '⌉': '⎤⎥⎥'
  };
  function bracket(ch, h, base) {
    if (!ch) return line('');
    if (h < 2) return line(ch);
    if (!TALL[ch]) return grow(line(ch), base, h - base - 1);
    var set = Array.from(TALL[ch]), rows = [], waist = Math.min(h - 2, Math.max(1, base));
    if (set[3] && h === 2) return box(ch === '{' ? ['⎧', '⎩'] : ['⎫', '⎭'], base);
    for (var y = 0; y < h; y++) rows.push(y === 0 ? set[0] : y === h - 1 ? set[2] : set[3] && y === waist ? set[3] : set[1]);
    return box(rows, base);
  }
  function fenced(left, b, right) { return beside([bracket(left, b.h, b.base), b, bracket(right, b.h, b.base)]); }

  // ── 그리기 ──

  // flat: 한 줄로 적는다. tight: 첨자 속처럼 관계 기호 둘레를 띄우지 않는다
  function open(row) {                             // { } 로만 묶인 홑겹을 벗긴다
    while (row && row.length === 1 && row[0].k === 'row' && row[0].cls !== 'op' && row[0].cls !== 'text') row = row[0].body;
    return row || [];
  }
  function real(row) { return open(row).filter(function (n) { return n.k !== 'space' && n.k !== 'none'; }); }
  // 괄호 없이 한 덩어리로 읽히는가. product 면 곱(2a)까지 받아 준다
  function single(row, product) {
    row = real(row);
    if (!row.length) return true;
    if (row.every(function (n) { return n.k === 'sym' && /^[0-9.]$/.test(n.t); })) return true;
    if (row.length === 1) return whole(row[0]);
    if (row.length === 2 && row[0].k === 'sym' && (row[0].t === '∂' || row[0].t === 'd') && row[1].k !== 'frac' && whole(row[1])) return true;
    if (row[0].cls === 'open') {                   // (…) 하나가 전부인 것
      var deep = 0, at = -1;
      row.some(function (n, i) { deep += n.cls === 'open' && n.k === 'sym' ? 1 : n.cls === 'close' ? -1 : 0; if (!deep) at = i; return !deep; });
      if (at === row.length - 1) return true;
    }
    if (row.length > 1 && callee(row[0]) && ((row[1].cls === 'open' && single(row.slice(1))) || (row.length === 2 && row[1].k === 'fence'))) return true;
    return !!product && row.every(function (n) { return n.cls !== 'rel' && n.cls !== 'bin' && n.cls !== 'punct' && n.k !== 'big' && n.k !== 'int' && n.k !== 'frac' && n.cls !== 'text' && n.cls !== 'op' && n.k !== 'mod' && !(n.k === 'script' && n.cls === 'op'); });
  }
  function callee(n) { return n.k === 'word' || (n.k === 'script' && callee(n.base)) || (n.k === 'row' && n.cls === 'op'); }
  function whole(n) {
    if (n.k === 'row') return n.cls === 'op' || single(n.body);
    if (n.k === 'script') return n.base.k !== 'none' && whole(n.base);
    if (n.k === 'fence') return !!(n.left && n.right);
    if (n.k === 'sqrt') return true;
    return n.k === 'sym' || n.k === 'word' || n.k === 'accent' || n.k === 'binom' || n.k === 'stack';
  }

  function Painter() {}
  Painter.prototype = {
    // 줄 하나를 조각 { b: 상자, cls, gap: 앞의 빈칸 수 } 로. 폭을 넘는 식은 이 조각 사이에서 나눈다
    pieces: function (row, flat, tight) {
      var self = this, out = [], prev = null, extra = 0;
      row = open(row);
      row.forEach(function (n, i) {
        if (n.k === 'space') { extra = Math.max(extra, tight ? Math.min(1, n.n) : n.n); return; }
        var cls = n.cls || 'ord', around = null;
        if (cls === 'bin' && (!prev || /^(bin|rel|open|punct)$/.test(prev.cls) || (prev.cls === 'op' && prev.n.k !== 'row') || i === row.length - 1)) cls = 'sign';
        if (flat && (n.k === 'frac' || n.k === 'sqrt')) around = [prev, row.slice(i + 1).filter(function (x) { return x.k !== 'space'; })[0]];
        var b = self.node(n, flat, tight, around);
        if (!b.w) return;
        out.push({ b: b, cls: cls, gap: prev ? Math.max(extra, self.gap(prev, { cls: cls, b: b, n: n }, tight)) : 0, n: n });
        prev = { cls: cls, b: b, n: n };
        extra = 0;
      });
      return out;
    },
    gap: function (a, b, tight) {
      var n = this.room(a, b, tight);              // 분수 상자는 양옆에 빈칸을 갖고 있다
      return n && ((a.cls === 'frac' && a.b.h > 1) || (b.cls === 'frac' && b.b.h > 1)) ? n - 1 : n;
    },
    room: function (a, b, tight) {
      if (a.cls === 'rel' && b.cls === 'rel') return 0;
      if ((a.cls === 'rel' && (b.cls === 'close' || b.cls === 'punct')) || (a.cls === 'open' && b.cls === 'rel')) return 0;
      if (a.cls === 'rel' || b.cls === 'rel') return tight && !wordy(a) && !wordy(b) && a.n.k !== 'arrow' && b.n.k !== 'arrow' ? 0 : 1;
      if (a.cls === 'bin' || b.cls === 'bin') return tight && !wordy(a) && !wordy(b) ? 0 : 1;
      if (a.cls === 'punct') return tight ? 0 : 1;
      if (b.cls === 'punct' || a.cls === 'open' || b.cls === 'close' || a.cls === 'sign') return 0;
      if (a.cls === 'text' || b.cls === 'text') return 0;
      if (a.cls === 'op') return b.cls === 'open' || b.n.k === 'fence' ? (a.n.k === 'big' || a.n.k === 'int' || (a.n.base && /big|int/.test(a.n.base.k)) ? 1 : 0) : 1;
      if (b.cls === 'op') return a.cls === 'open' ? 0 : 1;
      if (a.cls === 'dots' || b.cls === 'dots') return a.cls === 'open' || b.cls === 'close' ? 0 : 1;
      if (b.n.k === 'script' && b.n.base.k === 'none' && a.cls !== 'open') return 1;
      return starts(b) && (wordy(a) || (named(b.n) && ends(a))) ? 1 : 0;
      function named(n) { return n.k === 'word' ? Array.from(n.t).length > 1 : n.k === 'script' && named(n.base); }
      function wordy(x) {                          // 여러 글자로 된 이름이나 첨자 글자는 옆 글자와 붙지 않게
        var n = x.n;
        if (n.k === 'word') return Array.from(n.t).length > 1;
        if (n.k === 'script' && x.b.h === 1) return /[_^](?:[^\s()]+)$/.test(x.b.rows[0]) || wordy({ n: n.base, b: x.b });
        return false;
      }
      function starts(x) { return /^[\p{L}\p{N}]/u.test(x.b.rows[x.b.base].trim()); }
      function ends(x) { return /[\p{L}\p{N}]$/u.test(x.b.rows[x.b.base].trim()); }
    },
    row: function (row, flat, tight) {
      var list = [];
      this.pieces(row, flat, tight).forEach(function (p) { if (p.gap) list.push(line(space(p.gap))); list.push(p.b); });
      return beside(list);
    },
    flat: function (row, tight) { return this.row(row, true, tight).rows[0]; },
    guard: function (row, product, tight) {        // 한 덩어리가 아니면 괄호로 묶은 한 줄
      var t = this.flat(row, tight);
      return single(row, product) ? t : '(' + t + ')';
    },

    // 한 줄 첨자. 글자가 모두 유니코드 첨자에 있으면 그것으로, 하나라도 없으면 통째로 ^( ) 나 _( ) 로
    mark: function (row, chars, sign) {
      var t = this.flat(row, true), tiny = small(t, chars);
      if (tiny) return tiny;
      return sign + (Array.from(t).length === 1 || /^[\p{L}\p{N}\p{M}]+$/u.test(t) && real(row).length === 1 && real(row)[0].k !== 'script' ? t : '(' + t + ')');
    },
    script: function (n, flat, tight) {
      var base = n.base, primes = [, '′', '″', '‴'][n.primes] || many('′', n.primes), up, down, b, w;
      var stacked = (base.k === 'big' || base.k === 'word' || base.k === 'limarrow' || base.k === 'row' || base.k === 'brace') && base.limits;
      if (base.k === 'brace') {
        if (flat) fail('묶음 표시');
        b = this.node(base, false, tight);
        up = n.sup && this.row(n.sup, false, true);
        down = n.sub && this.row(n.sub, false, true);
        return above([up, b, down].filter(Boolean), up ? 1 : 0);
      }
      if (!flat && stacked) {
        b = this.node(base, false, tight);
        up = n.sup && this.row(n.sup, false, true);
        down = n.sub && this.row(n.sub, false, true);
        b = above([up, b, down].filter(Boolean), up ? 1 : 0);
        return primes ? beside([b, line(primes)]) : b;
      }
      if (base.k === 'stack' && flat) fail('겹친 글자의 첨자');
      b = base.k === 'none' ? line('') : this.node(base, flat, tight);
      if (!flat && base.k === 'int') {             // 적분의 끝은 기호의 위아래 줄에 붙인다
        var top = n.sup ? this.row(n.sup, false, true) : line(''), low = n.sub ? this.row(n.sub, false, true) : line('');
        w = Math.max(top.w, low.w);
        return beside([grow(b, top.h - 1, low.h - 1), above([centered(top, w, 'l'), box([space(w)], 0, w), centered(low, w, 'l')], 1)]);
      }
      down = n.sub ? this.mark(n.sub, DOWN, '_') : '';
      up = primes + (n.sup ? this.mark(n.sup, UP, '^') : '');
      if (base.k === 'frac' || base.k === 'sqrt' || (base.k === 'row' && base.cls !== 'op' && !single(base.body))) b = fenced('(', b, ')');
      if (b.h === 1 || base.k === 'accent' || base.k === 'stack') return beside([b, line(primes + down + up.slice(primes.length))]);
      // 높이가 있는 것(괄호로 묶은 분수, 행렬)에는 위첨자를 맨 윗줄에, 아래첨자를 맨 아랫줄에
      w = Math.max(size(up), size(down));
      return beside([b, box(b.rows.map(function (_, y) { return y === 0 ? up : y === b.h - 1 ? down : ''; }), b.base, w)]);
    },

    node: function (n, flat, tight, around) {
      var self = this, a, b, t, w;
      switch (n.k) {
        case 'none': return line('');
        case 'space': return line(space(n.n));
        case 'sym': return line(n.t);
        case 'word': return line(n.t);
        case 'row': return this.row(n.body, flat, tight);
        case 'script': return this.script(n, flat, tight);
        case 'phantom': b = this.row(n.body, flat, tight); return flat ? line('') : box(b.rows.map(function () { return space(b.w); }), b.base, b.w);
        case 'mod': return line(' (mod ' + this.flat(n.body) + ')');
        case 'limarrow': return flat ? line('lim' + n.t) : above([line('lim'), line(n.t)], 0);
        case 'big':
          if (flat || (n.t !== '∑' && n.t !== '∏')) return line(n.t);
          return n.t === '∑' ? box(['___', '╲  ', '╱  ', '‾‾‾'], 1) : box(['┬──┬', '│  │', '│  │'], 1);
        case 'int':
          if (flat || n.t === '∮') return line(n.t);
          w = { '∫': 1, '∬': 2, '∭': 3 }[n.t];
          return box([many('⌠', w), many('⎮', w), many('⌡', w)], 1);
        case 'frac':
          if (flat) {
            t = this.guard(n.num, true, true) + '/' + this.guard(n.den, false, true);
            var before = around && around[0], after = around && around[1];
            // 옆에 곱해지는 것이 있으면 어디까지가 분모인지 갈리므로 통째로 묶는다
            if ((after && !/^(rel|punct|close|text)$/.test(after.cls) && !plus(after)) || (before && !/^(rel|punct|open|text|sign)$/.test(before.cls) && !plus(before.n))) t = '(' + t + ')';
            return line(t);
          }
          if (tight) { try { return line(this.guard(n.num, true, true) + '/' + this.guard(n.den, false, true)); } catch (e) { if (!(e instanceof Fail)) throw e; } }
          a = this.row(n.num, false, false);
          b = this.row(n.den, false, false);
          w = Math.max(a.w, b.w);
          return beside([line(' '), above([a, line(many('─', w)), b], 1), line(' ')]);
        case 'binom':
          if (flat) return line('(' + this.guard(n.num, false, true) + ' choose ' + this.guard(n.den, false, true) + ')');
          a = this.row(n.num, false, true);
          b = this.row(n.den, false, true);
          return fenced('(', above([a, line(' '), b], 1), ')');
        case 'sqrt':
          if (flat) {
            t = n.index ? this.flat(n.index, true) : '';
            w = this.guard(n.body);
            if (t && !has(ROOT, t)) {
              // ⁿ√x 는 앞 글자가 있으면 그 글자의 첨자로 읽히므로 그때는 거듭제곱으로 적는다
              if (!small(t, UP) || (around && around[0] && !/^(rel|bin|open|punct|text)$/.test(around[0].cls))) return line(w + '^(1/' + this.guard(n.index, false, true) + ')');
            }
            // 뒤에 곱해지는 것이 있으면 어디까지가 근호 속인지 갈리므로 묶는다
            if (around && around[1] && !/^(rel|bin|punct|close|text)$/.test(around[1].cls) && w[0] !== '(') w = '(' + w + ')';
            return line((!t ? '√' : has(ROOT, t) ? ROOT[t] : small(t, UP) + '√') + w);
          }
          b = this.row(n.body, false, tight);
if (b.h === 1 && tight) return this.node(n, true, true, around);
          var rows = b.rows.map(function (r, i) { return (i === b.h - 1 ? '╲│' : ' │') + ' ' + r; });
          rows.unshift(' ┌' + many('─', b.w + 1));
          a = box(rows, b.base + 1);
          if (!n.index) return a;
          t = this.flat(n.index, true);              // 차수는 근호의 꺾인 자리 위, 비어 있는 칸에 얹는다
          w = size(t) - 1;
          return box(a.rows.map(function (r, i) { return i === a.h - 2 ? t + r.slice(1) : space(w) + r; }), a.base);
        case 'accent': return this.accent(n, flat, tight);
        case 'stack':
          if (flat) {
            b = this.node({ k: 'row', body: n.base }, true).rows[0];
            if (/^[→←↪↠⇒⟶↦⇢]$/.test(b) && n.over && !n.under) return line('─' + this.guard(n.over, false, true) + (b === '⟶' ? '→' : b));
            fail('위아래에 겹친 글자');
          }
          b = this.row(n.base, false, tight);
          if (b.h === 1 && /^[→←↪↠⇒⟶↦⇢]$/.test(b.rows[0])) return this.node({ k: 'arrow', t: b.rows[0] === '⟶' ? '→' : b.rows[0], over: n.over || [], under: n.under }, false, tight);
          a = [n.over && this.row(n.over, false, true), b, n.under && this.row(n.under, false, true)];
          return above(a.filter(Boolean), a[0] ? 1 : 0);
        case 'arrow':
          a = this.row(n.over, flat, true);
          b = n.under && n.under.length ? this.row(n.under, flat, true) : null;
          var heavy = /[⇒⇐]/.test(n.t) ? '═' : '─', back = /[←⇐]/.test(n.t);
          if (flat) {
            if (b) fail('화살표 아래의 글자');
            t = a.w ? heavy + this.guard(n.over, false, true) + heavy : heavy;
            return line(back ? n.t + t : t + n.t);
          }
          w = Math.max(a.w, b ? b.w : 0) + 1;
          t = line(back ? n.t + many(heavy, w) : many(heavy, w) + n.t);
          return a.w ? above([a, t, b].filter(Boolean), 1) : above([t, b].filter(Boolean), 0);
        case 'brace':
          if (flat) fail('묶음 표시');
          b = this.row(n.base, false, tight);
          w = Math.max(3, b.w);
          var mid = w >> 1, up = n.up;
          t = line((up ? '╭' : '╰') + many('─', mid - 1) + (up ? '┴' : '┬') + many('─', w - mid - 2) + (up ? '╮' : '╯'));
          return up ? above([t, b], 1) : above([b, t], 0);
        case 'lines':
          if (flat) return line(n.rows.map(function (r) { return self.flat(r, true); }).join(', '));
          return above(n.rows.map(function (r) { return self.row(r, false, true); }), 0);
        case 'fence':
          var list = [], inner = n.parts.map(function (p) { return self.row(p, flat, tight); });
          var hi = Math.max.apply(null, inner.map(function (x) { return x.base; })), lo = Math.max.apply(null, inner.map(function (x) { return x.h - x.base; }));
          inner.forEach(function (x, i) {
            if (i) { list.push(line(tight ? '' : ' '), bracket(n.bars[i - 1], hi + lo, hi), line(tight ? '' : ' ')); }
            list.push(x);
          });
          b = beside(list);
          return fenced(n.left, b, n.right);
        case 'grid': return this.grid(n, flat);
      }
      fail(n.k);
      function plus(x) { return x && x.k === 'sym' && /^[+\-±∓]$/.test(x.t); }
    },

    accent: function (n, flat, tight) {
      var body = n.base.body, b = this.row(body, flat, tight), t = b.rows[0], long = /^(overline|underline)$/.test(n.name);
      var letters = Array.from(t).filter(function (ch) { return size(ch); });
      if (b.h === 1 && letters.length === 1) return line(t + n.mark);
      // 글자와 첨자 하나짜리(x₁)는 글자 위에 얹으면 뜻이 달라지므로 줄로 긋는다
      if (b.h === 1 && long && (flat || tight)) return line(Array.from(t).map(function (ch) { return size(ch) ? ch + n.mark : ch; }).join(''));
      if (b.h === 1 && n.name === 'bar' && flat) return line(letters.map(function (ch) { return ch + '\u0305'; }).join(''));
      if (flat) {                                  // 긴 식의 물결과 모자는 (M ⊗ N)^∼ 처럼 첨자로 적는 관례를 따른다
        long = { tilde: '∼', widetilde: '∼', hat: '∧', widehat: '∧', widecheck: '∨' }[n.name];
        if (!long) fail('넓은 ' + n.name);
        return line('(' + t + ')^' + long);
      }
      if (n.name === 'underline') return above([b, line(many('‾', b.w))], 0);
      var mark = { overline: many('_', b.w), bar: many('_', b.w), hat: '^', widehat: b.w > 2 ? '╱' + many('‾', b.w - 2) + '╲' : '^', tilde: '~', widetilde: many('~', Math.max(1, b.w > 3 ? b.w - 2 : b.w)),
        check: 'ˇ', widecheck: 'ˇ', dot: '·', ddot: '··', vec: many('─', b.w - 1) + '→' }[n.name];
      if (!mark) fail('넓은 ' + n.name);
      return above([line(mark), b], 1);
    },

    grid: function (n, flat) {
      var self = this, name = n.name, wide = [], lined = /^(aligned|align|split|alignedat|alignat)$/.test(name), loose = lined || name === 'gathered' || name === 'equation';
      if (flat) {
        if (loose && n.rows.length === 1) return line(n.rows[0].map(function (c) { return self.flat(c); }).join(' '));
        fail('여러 줄 묶음');
      }
      var cells = n.rows.map(function (row) { return row.map(function (c, j) { return self.row(lined && j % 2 ? [{ k: 'sym', t: '', cls: 'ord' }].concat(c) : c, false, name === 'smallmatrix'); }); });
      cells.forEach(function (row) { row.forEach(function (c, j) { wide[j] = Math.max(wide[j] || 0, c.w); }); });
      var lines = cells.map(function (row) {
        var list = [];
        wide.forEach(function (w, j) {
          var side = lined ? (j % 2 ? 'l' : 'r') : /cases/.test(name) ? 'l' : n.align[j] || 'c';
          if (j) list.push(line(space(lined ? (j % 2 ? 1 : 3) : 2)));
          list.push(centered(row[j] || line(''), w, side));
        });
        return beside(list);
      });
      var tall = lines.some(function (l) { return l.h > 1; }), rows = [];
      lines.forEach(function (l, i) { if (i && tall) rows.push(space(l.w)); rows = rows.concat(l.rows); });
      var b = box(rows, (rows.length - 1) >> 1);
      var side = { pmatrix: '()', bmatrix: '[]', Bmatrix: '{}', vmatrix: '||', Vmatrix: '‖‖' }[name];
      if (side) return fenced(side[0], tidy(b), side[1]);
      if (name === 'cases') return beside([bracket('{', b.h, b.base), line(' '), b]);
      if (name === 'rcases') return beside([b, line(' '), bracket('}', b.h, b.base)]);
      return b;
      function tidy(x) { return x.h > 1 ? beside([line(' '), x, line(' ')]) : x; }
    }
  };

  // ── 폭에 맞추기 ──

  // 조각을 이어 폭을 넘으면 관계 기호, 쉼표, 연산 기호, 곱의 순으로 고른 자리에서 줄을 나눈다. 괄호 밖이 먼저다
  function fold(pieces, width) {
    var rows = [], deep = 0, start = 0, i;
    pieces.forEach(function (p) {
      if (p.cls === 'close') deep--;
      p.deep = deep;
      if (p.cls === 'open') deep++;
      p.rank = p.cls === 'rel' ? 0 : p.cls === 'bin' ? 2 : 99;
    });
    pieces.forEach(function (p, k) {
      if (k && pieces[k - 1].cls === 'punct') p.rank = Math.min(p.rank, p.gap > 1 ? -2 : 1); // 크게 띄운 자리가 가장 좋다
      if (k && pieces[k - 1].n.text && / $/.test(pieces[k - 1].n.t)) p.rank = Math.min(p.rank, 3); // 수식 속 글의 낱말 사이
      // 마땅한 자리가 없는 긴 곱은 인자 사이에서 나눈다. 함수와 그 괄호는 떼지 않는다
      if (k && p.rank === 99 && /^(ord|inner|frac|dots|close)$/.test(pieces[k - 1].cls) && /^(ord|inner|frac|dots|op)$/.test(p.cls)) p.rank = 6;
      if (p.rank < 99) p.rank += 3 * Math.max(0, p.deep);
    });
    while (start < pieces.length) {
      var room = rows.length ? width - 4 : width, used = 0, cut = -1, score = 1e9;
      for (i = start; i < pieces.length; i++) {
        var w = pieces[i].b.w + (i > start ? pieces[i].gap : 0);
        if (used + w > room) break;
        if (i > start && pieces[i].rank < 99) {
          var s = pieces[i].rank * 10 - 20 * used / room;
          if (s <= score) { score = s; cut = i; }
        }
        used += w;
      }
      if (i === pieces.length) cut = i;
      else {
        if (i > start && pieces[i].rank < 99 && pieces[i].rank * 10 - 20 * used / room <= score) cut = i;
        if (cut < 0) return null;
      }
      rows.push(join(pieces.slice(start, cut)));
      start = cut;
    }
    return rows;
  }
  function join(pieces) {
    var list = [];
    pieces.forEach(function (p, i) { if (i && p.gap) list.push(line(space(p.gap))); list.push(p.b); });
    return beside(list);
  }
  function loosen(row) {                           // 넓은 식은 \left…\right 도 풀어 그 안에서 나눌 수 있게 한다
    return open(row).reduce(function (all, n) {
      if (n.k === 'fence') {
        return all.concat({ k: 'sym', t: n.left, cls: 'open' }, n.parts.reduce(function (in_, part, i) {
          return in_.concat(i ? { k: 'sym', t: n.bars[i - 1], cls: 'rel', rel: true } : [], loosen(part));
        }, []), { k: 'sym', t: n.right, cls: 'close' });
      }
      if (n.k === 'row' && n.cls === 'text') return all.concat(loosen(n.body));
      if (n.text) return all.concat(n.t.split(/( +)/).reduce(function (out, t, i) { // 낱말 뒤에 빈칸을 붙여 나눈다
        if (i % 2 && out.length) out[out.length - 1].t += t;
        else if (t) out.push({ k: 'word', t: t, text: true, cls: 'text' });
        return out;
      }, []));
      return all.concat(n);
    }, []);
  }

  function create(macros, count) {
    size = count;
    var painter = new Painter(), kept = {};
    function read(source) {
      var p = new Parser(source, macros), row = p.row(function () { return false; });
      while (p.q.length && p.q[p.q.length - 1].c === '\\') {      // 환경 밖의 줄바꿈
        p.next();
        p.lines = p.lines || [row];
        p.lines.push(p.row(function () { return false; }));
      }
      if (p.q.length) fail('남은 글자 ' + (p.q[p.q.length - 1].c || p.q[p.q.length - 1].t));
      if (p.lines) row = [{ k: 'grid', name: 'gathered', rows: p.lines.filter(function (l) { return l.length; }).map(function (l) { return [l]; }), align: 'l', cls: 'inner' }];
      split(row);
      return { row: row, tag: p.tag };
    }
    function guard(make, api) {
      try { return make(); } catch (e) {
        if (!(e instanceof Fail)) throw e;
        api.why = e.why;
        return null;
      }
    }
    var api = {
      why: '',
      mark: function (text, up) {                  // 이미 글자로 된 것을 첨자로 (그림 속의 글자)
        return small(text, up ? UP : DOWN) || (up ? '^' : '_') + (/^[\p{L}\p{N}\p{M}]+$/u.test(text) || Array.from(text).length === 1 ? text : '(' + text + ')');
      },
      inline: function (source) {
        if (!has(kept, source)) kept[source] = guard(function () { return painter.flat(read(source).row).replace(/^ +| +$/g, ''); }, api);
        return kept[source];
      },
      display: function (source, width) {
        return guard(function () {
          var got = read(source), row = open(got.row), tag = got.tag ? '(' + painter.flat([got.tag]) + ')' : '', room = width - (tag ? size(tag) + 2 : 0), b, list;
          b = painter.row(row, false, false);
          if (b.w > room) {
            list = row.length === 1 && row[0].k === 'grid' && /^(aligned|align|split|gathered|equation|alignedat|alignat)$/.test(row[0].name)
              ? row[0].rows.map(function (cells) { return [].concat.apply([], cells); }) : [row];
            var rows = [];
            list.forEach(function (r) {
              var whole = painter.pieces(r, false, false), deep = rows.length && whole[0] && whole[0].cls === 'rel' ? 4 : 0;
              var parts = fold(whole, room - deep) || fold(painter.pieces(loosen(r), false, false), room - deep);
              if (!parts) fail('폭');
              parts.forEach(function (x, i) { rows.push(i || deep ? beside([line(space(i ? deep + 4 : deep)), x]) : x); });
            });
            b = above(rows.reduce(function (all, x, i) { return all.concat(i && (x.h > 1 || rows[i - 1].h > 1) ? [line('')] : [], x); }, []), 0, 'l');
          }
          if (tag) b = beside([b, line(space(width - b.w - size(tag)) + tag)]);
          return b.rows.map(function (r) { return r.replace(/ +$/, ''); });
        }, api);
      }
    };
    return api;
  }

  var out = { create: create };
  if (typeof module !== 'undefined' && module.exports) module.exports = out;
  else root.MathText = out;
})(this);
