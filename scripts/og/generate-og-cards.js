#!/usr/bin/env node
/*
 * 공유 이미지(Open Graph 카드)를 그린다. 1200×630 JPEG.
 *
 * 무엇을 그릴지는 Jekyll 이 정한다: _plugins/og_cards.rb 가 빌드 때 글·과목홈마다
 * page.og_card 주소를 심고, 카드별 값(제목·과목명·색·스플래시)을 .jekyll-cache/og-cards.json
 * 에 남긴다. 이 스크립트는 그 목록을 읽어 _site 안의 그 주소에 그림을 쓴다. 그래서
 * Jekyll build 가 끝난 **뒤에** 돌려야 한다 (스플래시 SVG 도 build 가 _site 에 쓴다).
 *
 *   CI:   .github/workflows/build-deploy.yml 의 「Generate OG cards」 단계
 *   로컬: bundle exec jekyll build && node scripts/og/generate-og-cards.js
 *         (serve 는 이 단계를 돌리지 않으므로 미리보기에는 카드가 없다)
 *
 * 카드: 과목홈 hero 와 같은 135° 그라데이션 hsl(hue, sat, L) → hsl(hue, sat, L-13)
 * (글은 hero 와 같은 글별 명도 L), 그 위에 과목 스플래시를 hero 처럼 과목 색
 * hsl(hue, sat+30%, 78%) 로 칠해 오른쪽에 깔고 왼쪽은 흐리게 비운다. 왼쪽에 과목명·제목·
 * 사이트명. 스플래시가 없는 과목은 그라데이션만이다.
 *
 * 글꼴: 사이트 본문 글꼴인 나눔고딕을 assets/css/fonts 의 WOFF 에서 TTF 로 풀어 쓴다
 * (node-canvas 는 WOFF 를 못 읽는다). 그래서 CI·Pi 에 따로 한글 글꼴을 깔 필요가 없다.
 *
 * 실패한 카드가 있으면 경고를 찍고 끝에 1 로 끝난다 (CI 단계는 continue-on-error 라
 * 배포는 막지 않는다).
 */
const fs = require('fs');
const os = require('os');
const path = require('path');
const zlib = require('zlib');
// canvas 는 그릴 때만 읽는다 (woffToSfnt 만 따로 쓸 수 있게).
let createCanvas, loadImage, registerFont;

const ROOT = path.join(__dirname, '..', '..');
const MANIFEST = path.join(ROOT, '.jekyll-cache', 'og-cards.json');
const FONT_DIR = path.join(ROOT, 'assets', 'css', 'fonts');
const W = 1200, H = 630, PAD = 72;
const FACE = 'OG Nanum Gothic';
const SITE = 'math-jh.com';

// ---------------------------------------------------------------- WOFF → TTF
// WOFF 1.0: 헤더 44바이트 + 표 목록(20바이트씩), 표마다 zlib 압축(또는 그대로).
function woffToSfnt(buf) {
  if (buf.toString('ascii', 0, 4) !== 'wOFF') throw new Error('not a WOFF 1.0 file');
  const flavor = buf.readUInt32BE(4);
  const numTables = buf.readUInt16BE(12);
  const tables = [];
  for (let i = 0; i < numTables; i++) {
    const o = 44 + i * 20;
    const tag = buf.toString('ascii', o, o + 4);
    const offset = buf.readUInt32BE(o + 4);
    const compLength = buf.readUInt32BE(o + 8);
    const origLength = buf.readUInt32BE(o + 12);
    const checksum = buf.readUInt32BE(o + 16);
    const raw = buf.subarray(offset, offset + compLength);
    const data = compLength < origLength ? zlib.inflateSync(raw) : Buffer.from(raw);
    if (data.length !== origLength) throw new Error(`table ${tag}: bad length`);
    tables.push({ tag, checksum, data });
  }
  tables.sort((a, b) => (a.tag < b.tag ? -1 : a.tag > b.tag ? 1 : 0));
  let pow = 1, log = 0;
  while (pow * 2 <= numTables) { pow *= 2; log++; }
  const headerLen = 12 + numTables * 16;
  const pad4 = (n) => (n + 3) & ~3;
  const total = headerLen + tables.reduce((s, t) => s + pad4(t.data.length), 0);
  const out = Buffer.alloc(total);
  out.writeUInt32BE(flavor, 0);
  out.writeUInt16BE(numTables, 4);
  out.writeUInt16BE(pow * 16, 6);
  out.writeUInt16BE(log, 8);
  out.writeUInt16BE(numTables * 16 - pow * 16, 10);
  let at = headerLen;
  tables.forEach((t, i) => {
    const r = 12 + i * 16;
    out.write(t.tag, r, 4, 'ascii');
    out.writeUInt32BE(t.checksum, r + 4);
    out.writeUInt32BE(at, r + 8);
    out.writeUInt32BE(t.data.length, r + 12);
    t.data.copy(out, at);
    at += pad4(t.data.length);
  });
  return out;
}

