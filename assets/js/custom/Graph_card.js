/* Graph_card.js — 의존성 그래프 페이지(Graph_page.js)의 카드: 두 보기(힘 기반·선형)가 같이 쓰는
 * 상태와 고르기·짝 경로·팝업·툴바·보기 전환·이스터에그 불러오기. 그리기는 보기가 한다 —
 * 힘 기반은 Graph_force.js(window.GraphForce), 선형은 Graph_linear.js(window.GraphLinear).
 *
 * 보기는 create(ctx) 로 만들어지고 같은 꼴의 객체를 돌려준다:
 *   focus(node)  강조 집합(S.hl*)을 그 보기의 규칙으로 채운다
 *   redraw()     지금 상태로 다시 칠한다 · resize() 무대 크기에 맞춘다
 *   center(node) 그 글(없으면 전체)로 화면을 옮긴다 · fit()·reset() 툴바 단추
 *   ready()      이스터에그를 열 수 있는가 · enter()·leave()·shown() 보기 전환의 앞·뒤
 * 인덱스 패널(Graph_index.js)과는 createGraphCard 가 돌려주는 API
 * (focus/select/setQuery/setFamilies/pair/path/onHover/onClick)로만 이어진다.
 * Linear_layout.js 가 먼저 불려 있어야 한다. window.GraphCard 로 내보낸다.
 */
