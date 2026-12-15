/* Graph_force.js — 의존성 그래프 카드(Graph_card.js)의 힘 기반 보기: force-graph 캔버스에 점·선·
 * 화살촉·라벨을 그리고, 고른 글로 화면을 옮기고, 전체를 작게 축소하면 은하 이스터에그를 연다.
 * 상태와 고르기는 카드의 것(card.S 와 card 의 함수)을 쓴다. 돌려주는 꼴은 Graph_card.js 머리.
 * force-graph 와 Linear_layout.js(선의 양 끝 id) 가 먼저 불려 있어야 한다. window.GraphForce 로 내보낸다.
 */
(function () {
  'use strict';

  var endpoints = window.LinearLayout.endpoints, lid = window.LinearLayout.lid;
  // 모든 노드를 (0,0)으로 당기는 선형 중심 중력 d3 force.
  function radial(strength) {
    var nodes;
    function force(alpha) {
      if (!nodes) return;
      for (var i = 0; i < nodes.length; i++) {
        var n = nodes[i];
        n.vx += -(n.x || 0) * strength * alpha;
        n.vy += -(n.y || 0) * strength * alpha;
      }
    }
    force.initialize = function (_) { nodes = _; };
    return force;
  }

  function create(card) {
    var S = card.S, data = card.data, cfg = card.cfg;
    var outAdj = card.outAdj, inAdj = card.inAdj, canvasViewport = card.viewport;
    var radius = card.radius, nodeState = card.nodeState, activeFocus = card.activeFocus;
    var linkColor = card.linkColor, refocus = card.refocus;
    var selectNode = card.selectNode, clearSelection = card.clearSelection;

    function focusForce(node) {
      S.hlNodes = new Set(); S.hlLinks = new Set();
      S.hlSoftNodes = new Set(); S.hlSoftLinks = new Set();
      if (!node) return;
      S.hlNodes.add(node.id);
      (outAdj[node.id] || new Set()).forEach(function (x) { S.hlNodes.add(x); });
      (inAdj[node.id] || new Set()).forEach(function (x) { S.hlNodes.add(x); });
      data.links.forEach(function (l) {
        var e = endpoints(l);
        if (e[0] === node.id || e[1] === node.id) S.hlLinks.add(lid(l));
      });
    }
    /* force-graph 는 자기가 아는 prop 이 바뀌었을 때와 시뮬레이션이 도는 동안만
       다시 그린다. 강조·필터·검색은 그 바깥의 상태라 알려 줄 방법이 필요한데, 이
       빌드에는 refresh() 가 없다. 같은 배율로 zoom 을 다시 설정하면 화면상 무동작인
       채로 needsRedraw 가 선다. 이게 없으면 골라도 그림이 안 바뀐다. */
    var repaintQueued = false;
    function repaint() {
      if (!graph || repaintQueued) return;
      // 시뮬레이션이 도는 동안은 어차피 매 프레임 다시 그린다.
      if (graph.isEngineRunning && graph.isEngineRunning()) return;
      repaintQueued = true;
      window.requestAnimationFrame(function () {
        repaintQueued = false;
        try { graph.zoom(graph.zoom()); } catch (e) { /* 아직 붙기 전 */ }
      });
    }
    var canvasWrap = document.createElement('div');
    canvasWrap.className = 'gc-canvas';
    canvasViewport.appendChild(canvasWrap);

    /* 힘 기반 보기의 점과 라벨은 선형 보기와 같은 문법이다. 고른 글은 밝은 brass 로 조금
       크게, 함께 켜진 글은 brass, 나머지는 제 색이고, 흐린 상태는 색은 두고 투명도만 낮춘다.
       점마다 어두운 테를 둘러 밑을 지나는 선과 갈라 준다. */
    function draw(node, ctx, scale) {
      var st = nodeState(node);
      var sel = S.selected && S.selected.id === node.id;
      var r = sel ? Math.max(radius(node) + 1.5, radius(node) * 1.3) : radius(node);
      ctx.save();
      ctx.globalAlpha = st === 'off' ? 0.16 : st === 'idle' ? 0.45 : 1;
      ctx.fillStyle = sel ? 'rgb(' + cfg.accentLight + ')'
        : S.hlNodes.has(node.id) ? 'rgb(' + cfg.accent + ')' : node.__c;
      ctx.beginPath(); ctx.arc(node.x, node.y, r, 0, 6.2832); ctx.fill();
      // 멀리서 보면 테가 점을 덮지 않게 반지름에 비례해 줄인다.
      ctx.lineWidth = Math.min(1.4 / scale, r * 0.4);
      ctx.strokeStyle = 'rgb(15,16,20)';
      ctx.stroke();
      ctx.restore();

      var focus = activeFocus();
      var main = focus && focus.id === node.id ||
        !!(S.selected && S.pairWith) && (S.selected.id === node.id || S.pairWith.id === node.id);
      var focused = S.hlNodes.size > 0 && S.hlNodes.has(node.id);
      var matched = S.query && node.title.toLowerCase().indexOf(S.query) >= 0;
      // 라벨은 고르거나 짚은 글과 그 이웃, 검색어에 맞는 글에만 띄운다.
      if (st !== 'off' && (main || focused || matched)) {
        var fs = Math.max(3.5, (main ? 12 : 10.5) / scale);
        var x = node.x, y = node.y + r + 2.5 / scale;
        ctx.font = (main ? '600 ' : '') + fs + 'px ' + cfg.font;
        ctx.textAlign = 'center'; ctx.textBaseline = 'top';
        ctx.lineJoin = 'round';
        ctx.lineWidth = 3 / scale;
        ctx.strokeStyle = 'rgba(15,16,20,0.9)';
        ctx.strokeText(node.title, x, y);
        ctx.fillStyle = 'rgba(' + (main ? cfg.accentLight : cfg.labelHi) + ',0.98)';
        ctx.fillText(node.title, x, y);
      }
    }
    function pointerArea(node, color, ctx) {
      ctx.fillStyle = color;
      ctx.beginPath(); ctx.arc(node.x, node.y, Math.max(11, radius(node)), 0, 6.2832); ctx.fill();
    }
    // 화살촉은 링크와 같은 색·같은 투명도로 칠한다. 불투명하게 칠하면 면적이
    // 있는 만큼 뒤를 지나는 밝은 링크를 잘라 먹는다. weak 만 면적 때문에 점선보다
    // 도드라지므로 알파를 더 눌러 두고, 포커스된 링크는 brass 강조색을 그대로 쓴다.
    // 링크 색은 몇 가지 안 되는 문자열을 돌려쓰므로, 흐린 짝을 색마다 한 번만
    // 만들어 둔다. 정규식을 프레임마다 링크 수만큼 돌릴 이유가 없다.
    var fadedArrow = {};
    function arrowColor(l) {
      var color = linkColor(l);
      if (!data.classified || l.relation !== 'weak' || S.hlLinks.has(lid(l))) return color;
      if (fadedArrow[color] !== undefined) return fadedArrow[color];
      var rgba = color.match(/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)(?:\s*,\s*([\d.]+))?\s*\)$/);
      var faded = color;
      if (rgba) {
        var alpha = (rgba[4] === undefined ? 1 : Number(rgba[4])) * 0.55;
        faded = 'rgba(' + rgba[1] + ',' + rgba[2] + ',' + rgba[3] + ',' + alpha + ')';
      }
      fadedArrow[color] = faded;
      return faded;
    }
    function linkDash(l) {
      if (l.relation === 'weak') return [2, 5];
      if (l.relation === 'forward') return [9, 5];
      return [];
    }
    function linkCurve(l) { return l.__curve || 0; }
    /* 화살촉은 링크마다 path 연산이라 제일 먼저 비싸진다. 멀리서 본 그림에서는
       수백 개가 겹쳐 방향이 읽히지도 않으므로, 방향을 실제로 읽을 수 있는 배율
       위에서만 그린다. 강조된 링크는 배율과 무관하게 그린다 — 그건 지금 따라가는
       선이다. */
    var ARROW_ZOOM = 1.1;
    var zoomLevel = 1;
    function arrowLength(l) {
      if (S.hlLinks.has(lid(l))) return 15;
      return zoomLevel >= ARROW_ZOOM ? 15 : 0;
    }


    var GALAXY_AT = 0.4;                           // 전체가 꼭 맞는 배율의 몇 배까지 줄이면 여는지
    var graph = ForceGraph()(canvasWrap)
      .backgroundColor('rgba(0,0,0,0)')
      .autoPauseRedraw(true)
      .nodeId('id')
      .nodeRelSize(5)
      .nodeVal(function (n) { return Math.pow(radius(n) / 5, 2); })
      .nodeColor(function () { return 'rgba(0,0,0,0)'; })
      .nodeCanvasObjectMode(function () { return 'replace'; })
      .nodeCanvasObject(draw)
      .nodePointerAreaPaint(pointerArea)
      .linkColor(linkColor)
      .linkWidth(function (l) {
        if (S.hlLinks.has(lid(l))) return 1.5;
        if (S.hlSoftLinks.has(lid(l))) return 1.1;
        if (l.relation === 'required') return 1.2;
        if (l.relation === 'weak') return 0.85;
        return 1;
      })
      .linkDirectionalArrowLength(arrowLength)
      .linkDirectionalArrowRelPos(0.45)
      .linkDirectionalArrowColor(arrowColor)
      .linkCurvature(linkCurve)
      .onNodeHover(function (n) {
        S.hovered = n; refocus(); canvasWrap.style.cursor = n ? 'pointer' : '';
        card.notifyHover(n ? n.id : null);
      })
      .onNodeClick(selectNode)
      .onBackgroundClick(clearSelection)
      .onZoom(function (t) {
        zoomLevel = t.k;
        if (cfg.layoutToggle && S.layoutMode === 'force' && fitted && t.k < fitZoom() * GALAXY_AT) openGalaxy();
      })
      .graphData(data);

    // 기존 graph 페이지는 force-graph의 기본 실선을 그대로 사용한다.
    if (data.classified && graph.linkLineDash) graph.linkLineDash(linkDash);

    graph.d3VelocityDecay(0.34);
    graph.cooldownTicks(220);
    if (graph.d3Force('charge')) graph.d3Force('charge').strength(-260);
    if (graph.d3Force('link')) graph.d3Force('link').distance(34);
    graph.d3Force('gravity', radial(0.18));
    if (graph.d3ReheatSimulation) graph.d3ReheatSimulation();

    var fitted = false;
    graph.onEngineStop(function () {
      if (!fitted && S.layoutMode === 'force') { graph.zoomToFit(0, 30); fitted = true; }
    });

    function sizeForce() {
      var w = canvasViewport.clientWidth, h = canvasViewport.clientHeight;
      if (!w || !h) return;
      canvasWrap.style.width = '100%'; canvasWrap.style.height = '100%';
      graph.width(w).height(h);
    }
    function fitForceSelection(ms) {
      if (!S.selected) {
        graph.zoomToFit(ms, 30);
        return;
      }
      var visibleIds = new Set([S.selected.id]);
      (outAdj[S.selected.id] || new Set()).forEach(function (id) { visibleIds.add(id); });
      (inAdj[S.selected.id] || new Set()).forEach(function (id) { visibleIds.add(id); });
      var bbox = graph.getGraphBbox(function (node) { return visibleIds.has(node.id); });
      if (!bbox) return;
      var padding = 44;
      var width = Math.max(1, bbox.x[1] - bbox.x[0]);
      var height = Math.max(1, bbox.y[1] - bbox.y[0]);
      var zoom = Math.min(
        8,
        Math.max(1, (canvasViewport.clientWidth - padding * 2) / width),
        Math.max(1, (canvasViewport.clientHeight - padding * 2) / height)
      );
      graph.centerAt((bbox.x[0] + bbox.x[1]) / 2, (bbox.y[0] + bbox.y[1]) / 2, ms);
      graph.zoom(zoom, ms);
    }

    // zoomToFit(_, 30) 이 고르는 배율. 무대 크기와 배치에 따라 바뀌므로 그때그때 잰다.
    function fitZoom() {
      var box = graph.getGraphBbox();
      if (!box) return 0;
      return Math.min((canvasViewport.clientWidth - 60) / Math.max(1, box.x[1] - box.x[0]),
        (canvasViewport.clientHeight - 60) / Math.max(1, box.y[1] - box.y[0]));
    }
    function forceView() { var c = graph.centerAt(); return { x: c.x, y: c.y, k: graph.zoom() }; }
    function openGalaxy() {
      card.openEgg('GalaxyView', 'galaxy.js', function () {
        return {
          links: data.links, view: forceView(),
          onClose: function () { card.leaveEgg(); fitForceSelection(0); return forceView(); }
        };
      });
    }

    return {
      graph: graph,
      focus: focusForce,
      redraw: repaint,
      resize: sizeForce,
      center: function (node) {
        if (node) graph.centerAt(node.x, node.y, 450);
        else graph.zoomToFit(450, 30);
      },
      fit: function () { fitForceSelection(450); },
      reset: function () { graph.zoomToFit(450, 30); },
      ready: function () { return true; },
      // 선형 보기로 가 있는 동안에는 캔버스가 끌기·확대를 받지 않는다.
      leave: function () {
        if (graph.enableNodeDrag) graph.enableNodeDrag(false);
        if (graph.enableZoomPanInteraction) graph.enableZoomPanInteraction(false);
      },
      enter: function () {
        if (graph.enableNodeDrag) graph.enableNodeDrag(true);
        if (graph.enableZoomPanInteraction) graph.enableZoomPanInteraction(true);
      },
      shown: function () {
        sizeForce();
        if (graph.d3ReheatSimulation) graph.d3ReheatSimulation();
        graph.zoomToFit(450, 30);
      }
    };
  }

  window.GraphForce = { create: create };
})();
