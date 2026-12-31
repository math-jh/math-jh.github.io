// make-books.mjs — 과목마다 발행된 글을 한 권의 PDF 로 묶는다. 입력은 빌드된 _site 이다.
//
//   node scripts/book/make-books.mjs [--site _site] [--out _site/assets/books] [--only linear_algebra] [--lang ko]
//                                    [--reuse 폴더나주소,…] [--budget 분] [--jobs 동시에 만들 권수]
//                                    [--drafts 1 --origin 주소]   초안도 묶고, 책 밖의 링크를 그 주소로 (로컬 책, local.sh)
//
// 글 한 편의 인쇄 모양(_sass/minimal-mistakes/_print.scss, Print_fit.js)을 그대로 쓰고, 여기서는 묶는 일만 한다:
//   - 표지(과목 색 + 과목홈 스플래시의 그림들), 판권, 차례, 쪽 번호
//   - 링크: 같은 책의 글이면 PDF 안에서 그 자리로, 아니면 math-jh.com 의 주소로. 초안으로 가는 링크는 푼다
//   - 그림의 QR 은 누르면 그 주소가 열린다 (figure_page.rb 가 링크로 감싸 둔다)
// 조판은 Chromium 이 한다. 표지, 앞부분, 장을 따로 찍어 pdf-lib 로 잇는다. 한꺼번에 찍으면 메모리가 몇 GB 들고, 표지처럼
// 본문보다 넓은 것이 하나 있으면 문서 전체가 줄어든다. 장끼리 오가는 링크는 임시 주소(JUMP)로 찍어 두었다가 이으면서
// 쪽과 자리로 바꾼다. Chromium 은 링크가 가리키는 자리만 PDF 에 남기므로, 다른 장에서 가리키는 자리는 장 끝의 버리는
// 쪽(#cut)에 링크를 적어 남기게 한다.
//
// 바뀐 책만 만든다. 책마다 내용의 지문(digest)을 manifest.json 에 적어 두고, --reuse 로 준 곳(지난 배포에서 남긴 폴더나
// 배포된 사이트의 주소. 앞의 것부터 찾는다)의 지문이 같으면 그 PDF 를 쓴다. 옛 PDF 를 모두 제자리에 놓은 뒤에 바뀐 책을
// 만들기 시작하고, 한 권 끝날 때마다 manifest.json 을 고쳐 쓴다. 그래서 --budget 을 넘기거나 도중에 멈춰도 남은 책은
// 옛 PDF 로 남고 다음 배포에서 만든다. 아직 한 번도 만들지 않은 책을 먼저 만든다.
// 지문에 넣지 않는 것: 매번 바뀌는 커밋 SHA(QR 주소), data-* 식별자 (초안 표시 data-draft-title 은 넣는다).
import { createHash } from 'node:crypto';
import { createServer } from 'node:http';
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import { load as loadYAML } from 'js-yaml';

const ROOT = fileURLToPath(new URL('../../', import.meta.url));
const arg = (name, fallback) => { const i = process.argv.indexOf(`--${name}`); return i < 0 ? fallback : process.argv[i + 1]; };
const ORIGIN = arg('origin', 'https://math-jh.com'), DRAFTS = !!arg('drafts');
const SITE = arg('site', join(ROOT, '_site')), OUT = arg('out', join(SITE, 'assets/books'));
const JOBS = Number(arg('jobs', 1)), ONLY = arg('only'), LANG = arg('lang'), REUSE = arg('reuse', '').split(',').filter(Boolean), DEADLINE = Date.now() + 60000 * Number(arg('budget', 1e6));
const MIN_CHAPTERS = 3;
const TAKE = Number(arg('take', 1e6)); // 시험용: 앞의 몇 장만

