// 수학 달력 PDF. 쓰는 법과 규칙은 README.md
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import { load } from 'js-yaml';

const HERE = fileURLToPath(new URL('.', import.meta.url)), ROOT = join(HERE, '../..'), SITE = join(ROOT, '_site');
const [year, ...rest] = process.argv.slice(2).map((a, i) => (i ? a : Number(a)));
const out = rest[rest.indexOf('--out') + 1], en = rest.includes('--en'), lang = en ? 'en' : 'ko';
const say = (ko, english) => (en ? english : ko);
if (!(year >= 2021 && year < 2100) || !rest.includes('--out') || !out) throw new Error('node make-calendar.mjs <연도> [--en] --out <파일.pdf>');
const WEEK = ['일', '월', '화', '수', '목', '금', '토'], HEAD = en ? 'Sun Mon Tue Wed Thu Fri Sat'.split(' ') : WEEK;
const EN = 'January February March April May June July August September October November December'.split(' ');
const weekday = (m, d) => new Date(Date.UTC(year, m - 1, d)).getUTCDay();
const lastDay = (m) => new Date(Date.UTC(year, m, 0)).getUTCDate();
const pad = (n) => String(n).padStart(2, '0');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

// ── 공휴일 ─────────────────────────────────────────────────────────────────
const NAMES = { '1월 1일': '새해 첫날', '3.1절': '삼일절', 기독탄신일: '성탄절' };
async function holidays() {
  const kept = join(HERE, 'holidays', `${year}.json`);
  if (existsSync(kept)) return JSON.parse(readFileSync(kept, 'utf8')).days;
  const source = `https://astro.kasi.re.kr/kor/life/post/calendarData?search_year=${year}`;
  const html = await (await fetch(source, { signal: AbortSignal.timeout(30000) })).text();
  if (!new RegExp(`value="${year}"\\s*selected`).test(html)) throw new Error(`천문연에 ${year}년 표가 없다`);
  const from = html.search(/<h2[^>]*>\s*국경일과 공휴일/), table = html.slice(from, html.indexOf('</table>', from));
  if (from < 0) throw new Error('국경일과 공휴일 표를 찾지 못했다');
  const cells = [...table.matchAll(/<td[^>]*>(.*?)<\/td>/gs)].map((c) => c[1].replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim());
  const days = {};
  for (let i = 0; i < cells.length; i += 2) {
    const raw = cells[i], when = cells[i + 1];
    if (!raw || raw.includes('**')) continue; // ** 는 국경일이지만 공휴일이 아닌 날
    const label = raw.replace(/\s*\*/g, '').trim(), at = [...when.matchAll(/(\d+)월\s*(\d+)일/g)].map((m) => [+m[1], +m[2]]);
    const names = when.match(/\(([일월화수목금토,\s]+)\)/)?.[1].split(',').map((s) => s.trim()) ?? [];
    const span = [];
    for (let t = Date.UTC(year, at[0][0] - 1, at[0][1]); t <= Date.UTC(year, at.at(-1)[0] - 1, at.at(-1)[1]); t += 864e5) span.push(new Date(t));
    if (span.map((t) => WEEK[t.getUTCDay()]).join() !== names.join()) throw new Error(`요일이 어긋난다: ${raw} ${when}`);
    span.forEach((t, k) => {
      const name = label.startsWith('대체공휴일') ? '대체공휴일' : NAMES[label] ?? label;
      const key = `${pad(t.getUTCMonth() + 1)}-${pad(t.getUTCDate())}`, shown = span.length === 3 && k !== 1 ? `${name} 연휴` : name;
      days[key] = days[key] ? `${days[key]}, ${shown}` : shown;
    });
  }
  const text = JSON.stringify(days);
  for (const must of ['새해 첫날', '설날', '삼일절', '어린이날', '부처님오신날', '현충일', '광복절', '추석', '개천절', '한글날', '성탄절']) {
    if (!text.includes(must)) throw new Error(`공휴일이 빠졌다: ${must}`);
  }
  const sorted = Object.fromEntries(Object.entries(days).sort());
  writeFileSync(kept, `${JSON.stringify({ source, fetched: new Date().toLocaleDateString('sv'), days: sorted }, null, 1)}\n`);
  return sorted;
}

