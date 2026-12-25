/* Graph_index.js — 의존성 그래프 페이지의 왼쪽 인덱스 패널(검색 · family 필터 · MOST CONNECTED ·
 * 카테고리 아코디언)과 고른 글 요약. 카드(Graph_card.js)의 API 로 그래프를 움직이고, 아이콘은
 * 카드와 같은 것(window.GraphCard.ICON)을 쓴다. window.GraphIndex 로 내보낸다.
 */
(function () {
  'use strict';

  var endpoints = window.LinearLayout.endpoints;
  var ICON = window.GraphCard.ICON;

  function prettify(slug) {
    return slug.split('_').map(function (w) { return w ? w[0].toUpperCase() + w.slice(1) : w; }).join(' ');
  }

  /* ---------- index panel ---------- */
  function buildIndex(panel, summary, data, deg, byId, families, card, lang) {
    var t = lang === 'ko'
      ? {
          index: '색인', posts: '개 글', search: '글 검색…', connected: '연결 많은 글',
          selected: '선택한 글', earliest: '가장 앞선 선수 글', opens: '이 글이 열어주는 글',
          selectHint: '그래프의 노드를 클릭하면 그 글의 선수 글과 이어지는 글을 여기에 고정해 볼 수 있습니다.',
          noPrereqs: 'required로 연결된 선수 글이 없습니다.',
          noOpens: '이 글을 선수로 삼는 글이 아직 없습니다.',
          countPre: '선수 ', countPost: '편',
          pathTitle: '두 글 사이의 경로',
          pathMeta: function (steps, posts) { return steps + '단계 · 글 ' + posts + '편'; },
          noPath: '두 글은 required 로 이어져 있지 않습니다.',
          outside: '경로 밖에서 오는 선수 글',
          outsideMeta: function (roots, total) {
            return '바깥 선수 ' + total + '편 · 따로 시작해야 하는 글 ' + roots + '편';
          },
          noOutside: '경로 위의 글만으로 닫혀 있습니다.',
          showPath: '경로 보기', openPost: '글로 이동', back: '← 선택한 글로',
          more: function (n) { return '더보기 +' + n; }
        }
      : {
          index: 'INDEX', posts: 'posts', search: 'Search posts…', connected: 'MOST CONNECTED',
          selected: 'SELECTED POST', earliest: 'EARLIEST PREREQUISITES', opens: 'UNLOCKED BY THIS',
          selectHint: 'Click a graph node to pin its prerequisites and what it leads to here.',
          noPrereqs: 'This post has no required prerequisites.',
          noOpens: 'No post lists this one as a prerequisite yet.',
          countPre: '', countPost: ' prerequisites',
          pathTitle: 'PATH BETWEEN THE TWO',
          pathMeta: function (steps, posts) { return steps + ' steps · ' + posts + ' posts'; },
          noPath: 'The two posts are not linked by required edges.',
          outside: 'PREREQUISITES OFF THE PATH',
          outsideMeta: function (roots, total) {
            return total + ' off-path prerequisites · ' + roots + ' to start separately';
          },
          noOutside: 'The path is closed under its own prerequisites.',
          showPath: 'Show path', openPost: 'Open post', back: '← Back to selected post',
          more: function (n) { return 'Show ' + n + ' more'; }
        };
    var famByKey = {}; families.forEach(function (f) { famByKey[f.key] = f; });
    var rowIndex = {}; // id -> [row els]
    var requiredParents = {}, requiredChildren = {};
    data.nodes.forEach(function (n) { requiredParents[n.id] = []; requiredChildren[n.id] = []; });
    data.links.forEach(function (link) {
      if (link.relation !== 'required') return;
      var e = endpoints(link);
      if (requiredParents[e[1]]) requiredParents[e[1]].push(e[0]);
      if (requiredChildren[e[0]]) requiredChildren[e[0]].push(e[1]);
    });

    // required 만 따라간 도달 집합 (자기 자신 제외).
    function closure(id, adj) {
      var seen = new Set(), todo = [id];
      while (todo.length) {
        var current = todo.pop();
        (adj[current] || []).forEach(function (next) {
          if (seen.has(next)) return;
          seen.add(next); todo.push(next);
        });
      }
      seen.delete(id);
      return seen;
    }
    function byWeightThenTitle(a, b) {
      return (Number(a.weight) || 0) - (Number(b.weight) || 0) ||
        a.title.localeCompare(b.title, lang);
    }

    function earliestPrerequisites(id) {
      var reachable = closure(id, requiredParents);
      var roots = Array.from(reachable).filter(function (candidate) {
        return !(requiredParents[candidate] || []).some(function (parent) {
          return reachable.has(parent);
        });
      });
      // required 관계에 순환이 있으면 뿌리가 안 남는다 — 그때는 가장 이른 층으로 대신한다.
      if (!roots.length && reachable.size) {
        var ancestors = Array.from(reachable);
        var minWeight = Math.min.apply(null, ancestors.map(function (candidate) {
          return Number(byId[candidate].weight) || 0;
        }));
        roots = ancestors.filter(function (candidate) {
          return (Number(byId[candidate].weight) || 0) === minWeight;
        });
      }
      return roots.map(function (root) { return byId[root]; }).filter(Boolean)
        .sort(function (a, b) { return a.title.localeCompare(b.title, lang); });
    }

    /* 선수 폐포의 규모와 분야 구성 한 줄 — "선수 9편 · 기초 5 · 대수 4".
       뿌리 목록만으로는 그 뒤에 몇 편이 더 있는지, 어느 분야인지가 안 보인다. */
    function prerequisiteMeta(reachable) {
      if (!reachable.size) return '';
      var byFamily = {};
      reachable.forEach(function (id) {
        var key = (byId[id] || {}).family;
        if (key) byFamily[key] = (byFamily[key] || 0) + 1;
      });
      var parts = Object.keys(byFamily).sort(function (a, b) {
        return byFamily[b] - byFamily[a] || a.localeCompare(b);
      }).map(function (key) {
        var fam = famByKey[key] || {};
        var label = (lang === 'ko' && fam.label_ko) ? fam.label_ko : (fam.label || key);
        return label + ' ' + byFamily[key];
      });
      return [t.countPre + reachable.size + t.countPost].concat(parts).join(' · ');
    }

    /* 경로 위 글들을 읽는 데 필요하지만 경로 밖에 있는 글. 전부 늘어놓으면 깊은
       구간에서 백 편이 넘으므로 그 바깥 가지들의 **뿌리만** 보인다 — 밖에서 따로
       시작해야 하는 자리다. 뿌리 = 바깥 집합 안에 선수 글이 없는 글. */
    function outsideRoots(pathIds) {
      var onPath = new Set(pathIds), outside = new Set();
      pathIds.forEach(function (id) {
        closure(id, requiredParents).forEach(function (x) {
          if (!onPath.has(x)) outside.add(x);
        });
      });
      var roots = Array.from(outside).filter(function (x) {
        return !(requiredParents[x] || []).some(function (parent) {
          return outside.has(parent);
        });
      });
      return {
        total: outside.size,
        roots: roots.map(function (x) { return byId[x]; })
          .filter(Boolean).sort(byWeightThenTitle)
      };
    }

    // 요약과 경로 두 렌더러가 같은 조각을 쓴다.
    function kicker(text) {
      var el = document.createElement('div');
      el.className = 'gs-kicker'; el.textContent = text;
      summary.appendChild(el);
    }
    function note(text, cls) {
      var el = document.createElement('p');
      el.className = cls; el.textContent = text;
      summary.appendChild(el);
    }
    /* pairFrom 이 있으면 항목 이름은 그 글과의 경로를 여는 버튼이 되고, 글로 가는
       링크는 옆의 링크 아이콘이 맡는다. */
    var LIST_MAX = 8;
    function postList(items, ordered, pairFrom) {
      var ul = document.createElement(ordered ? 'ol' : 'ul');
      ul.className = ordered ? 'gs-prereqs gs-path' : 'gs-prereqs';
      function item(n) {
        var li = document.createElement('li'); li.className = 'gs-prereq';
        if (pairFrom) {
          var pick = document.createElement('button');
          pick.type = 'button'; pick.className = 'gs-name';
          pick.textContent = n.title; pick.title = t.showPath;
          pick.addEventListener('click', function () { card.pair(pairFrom, n.id); });
          var go = document.createElement('a');
          go.className = 'gs-go'; go.href = n.url; go.innerHTML = ICON.link;
          go.title = t.openPost; go.setAttribute('aria-label', t.openPost + ': ' + n.title);
          li.appendChild(pick); li.appendChild(go);
        } else {
          var link = document.createElement('a');
          link.className = 'gs-name'; link.href = n.url; link.textContent = n.title;
          li.appendChild(link);
        }
        return li;
      }
      appendCapped(ul, items, item);
      summary.appendChild(ul);
    }
    // 항목이 여덟 개를 넘으면 일곱 개만 두고 여덟째 자리를 더보기가 차지한다.
    function appendCapped(container, items, render) {
      var shown = items.length > LIST_MAX ? items.slice(0, LIST_MAX - 1) : items;
      shown.forEach(function (x) { container.appendChild(render(x)); });
      if (shown.length === items.length) return;
      var moreItem = document.createElement('li'); moreItem.className = 'gs-more';
      var more = document.createElement('button');
      more.type = 'button'; more.textContent = t.more(items.length - shown.length);
      more.addEventListener('click', function () {
        container.removeChild(moreItem);
        items.slice(shown.length).forEach(function (x) { container.appendChild(render(x)); });
      });
      moreItem.appendChild(more); container.appendChild(moreItem);
    }
    // 단계 한 줄에 그 단계의 글을 모두 나란히 둔다. 같은 단계의 글끼리는 순서가 없다.
    function stepList(steps) {
      var ol = document.createElement('ol'); ol.className = 'gs-prereqs gs-path';
      appendCapped(ol, steps, function (ids) {
        var li = document.createElement('li'); li.className = 'gs-prereq gs-step';
        ids.map(function (x) { return byId[x]; }).filter(Boolean).sort(byWeightThenTitle)
          .forEach(function (n) {
            var link = document.createElement('a');
            link.className = 'gs-name'; link.href = n.url; link.textContent = n.title;
            li.appendChild(link);
          });
        return li;
      });
      summary.appendChild(ol);
    }

    /* 노드 두 개가 고른 상태일 때의 패널. 단일 선택 패널과는 별개다 — 묻는 게
       다르다. 여기서 묻는 건 "A 에서 B 까지 어떻게 가나"이고, 경로 계산은 카드가
       쥐고 있다(두 벌로 두면 강조된 선과 목록이 갈라진다). */
    function renderPath(aId, bId) {
      if (!summary) return;
      summary.innerHTML = '';
      var back = document.createElement('button');
      back.type = 'button'; back.className = 'gs-back'; back.textContent = t.back;
      back.addEventListener('click', function () { card.pair(aId, null); });
      summary.appendChild(back);
      var path = card.path ? card.path(aId, bId) : null;
      kicker(t.pathTitle);
      if (!path) {
        var ends = [byId[aId], byId[bId]].filter(Boolean);
        postList(ends);
        note(t.noPath, 'gs-empty');
        return;
      }
      note(t.pathMeta(path.steps.length, path.nodes.length), 'gs-meta');
      stepList(path.steps);

      kicker(t.outside);
      var off = outsideRoots(path.nodes);
      if (off.roots.length) {
        note(t.outsideMeta(off.roots.length, off.total), 'gs-meta');
        postList(off.roots);
      } else {
        note(t.noOutside, 'gs-empty');
      }
    }

    function renderSummary(id) {
      if (!summary) return;
      summary.innerHTML = '';
      var node = id ? byId[id] : null;
      if (!node) {
        var hint = document.createElement('p'); hint.className = 'gs-empty';
        hint.textContent = t.selectHint; summary.appendChild(hint); return;
      }
      kicker(t.selected);
      var title = document.createElement('a'); title.className = 'gs-title';
      title.href = node.url; title.textContent = node.title; summary.appendChild(title);

      kicker(t.earliest);
      var ancestors = closure(id, requiredParents);
      var roots = earliestPrerequisites(id);
      if (roots.length) {
        var meta = prerequisiteMeta(ancestors);
        if (meta) note(meta, 'gs-meta');
        postList(roots, false, id);
      } else {
        note(t.noPrereqs, 'gs-empty');
      }

      kicker(t.opens);
      var opens = Array.from(closure(id, requiredChildren))
        .map(function (x) { return byId[x]; }).filter(Boolean).sort(byWeightThenTitle);
      if (opens.length) postList(opens, false, id);
      else note(t.noOpens, 'gs-empty');
    }

    function reg(id, el) { (rowIndex[id] = rowIndex[id] || []).push(el); }
    function rowEl(n) {
      var row = document.createElement('div');
      row.className = 'gi-row'; row.dataset.id = n.id;
      row.innerHTML = '<i style="background:' + n.color + '"></i><span class="gi-title"></span><span class="gi-deg">' + (deg[n.id] || 0) + '</span>';
      row.querySelector('.gi-title').textContent = n.title;
      row.addEventListener('mouseenter', function () { card.focus(n.id); });
      row.addEventListener('mouseleave', function () { card.focus(null); });
      row.addEventListener('click', function () { card.select(n.id); });
      reg(n.id, row);
      return row;
    }

    // categories — 표시명과 순서는 _data/categories.yml (graph_data.rb 가 data.categories 로 준다)
    var catOrder = [], catNames = {};
    (data.categories || []).forEach(function (c) {
      catOrder.push(c.key);
      catNames[c.key] = (lang === 'ko' && c.label_ko) ? c.label_ko : c.label;
    });
    var cats = {};
    data.nodes.forEach(function (n) {
      (cats[n.category] || (cats[n.category] = { family: n.family, color: n.color, nodes: [] })).nodes.push(n);
    });
    Object.keys(cats).forEach(function (k) {
      cats[k].nodes.sort(function (a, b) { return (deg[b.id] || 0) - (deg[a.id] || 0); });
    });

    panel.innerHTML = '';
    var head = document.createElement('div'); head.className = 'gi-head';
    head.innerHTML = '<b>' + t.index + '</b><span class="gi-count">' + data.nodes.length + ' ' + t.posts + '</span>';
    panel.appendChild(head);

    var search = document.createElement('div'); search.className = 'gi-search';
    search.innerHTML = ICON.search + '<input type="text" spellcheck="false">';
    var input = search.querySelector('input'); input.placeholder = t.search;
    panel.appendChild(search);

    var fams = document.createElement('div'); fams.className = 'gi-fams';
    families.forEach(function (f) {
      var chip = document.createElement('button');
      chip.className = 'gi-chip on'; chip.dataset.fam = f.key;
      chip.innerHTML = '<i style="background:hsl(' + f.hue + ',55%,60%)"></i>' + (lang === 'ko' ? f.label_ko : f.label);
      chip.addEventListener('click', function () { chip.classList.toggle('on'); applyFilter(); });
      fams.appendChild(chip);
    });
    panel.appendChild(fams);

    var list = document.createElement('div'); list.className = 'gi-list';
    panel.appendChild(list);

    // MOST CONNECTED
    var hubTitle = document.createElement('div'); hubTitle.className = 'gi-section';
    hubTitle.textContent = t.connected;
    list.appendChild(hubTitle);
    var hubRows = [];
    data.nodes.slice().sort(function (a, b) { return (deg[b.id] || 0) - (deg[a.id] || 0); })
      .slice(0, 6).forEach(function (n) { var r = rowEl(n); hubRows.push({ el: r, node: n }); list.appendChild(r); });

    // families -> categories
    var catEntries = [];
    families.forEach(function (f) {
      var catsInFam = Object.keys(cats).filter(function (c) { return cats[c].family === f.key; })
        .sort(function (a, b) { return catOrder.indexOf(a) - catOrder.indexOf(b); });
      if (!catsInFam.length) return;
      var divider = document.createElement('div'); divider.className = 'gi-section';
      divider.innerHTML = '<i style="background:hsl(' + f.hue + ',55%,60%)"></i>' + (lang === 'ko' ? f.label_ko : f.label);
      list.appendChild(divider);
      var dividerCats = [];
      catsInFam.forEach(function (c) {
        var cat = cats[c];
        var wrap = document.createElement('div'); wrap.className = 'gi-cat';
        var chead = document.createElement('div'); chead.className = 'gi-cat-head';
        chead.innerHTML = ICON.caret + '<span class="gi-cat-dot" style="background:' + cat.color + '"></span><span class="gi-cat-name"></span><span class="gi-cat-count">' + cat.nodes.length + '</span>';
        chead.querySelector('.gi-cat-name').textContent = catNames[c] || prettify(c);
        var body = document.createElement('div'); body.className = 'gi-cat-body';
        var rows = cat.nodes.map(function (n) { var r = rowEl(n); body.appendChild(r); return { el: r, node: n }; });
        chead.addEventListener('click', function () { wrap.classList.toggle('open'); });
        wrap.appendChild(chead); wrap.appendChild(body);
        list.appendChild(wrap);
        var entry = { family: f.key, wrap: wrap, head: chead, rows: rows };
        catEntries.push(entry); dividerCats.push(entry);
      });
      catEntries.dividers = catEntries.dividers || [];
      catEntries.dividers.push({ el: divider, family: f.key, cats: dividerCats });
    });

    function activeFamSet() {
      var s = new Set();
      fams.querySelectorAll('.gi-chip.on').forEach(function (c) { s.add(c.dataset.fam); });
      return s;
    }
    function applyFilter() {
      var q = input.value.toLowerCase().trim();
      var af = activeFamSet();
      card.setQuery(q); card.setFamilies(Array.from(af));

      // MOST CONNECTED
      var hubAny = false;
      hubRows.forEach(function (h) {
        var ok = af.has(h.node.family) && (!q || h.node.title.toLowerCase().indexOf(q) >= 0);
        h.el.classList.toggle('hidden', !ok); if (ok) hubAny = true;
      });
      hubTitle.classList.toggle('hidden', !hubAny);

      // categories
      catEntries.forEach(function (ce) {
        var famOn = af.has(ce.family);
        var any = false;
        ce.rows.forEach(function (r) {
          var ok = famOn && (!q || r.node.title.toLowerCase().indexOf(q) >= 0);
          r.el.classList.toggle('hidden', !ok); if (ok) any = true;
        });
        var show = famOn && (!q || any);
        ce.head.classList.toggle('hidden', !show);
        ce.wrap.style.display = show ? '' : 'none';
        if (q && any) ce.wrap.classList.add('open');
      });

      // dividers
      (catEntries.dividers || []).forEach(function (d) {
        var any = d.cats.some(function (c) { return c.wrap.style.display !== 'none'; });
        d.el.classList.toggle('hidden', !any);
      });
    }

    input.addEventListener('input', applyFilter);

    // graph -> index
    var hot = [];
    card.onHover(function (id) {
      hot.forEach(function (el) { el.classList.remove('hot'); }); hot = [];
      if (id && rowIndex[id]) { rowIndex[id].forEach(function (el) { el.classList.add('hot'); hot.push(el); }); }
    });
    var selEls = [];
    card.onClick(function (id, pairId) {
      selEls.forEach(function (el) { el.classList.remove('sel'); }); selEls = [];
      [id, pairId].forEach(function (key) {
        if (key && rowIndex[key]) {
          rowIndex[key].forEach(function (el) { el.classList.add('sel'); selEls.push(el); });
        }
      });
      if (id && pairId) renderPath(id, pairId);
      else renderSummary(id);
    });
    renderSummary(null);

    // reset button also clears the index UI
    return {
      reset: function () {
        input.value = '';
        fams.querySelectorAll('.gi-chip').forEach(function (c) { c.classList.add('on'); });
        applyFilter();
      }
    };
  }

  window.GraphIndex = { build: buildIndex };
})();