const TEXT = {
  ko: { toc: '차례', updated: '이 책의 마지막 수정', web: '웹에서 읽기', note: '이 책은 블로그의 글을 묶어 자동으로 만든 것이다. 글이 바뀌면 책도 새로 만들어진다.', translated: '이 책의 글 가운데 일부는 다른 언어로 쓴 원문을 자동 번역한 것이다. 원문이 우선한다.' },
  en: { toc: 'Contents', updated: 'Last updated', web: 'Read on the web', note: 'This book is generated from the posts of the blog, and is rebuilt when they change.', translated: 'The posts were machine-translated from the Korean originals, which are the source of truth.' },
};

// ── 무엇을 묶나 ─────────────────────────────────────────────────────────────
function posts(folder, lang) {
  const dir = join(ROOT, '_posts/Math', folder, lang);
  if (!existsSync(dir)) return [];
  return readdirSync(dir).filter((f) => f.endsWith('.md')).flatMap((f) => {
    const front = readFileSync(join(dir, f), 'utf8').match(/^---\n([\s\S]*?)\n---/);
    const data = front && loadYAML(front[1]);
    if (!data?.permalink || (data.published === false && !DRAFTS)) return [];
    return [{ title: String(data.title), url: data.permalink, weight: Number(data.weight ?? 1e9), category: [data.categories].flat()[0] }];
  }).sort((a, b) => a.weight - b.weight || a.url.localeCompare(b.url)).slice(0, TAKE);
}

function books() {
  const { subjects } = loadYAML(readFileSync(join(ROOT, '_data/categories.yml'), 'utf8'));
  return readdirSync(join(ROOT, '_posts/Math')).flatMap((folder) => ['ko', 'en'].map((lang) => {
    const chapters = posts(folder, lang), category = chapters[0]?.category, info = subjects[category];
    const slug = category?.split(' / ').pop().toLowerCase().replaceAll(' ', '_');
    return info && { slug, lang, info, chapters, title: lang === 'ko' ? info.ko : category.split(' / ').pop() };
  })).filter((b) => b && b.chapters.length >= MIN_CHAPTERS && (!ONLY || ONLY.split(',').includes(b.slug)) && (!LANG || LANG === b.lang));
}

const file = (path) => {
  const p = join(SITE, normalize(decodeURIComponent(path)));
  return [p, `${p}.html`, join(p, 'index.html')].find((q) => p.startsWith(SITE) && existsSync(q) && extname(q));
};

const article = (html) => html.slice(html.indexOf('<section class="page__content'), html.indexOf('<section class="page__share"'));
const RECIPE = ['scripts/book/make-books.mjs', 'scripts/book/assemble.js', 'scripts/book/book.css', '_sass/minimal-mistakes/_print.scss', '_sass/_figure-qr.scss', '_sass/_diagram-colors.scss', 'assets/js/custom/Print_fit.js'];

function digest(book) {
  const h = createHash('sha256');
  for (const f of RECIPE) h.update(readFileSync(join(ROOT, f)));
  h.update(JSON.stringify([TEXT[book.lang], book.title, book.info.hue, book.info.sat, book.chapters, ...(DRAFTS ? [ORIGIN] : [])]));
  const splash = file(`/assets/images/splash/${book.slug}.svg`);
  if (splash) h.update(readFileSync(splash));
  for (const c of book.chapters) {
    h.update(article(readFileSync(file(c.url), 'utf8')).replace(/ data-(?!ix|draft)[\w-]+="[^"]*"/g, '')
      .replace(/<a class="ix-qr".*?<\/a>/gs, '').replace(/<script.*?<\/script>/gs, '').replace(/\s+/g, ' '));
  }
  return h.digest('hex');
}

