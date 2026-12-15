/* Graph_linear.js — 의존성 그래프 카드(Graph_card.js)의 선형 보기: 읽는 순서를 열로, 첫 부모 사슬을
 * 레인으로 놓은 SVG 를 그리고, 라벨 자리를 잡고, 고른 글로 가로 스크롤을 옮기고, 왼쪽 끝에서 더
 * 밀면 웜홀 이스터에그를 연다. 상태와 고르기는 카드의 것(card.S 와 card 의 함수)을 쓴다. 돌려주는
 * 꼴은 Graph_card.js 머리. Linear_layout.js 가 먼저 불려 있어야 한다. window.GraphLinear 로 내보낸다.
 */
(function () {
  'use strict';

  // 선형 보기의 열·레인·선 모양은 Linear_layout.js 가 정한다 (로컬 그래프와 공유).
  var Layout = window.LinearLayout;
  var endpoints = Layout.endpoints, lid = Layout.lid;
  // SVG는 나중에 붙은 요소가 위에 그려진다. 의미가 약한 링크부터 칠하고,
  // 포커스된 링크는 relation과 무관하게 마지막 층으로 올린다.
  function linearLinkPaintOrder(link, highlighted) {
    var relationOrder = link.relation === 'weak' ? 0 : link.relation === 'forward' ? 1 : 2;
    return (highlighted ? 3 : 0) + relationOrder;
  }

  /* 선형 보기 배치. 열과 레인은 Linear_layout.js 가 정하고, 가장 깊은 글에서 첫 부모를
     거슬러 올라간 사슬이 0 번 레인의 본류가 된다. 여기서는 카드 크기에 맞춰 x·y 를 놓는다. */
  function linearPositions(data, viewportWidth, viewportHeight) {
    // 열과 연결 수는 그리지 않는 required 선까지 넣은 전체 선으로 낸다.
    var all = { nodes: data.nodes, links: data.links.concat(data.hiddenLinks || []) };
    var hidden = new Set((data.hiddenLinks || []).map(lid));
    var cols = Layout.readingColumns(all), column = cols.column, columns = cols.columns;
    var ranks = Layout.readingParents(all, column, hidden), order = ranks.order;
    var lanes = Layout.lanes(order, ranks.parents, ranks.depth, ranks.degree, column, null);
    var lane = lanes.lane, minLane = lanes.minLane, maxLane = lanes.maxLane;
    var spread = Layout.spreadColumns(order, column, columns, 48);
    // 오른쪽 여백은 본류 끝 글의 비스듬한 라벨이 들어갈 자리다.
    var width = Math.max(viewportWidth, Math.ceil(spread.columnX[columns - 1] + 170));

    // y: 레인 간격 15px. 카드에 다 안 들어가면 9px 까지 좁히고, 그래도 넘치면 세로로 스크롤한다.
    var padY = 26, span = Math.max(1, maxLane - minLane);
    var laneGap = Math.max(9, Math.min(15, (viewportHeight - 2 * padY) / span));
    var height = Math.max(viewportHeight, Math.ceil(span * laneGap + 2 * padY));
    var top = (height - span * laneGap) / 2;

    var positions = {};
    order.forEach(function (id) {
      positions[id] = { x: spread.x[id], y: top + (lane[id] - minLane) * laneGap };
    });
    return {
      positions: positions, width: width, height: height, laneGap: laneGap,
      column: column, lane: lane, firstParent: lanes.firstParent
    };
  }

  function create(card) {
    var S = card.S, data = card.data, cfg = card.cfg, byId = card.byId, deg = card.deg;
    var requiredIn = card.requiredIn, weakIn = card.weakIn, forwardOut = card.forwardOut;
    var canvasViewport = card.viewport, radius = card.radius, nodeState = card.nodeState;
    var passesFilter = card.passesFilter, activeFocus = card.activeFocus;
    var addHighlightedLink = card.addHighlightedLink, tint = card.tint, linkColor = card.linkColor;
    var refocus = card.refocus, selectNode = card.selectNode, clearSelection = card.clearSelection;
    var linearGeometry = null, linearNodeEls = [], linearLinkEls = [];

    var linearSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    linearSvg.setAttribute('class', 'gc-linear');
    linearSvg.setAttribute('role', 'img');
    linearSvg.setAttribute('aria-label', cfg.linearLabel);
    canvasViewport.appendChild(linearSvg);
    linearSvg.addEventListener('click', clearSelection);

    /* 이 노드를 고르면 함께 켜지는 엣지들. 조상(required 를 거슬러 닿는 글)은 전부 켜지만,
       조상 사이의 선을 다 그리면 수백 개가 엉킨다. 그래서 그리는 선은
         1. 고른 글로 들어오는 선 전부 — 첫 부모가 아닌 다른 부모까지,
         2. 조상끼리의 첫 부모 선 전부 — 레인 위의 직선이다,
         3. 1·2 만으로는 오른쪽으로 나가는 선이 없는 조상(줄기 끝)에서 가장 가까운 오른쪽
            조상으로 가는 선 하나.
       3 이 있어서 켜진 어느 글에서든 그려진 선만 따라 고른 글까지 끊기지 않고 간다. */
    function linearFocusLinks(id) {
      var out = [];
      // Only the chosen article may branch to optional context. Weak edges point
      // cited -> citing, while forward edges point citing -> later reading.
      (weakIn[id] || []).forEach(function (l) { out.push(l); });
      (forwardOut[id] || []).forEach(function (l) { out.push(l); });

      // Required edges point prerequisite -> dependent. Walk only upstream and
      // never expand weak/forward edges from prerequisites reached on this walk.
      var inside = [], ancestors = new Set(), todo = [id], seen = new Set();
      while (todo.length) {
        var here = todo.pop();
        if (seen.has(here)) continue;
        seen.add(here);
        (requiredIn[here] || []).forEach(function (link) {
          var source = endpoints(link)[0];
          inside.push(link); ancestors.add(source);
          if (!seen.has(source)) todo.push(source);
        });
      }
      var geo = linearGeometry;
      if (!geo) return out.concat(inside);
      var leaves = new Set(), fromSource = {};
      inside.forEach(function (link) {
        var e = endpoints(link);
        if (e[1] === id || geo.firstParent[e[1]] === e[0]) { out.push(link); leaves.add(e[0]); }
        (fromSource[e[0]] = fromSource[e[0]] || []).push(link);
      });
      ancestors.forEach(function (source) {
        if (leaves.has(source)) return;
        var col = geo.column[source], lane = geo.lane[source];
        var options = fromSource[source].filter(function (link) { return geo.column[endpoints(link)[1]] > col; });
        if (!options.length) options = fromSource[source];
        options.sort(function (a, b) {
          var ta = endpoints(a)[1], tb = endpoints(b)[1];
          return geo.column[ta] - geo.column[tb] ||
            Math.abs(geo.lane[ta] - lane) - Math.abs(geo.lane[tb] - lane) || lid(a).localeCompare(lid(b));
        });
        out.push(options[0]);
      });
      return out;
    }
    function focusLinear(node) {
      S.hlNodes = new Set(); S.hlLinks = new Set();
      S.hlSoftNodes = new Set(); S.hlSoftLinks = new Set();
      if (!node) return;
      S.hlNodes.add(node.id);
      linearFocusLinks(node.id).forEach(addHighlightedLink);
    }

    function svgElement(name, attrs) {
      var el = document.createElementNS('http://www.w3.org/2000/svg', name);
      Object.keys(attrs || {}).forEach(function (key) { el.setAttribute(key, attrs[key]); });
      return el;
    }
    // 왼쪽으로 가는 선(순환 안의 required, weak 일부)은 고른 화면에서만 보인다.
    function linkPath(link) {
      var e = endpoints(link);
      return Layout.linkPath(linearGeometry.positions[e[0]], linearGeometry.positions[e[1]],
        linearGeometry.firstParent[e[1]] === e[0], 1, linearGeometry.laneGap);
    }
    // 고른 글의 라벨은 점 오른쪽에 가로로, 나머지는 점 오른쪽 위나 아래로 비스듬히 놓는다.
    function labelBox(entry, spot, size, bold) {
      return Layout.labelBox(linearGeometry.positions[entry.node.id], radius(entry.node),
        entry.width, spot, size, bold);
    }
    var boxesOverlap = Layout.boxesOverlap;
    /* 어느 라벨을 띄울지. 중요한 것부터 자리를 잡고, 겹치는 덜 중요한 라벨은 숨긴다:
       고른 글(짝이면 둘) > 검색어에 맞는 글 > 고른 글과 바로 이어진 글 > 그 밖의 켜진 글.
       고르거나 짚은 글도 검색어도 없으면 라벨을 띄우지 않는다. */
    function placeLinearLabels() {
      var focus = activeFocus(), pair = S.selected && S.pairWith;
      var primary = new Set(), direct = new Set(), focusing = S.hlNodes.size > 0;
      if (pair) { primary.add(S.selected.id); primary.add(S.pairWith.id); }
      else if (focus) {
        primary.add(focus.id);
        linearLinkEls.forEach(function (entry) {
          if (!S.hlLinks.has(lid(entry.link))) return;
          var e = endpoints(entry.link);
          if (e[1] === focus.id) direct.add(e[0]);
          else if (e[0] === focus.id) direct.add(e[1]);
        });
      }
      var candidates = [];
      linearNodeEls.forEach(function (entry) {
        var n = entry.node;
        entry.label.style.display = 'none';
        if (nodeState(n) === 'off') return;
        var matched = !!S.query && n.title.toLowerCase().indexOf(S.query) >= 0;
        var tier;
        if (primary.has(n.id)) tier = 0;
        else if (matched) tier = 1;
        else if (direct.has(n.id)) tier = 2;
        else if (focusing && S.hlNodes.has(n.id)) tier = 3;
        else return;
        candidates.push({ entry: entry, tier: tier, matched: matched });
      });
      candidates.sort(function (a, b) {
        return a.tier - b.tier || (deg[b.entry.node.id] || 0) - (deg[a.entry.node.id] || 0) ||
          (a.entry.node.id < b.entry.node.id ? -1 : 1);
      });
      var placed = [];
      candidates.forEach(function (c) {
        var main = c.tier === 0, size = main ? 12 : 10.5;
        var spots = main ? ['right', 'above', 'below'] : focusing ? ['above', 'below'] : ['below', 'above'];
        var box = null;
        for (var i = 0; i < spots.length && !box; i++) {
          var trial = labelBox(c.entry, spots[i], size, main);
          if (!placed.some(function (other) { return boxesOverlap(trial, other); })) box = trial;
        }
        // 고른 글의 라벨은 자리가 없어도 첫 자리에 띄운다.
        if (!box && main) box = labelBox(c.entry, spots[0], size, true);
        if (!box) return;
        placed.push(box);
        var label = c.entry.label, p = linearGeometry.positions[c.entry.node.id];
        var x = p.x + box.x, y = p.y + box.y;
        label.style.display = '';
        label.style.fontSize = size + 'px';
        label.style.fontWeight = main ? '600' : '400';
        label.setAttribute('x', x);
        label.setAttribute('y', y);
        if (box.angle) label.setAttribute('transform', 'rotate(' + box.angle + ' ' + x + ' ' + y + ')');
        else label.removeAttribute('transform');
        label.setAttribute('fill', 'rgba(' + (main ? cfg.accentLight : cfg.labelHi) + ',0.98)');
      });
    }
    function updateLinearStyles() {
      if (!linearGeometry) return;
      var quiet = !activeFocus();
      linearLinkEls.forEach(function (entry) {
        var link = entry.link, key = lid(link), e = endpoints(link), path = entry.path;
        // 켜진 선은 모두 같은 굵기·진하기다. 레인 위 선과 합류선을 달리 칠하면 같은 길이
        // 중간에 끊겨 보인다.
        if (S.hlLinks.has(key) || S.hlSoftLinks.has(key)) {
          path.style.display = '';
          path.setAttribute('stroke', linkColor(link));
          path.setAttribute('stroke-width', S.hlLinks.has(key) ? '1.5' : '1.1');
          return;
        }
        // 평상시에 보이는 선은 첫 부모 선뿐이다. 나머지는 고르거나 짚을 때만 나온다.
        if (!entry.spine) { path.style.display = 'none'; return; }
        path.style.display = '';
        var on = quiet && passesFilter(byId[e[0]]) && passesFilter(byId[e[1]]);
        path.setAttribute('stroke', on ? tint(byId[e[1]], 0.5) : 'rgba(' + cfg.link + ',0.06)');
        path.setAttribute('stroke-width', '1.3');
      });
      // 약한 관계부터 DOM 앞쪽에 둔다. 강조된 선은 맨 위층이다.
      linearLinkEls.slice().sort(function (a, b) {
        return linearLinkPaintOrder(a.link, S.hlLinks.has(lid(a.link))) -
            linearLinkPaintOrder(b.link, S.hlLinks.has(lid(b.link))) || a.order - b.order;
      }).forEach(function (entry) { entry.path.parentNode.appendChild(entry.path); });
      linearNodeEls.forEach(function (entry) {
        var node = entry.node, state = nodeState(node);
        var isSelected = S.selected && S.selected.id === node.id;
        var opacity = state === 'off' ? '0.16' : state === 'idle' ? '0.45' : '1';
        entry.dot.setAttribute('r', isSelected ? 5.5 : radius(node));
        entry.dot.setAttribute('fill', isSelected ? 'rgb(' + cfg.accentLight + ')'
          : S.hlNodes.has(node.id) ? 'rgb(' + cfg.accent + ')' : node.__c);
        entry.dot.setAttribute('fill-opacity', opacity);
        entry.dot.setAttribute('stroke-opacity', opacity);
      });
      placeLinearLabels();
    }
    function renderLinear() {
      var geo = linearGeometry;
      linearSvg.innerHTML = '';
      linearNodeEls = []; linearLinkEls = [];
      linearSvg.setAttribute('width', Math.ceil(geo.width));
      linearSvg.setAttribute('height', Math.ceil(geo.height));
      linearSvg.setAttribute('viewBox', '0 0 ' + geo.width + ' ' + geo.height);
      linearSvg.style.width = Math.ceil(geo.width) + 'px';
      linearSvg.style.height = Math.ceil(geo.height) + 'px';

      // 방향은 왼쪽→오른쪽 읽는 순서가 말해 주므로 화살촉은 두지 않는다.
      var linksGroup = svgElement('g', { class: 'gc-linear__links' });
      data.links.forEach(function (link, index) {
        var e = endpoints(link);
        var path = svgElement('path', {
          d: linkPath(link), fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round'
        });
        if (link.relation === 'weak') path.setAttribute('stroke-dasharray', '2 5');
        else if (link.relation === 'forward') path.setAttribute('stroke-dasharray', '9 5');
        linksGroup.appendChild(path);
        linearLinkEls.push({ link: link, path: path, order: index, spine: geo.firstParent[e[1]] === e[0] });
      });
      linearSvg.appendChild(linksGroup);

      var nodesGroup = svgElement('g', { class: 'gc-linear__nodes' });
      // 라벨은 점들 위의 따로 된 층이다. 점 묶음 안에 두면 뒤에 그려지는 점이 라벨을 가린다.
      var labelsGroup = svgElement('g', { class: 'gc-linear__labels', 'aria-hidden': 'true' });
      // 누를 자리는 이웃 레인의 점과 겹치지 않을 만큼만.
      var hitRadius = Math.max(6, Math.min(11, geo.laneGap * 0.55));
      data.nodes.forEach(function (node) {
        var p = geo.positions[node.id];
        var group = svgElement('g', {
          class: 'gc-linear__node', transform: 'translate(' + p.x + ' ' + p.y + ')',
          tabindex: '0', role: 'button', 'aria-label': node.title
        });
        var hit = svgElement('circle', { r: hitRadius, fill: 'transparent' });
        var dot = svgElement('circle', { r: radius(node), stroke: 'rgb(15,16,20)', 'stroke-width': '1.4' });
        var label = svgElement('text', { x: p.x, y: p.y });
        label.textContent = node.title;
        labelsGroup.appendChild(label);
        var title = svgElement('title'); title.textContent = node.title; group.appendChild(title);
        group.appendChild(hit); group.appendChild(dot);
        group.addEventListener('mouseenter', function () {
          S.hovered = node; refocus(); card.notifyHover(node.id);
        });
        group.addEventListener('mouseleave', function () {
          if (S.hovered && S.hovered.id === node.id) S.hovered = null;
          refocus(); card.notifyHover(null);
        });
        group.addEventListener('click', function (event) { event.stopPropagation(); selectNode(node); });
        group.addEventListener('keydown', function (event) {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault(); event.stopPropagation(); selectNode(node);
          }
        });
        nodesGroup.appendChild(group);
        linearNodeEls.push({ node: node, dot: dot, label: label, width: 0 });
      });
      linearSvg.appendChild(nodesGroup);
      linearSvg.appendChild(labelsGroup);
      // 라벨 폭은 그릴 때 한 번 잰다. 글꼴이 아직 안 왔으면 0 이 나오니 글자 수로 어림한다.
      linearNodeEls.forEach(function (entry) {
        var measured = 0;
        try { measured = entry.label.getComputedTextLength(); } catch (e) { /* 렌더 전 */ }
        entry.width = measured || entry.node.title.length * 9.5;
      });
      updateLinearStyles();
    }

    function applyLinearGeometry() {
      var viewportWidth = canvasViewport.clientWidth;
      var viewportHeight = canvasViewport.clientHeight;
      if (!viewportWidth || !viewportHeight) return;
      linearGeometry = linearPositions(data, viewportWidth, viewportHeight);
      renderLinear();
    }

    function openWormhole() {
      card.openEgg('WormholeView', 'wormhole.js', function () {
        var trunk = data.nodes.find(function (n) { return linearGeometry.lane[n.id] === 0; });
        window.clearTimeout(push.timer); push.sum = 0;
        linearSvg.style.transition = 'none'; linearSvg.style.transform = linearSvg.style.willChange = '';
        return {
          positions: linearGeometry.positions, trunkY: linearGeometry.positions[trunk.id].y, laneGap: linearGeometry.laneGap,
          curves: linearLinkEls.filter(function (entry) { return entry.spine; }).map(function (entry) {
            return { id: lid(entry.link), color: byId[endpoints(entry.link)[1]].__c, points: tracePath(entry.path) };
          }),
          scroll: { x: canvasViewport.scrollLeft, y: canvasViewport.scrollTop },
          onClose: function (x) {
            card.leaveEgg();
            canvasViewport.scrollLeft = x - canvasViewport.clientWidth / 2;
            return { x: canvasViewport.scrollLeft, y: canvasViewport.scrollTop };
          }
        };
      }, function () { stretch(0); });
    }
    // 화면의 선을 따라 점을 찍는다. 휘는 곳은 촘촘히, 곧은 곳은 40px 마다 남긴다.
    function tracePath(path) {
      var total = path.getTotalLength(), parts = Math.max(1, Math.ceil(total / 4)), points = [], kept = null;
      for (var i = 0; i <= parts; i++) {
        var p = path.getPointAtLength(total * i / parts);
        if (kept && i < parts && Math.abs(p.y - kept[1]) < 0.05 && Math.abs(p.x - kept[0]) < 40) continue;
        kept = [p.x, p.y]; points.push(kept);
      }
      return points;
    }

    /* 선형 보기의 왼쪽 끝에서 더 밀기. 끝까지 던진 스크롤의 관성과 가르기 위해, 끝에 닿아 REST 만큼
       멎은 뒤 새로 시작한 밀기만 센다. 느린 기기에서는 이어서 미는 중에도 입력 간격이 벌어지므로
       시작한 밀기는 HOLD 까지 잇는다. */
    var PUSH = 420, REST = 260, HOLD = 700, push = { at: 0, sum: 0, armed: false, timer: 0 }, touch = null;
    function atStart() { return S.layoutMode === 'linear' && !S.eggBusy && canvasViewport.scrollLeft <= 1; }
    function stretch(amount) {
      linearSvg.style.transition = amount ? 'none' : 'transform 260ms cubic-bezier(.22,.61,.36,1)';
      linearSvg.style.willChange = amount ? 'transform' : '';
      linearSvg.style.transform = amount ? 'translateX(' + amount * 0.12 + 'px)' : '';
    }
    function letGo() { if (push.sum) { push.sum = 0; stretch(0); } }
    function pushStart(amount, now) {              // amount: 왼쪽으로 민 거리
      var idle = now - push.at;
      push.at = now;
      if (!atStart() || amount <= 0) { push.armed = false; letGo(); return; }
      if (idle > HOLD || (idle > REST && !push.armed)) { push.armed = true; push.sum = 0; }
      if (!push.armed) return;
      push.sum += amount;
      stretch(push.sum);
      window.clearTimeout(push.timer);
      push.timer = window.setTimeout(letGo, HOLD);
      if (push.sum > PUSH) { push.armed = false; openWormhole(); }
    }
    if (cfg.layoutToggle) {
      canvasViewport.addEventListener('wheel', function (e) {
        var dx = e.shiftKey && !e.deltaX ? e.deltaY : e.deltaX;
        if (S.layoutMode !== 'linear' || (Math.abs(dx) <= Math.abs(e.deltaY) && !e.shiftKey)) return;
        // 왼쪽 끝에서 더 밀면 Chromium 이 뒤로 가기로 받는다. overscroll-behavior 로는 막히지 않는다.
        if (dx < 0 && canvasViewport.scrollLeft <= 1 && e.cancelable) e.preventDefault();
        pushStart(-dx, e.timeStamp);
      }, { passive: false });
      canvasViewport.addEventListener('touchstart', function (e) {
        touch = atStart() && e.touches.length === 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null;
      }, { passive: true });
      canvasViewport.addEventListener('touchmove', function (e) {
        if (!touch || !atStart()) return;
        var pull = e.touches[0].clientX - touch.x;
        // 안쪽으로 끌거나 세로로 움직이면 평소 스크롤에 맡긴다.
        if (pull <= 0 || Math.abs(e.touches[0].clientY - touch.y) > pull) return;
        if (e.cancelable) e.preventDefault();      // 브라우저가 스크롤로 가져가면 touchcancel 로 끊긴다
        stretch(pull * 2.5);
        if (pull > 130) { touch = null; openWormhole(); }
      }, { passive: false });
      ['touchend', 'touchcancel'].forEach(function (type) {
        canvasViewport.addEventListener(type, function () { if (touch) { touch = null; stretch(0); } }, { passive: true });
      });
    }

    return {
      focus: focusLinear,
      redraw: updateLinearStyles,
      resize: applyLinearGeometry,
      // 고른 글을 가로 가운데로. 고른 글이 없으면 맨 왼쪽(읽기 시작점)으로 간다.
      center: function (node) {
        if (!linearGeometry || !node) {
          canvasViewport.scrollTo({ left: 0, behavior: 'smooth' });
          return;
        }
        var x = linearGeometry.positions[node.id].x - canvasViewport.clientWidth / 2;
        var max = Math.max(0, linearGeometry.width - canvasViewport.clientWidth);
        canvasViewport.scrollTo({ left: Math.max(0, Math.min(max, x)), behavior: 'smooth' });
      },
      fit: function () { card.centerActive(); },
      reset: function () {},
      ready: function () { return !!linearGeometry; },
      leave: function () { linearGeometry = null; },
      enter: function () {},
      // 무대가 선형 크기로 바뀐 뒤에 배치를 잰다.
      shown: function () { applyLinearGeometry(); card.centerActive(); }
    };
  }

  window.GraphLinear = { create: create };
})();