// ── 그림과 그 글 ───────────────────────────────────────────────────────────
function posts() {
  const found = new Map(), dir = join(ROOT, '_posts/Math'), titles = load(readFileSync(join(ROOT, '_data/categories.yml'), 'utf8')).subjects;
  for (const subject of readdirSync(dir)) {
    const from = join(dir, subject, lang);
    if (!existsSync(from)) continue;
    for (const f of readdirSync(from).filter((n) => n.endsWith('.md'))) {
      const text = readFileSync(join(from, f), 'utf8'), front = load(text.split(/^---\s*$/m)[1]);
      if (front.published === false) continue;
      for (const m of text.matchAll(/\{%\s*(?:diagram|interactive)\s+(\S+)/g)) {
        found.set(m[1].replace(/\.svg$/, ''), { title: front.title, subject: en ? [front.categories].flat()[0].split(' / ').pop() : titles[[front.categories].flat()[0]]?.ko ?? '' });
      }
    }
  }
  return found;
}

const name = say(`수학 달력 ${year}`, `A Calendar of Mathematics ${year}`);

// ── 쪽 ─────────────────────────────────────────────────────────────────────
// 영어판에는 한국의 공휴일을 넣지 않는다
const off = en ? {} : await holidays(), doodles = load(readFileSync(join(ROOT, '_data/doodles.yml'), 'utf8'));
const marks = {};
for (const d of doodles) for (const day of d.days) (marks[day] ??= []).push(d[lang].title);
const months = load(readFileSync(join(HERE, 'months.yml'), 'utf8')), where = posts();

function month(m, picture) {
  const cells = [...Array(weekday(m, 1)).fill(null), ...Array.from({ length: lastDay(m) }, (_, i) => i + 1)];
  while (cells.length % 7) cells.push(null);
  const cell = (d, i) => {
    if (!d) return '<td></td>';
    const key = `${pad(m)}-${pad(d)}`, names = (marks[key] ?? []).filter((t) => t !== off[key]);
    return `<td class="${off[key] || i % 7 === 0 ? 'off' : ''}${marks[key] ? ' gold' : ''}"><b>${d}</b>${off[key] ? `<span class="hol">${esc(off[key])}</span>` : ''}${names.map((t) => `<span class="day">${esc(t)}</span>`).join('')}</td>`;
  };
  const rows = Array.from({ length: cells.length / 7 }, (_, r) => `<tr style="height:${(129 / (cells.length / 7)).toFixed(2)}mm">${cells.slice(r * 7, r * 7 + 7).map((d, i) => cell(d, i)).join('')}</tr>`);
  const { text, post } = picture;
  return `<section class="sheet month"><header><b>${m}</b><span>${EN[m - 1]}</span><em>${year}</em></header>
<div class="fig"><img src="${picture.src}" style="width:${picture.w}mm;height:${picture.h}mm" alt=""></div>
<p class="cap">${esc(text)}<small>${esc(post.subject)}, ${esc(post.title)}</small></p>
<table><thead><tr>${HEAD.map((w) => `<th>${w}</th>`).join('')}</tr></thead><tbody>${rows.join('')}</tbody></table></section>`;
}
const cover = `<section class="sheet cover"><div class="mark">BLACKBOX</div><div class="year">${[...String(year)].map((c) => `<b>${c}</b>`).join('')}</div><h1>${say('수학 달력', 'A Calendar of Mathematics')}</h1><div class="site">math-jh.com</div></section>`;
const list = `<section class="sheet list"><h2>${say(`${year}년의 기념일`, `Days in ${year}`)}</h2><dl>${doodles.flatMap((d) => d.days.map((day) => {
  const [m, n] = day.split('-').map(Number);
  return `<dt>${say(`${m}월 ${n}일`, `${EN[m - 1].slice(0, 3)} ${n}`)}</dt><dd class="w">${HEAD[weekday(m, n)]}</dd><dd>${esc(d[lang].title)}</dd>`;
})).join('')}</dl><p>${say(`이날 math-jh.com에 들어가면 로고가 바뀝니다. 날마다의 이야기는 math-jh.com/ko/play/days에 있습니다.<br>공휴일은 한국천문연구원의 ${year}년 달력자료를 따랐습니다. 임시공휴일은 들어 있지 않을 수 있습니다.`, 'On these days the logo at math-jh.com changes. The story of each day is at math-jh.com/en/play/days.')}</p></section>`;

// ── 찍기 ───────────────────────────────────────────────────────────────────
const TYPES = { '.css': 'text/css', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.ttf': 'font/ttf', '.woff': 'font/woff' };
const { chromium } = await import('playwright-core');
const exe = [process.env.CHROME_PATH, '/usr/bin/google-chrome', '/usr/bin/chromium'].find((p) => p && existsSync(p));
const browser = await chromium.launch({ executablePath: exe, args: ['--no-sandbox', '--disable-dev-shm-usage', '--disable-gpu'] });
const errors = [];
let html = '';
async function open(options) {
  const tab = await browser.newPage(options);
  await tab.route('**/*', (route) => {
    const path = normalize(decodeURIComponent(new URL(route.request().url()).pathname));
    if (path === '/') return route.fulfill({ contentType: 'text/html; charset=utf-8', body: html });
    const f = [join(HERE, path), join(SITE, path), join(ROOT, path)].find((p) => existsSync(p) && extname(p));
    if (!f) { errors.push(`없는 파일 ${path}`); return route.fulfill({ status: 404 }); }
    return route.fulfill({ contentType: TYPES[extname(f)] ?? 'application/octet-stream', body: readFileSync(f) });
  });
  return tab;
}
try {
  // 그림은 400dpi 로 굽는다 (칸은 180mm × 97mm)
  const pictures = {}, tab = await open({ deviceScaleFactor: 400 / 96, viewport: { width: 720, height: 420 } });
  for (let m = 1; m <= 12; m++) {
    const { svg, width } = months[m], text = months[m][en ? 'en' : 'text'], post = where.get(svg);
    if (!post) throw new Error(`${m}월: 발행된 글에 없는 그림 ${svg}`);
    const box = readFileSync(join(ROOT, 'assets/images', `${svg}.svg`), 'utf8').match(/viewBox=['"]([^'"]+)/)[1].split(/[\s,]+/).map(Number);
    const w = Math.min(width, 178, 96 * box[2] / box[3]), h = w * box[3] / box[2];
    html = `<!doctype html><body style="margin:0;background:#fff"><img src="/assets/images/${svg}.svg" style="display:block;width:${w}mm;height:${h}mm">`;
    await tab.goto('http://calendar.invalid/');
    const shot = await tab.locator('img').screenshot({ type: 'jpeg', quality: 93 });
    pictures[m] = { src: `data:image/jpeg;base64,${shot.toString('base64')}`, w, h, text, post };
  }
  await tab.close();

  html = `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><title>${name}</title><link rel="stylesheet" href="/assets/css/fonts.css"><link rel="stylesheet" href="/assets/katex/katex.min.css"><link rel="stylesheet" href="/calendar.css"></head><body>${cover}${Array.from({ length: 12 }, (_, i) => month(i + 1, pictures[i + 1])).join('')}${list}</body></html>`;
  const book = await open({ viewport: { width: 794, height: 1123 } });
  await book.goto('http://calendar.invalid/');
  await book.evaluate(() => document.fonts.ready);
  // 칸을 넘친 글이 없는지 본다
  const over = await book.evaluate(() => [...document.querySelectorAll('.sheet')].flatMap((s, i) => {
    const end = s.getBoundingClientRect().bottom, last = s.lastElementChild.getBoundingClientRect().bottom;
    return !s.matches('.cover') && last > end - 18 ? [`${i + 1}쪽이 넘친다`] : [];
  }));
  errors.push(...over);
  const { PDFDocument } = await import('pdf-lib');
  const pdf = await PDFDocument.load(await book.pdf({ preferCSSPageSize: true, printBackground: true }));
  if (pdf.getPageCount() !== 14) errors.push(`쪽 수가 ${pdf.getPageCount()}이다`);
  // Chromium 이 쪽 끝에 남기는 흰 줄을 덮는다 (scripts/book 과 같다)
  pdf.getPage(0).scaleContent(1.003, 1.003);
  pdf.getPage(0).translateContent(-0.8, -1.2);
  pdf.setTitle(name, { showInWindowTitleBar: true });
  pdf.setAuthor('Blackbox');
  if (errors.length) throw new Error(errors.join('\n'));
  writeFileSync(out, await pdf.save());
  console.log(`${out}  ${pdf.getPageCount()}쪽, 공휴일 ${Object.keys(off).length}일, 기념일 ${Object.keys(marks).length}일`);
} finally { await browser.close(); }
