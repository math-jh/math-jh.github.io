// assemble.js — make-books.mjs 가 띄운 빈 페이지에서 책의 한 조각(표지 cover, 앞부분 front, 장 chapter)을 짜 맞춘다.
// 끝나면 window.BOOK_READY 를 세운다.
const B = window.BOOK;
const el = (tag, cls, ...kids) => { const e = document.createElement(tag); if (cls) e.className = cls; e.append(...kids); return e; };
const JUMP = 'https://book.invalid/#'; // make-books.mjs 와 같은 값
const info = { heads: [], notes: [], maths: 0, live: 0, figures: 0 };

// ── 표지: 과목홈 스플래시(subject_splash.rb)의 그림들을 세로 판형에 다시 놓는다 ──
// [가운데 x, 가운데 y, 넓이(mm²), 불투명도]. 제목은 위쪽 왼편에 놓인다
const SLOTS = [[112, 160, 12500, 1], [52, 226, 5000, 0.8], [158, 238, 5200, 0.8], [168, 96, 3600, 0.65], [44, 128, 3000, 0.55], [106, 262, 2400, 0.55]];
async function cover() {
  const art = document.createElement('div');
  art.className = 'cover-art';
  const r = await fetch(`/assets/images/splash/${B.slug}.svg`);
  if (r.ok) {
    const svg = new DOMParser().parseFromString(await r.text(), 'image/svg+xml').documentElement;
    svg.setAttribute('viewBox', '0 0 210 297'); svg.removeAttribute('width'); svg.removeAttribute('height');
    const rects = [...svg.children].filter((c) => c.tagName === 'rect');
    [...svg.querySelectorAll('mask')].forEach((mask, i) => {
      const inner = mask.querySelector('svg'), [, , w0, h0] = inner.getAttribute('viewBox').split(/[\s,]+/).map(Number);
      const [cx, cy, area, opacity] = SLOTS[i], ratio = w0 / h0;
      let w = Math.sqrt(area * ratio), h = w / ratio;
      const k = Math.min(1, (i ? 78 : 150) / w, (i ? 70 : 120) / h);
      w *= k; h *= k;
      const x = Math.min(Math.max(cx - w / 2, 12), 198 - w), y = Math.min(cy - h / 2, 272 - h);
      for (const e of [mask, rects[i]]) { e.setAttribute('width', 210); e.setAttribute('height', 297); }
      Object.entries({ x, y, width: w, height: h }).forEach(([a, v]) => inner.setAttribute(a, v.toFixed(2)));
      rects[i].setAttribute('fill-opacity', opacity);
    });
    art.append(document.importNode(svg, true));
  }
  const site = el('p', 'cover-site', 'Blackbox'), title = el('h1', 'cover-title', B.title), foot = el('p', 'cover-foot', B.origin.replace('https://', ''));
  title.dataset.length = B.title.length > 14 ? 'long' : '';
  const box = el('div', 'book-cover', art, site, title, foot);
  box.style.setProperty('--hue', B.hue); box.style.setProperty('--sat', B.sat);
  return box;
}

function colophon() {
  const home = `${B.origin}/${B.lang}/${B.slug}`, link = (href, text) => { const a = el('a', '', text); a.href = href; return a; };
  return el('div', 'book-colophon', el('p', '', B.title), el('p', '', `${B.text.web}: `, link(home, home.replace('https://', ''))),
    el('p', '', `${B.text.updated}: ${B.revision}`), el('p', '', B.text.note), ...(B.translated ? [el('p', '', B.text.translated)] : []),
    el('p', '', '© 2021–2026 J. Kim. ', link('https://creativecommons.org/licenses/by-nc-sa/4.0/', 'CC BY-NC-SA 4.0')));
}

function contents() {
  const list = el('ol', 'book-toc');
  B.chapters.forEach((c, i) => {
    const a = el('a', '', el('span', 'toc-n', `§${i + 1}`), el('span', 'toc-t', c.title), el('span', 'toc-dots'), el('span', 'toc-p', `${B.starts[i] ?? '000'}`));
    a.href = `${JUMP}c${i + 1}`;
    list.append(el('li', '', a));
  });
  return el('div', 'book-contents', el('h2', 'book-contents__title', B.text.toc), list);
}

