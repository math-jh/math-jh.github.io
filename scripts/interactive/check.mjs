#!/usr/bin/env node
// 빌드된 사이트의 인터랙티브 그림 스펙을 실제 엔진으로 검사한다.
//
//   node scripts/interactive/check.mjs [_site]
//
// {% interactive %} 태그는 빌드 때 구조(키·버전·모듈 파일)만 본다. 식의 문법·이름·
// import 누락은 여기서 잡는다 — 브라우저와 같은 engine.js 로 컴파일하고 초기 상태를
// 한 번 그려 본다. 빌드된 HTML 을 읽으므로 Ruby 가 YAML 을 읽은 결과 그대로이고,
// 개정 중이라 frozen/ 옛 스펙으로 빌드된 글도 같은 길로 검사된다.
// 하나라도 실패하면 exit 1 (CI 가 배포 전에 멈춘다).
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { compileSpec, initialState, render, makeFrame } from '../../assets/js/interactive/engine.js';

const ROOT = fileURLToPath(new URL('../../', import.meta.url));
const site = process.argv[2] || join(ROOT, '_site');
const MODULE_DIR = join(ROOT, 'assets/js/interactive/modules');
const MODULE_RE = /^[a-z][a-z0-9_]*$/;
// 태그 출력 모양이 바뀌어도 0개를 검사하고 통과하는 일이 없게 속성만 느슨하게 찾는다.
// 풀리지 않는 값(base64·JSON 이 아님)은 실패로 센다.
const DATA_RE = /data-ix="([^"]*)"/g;
// 코드 블록·인라인 코드 안의 data-ix="…" 는 그림이 아니라 본문에 인용된 소스다. 찾기 전에 걷어 낸다.
const CODE_RE = /<(pre|code)\b[\s\S]*?<\/\1>/g;

// 모듈은 전부 불러 둔다. compileSpec 은 import 한 것만 보이게 하고, 나머지는
// "import 에 X 를 넣을 것" 안내에만 쓴다.
let allModules = null;
async function loadAll() {
  if (allModules) return allModules;
  allModules = {};
  for (const f of readdirSync(MODULE_DIR).filter((f) => f.endsWith('.js'))) {
    const name = f.slice(0, -3);
    if (MODULE_RE.test(name)) allModules[name] = (await import(join(MODULE_DIR, f))).default;
  }
  return allModules;
}

if (!existsSync(site)) { console.error(`사이트 폴더가 없다: ${site}`); process.exit(2); }
const files = readdirSync(site, { recursive: true }).filter((f) => f.endsWith('.html'));
const seen = new Map(); // base64 → 처음 본 파일 (같은 스펙은 한 번만 검사)
let figures = 0, failures = 0;
for (const f of files) {
  const raw = readFileSync(join(site, f), 'utf8');
  if (!raw.includes('data-ix="')) continue;
  const html = raw.replace(CODE_RE, '');
  for (const m of html.matchAll(DATA_RE)) {
    figures++;
    if (seen.has(m[1])) continue;
    seen.set(m[1], f);
    try {
      if (!/^[A-Za-z0-9+/]+={0,2}$/.test(m[1])) throw new Error('data-ix 가 base64 가 아니다');
      const spec = JSON.parse(Buffer.from(m[1], 'base64').toString('utf8'));
      const model = compileSpec(spec, await loadAll());
      const state = initialState(model);
      const out = render(model, state, makeFrame(model, 'check-'));
      // 양 끝 상태도 한 번씩 — 슬라이더 끝에서만 터지는 식(0 으로 나누기 등의 예외)을 잡는다
      for (const p of model.params) for (const v of [p.min, p.max]) render(model, { ...state, [p.name]: v }, makeFrame(model, 'check-'));
      if (!out.scene.includes('<path')) throw new Error('초기 상태에 그려진 것이 없다');
    } catch (e) {
      failures++;
      console.error(`✗ ${f}\n  ${String(e.message).replace(/\n/g, '\n  ')}`);
    }
  }
}
console.log(`interactive: 그림 ${figures}개 (스펙 ${seen.size}종) 검사, 실패 ${failures}`);
process.exit(failures ? 1 : 0);