(function () {
  'use strict';

  // 선형 보기의 열·레인·선 모양은 Linear_layout.js 가 정한다 (로컬 그래프와 공유).
  var Layout = window.LinearLayout;
  var endpoints = Layout.endpoints, lid = Layout.lid;

  var ICON = {
    search: '<svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true"><circle cx="7" cy="7" r="4.2" fill="none" stroke="currentColor" stroke-width="1.4"/><line x1="10.2" y1="10.2" x2="14" y2="14" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>',
    caret: '<svg class="gi-caret" viewBox="0 0 16 16" width="9" height="9" aria-hidden="true"><path d="M5 3l6 5-6 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    tree: '<svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true"><path d="M3 3v10M3 5h4c2.2 0 2.2-2 4.5-2H13M3 11h4c2.2 0 2.2 2 4.5 2H13" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/><circle cx="3" cy="3" r="1.4" fill="currentColor"/><circle cx="13" cy="3" r="1.4" fill="currentColor"/><circle cx="13" cy="13" r="1.4" fill="currentColor"/></svg>',
    force: '<svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true"><path d="M3.2 4.1l4.4 3.3 5.1-3M7.6 7.4l-2 5M7.6 7.4l5.2 4.3" fill="none" stroke="currentColor" stroke-width="1.2"/><circle cx="3" cy="4" r="1.7" fill="currentColor"/><circle cx="12.8" cy="3.9" r="1.7" fill="currentColor"/><circle cx="7.6" cy="7.5" r="1.7" fill="currentColor"/><circle cx="5.5" cy="12.7" r="1.7" fill="currentColor"/><circle cx="12.9" cy="11.8" r="1.7" fill="currentColor"/></svg>',
    fit: '<svg viewBox="0 0 16 16" width="15" height="15"><path d="M2 5.5V2.5h3M14 5.5V2.5h-3M2 10.5v3h3M14 10.5v3h-3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    reset: '<svg viewBox="0 0 16 16" width="15" height="15"><path d="M13 8a5 5 0 1 1-1.6-3.7M13 2.2V5h-2.8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    link: '<svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true"><path d="M6.8 9.2a3 3 0 0 0 4.2 0l2.1-2.1a3 3 0 0 0-4.2-4.2l-.9.9M9.2 6.8a3 3 0 0 0-4.2 0L2.9 8.9a3 3 0 0 0 4.2 4.2l.9-.9" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  };

  /* ---------- card engine (graphcard.js 포팅) ---------- */
  function createGraphCard(stage, data, families, cfg) {
    var famKeys = new Set(families.map(function (f) { return f.key; }));
    var deg = {}, outAdj = {}, inAdj = {}, byId = {};
    var requiredIn = {}, weakIn = {}, forwardOut = {};
    // required 링크만의 전방 인접. 경로 탐색은 이 방향으로만 간다 — required 는
    // 선수 글 → 그 글을 읽는 글이고, weak·forward 는 읽는 순서를 강제하지 않는다.
    var requiredNext = {};
    data.nodes.forEach(function (n) {
      byId[n.id] = n;
      n.__c = n.family === 'misc'
        ? 'hsl(' + n.hue + ',0%,58%)'
        : 'hsl(' + n.hue + ',' + cfg.nodeSat + '%,' + cfg.nodeLight + '%)';
    });
    data.links.forEach(function (l) {
      var e = endpoints(l);
      deg[e[0]] = (deg[e[0]] || 0) + 1;
      deg[e[1]] = (deg[e[1]] || 0) + 1;
      (outAdj[e[0]] = outAdj[e[0]] || new Set()).add(e[1]);
      (inAdj[e[1]] = inAdj[e[1]] || new Set()).add(e[0]);
      if (l.relation === 'required') {
        (requiredIn[e[1]] = requiredIn[e[1]] || []).push(l);
        (requiredNext[e[0]] = requiredNext[e[0]] || []).push(l);
      }
      else if (l.relation === 'weak') (weakIn[e[1]] = weakIn[e[1]] || []).push(l);
      else if (l.relation === 'forward') (forwardOut[e[0]] = forwardOut[e[0]] || []).push(l);
    });
    // 점 크기와 인덱스의 연결 수는 그리지 않는 선도 센다.
    (data.hiddenLinks || []).forEach(function (l) {
      var e = endpoints(l);
      deg[e[0]] = (deg[e[0]] || 0) + 1;
      deg[e[1]] = (deg[e[1]] || 0) + 1;
    });

    /* 프레임마다 링크 전부를 훑는 접근자는 여기서 미리 값을 박아 둔다.
       force-graph 는 곡률·색·폭 접근자를 렌더 프레임마다 링크 하나하나에 호출하고,
       포인터 판정용 shadow canvas 가 같은 순회를 한 번 더 돈다. 접근자 안에서
       링크 목록을 다시 훑으면 그 한 번이 링크 수의 제곱이 된다. */
    (function precomputeLinkFields() {
      var seen = new Set();
      data.links.forEach(function (l) {
        var e = endpoints(l);
        l.__lid = e[0] + '>' + e[1];
        seen.add(l.__lid);
      });
      data.links.forEach(function (l) {
        var e = endpoints(l);
        // 마주 보는 링크가 있으면 둘이 겹쳐 한 줄로 보이므로 휘어 놓는다.
        l.__curve = seen.has(e[1] + '>' + e[0]) ? 0.25 : 0;
      });
    }());

    // 두 보기가 같이 읽고 쓰는 상태. 보기 파일에서는 card.S 로 같은 객체를 본다.
    var S = {
      hovered: null, selected: null, pairWith: null, query: '', layoutMode: 'force',
      activeFams: new Set(families.map(function (f) { return f.key; })),
      hlNodes: new Set(), hlLinks: new Set(),
      /* 두 글을 고른 화면에만 쓰는 둘째 층. 경로 위의 선은 hlLinks(평소 강조색),
         경로 밖에서 경로로 들어오는 선은 여기(연한 악센트)에 담는다. 둘을 한
         집합에 넣으면 '이 길'과 '이 길로 들어오는 것'이 같은 굵기·같은 색이 되어
         경로가 묻힌다. */
      hlSoftNodes: new Set(), hlSoftLinks: new Set(),
      // egg: 강조를 그릴 이스터에그 보기 · eggBusy: 불러오기 시작해서 다 걷힐 때까지
      egg: null, eggBusy: false
    };
    var hoverCb = null, clickCb = null;
    var views = {};
    function activeView() { return views[S.layoutMode]; }

    function radius(n) {
      // 선형 보기는 레인 간격이 15px 이라 점을 작게 둔다.
      if (S.layoutMode === 'linear') return Math.min(4.4, 2.2 + 0.32 * Math.sqrt(deg[n.id] || 0));
      return 2.6 + 0.8 * Math.sqrt(deg[n.id] || 0);
    }

    function passesFilter(n) {
      var mc = !famKeys.has(n.family) || S.activeFams.has(n.family);
      var ms = !S.query || n.title.toLowerCase().indexOf(S.query) >= 0;
      return mc && ms;
    }
    function activeFocus() {
      return S.layoutMode === 'linear' ? (S.selected || S.hovered) : (S.hovered || S.selected);
    }
    function nodeState(n) {
      if (!passesFilter(n)) return 'off';
      if (S.hlNodes.size && !S.hlNodes.has(n.id)) {
        return S.hlSoftNodes.has(n.id) ? 'idle' : 'off';
      }
      return 'on';
    }
    function addHighlightedLink(link) {
      var e = endpoints(link);
      S.hlNodes.add(e[0]); S.hlNodes.add(e[1]); S.hlLinks.add(lid(link));
    }
    // required 를 앞(forward)이나 뒤로 따라간 도달 집합 (시작 글 포함).
    function requiredReach(startId, forward) {
      var seen = new Set([startId]), todo = [startId];
      while (todo.length) {
        var here = todo.pop();
        ((forward ? requiredNext : requiredIn)[here] || []).forEach(function (link) {
          var next = endpoints(link)[forward ? 1 : 0];
          if (!seen.has(next)) { seen.add(next); todo.push(next); }
        });
      }
      return seen;
    }
    /* A 에서 B 로 가는 required 경로 전부를 글 단위로 합친 것. 경로 수는 쌍에 따라
       수천만 개라 경로를 나열하지 않고, 어느 경로에든 오르는 글을 단계로 묶는다.
       단계는 A 로부터의 최장 거리다. x 가 y 의 선수 글이면 y 의 단계가 더 크므로
       단계 순서대로 읽으면 선수 관계가 지켜진다. 서로를 선수로 삼는 글(순환)은
       순서를 정할 수 없으니 한 덩어리로 묶어 같은 단계에 둔다. */
    function requiredBetween(fromId, toId) {
      if (fromId === toId) return null;
      var after = requiredReach(fromId, true);
      if (!after.has(toId)) return null;
      var before = requiredReach(toId, false);
      var ids = Array.from(after).filter(function (id) { return before.has(id); });
      var inside = new Set(ids);
      var links = [], next = {};
      ids.forEach(function (id) {
        next[id] = [];
        (requiredNext[id] || []).forEach(function (link) {
          var target = endpoints(link)[1];
          if (!inside.has(target)) return;
          links.push(link); next[id].push(target);
        });
      });

      // 순환 묶기 (Tarjan). 구간 안의 글만 돈다.
      var comp = {}, index = {}, low = {}, stack = [], onStack = new Set();
      var counter = 0, comps = 0;
      function strong(v) {
        index[v] = low[v] = counter++; stack.push(v); onStack.add(v);
        next[v].forEach(function (w) {
          if (index[w] === undefined) { strong(w); low[v] = Math.min(low[v], low[w]); }
          else if (onStack.has(w)) low[v] = Math.min(low[v], index[w]);
        });
        if (low[v] !== index[v]) return;
        var w;
        do { w = stack.pop(); onStack.delete(w); comp[w] = comps; } while (w !== v);
        comps += 1;
      }
      ids.forEach(function (id) { if (index[id] === undefined) strong(id); });

      // 묶은 그래프에서 A 의 덩어리로부터의 최장 거리.
      var compNext = [], indegree = [], level = [], k;
      for (k = 0; k < comps; k++) { compNext.push(new Set()); indegree.push(0); level.push(0); }
      ids.forEach(function (id) {
        next[id].forEach(function (target) {
          var a = comp[id], b = comp[target];
          if (a === b || compNext[a].has(b)) return;
          compNext[a].add(b); indegree[b] += 1;
        });
      });
      var ready = [];
      for (k = 0; k < comps; k++) if (!indegree[k]) ready.push(k);
      while (ready.length) {
        var c = ready.pop();
        compNext[c].forEach(function (d) {
          level[d] = Math.max(level[d], level[c] + 1);
          if (--indegree[d] === 0) ready.push(d);
        });
      }
      var steps = [];
      ids.forEach(function (id) {
        var s = level[comp[id]];
        (steps[s] = steps[s] || []).push(id);
      });
      return { nodes: ids, links: links, steps: steps };
    }
    // 어느 쪽이 선수 글인지는 고른 순서가 아니라 그래프가 정한다.
    function pairPath() {
      if (!S.selected || !S.pairWith) return null;
      return requiredBetween(S.selected.id, S.pairWith.id) ||
        requiredBetween(S.pairWith.id, S.selected.id);
    }
    function focusPair() {
      S.hlNodes = new Set(); S.hlLinks = new Set();
      S.hlSoftNodes = new Set(); S.hlSoftLinks = new Set();
      var path = pairPath();
      if (!path) { S.hlNodes.add(S.selected.id); S.hlNodes.add(S.pairWith.id); return; }
      path.nodes.forEach(function (id) { S.hlNodes.add(id); });
      path.links.forEach(function (l) { S.hlLinks.add(lid(l)); });
      /* 경로 위의 글을 읽으려면 경로 밖에서도 와야 하는 선. 바깥 폐포를 통째로
         켜면 백 편이 넘어 경로가 묻히므로, 경로에 **직접 닿는** 선만 그린다.
         그 뒤로 얼마나 더 있는지는 옆 패널의 뿌리 목록이 맡는다. */
      path.nodes.forEach(function (id) {
        (requiredIn[id] || []).forEach(function (link) {
          var source = endpoints(link)[0];
          if (S.hlNodes.has(source)) return;
          S.hlSoftNodes.add(source);
          S.hlSoftLinks.add(lid(link));
        });
      });
    }
    function refocus() {
      var node = activeFocus();
      if (S.selected && S.pairWith) focusPair();
      else activeView().focus(node);
      // 이스터에그가 덮고 있는 동안에는 강조를 그쪽에만 그린다.
      if (S.egg) { S.egg.mark(marks()); return; }
      views.linear.redraw();
      views.force.redraw();
    }

    // DOM: native horizontal viewport + canvas surface + fixed toolbar/card.
    stage.innerHTML = '';
    var canvasViewport = document.createElement('div');
    canvasViewport.className = 'gc-viewport';
    // 힘 기반의 캔버스와 선형의 SVG 는 각 보기가 만들어 이 안에 붙인다.
    stage.appendChild(canvasViewport);

    var top = document.createElement('div');
    top.className = 'gc-top';
    top.innerHTML = (cfg.layoutToggle
      ? '<button class="gc-btn" data-act="layout" aria-pressed="false" title="' + cfg.linearLabel + '">' + ICON.tree + '</button>'
      : '') +
      '<button class="gc-btn" data-act="fit" title="Zoom to fit">' + ICON.fit + '</button>' +
      '<button class="gc-btn" data-act="reset" title="Reset view">' + ICON.reset + '</button>';
    stage.appendChild(top);

    var pop = document.createElement('div');
    pop.className = 'gc-pop';
    pop.innerHTML = '<button class="gc-pop-close" type="button" aria-label="Close">&times;</button>' +
      '<div class="gc-pop-title"></div><a class="gc-pop-go" href="#"></a>';
    stage.appendChild(pop);
    var popTitle = pop.querySelector('.gc-pop-title');
    var popGo = pop.querySelector('.gc-pop-go');
    var popClose = pop.querySelector('.gc-pop-close');
    [top, pop].forEach(function (overlay) {
      ['pointerdown', 'pointerup', 'click', 'dblclick'].forEach(function (type) {
        overlay.addEventListener(type, function (event) { event.stopPropagation(); });
      });
    });
    popGo.textContent = cfg.openLabel;
    popGo.addEventListener('click', function (e) { e.stopPropagation(); });

    function showPop(n) {
      popTitle.textContent = n.title;
      popGo.setAttribute('href', n.url || '#');
      pop.classList.add('show');
    }
    function hidePop() { pop.classList.remove('show'); }
    function notifySelection() {
      if (clickCb) clickCb(S.selected ? S.selected.id : null, S.pairWith ? S.pairWith.id : null);
    }
    function clearSelection() {
      S.selected = null; S.pairWith = null; hidePop(); refocus(); notifySelection();
    }
    /* 한 번 누르면 고르고, 같은 것을 다시 누르면 뺀다. 다른 것을 누르면 둘이 짝이
       되어 그 사이 경로를 본다. 짝이 있는데 제3의 노드를 누르면 그것 하나만 남는다 —
       셋을 잇는 화면이 없으니 그게 예측 가능한 쪽이다. */
    function selectNode(node) {
      if (!node) return clearSelection();
      if (S.selected && S.selected.id === node.id) {
        if (!S.pairWith) return clearSelection();
        S.selected = S.pairWith; S.pairWith = null;
      } else if (S.pairWith && S.pairWith.id === node.id) {
        S.pairWith = null;
      } else if (S.selected && !S.pairWith) {
        S.pairWith = node;
      } else {
        S.selected = node; S.pairWith = null;
      }
      refocus();
      if (S.selected) { showPop(S.selected); centerActive(); } else hidePop();
      notifySelection();
    }
    popClose.addEventListener('click', function (e) { e.stopPropagation(); clearSelection(); });

    // 글의 색을 투명도만 바꿔 쓴다. 두 보기의 흐린 점과 평상시 선이 이 색이다.
    function tint(n, alpha) {
      return n.family === 'misc'
        ? 'hsla(' + n.hue + ',0%,58%,' + alpha + ')'
        : 'hsla(' + n.hue + ',' + cfg.nodeSat + '%,' + cfg.nodeLight + '%,' + alpha + ')';
    }
    /* 켜진 선은 두 보기 모두 brass 한 색이다. 고른 글에서 나가는 forward 만 짙은 brass 로
       가른다. 평상시 선은 도착 글의 색으로 칠한다 — 선형 보기의 첫 부모 선과 같은 규칙이다. */
    function linkColor(l) {
      if (S.hlLinks.has(lid(l))) {
        var focused = activeFocus();
        if (focused && l.relation === 'forward' && endpoints(l)[0] === focused.id) {
          return 'rgba(' + cfg.accentOut + ',0.9)';
        }
        return 'rgba(' + cfg.accent + ',0.85)';
      }
      if (S.hlSoftLinks.has(lid(l))) return 'rgba(' + cfg.accent + ',0.3)';
      var e = endpoints(l);
      var on = passesFilter(byId[e[0]]) && passesFilter(byId[e[1]]) && !activeFocus();
      if (!on) return 'rgba(' + cfg.link + ',0.035)';
      // 접근자는 프레임마다 링크 수만큼 불리므로 색 문자열을 링크에 붙여 둔다.
      if (!l.__tint) {
        l.__tint = tint(byId[e[1]], l.relation === 'weak' ? 0.16 : l.relation === 'forward' ? 0.24 : 0.34);
      }
      return l.__tint;
    }

    function flipShell(linear) {
      var index = stage.parentElement.querySelector('.graph-index');
      var elements = [stage, index].filter(Boolean);
      var first = elements.map(function (el) { return el.getBoundingClientRect(); });
      document.body.classList.toggle('dependencies-linear', linear);
      if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      var last = elements.map(function (el) { return el.getBoundingClientRect(); });
      elements.forEach(function (el, i) {
        if (!first[i].width || !first[i].height || !last[i].width || !last[i].height) return;
        el.style.transformOrigin = 'top left';
        el.style.transition = 'none';
        el.style.transform = 'translate(' + (first[i].left - last[i].left) + 'px,' +
          (first[i].top - last[i].top) + 'px) scale(' +
          (first[i].width / last[i].width) + ',' + (first[i].height / last[i].height) + ')';
      });
      stage.offsetWidth;
      window.requestAnimationFrame(function () {
        elements.forEach(function (el) {
          el.style.transition = 'transform 450ms cubic-bezier(.22,.61,.36,1)';
          el.style.transform = 'none';
        });
      });
      window.setTimeout(function () {
        elements.forEach(function (el) {
          el.style.removeProperty('transition'); el.style.removeProperty('transform');
          el.style.removeProperty('transform-origin');
        });
      }, 500);
    }

    function centerActive() {
      if (S.egg) return;                           // 이스터에그는 고른 글로 제 카메라를 옮긴다
      activeView().center(activeFocus());
    }
    function afterLayout(fn) {
      window.requestAnimationFrame(function () { window.requestAnimationFrame(fn); });
    }
    // 강조는 새 보기의 규칙으로 먼저 다시 정하고, 옛 보기를 걷은 뒤 새 보기를 편다.
    function setLayout(mode, button) {
      if (mode === S.layoutMode) return;
      var linear = mode === 'linear', from = activeView();
      S.layoutMode = mode;
      stage.dataset.layoutMode = mode;
      flipShell(linear);
      refocus();
      from.leave();
      activeView().enter();
      button.innerHTML = linear ? ICON.force : ICON.tree;
      button.title = linear ? cfg.forceLabel : cfg.linearLabel;
      button.setAttribute('aria-pressed', linear ? 'true' : 'false');
      afterLayout(activeView().shown);
    }

    /* ---------- 이스터에그: 은하와 웜홀 ----------
       힘 기반 보기를 전체가 작은 점이 될 때까지 축소하면 은하가, 선형 보기의 왼쪽 끝에서 한 번 더
       밀면 웜홀이 무대를 덮는다. 보기의 코드는 처음 열 때만 불러온다. 덮고 있는 동안에도 고르기·
       짚기·검색·필터는 모두 이 카드의 상태이고, 강조를 그리는 곳만 보기로 바뀐다. */
    var EGG_DIR = '/assets/js/custom/graph-egg/';

    function loadEgg(files, done, fail) {
      var file = files.shift();
      if (!file) return done();
      var script = document.createElement('script');
      script.src = EGG_DIR + file;
      script.onload = function () { loadEgg(files, done, fail); };
      script.onerror = function () { script.remove(); fail(); };
      document.head.appendChild(script);
    }
    /* View 는 window 에 올라오는 보기의 이름, extra() 는 그 보기에만 넘길 값이다. onGiveUp 은 열지
       못했을 때 부르는 쪽이 제 화면을 되돌릴 자리다.
       WebGL 이 없거나 셰이더가 돌지 않는 기기에서는 eggBusy 를 켠 채로 두어 다시 시도하지 않는다. */
    function openEgg(View, file, extra, onGiveUp) {
      if (S.eggBusy) return;
      var mode = S.layoutMode, files = [];
      function giveUp() { S.eggBusy = false; if (onGiveUp) onGiveUp(); }
      S.eggBusy = true;
      if (!window.MarvinExit) files.push('marvin.js');
      if (!window.EggMarks) files.push('marks.js');
      if (!window[View]) files.push(file);
      loadEgg(files, function () {
        if (S.layoutMode !== mode || !views[mode].ready()) return giveUp();
        var view = null;
        try {
          view = window[View].open(Object.assign({
            stage: stage, nodes: data.nodes, cited: citations(),
            exit: window.MarvinExit.create(stage.dataset.lang), avoid: [pop],
            onHover: function (id) { S.hovered = id ? byId[id] : null; refocus(); if (hoverCb) hoverCb(id); },
            onPick: function (id) { selectNode(id ? byId[id] : null); },
            onGone: function () { stage.classList.remove('egg', 'egg-out'); S.eggBusy = false; }
          }, extra()));
        } catch (e) {
          stage.querySelectorAll('.gx').forEach(function (el) { el.remove(); });
        }
        if (!view) return;
        S.egg = view; S.hovered = null;
        stage.classList.add('egg');
        clearSelection();
      }, giveUp);
    }
    // 걷히기 시작할 때 밑의 2D 화면을 같은 선택으로 다시 칠해 둔다.
    function leaveEgg() {
      S.egg = null; S.hovered = null;
      stage.classList.add('egg-out');
      refocus();
      if (hoverCb) hoverCb(null);
    }
    // 글마다 그 글을 참조하는 글의 수. required·weak 는 참조된 글 → 참조하는 글, forward 는 그 반대다.
    function citations() {
      var count = {};
      data.links.concat(data.hiddenLinks || []).forEach(function (l) {
        var id = endpoints(l)[l.relation === 'forward' ? 1 : 0];
        count[id] = (count[id] || 0) + 1;
      });
      return count;
    }
    /* 지금의 강조를 보기가 그릴 수 있는 꼴로 적는다 (꼴은 graph-egg/marks.js 머리). 이름의 순서는
       선형 보기의 라벨과 같다: 고르거나 짚은 글 > 검색어에 맞는 글 > 바로 이어진 글 > 그 밖의 켜진 글. */
    function marks() {
      var focus = activeFocus(), main = new Set(), direct = new Set(), links = [], names = [];
      [focus, S.hovered, S.pairWith && S.selected, S.pairWith].forEach(function (n) { if (n) main.add(n.id); });
      data.links.forEach(function (l) {
        var key = lid(l), e = endpoints(l), on = S.hlLinks.has(key);
        if (!on && !S.hlSoftLinks.has(key)) return;
        var out = focus && l.relation === 'forward' && e[0] === focus.id;
        links.push({ id: key, a: e[0], b: e[1], kind: !on ? 'soft' : out ? 'out' : 'on' });
        if (on && focus && e[0] === focus.id) direct.add(e[1]);
        if (on && focus && e[1] === focus.id) direct.add(e[0]);
      });
      data.nodes.forEach(function (n) {
        var tier = -1;
        if (main.has(n.id)) tier = 0;
        else if (nodeState(n) === 'off') return;
        else if (S.query && n.title.toLowerCase().indexOf(S.query) >= 0) tier = 1;
        else if (direct.has(n.id)) tier = 2;
        else if (S.hlNodes.has(n.id)) tier = 3;
        if (tier >= 0) names.push({ id: n.id, title: n.title, main: tier === 0, tier: tier });
      });
      names.sort(function (a, b) {
        return a.tier - b.tier || (deg[b.id] || 0) - (deg[a.id] || 0) || (a.id < b.id ? -1 : 1);
      });
      return {
        focus: focus ? focus.id : null, selected: S.selected ? S.selected.id : null, pair: S.pairWith ? S.pairWith.id : null,
        lit: new Set(S.hlNodes), state: nodeState, links: links, names: names
      };
    }

    /* 보기에 넘기는 것. 상태(S)와 그래프 색인은 읽고 쓰게 두고, 고르기·강조·색은 이 카드의
       함수를 그대로 쓰게 한다. 힘 기반을 먼저 만든다 — 무대 안의 캔버스가 SVG 보다 앞에 놓인다. */
    var ctx = {
      S: S, data: data, cfg: cfg, stage: stage, viewport: canvasViewport,
      byId: byId, deg: deg, outAdj: outAdj, inAdj: inAdj,
      requiredIn: requiredIn, weakIn: weakIn, forwardOut: forwardOut,
      radius: radius, passesFilter: passesFilter, activeFocus: activeFocus, nodeState: nodeState,
      addHighlightedLink: addHighlightedLink, tint: tint, linkColor: linkColor,
      refocus: refocus, selectNode: selectNode, clearSelection: clearSelection,
      notifyHover: function (id) { if (hoverCb) hoverCb(id); },
      centerActive: centerActive, openEgg: openEgg, leaveEgg: leaveEgg
    };
    views.force = window.GraphForce.create(ctx);
    views.linear = window.GraphLinear.create(ctx);

    top.querySelectorAll('.gc-btn').forEach(function (b) {
      b.addEventListener('click', function () {
        if (b.dataset.act === 'layout') setLayout(S.layoutMode === 'force' ? 'linear' : 'force', b);
        else if (b.dataset.act === 'fit') activeView().fit();
        else if (cfg.onReset) { cfg.onReset(); activeView().reset(); }
        else activeView().reset();
      });
    });

    function size() { activeView().resize(); }
    size();
    if (window.ResizeObserver) new ResizeObserver(size).observe(canvasViewport);

    return {
      graph: views.force.graph, deg: deg, byId: byId,
      refit: centerActive,
      focus: function (id) { S.hovered = id ? byId[id] : null; refocus(); },
      setQuery: function (q) { S.query = (q || '').toLowerCase().trim(); refocus(); },
      setFamilies: function (arr) { S.activeFams = new Set(arr); refocus(); },
      select: function (id) {
        var n = id ? byId[id] : null;
        if (n) selectNode(n); else clearSelection();
      },
      clear: function () {
        S.selected = null; S.hovered = null; S.query = '';
        S.activeFams = new Set(families.map(function (f) { return f.key; }));
        hidePop(); refocus(); canvasViewport.scrollLeft = 0; notifySelection();
      },
      // 패널에서 짝을 지정한다. bId 가 없으면 짝만 풀고 aId 선택은 남긴다.
      pair: function (aId, bId) {
        var a = aId ? byId[aId] : null;
        if (!a) return clearSelection();
        S.selected = a;
        S.pairWith = bId && bId !== aId ? byId[bId] || null : null;
        refocus(); showPop(S.selected); centerActive(); notifySelection();
      },
      path: function (a, b) { return requiredBetween(a, b) || requiredBetween(b, a); },
      onHover: function (cb) { hoverCb = cb; },
      onClick: function (cb) { clickCb = cb; }
    };
  }

  window.GraphCard = { create: createGraphCard, ICON: ICON };
})();