// ── 장 ─────────────────────────────────────────────────────────────────────
const where = new Map(B.chapters.map((c, i) => [c.url.toLowerCase(), i + 1]));

// id 는 글마다 겹치므로(thm1, 그림의 글리프) 장 번호를 붙이고, 그것을 가리키는 것도 함께 바꾼다
function namespace(root, n) {
  const local = (id) => `c${n}-${id}`;
  for (const e of root.querySelectorAll('[id]')) e.id = local(e.id);
  for (const e of root.querySelectorAll('svg *')) for (const a of [...e.attributes]) {
    if (/^(xlink:)?href$/.test(a.name) && a.value.startsWith('#')) e.setAttributeNS(a.namespaceURI, a.name, `#${local(a.value.slice(1))}`);
    else if (a.value.includes('url(#')) a.value = a.value.replace(/url\(#([^)]+)\)/g, (_, id) => `url(#${local(id)})`);
  }
  for (const s of root.querySelectorAll('svg style')) s.textContent = s.textContent.replace(/url\(#([^)]+)\)/g, (_, id) => `url(#${local(id)})`);
}

// 각주는 표시가 있는 쪽의 맨 아래에 둔다. Chromium 에는 그런 조판이 없으므로 float 로 만든다: 표시가 있는 줄에 폭이 0 인
// 기둥을 세우고 그 아래에 각주 상자를 띄우면, 본문은 상자를 만나는 줄에서 비켜 다음 쪽으로 이어진다. 기둥의 높이는
// make-books.mjs 가 찍어 보고 정한다. 여기서는 각주를 꺼내 두고, 상자를 놓는 함수(placeNotes)를 준다
const store = new Map(); // 표시의 id → 각주
function notes(body, n) {
  for (const li of body.querySelectorAll('.footnotes li[id]')) {
    const ref = body.querySelector(`sup[id="${li.id.replace('fn:', 'fnref:')}"]`);
    if (!ref) { console.warn(`[book] 표시가 없는 각주 ${li.id}`); continue; }
    const mark = el('a', 'book-note__n', ref.textContent.trim()), note = el('div', 'book-note', mark, ...li.childNodes);
    mark.href = `#${ref.id}`;
    note.id = li.id;
    store.set(ref.id, note);
  }
  body.querySelector('.footnotes')?.remove();
  info.notes = [...body.querySelectorAll('sup[id]')].map((e) => e.id).filter((id) => store.has(id)); // 글에 나오는 순서
}

// ids 의 각주를 첫 표시가 있는 줄에 띄운다. pt: 기둥의 높이. 상자의 높이(pt)를 돌려준다
window.placeNotes = (ids, pt) => {
  const ref = document.getElementById(ids[0]), key = `${ids[0]}-foot`, content = ref.closest('.page__content');
  document.getElementById(key)?.parentElement.remove();
  document.querySelector(`[data-strut="${key}"]`)?.remove();
  const end = el('div', 'book-foot__end'), box = el('div', 'book-foot', ...ids.map((id) => store.get(id)), end), strut = el('span', 'book-strut');
  end.id = key; strut.dataset.strut = key; strut.style.height = `${pt}pt`;
  ref.after(strut, box);
  // 목록 안처럼 들여쓴 곳에서도 상자는 본문의 왼쪽 끝에서 시작한다
  let block = ref.parentElement;
  while (getComputedStyle(block).display === 'inline') block = block.parentElement;
  const inner = block.getBoundingClientRect().left + parseFloat(getComputedStyle(block).paddingLeft) + parseFloat(getComputedStyle(block).borderLeftWidth);
  box.style.marginLeft = `${content.getBoundingClientRect().left - inner}px`;
  if (!document.querySelector(`#cut a[href="#${CSS.escape(key)}"]`)) { const a = el('a', '', '· '); a.setAttribute('href', `#${key}`); document.getElementById('cut').append(a); }
  return box.getBoundingClientRect().height * 0.75;
};
window.unplaceNotes = (id) => { document.getElementById(`${id}-foot`)?.parentElement.remove(); document.querySelector(`[data-strut="${id}-foot"]`)?.remove(); };
// 표시가 쪽의 끝에 있어 각주가 들어갈 자리가 없으면 그 문단을 다음 쪽에서 시작한다
window.pushDown = (id) => { document.getElementById(id).closest('p, li').style.breakBefore = 'page'; };

// 끝내 자리를 못 찾은 각주는 참고문헌 뒤에라도 남긴다
window.leaveNote = (id) => {
  const refs = document.querySelector('.book-refs');
  if (refs) refs.querySelector('.book-refs__end').before(store.get(id)); else document.querySelector('.page__content').append(store.get(id));
};

// 참고문헌은 글이 끝나는 쪽의 맨 아래에 둔다. 여기서는 한 덩이로 묶고, 끝에 자리를 재는 표시를 둔다.
// 글의 마지막 줄과 떨어지지 않게 하는 것은 book.css, 남은 높이만큼 내리는 것은 make-books.mjs
function references(body, n) {
  const line = [...body.querySelectorAll(':scope > hr')].findLast((h) => /^(참고문헌|References)$/.test(h.nextElementSibling?.textContent.trim() ?? ''));
  if (!line) return;
  const box = el('div', 'book-refs');
  line.before(box);
  while (box.nextSibling) box.append(box.nextSibling);
  while (box.lastElementChild.tagName === 'HR') box.lastElementChild.remove();
  const end = el('div', 'book-refs__end');
  box.id = `c${n}-refs`; end.id = `c${n}-refs-end`;
  box.append(end);
}

window.pushTail = () => {
  let last = document.querySelector('.book-refs').previousElementSibling;
  for (let inner; (inner = [...last.children].at(-1)) && getComputedStyle(inner).display !== 'inline' && !last.matches('p, li, table, figure, .katex-display, .ix');) last = inner;
  last.style.breakBefore = 'page';
};

async function chapter(c, i) {
  const n = i + 1, html = await (await fetch(c.url)).text(), doc = new DOMParser().parseFromString(html, 'text/html');
  const body = doc.querySelector('.page__content');
  body.querySelectorAll('script, .semantic-reading, .page__share, .page__comments, .header-link, .reversefootnote').forEach((e) => e.remove());
  body.querySelectorAll('details').forEach((d) => { d.open = true; });
  body.querySelectorAll('img[loading]').forEach((e) => { e.loading = 'eager'; });
  namespace(body, n);
  const notice = doc.querySelector('.page__notices .ai-author-notice'), title = el('h1', 'page__title', `§${n} ${c.title}`);
  title.id = `c${n}`;
  notes(body, n);
  references(body, n);
  const wrap = el('div', 'page__inner-wrap', el('header', 'page__header--lead', title), ...(notice ? [el('div', 'page__notices', notice)] : []), body);
  return document.adoptNode(el('article', 'page book-chapter', wrap));
}

function links(main, n) {
  for (const a of [main.querySelector('.page__content'), ...store.values()].flatMap((e) => [...e.querySelectorAll('a[href]')])) {
    if (a.classList.contains('book-note__n')) continue;
    if (a.classList.contains('ix-qr') || a.closest('svg')) continue;
    if (a.hasAttribute('data-draft-title') && !B.drafts) { a.removeAttribute('href'); continue; } // 초안은 웹에도 없다
    const url = new URL(a.getAttribute('href'), B.origin + B.chapters[n - 1].url), frag = decodeURIComponent(url.hash.slice(1));
    const to = url.origin === B.origin && where.get(decodeURIComponent(url.pathname).toLowerCase());
    if (!to) a.href = url.href;
    else if (to !== n) a.href = JUMP + encodeURIComponent(frag ? `c${to}-${frag}` : `c${to}`);
    else if (document.getElementById(`c${n}-${frag}`) || [...store.values()].some((e) => e.id === `c${n}-${frag}`)) a.setAttribute('href', `#c${n}-${frag}`);
    else { console.warn(`[book] 없는 자리 ${B.chapters[n - 1].url}#${frag}`); a.setAttribute('href', `#c${n}`); }
    a.removeAttribute('target');
  }
}

// 버리는 쪽: 책갈피와 다른 장이 가리키는 자리를 PDF 에 남기게 하는 링크들. make-books.mjs 가 #cut 부터 잘라 낸다
function anchors(ids) {
  const box = el('div', 'book-cut');
  box.id = 'cut';
  for (const id of ['cut', ...ids]) { const a = el('a', '', '· '); a.setAttribute('href', `#${id}`); box.append(a); }
  return box;
}

try {
  const margins = [];
  if (B.part === 'cover') document.body.prepend(await cover());
  const math = (e) => window.renderMathInElement(e, { delimiters: window.KATEX_DELIMITERS, macros: window.KATEX_MACROS, ignoredClasses: ['no-math'], strict: false, throwOnError: false });
  if (B.part === 'front') { document.body.prepend(colophon(), contents()); math(document.body); }
  if (B.part === 'chapter') {
    const n = B.index + 1, main = el('div', ''), c = B.chapters[B.index];
    main.id = 'main';
    document.body.prepend(main);
    main.append(await chapter(c, B.index));
    links(main, n);
    const heads = [...main.querySelectorAll('h2[id]')];
    info.heads = [{ id: `c${n}`, text: `§${n} ${c.title.replace(/\$/g, '')}` }, ...heads.map((h) => ({ id: h.id, text: h.textContent.replace(/\$/g, '').trim() }))];
    const ids = new Set([`c${n}-refs`, `c${n}-refs-end`, ...info.notes, ...info.heads.map((h) => h.id), ...B.wanted.map((f) => `c${n}-${f}`)]);
    main.after(anchors([...ids].filter((id) => document.getElementById(id))));
    margins.push(`html { counter-reset: page ${B.first - 1}; }`);
    math(document.body);
    window.hyphenateLatin?.(main.querySelector('.page__content'));
    for (const note of store.values()) {
      math(note);
      window.hyphenateLatin?.(note);
    }
    info.maths = document.querySelectorAll('.katex-error').length;
    const figures = [...main.querySelectorAll('.ix[data-ix]')];
    if (figures.length) {
      await import('/assets/js/interactive/core.js');
      for (let k = 0; k < 300 && !figures.every((e) => e.matches('.ix-live, .ix-failed')); k++) await new Promise((ok) => setTimeout(ok, 100));
      info.figures = figures.length;
      info.live = main.querySelectorAll('.ix-live').length;
    }
  }
  document.head.append(el('style', '', margins.join('\n')));
  document.body.dataset.part = B.part;
  await Promise.all(['1em', 'bold 1em'].flatMap((w) => ['MyPrintSansFont', 'MySerifFont', 'MySansSerifFont', 'MyEmphFont'].map((f) => document.fonts.load(`${w} ${f}`, '가A'))));
  await document.fonts.ready;
  await Promise.all([...document.images].map((m) => m.decode().catch(() => {})));
  // 쪽의 위아래 여백 (pt) — 인쇄 스타일의 이름 없는 @page 에서 읽는다
  const rules = (list) => [...list].flatMap((r) => r instanceof CSSPageRule ? [r] : r.cssRules ? rules(r.cssRules) : []);
  const pages = [...document.styleSheets].flatMap((s) => rules(s.cssRules)).filter((r) => !r.selectorText && r.style.marginTop);
  for (const [key, name] of [['top', 'marginTop'], ['bottom', 'marginBottom']]) {
    const value = pages.at(-1)?.style[name] ?? '';
    if (!/^[\d.]+mm$/.test(value)) throw new Error(`@page 의 여백을 못 읽었다: ${name} ${value}`);
    info[key] = parseFloat(value) * 72 / 25.4;
  }
  window.BOOK_INFO = info;
  window.BOOK_READY = true;
} catch (e) { window.BOOK_ERROR = String(e?.stack ?? e); }