function registerSiteFonts() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'og-fonts-'));
  [['NanumGothic-Regular', 'normal'], ['NanumGothic-Bold', 'bold']].forEach(([name, weight]) => {
    const ttf = path.join(dir, `${name}.ttf`);
    fs.writeFileSync(ttf, woffToSfnt(fs.readFileSync(path.join(FONT_DIR, `${name}.woff`))));
    registerFont(ttf, { family: FACE, weight });
  });
}

// ---------------------------------------------------------------- 그리기
function hsl(h, s, l, a = 1) {
  return `hsla(${h}, ${Math.max(0, Math.min(100, s))}%, ${Math.max(0, Math.min(100, l))}%, ${a})`;
}

// CSS linear-gradient(135deg, …) 와 같은 축: 왼쪽 위 → 오른쪽 아래, 길이 (W+H)·√½.
function gradient(g, card) {
  const len = (W + H) * Math.SQRT1_2;
  const dx = (len / 2) * Math.SQRT1_2, dy = dx;
  const grad = g.createLinearGradient(W / 2 - dx, H / 2 - dy, W / 2 + dx, H / 2 + dy);
  grad.addColorStop(0, hsl(card.hue, card.sat, card.l));
  grad.addColorStop(1, hsl(card.hue, card.sat, card.l - 13));
  g.fillStyle = grad;
  g.fillRect(0, 0, W, H);
}