// ── 찍기 ───────────────────────────────────────────────────────────────────
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.json': 'application/json', '.woff2': 'font/woff2' };
const shells = new Map();
const server = createServer((req, res) => {
  const { pathname: path, search } = new URL(req.url, 'http://x');
  if (path === '/__book') { res.writeHead(200, { 'content-type': TYPES['.html'] }); res.end(shells.get(search)); return; }
  const own = path.match(/^\/__book\/([\w.-]+)$/), f = own ? join(ROOT, 'scripts/book', own[1]) : file(path);
  if (!f || !existsSync(f)) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { 'content-type': TYPES[extname(f)] ?? 'application/octet-stream' });
  res.end(readFileSync(f));
});

// 사이트의 글이 싣는 것 가운데 종이에 필요한 것만 싣는다
const page = (book, data) => `<!doctype html><html lang="${book.lang}" data-theme="light"><head><meta charset="utf-8"><title>${book.title}</title>
<link rel="stylesheet" href="/assets/css/fonts.css"><link rel="stylesheet" href="/assets/css/theme.css">
<link rel="stylesheet" href="/assets/katex/katex.min.css"><link rel="stylesheet" href="/__book/book.css">
<script>window.BOOK = ${JSON.stringify(data).replaceAll('<', '\\u003c')};</script></head><body>
<script src="/assets/js/katex-macros.js"></script><script src="/assets/katex/katex.min.js"></script>
<script src="/assets/katex/contrib/auto-render.min.js"></script><script src="/assets/js/custom/Latin_hyphens.js"></script>
<script src="/assets/js/custom/Print_fit.js"></script><script type="module" src="/__book/assemble.js"></script></body></html>`;

const JUMP = 'https://book.invalid/#'; // assemble.js 와 같은 값
const plain = (name) => { try { return decodeURIComponent(name); } catch { return name; } }; // Chromium 은 한글 id 를 %EC… 로 적는다

