/* Local_graph_model.js — 로컬 의존성 그래프(Local_graph.js)의 계산부. DOM 을 만지지 않는다.
 *
 * localModel(data, self) 는 현재 글 둘레의 부분그래프와 그 열·레인·평상시 선을 정하고,
 * trace(d, visit) 는 선 경로를 따라 지나는 점을 짚는다. 열·첫 부모·레인의 문법은
 * Linear_layout.js 가 정하므로 그것이 먼저 불려 있어야 한다. window.LocalGraphModel 로 내보낸다.
 */
(function () {
  'use strict';

  // linkPath 가 만든 d(M·L·C 만 쓴다)를 따라 6px 안팎 간격으로 지나는 점을 짚는다.
  function trace(d, visit) {
    var at = null;
    (d.match(/[MLC][^MLC]*/g) || []).forEach(function (part) {
      var n = part.slice(1).trim().split(/[\s,]+/).map(Number);
      if (part[0] === 'M') { at = { x: n[0], y: n[1] }; visit(at.x, at.y); return; }
      var end = part[0] === 'L' ? { x: n[0], y: n[1] } : { x: n[4], y: n[5] };
      var c1 = part[0] === 'L' ? at : { x: n[0], y: n[1] }, c2 = part[0] === 'L' ? end : { x: n[2], y: n[3] };
      var reach = Math.hypot(c1.x - at.x, c1.y - at.y) + Math.hypot(c2.x - c1.x, c2.y - c1.y) + Math.hypot(end.x - c2.x, end.y - c2.y);
      for (var i = 1, steps = Math.max(2, Math.ceil(reach / 6)); i <= steps; i++) {
        var s = i / steps, u = 1 - s;
        visit(u * u * u * at.x + 3 * u * u * s * c1.x + 3 * u * s * s * c2.x + s * s * s * end.x,
          u * u * u * at.y + 3 * u * u * s * c1.y + 3 * u * s * s * c2.y + s * s * s * end.y);
      }
      at = end;
    });
  }

  /* 현재 글 둘레의 부분그래프와 그 열·레인. 첫 부모는 부분그래프에 그리는 required 선의 출발
     글 가운데서 고르고, 깊이와 연결 수는 전역 그래프의 값을 쓴다. */
  function localModel(data, self) {
    var L = window.LinearLayout;
    var byId = {};
    data.nodes.forEach(function (n) { byId[n.id] = n; });
    if (!byId[self]) return null;
    var reqIn = {}, reqOut = {};
    data.links.forEach(function (l) {
      if (l.relation !== 'required') return;
      var e = L.endpoints(l);
      (reqOut[e[0]] = reqOut[e[0]] || []).push(e[1]);
      (reqIn[e[1]] = reqIn[e[1]] || []).push(e[0]);
    });
    // 현재 글에서 몇 단계 떨어졌는가. 선수 쪽과 후속 쪽을 따로 센다.
    var hops = {};
    function walk(adj) {
      var found = new Set(), frontier = [self];
      for (var hop = 1; hop <= 2; hop++) {
        var next = [];
        frontier.forEach(function (id) {
          (adj[id] || []).forEach(function (x) {
            if (x !== self && !found.has(x)) { found.add(x); hops[x] = hops[x] || hop; next.push(x); }
          });
        });
        frontier = next;
      }
      return found;
    }
    var up = walk(reqIn), down = walk(reqOut);
    // 모든 관계의 선은 앞에 읽을 글에서 뒤에 읽을 글로 간다. 현재 글로 들어오는 weak·forward 의
    // 출발 글은 선수 쪽, 현재 글에서 나가는 쪽의 도착 글은 후속 쪽이다.
    data.links.forEach(function (l) {
      if (l.relation === 'required') return;
      var e = L.endpoints(l);
      if (e[1] === self && !down.has(e[0])) { up.add(e[0]); hops[e[0]] = 1; }
      else if (e[0] === self && !up.has(e[1])) { down.add(e[1]); hops[e[1]] = 1; }
    });
    down.forEach(function (id) { if (up.has(id)) down.delete(id); });
    var keep = new Set([self]);
    up.forEach(function (id) { keep.add(id); });
    down.forEach(function (id) { keep.add(id); });
    if (keep.size < 2) return null;
    /* 선. 고른 글들 사이의 선 가운데, 고른 글들만 거치는 다른 required 사슬이 이미 잇고 있는
       required 선은 뺀다(Linear_layout.js 의 redundantRequired) — A→B→C 가 다 보이면 A→C 는
       그리지 않는다. 고른 글은 줄이지 않는다. 사슬이 이 부분그래프 밖의 글을 거치면 직접 선을
       남기므로, 선이 빠진 글은 늘 남은 선으로 이어져 있다. */
    var links = data.links.filter(function (l) {
      var e = L.endpoints(l);
      return keep.has(e[0]) && keep.has(e[1]);
    });
    var skipped = L.redundantRequired({
      nodes: data.nodes.filter(function (n) { return keep.has(n.id); }), links: links
    });
    links = links.filter(function (l) { return !skipped.has(L.lid(l)); });

    /* 열: 현재 글이 0 이다. 선수 글은 현재 글까지 가는 가장 긴 사슬만큼 왼쪽에, 후속 글은
       현재 글에서 오는 가장 긴 사슬만큼 오른쪽에 둔다. 사슬은 전역 읽는 순서를 따라가는 선만
       잇는다. 같은 열에 묶인 순환 안에서는 현재 글에서 먼 글을 앞으로 친다. 사이드바가 좁아서
       전역 열을 그대로 쓰면 열이 수십 개로 벌어진다. */
    var global = L.readingColumns(data);
    var ranks = L.readingParents(data, global.column);
    var layer = {};
    layer[self] = 0;
    function settle(side, outward) {
      var ids = Array.from(side).sort(function (a, b) {
        return global.column[a] - global.column[b] ||
          (outward ? hops[b] - hops[a] : hops[a] - hops[b]) || (a < b ? -1 : a > b ? 1 : 0);
      });
      var at = {};
      ids.forEach(function (id, i) { at[id] = i; });
      if (outward) ids.reverse();
      ids.forEach(function (id) {
        var best = null;
        links.forEach(function (l) {
          var e = L.endpoints(l), other = outward ? e[1] : e[0];
          if ((outward ? e[0] : e[1]) !== id) return;
          if (other !== self && !(side.has(other) && (outward ? at[other] > at[id] : at[other] < at[id]))) return;
          var x = layer[other] + (outward ? -1 : 1);
          if (best === null || (outward ? x < best : x > best)) best = x;
        });
        layer[id] = best === null ? (outward ? -1 : 1) : best;
      });
    }
    settle(up, true);
    settle(down, false);
    var ids = Array.from(keep);
    var used = Array.from(new Set(ids.map(function (id) { return layer[id]; })))
      .sort(function (a, b) { return a - b; });
    var column = {};
    ids.forEach(function (id) { column[id] = used.indexOf(layer[id]); });
    var order = L.columnOrder(ids, column);
    var parents = {};
    order.forEach(function (id) { parents[id] = []; });
    links.forEach(function (l) {
      var e = L.endpoints(l);
      if (l.relation === 'required' && global.column[e[0]] < global.column[e[1]] &&
          column[e[0]] < column[e[1]]) parents[e[1]].push(e[0]);
    });
    var lanes = L.lanes(order, parents, ranks.depth, ranks.degree, column, self);
    var firstParent = lanes.firstParent, lane = lanes.lane;

    /* 평상시에 그리는 선: 첫 부모 선, 현재 글에 닿는 선 전부, 그리고 이 둘만으로는 현재 글
       쪽으로 이어지는 선이 없는 글마다 다리 하나 — 선수 글이면 오른쪽의 선수 글(또는 현재 글)로
       가는 선, 후속 글이면 왼쪽의 후속 글(또는 현재 글)에서 오는 선이다. required 를 먼저 고르고,
       그다음 가까운 열, 가까운 레인 순이다. 그래서 어느 점에서든 그려진 선만 따라 현재 글까지
       간다. 현재 글과 서로 요구하는 순환의 되돌아가는 선은 왼쪽으로 가므로 짚을 때만 보인다. */
    var drawn = new Set();
    links.forEach(function (l) {
      var e = L.endpoints(l);
      if (column[e[1]] <= column[e[0]]) return;
      if (e[0] === self || e[1] === self || firstParent[e[1]] === e[0]) drawn.add(L.lid(l));
    });
    function bridge(id, side, outward) {
      function far(l) { var e = L.endpoints(l); return outward ? e[1] : e[0]; }
      var candidates = links.filter(function (l) {
        var e = L.endpoints(l), x = far(l);
        if ((outward ? e[0] : e[1]) !== id || x !== self && !side.has(x)) return false;
        return outward ? column[x] > column[id] : column[x] < column[id];
      });
      if (!candidates.length || candidates.some(function (l) { return drawn.has(L.lid(l)); })) return;
      function rank(l) {
        var x = far(l);
        return [l.relation === 'required' ? 0 : 1, Math.abs(column[x] - column[id]), Math.abs(lane[x] - lane[id])];
      }
      candidates.sort(function (a, b) {
        var ra = rank(a), rb = rank(b);
        return ra[0] - rb[0] || ra[1] - rb[1] || ra[2] - rb[2] || L.lid(a).localeCompare(L.lid(b));
      });
      drawn.add(L.lid(candidates[0]));
    }
    up.forEach(function (id) { bridge(id, up, true); });
    down.forEach(function (id) { bridge(id, down, false); });

    return {
      self: self, byId: byId, order: order, links: links, drawn: drawn,
      column: column, columns: used.length, lane: lane, firstParent: firstParent,
      degree: ranks.degree
    };
  }

  window.LocalGraphModel = { localModel: localModel, trace: trace };
})();
