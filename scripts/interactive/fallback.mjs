#!/usr/bin/env node
// 정적 대체 그림 만들기: 스펙의 처음 상태를 그대로 svg 로 뜬다.
//
//   node scripts/interactive/fallback.mjs <이름> [--force]
//   예) node scripts/interactive/fallback.mjs Math/Calculus/Riemann_Sum-1
//
// assets/images/<이름>.yml 을 읽어 같은 폴더의 assets/images/<이름>.svg 를 쓴다.
// {% interactive %} 태그는 이 파일이 있어야 빌드된다 (JS 가 없거나 실패하면 이 그림이 남는다).
// TikZ 로 따로 그린 그림이 이미 있으면 덮어쓰지 않는다 — 덮으려면 --force.
//
// 그림 속 글자(text)는 svg <text> 로 근사한다 (TeX 를 글자로 대충 푼다). 글자가 많은 그림은
// TikZ 로 따로 그리는 편이 낫다 (scripts/diagrams/build.sh, 같은 이름의 .tex).
import { readFileSync, writeFileSync, existsSync, readdirSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { load as loadYAML } from 'js-yaml';
import { compileSpec, initialState, renderSVG } from '../../assets/js/interactive/engine.js';

const ROOT = fileURLToPath(new URL('../../', import.meta.url));
const args = process.argv.slice(2);
const force = args.includes('--force');
const name = args.find((a) => !a.startsWith('--'));
if (!name) { console.error('쓰는 법: node scripts/interactive/fallback.mjs <이름> [--force]'); process.exit(2); }

const specFile = join(ROOT, 'assets/images', `${name}.yml`);
const outFile = join(ROOT, 'assets/images', `${name}.svg`);
if (!existsSync(specFile)) { console.error(`스펙이 없다: ${specFile}`); process.exit(2); }
if (existsSync(outFile) && !force) {
  console.error(`이미 있다: ${outFile}\n  (TikZ 로 그린 그림일 수 있다 — 덮어쓰려면 --force)`);
  process.exit(1);
}

const modules = {};
const dir = join(ROOT, 'assets/js/interactive/modules');
for (const f of readdirSync(dir).filter((f) => /^[a-z][a-z0-9_]*\.js$/.test(f)))
  modules[f.slice(0, -3)] = (await import(join(dir, f))).default;

let model;
try { model = compileSpec(loadYAML(readFileSync(specFile, 'utf8')), modules); }
catch (e) { console.error(`${name}: ${e.message}`); process.exit(1); }
// id 접두사는 태그(diagram_tag.rb namespace_ids)가 글마다 다시 붙인다
const svg = renderSVG(model, initialState(model), 'fb-');
mkdirSync(dirname(outFile), { recursive: true });
writeFileSync(outFile, svg + '\n');
console.log(`썼다: ${outFile} (${svg.length} 바이트)`);
console.log('태그에는 폭을 직접 준다. 예) width="24em" — viewBox 폭 600 이 그 폭이 된다.');