// 한 조각을 찍는다 → { doc, at: { 자리 이름: [쪽, x, y] }, info }
async function piece(browser, book, data) {
  const { PDFDocument, PDFName, PDFDict, PDFArray } = await import('pdf-lib');
  // 표지는 인쇄 해상도(300dpi)로 굽는다
  const tab = await browser.newPage(data.part === 'cover' ? { deviceScaleFactor: 3.125, viewport: { width: 794, height: 1123 } } : {}), errors = [];
  tab.on('pageerror', (e) => errors.push(String(e).slice(0, 200)));
  tab.on('console', (m) => { if (/^\[(interactive|book)\]/.test(m.text())) errors.push(m.text().slice(0, 200)); });
  try {
    const key = `?${shells.size}`;
    shells.set(key, page(book, data));
    await tab.goto(`http://127.0.0.1:${server.address().port}/__book${key}`);
    await tab.waitForFunction(() => window.BOOK_READY || window.BOOK_ERROR, null, { timeout: 90000 });
    const [failed, info] = await tab.evaluate(() => [window.BOOK_ERROR, window.BOOK_INFO]);
    if (failed) throw new Error(failed);
    if (data.part === 'cover') {
      // 바탕과 그림을 불투명한 그림 한 장으로 굽는다. 마스크와 반투명이 겹친 채로 두면 애플의 PDF 렌더러(iOS, macOS)가
      // 바탕을 허옇게, 그림을 안 보이게 그린다. 글자는 글자로 남긴다
      await tab.addStyleTag({ content: '.baking p, .baking h1 { visibility: hidden; }' });
      await tab.evaluate(() => document.querySelector('.book-cover').classList.add('baking'));
      const art = await tab.locator('.book-cover').screenshot({ type: 'jpeg', quality: 93 });
      await tab.evaluate(async (src) => {
        const box = document.querySelector('.book-cover'), img = Object.assign(new Image(), { src, className: 'cover-baked', alt: '' });
        await img.decode();
        box.querySelector('.cover-art').replaceWith(img);
        box.classList.remove('baking');
      }, `data:image/jpeg;base64,${art.toString('base64')}`);
    }
    const take = async () => {
      const doc = await PDFDocument.load(await tab.pdf({ preferCSSPageSize: true, printBackground: true, timeout: 90000 }));
      const refs = doc.getPages().map((p) => p.ref.toString()), at = {};
      for (const [k, v] of doc.catalog.lookupMaybe(PDFName.of('Dests'), PDFDict)?.entries() ?? []) {
        const d = doc.context.lookup(v), a = d instanceof PDFDict ? d.lookup(PDFName.of('D')) : d;
        if (a instanceof PDFArray) at[plain(k.decodeText())] = [refs.indexOf(a.get(0).toString()), a.lookup(2)?.asNumber?.() ?? 0, a.lookup(3)?.asNumber?.() ?? 0];
      }
      if (at.cut) {
        // Chromium 은 자리를 적을 때 쪽의 위 여백을 빼먹는다. #cut 은 쪽 맨 위에 있으므로 그 자리로 어긋난 만큼을 잰다
        const off = at.cut[2] - (doc.getPage(at.cut[0]).getHeight() - info.top);
        for (const a of Object.values(at)) a[2] -= off;
      }
      return { doc, at, count: at.cut ? at.cut[0] : refs.length };
    };
    let shot = await take();
    // 각주를 표시가 있는 쪽의 맨 아래로. 앞쪽부터 한 쪽씩 정한다 (앞의 각주가 뒤의 줄을 밀어내므로)
    const feet = new Map(), pushed = new Set(); // 쪽 → 각주 상자의 윗변
    const heads = []; // 쪽마다 상자를 단 표시
    const leave = async (id) => {
      errors.push(`각주를 쪽 아래에 놓지 못해 글 끝에 둔다 ${data.chapters[data.index].url} ${id}`);
      await tab.evaluate((i) => window.leaveNote(i), id);
      shot = await take();
    };
    for (let left = [...info.notes]; left.length;) {
      const page = shot.at[left[0]]?.[0];
      let group = left.filter((id) => shot.at[id]?.[0] === page), done = false;
      if (page === undefined) { await leave(left[0]); left = left.slice(1); continue; }
      await tab.emulateMedia({ media: 'print' });
      while (group.length && !done) {
        const place = (pt) => tab.evaluate(([ids, h]) => window.placeNotes(ids, h), [group, pt]);
        const tall = await place(0);
        let strut = shot.at[group[0]][2] - info.bottom - tall - 8;
        if (strut < 14) break;
        await place(strut);
        let next = await take();
        const end = next.at[`${group[0]}-foot`], gap = end && end[0] === page ? end[2] - info.bottom - 1.5 : NaN;
        if (Math.abs(gap) > 1) { strut += gap; await place(strut); next = await take(); }
        const kept = group.filter((id) => next.at[id]?.[0] === page);
        if (kept.length === group.length && next.at[`${group[0]}-foot`]?.[0] === page) {
          shot = next; done = true; heads.push(group); feet.set(page, next.at[`${group[0]}-foot`][2] + tall);
        } else { await tab.evaluate((id) => window.unplaceNotes(id), group[0]); group = kept.length < group.length ? kept : []; }
      }
      if (done) left = left.filter((id) => !group.includes(id));
      else if (!pushed.has(left[0])) {
        pushed.add(left[0]);
        await tab.evaluate((id) => { window.unplaceNotes(id); window.pushDown(id); }, left[0]);
        shot = await take();
      } else { await leave(left[0]); left = left.slice(1); }
    }
    // 참고문헌이 갈라지거나 혼자 새 쪽에서 시작하면 글의 마지막 문단부터 다음 쪽으로 넘긴다. break-before: avoid 만으로는
    // 증명(details) 뒤에서 지켜지지 않는다
    const box = shot.at[`c${data.index + 1}-refs`], tail = shot.at[`c${data.index + 1}-refs-end`];
    if (box && (box[0] !== tail?.[0] || box[2] > shot.doc.getPage(box[0]).getHeight() - info.top - 15)) {
      await tab.evaluate(() => window.pushTail());
      shot = await take();
    }
    // 참고문헌을 쪽 맨 아래(각주가 있으면 그 위)로: 끝난 자리에서 남은 만큼 내려 다시 찍는다
    const mark = shot.at[`c${data.index + 1}-refs-end`], room = mark ? mark[2] - (feet.has(mark[0]) ? feet.get(mark[0]) + 8 : info.bottom) - 4.5 : 0; // 4.5pt: 꼭 맞추면 반올림 때문에 빈 쪽이 생긴다
    if (room > 4) {
      let moved;
      for (const slack of [0, 6, 14, 28]) { // 쪽이 늘면 조금씩 덜 내려 본다
        await tab.evaluate((pt) => { document.querySelector('.book-refs').style.paddingTop = `${pt}pt`; }, Math.max(0, room - slack));
        moved = await take();
        if (moved.count === shot.count) break;
      }
      if (moved.count === shot.count) shot = moved;
      else errors.push(`참고문헌을 내리지 못했다 ${data.chapters[data.index].url}`);
    }
    for (const group of heads) {
      const foot = shot.at[`${group[0]}-foot`];
      if (group.some((id) => shot.at[id]?.[0] !== foot?.[0]) || Math.abs(foot[2] - info.bottom) > 6) errors.push(`각주가 쪽 아래에 있지 않다 ${data.chapters[data.index].url} ${group}`);
    }
    for (const a of Object.values(shot.at)) a[2] += 6; // 눌러서 갔을 때 줄 위로 조금 띄운다
    return { ...shot, info, errors };
  } finally { await tab.close(); }
}