// 스플래시 층은 과목마다 한 번만 만든다 (같은 과목 글이 수십 편이다).
const layers = new Map();
async function splashLayer(dest, card) {
  if (!card.splash) return null;
  const key = `${card.splash}|${card.hue}|${card.sat}`;
  if (layers.has(key)) return layers.get(key);
  let layer = null;
  const file = path.join(dest, card.splash.replace(/^\//, ''));
  if (fs.existsSync(file)) {
    const img = await loadImage(fs.readFileSync(file));
    layer = createCanvas(W, H);
    const lg = layer.getContext('2d');
    // 1600×400 원본을 1.1배로, 오른쪽에 붙이고 세로는 가운데보다 조금 아래.
    const sw = 1760, sh = 440;
    lg.drawImage(img, W - sw, (H - sh) / 2 + 30, sw, sh);
    // 흰 선을 과목 색으로 (hero 의 .page__hero-splash 와 같은 색)
    lg.globalCompositeOperation = 'source-in';
    lg.fillStyle = hsl(card.hue, card.sat + 30, 78);
    lg.fillRect(0, 0, W, H);
    // 왼쪽을 비운다: hero 의 mask linear-gradient(90deg, transparent 15%, #000 50%)
    lg.globalCompositeOperation = 'destination-in';
    const fade = lg.createLinearGradient(0, 0, W, 0);
    fade.addColorStop(0.15, 'rgba(0,0,0,0)');
    fade.addColorStop(0.5, 'rgba(0,0,0,1)');
    lg.fillStyle = fade;
    lg.fillRect(0, 0, W, H);
  } else {
    console.warn(`og: splash not found, gradient only: ${card.splash}`);
  }
  layers.set(key, layer);
  return layer;
}

// 띄어쓰기에서만 줄을 바꾼다 (사이트의 word-break: keep-all 과 같다). 한 낱말이 한 줄보다
// 길 때만 글자 단위로 자른다.
function wrap(g, text, maxWidth) {
  const lines = [];
  let line = '';
  const push = (word) => {
    const next = line ? `${line} ${word}` : word;
    if (g.measureText(next).width <= maxWidth) { line = next; return; }
    if (line) lines.push(line);
    line = '';
    if (g.measureText(word).width <= maxWidth) { line = word; return; }
    let chunk = '';
    for (const ch of word) {
      if (g.measureText(chunk + ch).width > maxWidth && chunk) { lines.push(chunk); chunk = ''; }
      chunk += ch;
    }
    line = chunk;
  };
  text.split(/\s+/).filter(Boolean).forEach(push);
  if (line) lines.push(line);
  return lines;
}

function fitTitle(g, text, isDefault) {
  const maxWidth = W - PAD * 2 - 160;
  const sizes = isDefault ? [104] : [68, 58, 50];
  for (const size of sizes) {
    g.font = `bold ${size}px "${FACE}"`;
    const lines = wrap(g, text, maxWidth);
    if (lines.length <= 3 || size === sizes[sizes.length - 1]) {
      if (lines.length > 4) {
        lines.length = 4;
        lines[3] = lines[3].replace(/\s*\S*$/, '') + '…';
      }
      return { size, lines };
    }
  }
  return { size: sizes[0], lines: [text] };
}

async function drawCard(dest, card) {
  const c = createCanvas(W, H);
  const g = c.getContext('2d');
  gradient(g, card);
  const layer = await splashLayer(dest, card);
  if (layer) g.drawImage(layer, 0, 0);

  g.textBaseline = 'alphabetic';
  g.fillStyle = 'rgba(255,255,255,0.72)';
  g.font = `normal 30px "${FACE}"`;
  if (card.eyebrow && !card.default) g.fillText(card.eyebrow, PAD, PAD + 30);

  const { size, lines } = fitTitle(g, card.title, card.default);
  const lh = Math.round(size * 1.28);
  const top = card.default ? H / 2 - 20 : PAD + 30 + 40 + size;
  g.fillStyle = '#fff';
  g.font = `bold ${size}px "${FACE}"`;
  lines.forEach((ln, i) => g.fillText(ln, PAD, top + i * lh));
  if (card.default && card.eyebrow) {
    g.fillStyle = 'rgba(255,255,255,0.72)';
    g.font = `normal 36px "${FACE}"`;
    g.fillText(card.eyebrow, PAD, top + 70);
  }

  g.fillStyle = 'rgba(255,255,255,0.6)';
  g.font = `normal 26px "${FACE}"`;
  g.fillText(card.default ? SITE : `${card.site_name || 'Blackbox'} · ${SITE}`, PAD, H - PAD + 6);

  const out = path.join(dest, card.out.replace(/^\//, ''));
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, c.toBuffer('image/jpeg', { quality: 0.88, progressive: true }));
}

async function main() {
  if (!fs.existsSync(MANIFEST)) {
    console.error(`og: ${path.relative(ROOT, MANIFEST)} not found — run jekyll build first`);
    process.exit(1);
  }
  const { dest, site_name: siteName, cards } = JSON.parse(fs.readFileSync(MANIFEST, 'utf8'));
  const siteDir = process.argv[2] ? path.resolve(process.argv[2]) : dest;
  ({ createCanvas, loadImage, registerFont } = require('canvas'));
  registerSiteFonts();
  const t0 = Date.now();
  let failed = 0;
  for (const card of cards) {
    try {
      await drawCard(siteDir, { site_name: siteName, ...card });
    } catch (e) {
      failed++;
      console.warn(`og: ${card.out}: ${e.message}`);
    }
  }
  const splashCount = [...layers.values()].filter(Boolean).length;
  console.log(`og: ${cards.length - failed}/${cards.length} cards, ${splashCount} subject splashes, ${((Date.now() - t0) / 1000).toFixed(1)}s`);
  if (failed) process.exit(1);
}

if (require.main === module) {
  main().catch((e) => { console.error(e); process.exit(1); });
}

module.exports = { woffToSfnt };
