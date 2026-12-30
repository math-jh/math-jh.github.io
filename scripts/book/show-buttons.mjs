// show-buttons.mjs — 과목 페이지의 'PDF로 읽기' 버튼(_includes/page__hero.html)은 배포 빌드에서 숨은 채 나온다.
// make-books.mjs 가 놓은 책(manifest.json)이 있는 과목만 켠다. 책을 만들다 멈췄어도 있는 책의 버튼은 켜지도록 따로 돌린다.
//
//   node scripts/book/show-buttons.mjs [_site]
import { existsSync, readFileSync, writeFileSync } from 'node:fs';

const site = process.argv[2] ?? '_site', at = `${site}/assets/books`;
const names = existsSync(`${at}/manifest.json`) ? Object.keys(JSON.parse(readFileSync(`${at}/manifest.json`, 'utf8'))) : [];
let shown = 0;
for (const name of names) {
  const [, slug, lang] = name.match(/^(.+)-(ko|en)\.pdf$/), home = `${site}/${lang}/${slug}/index.html`;
  const html = existsSync(home) && existsSync(`${at}/${name}`) ? readFileSync(home, 'utf8') : '';
  const next = html.replace(/(<a class="page__hero-book" href="[^"]*") hidden/, '$1');
  if (next === html) { console.log(`  ! 버튼을 못 켰다 ${name}`); process.exitCode = 1; continue; }
  writeFileSync(home, next);
  shown++;
}
console.log(`버튼을 켠 과목 ${shown}`);