async function print(browser, book, revision) {
  const { PDFDocument, PDFName, PDFDict, PDFString, PDFHexString, PDFNumber, PDFNull } = await import('pdf-lib');
  const base = { slug: book.slug, lang: book.lang, title: book.title, chapters: book.chapters, hue: book.info.hue, sat: book.info.sat, origin: ORIGIN, drafts: DRAFTS, text: TEXT[book.lang], revision };
  const shoot = (part, more) => piece(browser, book, { ...base, part, ...more });
  base.translated = book.chapters.some((c) => readFileSync(file(c.url), 'utf8').includes('class="translation-notice"'));
  const cover = await shoot('cover');
  // 장이 시작하는 쪽은 앞에서부터 쌓인다. 차례가 몇 쪽인지는 쪽 번호 없이 한 번 찍어 본다
  let next = cover.count + (await shoot('front', { starts: [] })).count;
  const wanted = book.chapters.map(() => new Set()), chapters = [], starts = [];
  for (const c of book.chapters.keys()) {
    const html = article(readFileSync(file(book.chapters[c].url), 'utf8'));
    for (const [, path, frag] of html.matchAll(/ href="(\/[^"#]*)#([^"]+)"/g)) {
      const to = book.chapters.findIndex((q) => q.url.toLowerCase() === decodeURIComponent(path).toLowerCase());
      if (to >= 0) wanted[to].add(decodeURIComponent(frag));
    }
  }
  for (const c of book.chapters.keys()) {
    starts.push(next + 1);
    chapters.push(await shoot('chapter', { index: c, first: next + 1, wanted: [...wanted[c]] }));
    next += chapters[c].count;
  }
  const pieces = [cover, await shoot('front', { starts }), ...chapters];

  const out = await PDFDocument.create(), at = {}, errors = pieces.flatMap((p) => p.errors), sheets = [];
  for (const p of pieces) {
    const from = sheets.length, copied = await out.copyPages(p.doc, Array.from({ length: p.count }, (_, i) => i));
    copied.forEach((q) => sheets.push(out.addPage(q)));
    for (const [id, [n, x, y]] of Object.entries(p.at)) if (n >= 0 && n < p.count) at[id] = [from + n, x, y];
  }
  // Chromium 은 쪽을 CSS 픽셀 단위로 내려 잘라서 표지의 오른쪽과 아래 끝에 0.2pt 쯤 흰 줄이 남는다. 조금 키워 넘치게 한다
  sheets[0].scaleContent(1.003, 1.003);
  sheets[0].translateContent(-0.8, -1.2);
  if (sheets.length !== next) errors.push(`쪽 수가 어긋난다: ${sheets.length} / ${next}`);
  const target = ([n, x, y]) => out.context.obj([sheets[n].ref, PDFName.of('XYZ'), PDFNumber.of(x), PDFNumber.of(y), PDFNull]);
  const stats = { 책안: 0, 바깥: 0 };
  for (const sheet of sheets) {
    for (const ref of sheet.node.Annots()?.asArray() ?? []) {
      const a = out.context.lookup(ref, PDFDict), action = a.lookupMaybe(PDFName.of('A'), PDFDict);
      const uri = action?.lookup(PDFName.of('URI'))?.decodeText?.(), named = a.lookup(PDFName.of('Dest'))?.decodeText?.();
      const id = uri?.startsWith(JUMP) ? plain(uri.slice(JUMP.length)) : named && plain(named);
      if (id === undefined) { stats.바깥++; continue; }
      const to = at[id] ?? at[id.match(/^c\d+/)?.[0]];
      if (!to) { errors.push(`갈 곳이 없는 링크 ${id}`); continue; }
      if (!at[id]) errors.push(`자리를 못 찾아 장 첫머리로 보낸다 ${id}`);
      a.delete(PDFName.of('A')); a.set(PDFName.of('Dest'), target(to)); stats.책안++;
    }
  }

  // 책갈피: 장과 그 안의 절
  const tree = chapters.map(({ info }) => ({ ...info.heads[0], kids: info.heads.slice(1) })), root = out.context.nextRef();
  const level = (items, parent) => {
    const nodes = items.filter((i) => at[i.id]).map((i) => ({ ...i, ref: out.context.nextRef() }));
    nodes.forEach((n, i) => {
      const kids = n.kids?.length ? level(n.kids, n.ref) : null;
      out.context.assign(n.ref, out.context.obj({
        Title: PDFHexString.fromText(n.text), Parent: parent, Dest: target(at[n.id]),
        ...(i ? { Prev: nodes[i - 1].ref } : {}), ...(nodes[i + 1] ? { Next: nodes[i + 1].ref } : {}),
        ...(kids?.length ? { First: kids[0].ref, Last: kids.at(-1).ref, Count: -kids.length } : {}),
      }));
    });
    return nodes;
  };
  const lost = tree.flatMap((t) => [t, ...t.kids]).filter((h) => !at[h.id]);
  if (lost.length) errors.push(`책갈피에 못 넣은 제목 ${lost.map((h) => h.text).join(', ')}`);
  const top = level(tree, root);
  if (top.length) {
    out.context.assign(root, out.context.obj({ Type: 'Outlines', First: top[0].ref, Last: top.at(-1).ref, Count: top.length }));
    out.catalog.set(PDFName.of('Outlines'), root);
  }
  out.catalog.set(PDFName.of('Lang'), PDFString.of(book.lang));
  out.setTitle(book.title, { showInWindowTitleBar: true });
  out.setAuthor('Blackbox'); out.setCreator(ORIGIN);
  for (const key of ['maths', 'live', 'figures']) stats[key] = chapters.reduce((n, c) => n + c.info[key], 0);
  if (stats.maths) errors.push(`그리지 못한 수식 ${stats.maths}`);
  if (stats.live !== stats.figures) errors.push(`살아나지 않은 그림 ${stats.figures - stats.live}`);
  return { bytes: await out.save(), pages: sheets.length, errors, stats };
}

async function browserFor() {
  const { chromium } = await import('playwright-core');
  const executablePath = [process.env.CHROME_PATH, '/usr/bin/google-chrome', '/usr/bin/chromium'].find((p) => p && existsSync(p));
  return chromium.launch({ executablePath, args: ['--no-sandbox', '--disable-dev-shm-usage', '--disable-gpu'] });
}

// ── 재사용 ─────────────────────────────────────────────────────────────────
const sha = (b) => createHash('sha256').update(b).digest('hex');
const nap = (ms) => new Promise((ok) => setTimeout(ok, ms));

// 없으면 null. 주소는 잠깐의 장애로 책이 통째로 빠지지 않게 몇 번 다시 받아 본다
async function stored(from, path, stamp) {
  if (!/^https?:/.test(from)) return existsSync(join(from, path)) ? readFileSync(join(from, path)) : null;
  for (let k = 0; k < 4; k++, await nap(3000 * k)) {
    const r = await fetch(`${from}/${path}?v=${stamp}`, { cache: 'no-store' }).catch(() => null);
    if (r?.ok) return Buffer.from(await r.arrayBuffer());
    if (r?.status === 404) return null;
  }
  console.log(`  ! 받지 못했다 ${from}/${path}`);
  return null;
}

mkdirSync(OUT, { recursive: true });
const manifest = {};
let failures = 0;
const record = (name, entry) => { manifest[name] = entry; writeFileSync(join(OUT, 'manifest.json'), JSON.stringify(manifest, null, 1)); };
writeFileSync(join(OUT, 'manifest.json'), '{}');

const list = books().map((book) => ({ ...book, name: `${book.slug}-${book.lang}.pdf`, digest: digest(book) }));
for (const from of REUSE) {
  const old = JSON.parse((await stored(from, 'manifest.json', Date.now()))?.toString() ?? '{}');
  for (const { name, digest: want } of list) {
    if (!old[name] || manifest[name]?.digest === want || (manifest[name] && old[name].digest !== want)) continue;
    const bytes = await stored(from, name, old[name].sha256.slice(0, 12));
    if (!bytes || sha(bytes) !== old[name].sha256) continue;
    writeFileSync(join(OUT, name), bytes);
    record(name, old[name]);
  }
}
const queue = list.filter((b) => manifest[b.name]?.digest !== b.digest).sort((a, b) => !!manifest[a.name] - !!manifest[b.name]);
console.log(`그대로 ${list.length - queue.length}권, 만들 것 ${queue.length}권`);

// ── 만들기 ─────────────────────────────────────────────────────────────────
await new Promise((ok) => server.listen(0, '127.0.0.1', ok));
async function worker() {
  let browser;
  for (let book; (book = queue.shift());) {
    const { name } = book, t = Date.now();
    if (t > DEADLINE) { console.log(`다음에 ${name}${manifest[name] ? '' : ' (아직 없음)'}`); continue; }
    try {
      browser ??= await browserFor();
      const updated = new Date().toLocaleDateString('sv-SE', { timeZone: 'Asia/Seoul' });
      const { bytes, pages, errors, stats } = await print(browser, book, updated);
      writeFileSync(join(OUT, name), bytes);
      record(name, { digest: book.digest, sha256: sha(bytes), bytes: bytes.length, pages, updated });
      console.log(`만들었다 ${name} ${pages}쪽 ${(bytes.length / 1e6).toFixed(1)}MB ${((Date.now() - t) / 1000).toFixed(0)}초 ${JSON.stringify(stats)}`);
      for (const e of errors) { failures++; console.log(`  ! ${name}: ${e}`); }
    } catch (e) {
      failures++;
      console.log(`  ! ${name}: ${e.message.slice(0, 400)}${manifest[name] ? ' (옛것을 둔다)' : ''}`);
      await browser?.close().catch(() => {});
      browser = undefined;
    }
  }
  await browser?.close();
}
await Promise.all(Array.from({ length: JOBS }, worker));
server.close();
process.exitCode = failures ? 1 : 0;
