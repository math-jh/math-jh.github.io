/* Graph_page.js — 분류 기반 전역 학습 그래프 페이지(/ko/dependencies, /en/dependencies).
 *
 * 핸드오프 graphcard.js 포팅: 항상-다크 Brass 카드(force-graph 래퍼 + 툴바 + 팝업) +
 * 왼쪽 인덱스 패널(검색 · family 필터 · MOST CONNECTED · 카테고리 아코디언). 인덱스와
 * 그래프는 외부 API(focus/select/setQuery/setFamilies/onHover/onClick)로 양방향 연동.
 * 데이터는 dependencies-<lang>.json. 카드 내 검색/범례는 인덱스가 가지므로 제외.
 *
 * 이 파일은 데이터를 불러와 둘을 잇기만 한다. 카드는 Graph_card.js(window.GraphCard)이고 그
 * 두 보기가 Graph_force.js·Graph_linear.js, 인덱스는 Graph_index.js(window.GraphIndex)다.
 * _includes/dependencies_page.html 이 Linear_layout.js → Graph_card.js → Graph_force.js →
 * Graph_linear.js → Graph_index.js → 이 파일 순으로 부른다.
 */
(function () {
  'use strict';

  var Layout = window.LinearLayout, lid = Layout.lid;

  /* 필터 칩(family) 정의는 그래프 JSON 이 실어 온다 (_data/categories.yml 의
     families → _plugins/graph_data.rb). 예전엔 여기 상수로 한 벌 더 있었고, JSON 에만
     있는 family 는 칩이 없어 노드가 회색(misc)으로 떨어졌다. 아래는 옛 JSON 을 위한
     폴백일 뿐이다. */
  var FAMILIES_FALLBACK = [
    { key: 'foundations', label: 'Foundations', label_ko: '기초', hue: 258 },
    { key: 'algebra', label: 'Algebra', label_ko: '대수', hue: 224 },
    { key: 'number_theory', label: 'Number Theory', label_ko: '정수론', hue: 190 },
    { key: 'analysis', label: 'Analysis', label_ko: '해석', hue: 138 },
    { key: 'geometry', label: 'Geometry', label_ko: '기하', hue: 24 }
  ];


  function init() {
    var stage = document.getElementById('xgraph');
    var panel = document.getElementById('graph-index');
    var summary = document.getElementById('graph-selection');
    if (!stage || !panel || typeof ForceGraph === 'undefined') return;
    var lang = stage.dataset.lang || 'ko';
    var source = stage.dataset.graphSource || 'dependencies';
    var layoutToggle = stage.dataset.layoutToggle === 'true';
    if (layoutToggle) {
      document.body.classList.add('dependencies-page');
      stage.dataset.layoutMode = 'force';
    }

    fetch('/assets/data/' + source + '-' + lang + '.json')
      .then(function (r) { return r.json(); })
      .then(function (data) {
        var cfg = {
          nodeSat: 48, nodeLight: 60,
          accent: '240,198,116', accentLight: '255,236,190', link: '150,150,160',
          accentOut: '107,58,0',
          labelHi: '240,198,116',
          font: '"MySansSerifFont", system-ui, sans-serif',
          openLabel: lang === 'ko' ? '글로 이동 →' : 'Open post →',
          layoutToggle: layoutToggle,
          linearLabel: lang === 'ko' ? '선형 학습 보기' : 'Linear learning view',
          forceLabel: lang === 'ko' ? '힘 기반 그래프로 돌아가기' : 'Return to force-directed graph'
        };
        /* 다른 required 사슬이 이미 잇는 required 선(A→B→C 가 있을 때의 A→C)은 이 페이지에서
           그리지도, 이웃·경로로 세지도 않는다. 읽는 순서는 그대로이고 선만 준다. 뺀 선은
           hiddenLinks 에 두어 배치와 연결 수 계산에만 쓴다. */
        var redundant = Layout.redundantRequired(data);
        data.hiddenLinks = data.links.filter(function (l) { return redundant.has(lid(l)); });
        data.links = data.links.filter(function (l) { return !redundant.has(lid(l)); });
        var fams = (data.families && data.families.length) ? data.families : FAMILIES_FALLBACK;
        var card = window.GraphCard.create(stage, data, fams, cfg);
        if (!card) return;
        var idx = window.GraphIndex.build(panel, summary, data, card.deg, card.byId, fams, card, lang);
        cfg.onReset = function () { card.clear(); idx.reset(); };
      })
      .catch(function () {});
  }

  if (document.readyState !== 'loading') init();
  else document.addEventListener('DOMContentLoaded', init);
})();
