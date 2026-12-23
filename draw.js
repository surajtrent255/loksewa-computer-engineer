/* Tiny diagram renderer: turns a spec object (see diagrams.js) into inline SVG or an HTML table.
   Types: flow, stack, cols, tree, graph, seq, gantt, nest, table, gates, sch, xfmr, opamp, bjt, plot. */
(function () {
  "use strict";
  var NS = "http://www.w3.org/2000/svg";
  var uid = 0;

  function mk(tag, attrs, parent) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) { if (attrs.hasOwnProperty(k)) e.setAttribute(k, attrs[k]); }
    if (parent) parent.appendChild(e);
    return e;
  }
  function lines(s) { return String(s).split("|"); }
  function tw(s) { var m = 0; lines(s).forEach(function (l) { if (l.length > m) m = l.length; }); return m * 7.4; }
  function maxTw(a) { var m = 0; a.forEach(function (s) { var w = tw(s); if (w > m) m = w; }); return m; }
  function label(p, x, y, s, cls, anchor) {
    var L = lines(s);
    var t = mk("text", { x: x, y: y, "text-anchor": anchor || "middle", "class": cls || "d-text" }, p);
    L.forEach(function (l, i) {
      var ts = mk("tspan", { x: x, dy: i === 0 ? (-(L.length - 1) * 7 + 4) : 14 }, t);
      ts.textContent = l;
    });
    return t;
  }
  function newSvg(w, h) {
    var svg = mk("svg", { viewBox: "0 0 " + w + " " + h, "class": "fig-svg", role: "img" });
    svg.style.maxWidth = w + "px";
    var id = "mk" + (++uid);
    var defs = mk("defs", {}, svg);
    var mr = mk("marker", { id: id, viewBox: "0 0 10 10", refX: 9, refY: 5, markerWidth: 7, markerHeight: 7, orient: "auto-start-reverse" }, defs);
    mk("path", { d: "M0,0 L10,5 L0,10 z", "class": "d-arrowhead" }, mr);
    svg.mref = "url(#" + id + ")";
    return svg;
  }
  function rect(p, x, y, w, h, cls, rx) {
    return mk("rect", { x: x, y: y, width: w, height: h, rx: rx == null ? 8 : rx, "class": cls || "d-box" }, p);
  }
  function ln(p, x1, y1, x2, y2, svg, arrow, dash) {
    var l = mk("line", { x1: x1, y1: y1, x2: x2, y2: y2, "class": "d-line" + (dash ? " dash" : "") }, p);
    if (arrow) l.setAttribute("marker-end", svg.mref);
    return l;
  }
  function path(p, d, svg, arrow, cls) {
    var e = mk("path", { d: d, "class": cls || "d-line" }, p);
    if (arrow) e.setAttribute("marker-end", svg.mref);
    return e;
  }
  function boxH(t) { return Math.max(40, lines(t).length * 16 + 18); }

  /* ---------------- flow ---------------- */
  function flow(s) {
    var items = s.n, pad = 12, gapX = s.al ? 64 : 38, gapY = 46, maxW = 920;
    if (s.dir === "v") {
      var cw = Math.max(120, maxTw(items) + 28);
      var H = pad * 2, hs = items.map(boxH);
      hs.forEach(function (h) { H += h + 34; }); H -= 34;
      var svgV = newSvg(cw + pad * 2, H);
      var y = pad;
      items.forEach(function (t, i) {
        rect(svgV, pad, y, cw, hs[i], i % 2 ? "d-box alt" : "d-box");
        label(svgV, pad + cw / 2, y + hs[i] / 2, t);
        if (i < items.length - 1) {
          ln(svgV, pad + cw / 2, y + hs[i], pad + cw / 2, y + hs[i] + 34, svgV, true);
          if (s.al) label(svgV, pad + cw / 2 + 8, y + hs[i] + 21, s.al, "d-small", "start");
        }
        y += hs[i] + 34;
      });
      return svgV;
    }
    var ws = items.map(function (t) { return Math.max(70, tw(t) + 24); });
    var rows = [[]], rw = 0;
    items.forEach(function (t, i) {
      var add = ws[i] + (rows[rows.length - 1].length ? gapX : 0);
      if (rw + add > maxW && rows[rows.length - 1].length) { rows.push([]); rw = 0; add = ws[i]; }
      rows[rows.length - 1].push(i); rw += add;
    });
    var W = 0, rowH = [];
    rows.forEach(function (r) {
      var w = 0, h = 0;
      r.forEach(function (i, k) { w += ws[i] + (k ? gapX : 0); h = Math.max(h, boxH(items[i])); });
      if (w > W) W = w; rowH.push(h);
    });
    var loopExtra = (s.loop && rows.length === 1) ? 40 : 0;
    var H2 = pad * 2 + loopExtra, k2;
    for (k2 = 0; k2 < rows.length; k2++) H2 += rowH[k2] + (k2 ? gapY : 0);
    var svg = newSvg(W + pad * 2, H2);
    var yy = pad, pos = {};
    rows.forEach(function (r, ri) {
      var x = pad;
      r.forEach(function (i, k) {
        var h = rowH[ri], by = yy + (h - boxH(items[i])) / 2;
        rect(svg, x, by, ws[i], boxH(items[i]), i % 2 ? "d-box alt" : "d-box");
        label(svg, x + ws[i] / 2, by + boxH(items[i]) / 2, items[i]);
        pos[i] = { x: x, y: by, w: ws[i], h: boxH(items[i]), mid: yy + h / 2 };
        if (k > 0) {
          var p0 = pos[r[k - 1]];
          ln(svg, p0.x + p0.w, yy + h / 2, x, yy + h / 2, svg, true);
          if (s.al) label(svg, (p0.x + p0.w + x) / 2, yy + h / 2 - 9, s.al, "d-small");
        }
        x += ws[i] + gapX;
      });
      if (ri < rows.length - 1) {
        var last = pos[r[r.length - 1]], first = rows[ri + 1][0];
        var midY = yy + rowH[ri] + gapY / 2;
        var fx = pad + ws[first] / 2;
        path(svg, "M" + (last.x + last.w / 2) + "," + (yy + rowH[ri]) + " V" + midY + " H" + fx + " V" + (yy + rowH[ri] + gapY), svg, true);
      }
      yy += rowH[ri] + gapY;
    });
    if (loopExtra) {
      var a = pos[0], b = pos[items.length - 1], by2 = a.y + a.h + 26;
      path(svg, "M" + (b.x + b.w / 2) + "," + (b.y + b.h) + " V" + by2 + " H" + (a.x + a.w / 2) + " V" + (a.y + a.h), svg, true);
      label(svg, (a.x + b.x + b.w) / 2, by2 + 12, s.loop === true ? "repeat" : s.loop, "d-small");
    }
    return svg;
  }

  /* ---------------- stack / pyramid ---------------- */
  function stack(s) {
    var n = s.n, side = s.side || [], pad = 12, bh = 38, gap = 5;
    var w = Math.max(210, maxTw(n) + 34);
    if (s.pyr) w = Math.max(w, 330);
    var sw = side.length ? maxTw(side) + 24 : 0;
    var H = pad * 2 + n.length * (bh + gap) - gap;
    var svg = newSvg(pad * 2 + w + sw, H);
    n.forEach(function (t, i) {
      var y = pad + i * (bh + gap), bw = w, x = pad;
      if (s.pyr) { bw = w * (0.4 + 0.6 * (n.length === 1 ? 1 : i / (n.length - 1))); x = pad + (w - bw) / 2; }
      rect(svg, x, y, bw, bh, i % 2 ? "d-box alt" : "d-box");
      label(svg, x + bw / 2, y + bh / 2, t);
      if (side[i]) label(svg, pad + w + 12, y + bh / 2, side[i], "d-small", "start");
    });
    return svg;
  }

  /* ---------------- cols ---------------- */
  function cols(s) {
    var pad = 12, gap = 18, bh = 34, cs = s.cols;
    var cw = cs.map(function (c) { return Math.max(130, maxTw([c.h].concat(c.n)) + 26); });
    var W = pad * 2 + cw.reduce(function (a, b) { return a + b; }, 0) + gap * (cs.length - 1);
    var maxN = Math.max.apply(null, cs.map(function (c) { return c.n.length; }));
    var svg = newSvg(W, pad * 2 + 40 + maxN * (bh + 8));
    var x = pad;
    cs.forEach(function (c, i) {
      rect(svg, x, pad, cw[i], 34, "d-head");
      label(svg, x + cw[i] / 2, pad + 17, c.h, "d-head-text");
      c.n.forEach(function (t, k) {
        var by = pad + 44 + k * (bh + 8), h = boxH(t) > bh ? boxH(t) : bh;
        rect(svg, x, by, cw[i], bh, k % 2 ? "d-box alt" : "d-box");
        label(svg, x + cw[i] / 2, by + bh / 2, t);
      });
      x += cw[i] + gap;
    });
    return svg;
  }

  /* ---------------- tree ---------------- */
  function normT(n) { return typeof n === "string" ? { l: n, c: [] } : { l: n[0], c: (n[1] || []).map(normT) }; }
  function tree(s) {
    var root = normT(s.r), leaf = 0, maxD = 0, nodes = [];
    var unit = 60;
    (function widthPass(n) { n.w = Math.max(40, tw(n.l) + 18); if (n.w + 14 > unit) unit = n.w + 14; n.c.forEach(widthPass); })(root);
    (function lay(n, d) {
      if (d > maxD) maxD = d; n.d = d;
      if (!n.c.length) { n.x = leaf++; } else { n.c.forEach(function (c) { lay(c, d + 1); }); n.x = (n.c[0].x + n.c[n.c.length - 1].x) / 2; }
      nodes.push(n);
    })(root, 0);
    var pad = 16, yStep = 66;
    var W = pad * 2 + Math.max(1, leaf) * unit, H = pad * 2 + maxD * yStep + 34;
    var svg = newSvg(W, H);
    function px(n) { return pad + unit / 2 + n.x * unit; }
    function py(n) { return pad + 17 + n.d * yStep; }
    nodes.forEach(function (n) { n.c.forEach(function (c) { ln(svg, px(n), py(n) + 15, px(c), py(c) - 15, svg, false); }); });
    nodes.forEach(function (n) {
      var x = px(n), y = py(n);
      if (n.l.length <= 2) { mk("circle", { cx: x, cy: y, r: 17, "class": n.c.length ? "d-box" : "d-box alt" }, svg); }
      else { rect(svg, x - n.w / 2, y - 16, n.w, 32, n.c.length ? "d-box" : "d-box alt"); }
      label(svg, x, y, n.l);
    });
    return svg;
  }

  /* ---------------- graph ---------------- */
  function nodeGeom(a, W, H, pad, rr) {
    var shape = a[2] || "c", lab = a[4] != null ? a[4] : null;
    return { x: pad + a[0] / 100 * (W - pad * 2), y: pad + a[1] / 100 * (H - pad * 2), shape: shape, w: a[3] || 0, lab: lab, r: rr };
  }
  function boundary(g, ux, uy) {
    if (g.shape === "c" || g.shape === "f") return g.r + (g.shape === "f" ? 4 : 0);
    var hw = g.hw, hh = g.hh;
    if (g.shape === "d") return 1 / (Math.abs(ux) / hw + Math.abs(uy) / hh);
    var tx = ux === 0 ? 1e9 : hw / Math.abs(ux), ty = uy === 0 ? 1e9 : hh / Math.abs(uy);
    return Math.min(tx, ty);
  }
  function graph(s) {
    var W = s.w || 620, H = s.h || 240, pad = 44, ids = Object.keys(s.nodes), G = {};
    ids.forEach(function (id) {
      var a = s.nodes[id], g = nodeGeom(a, W, H, pad, 20);
      var text = g.lab != null ? g.lab : id;
      g.text = text;
      if (g.shape === "c" || g.shape === "f") g.r = Math.max(20, tw(text) / 2 + 8);
      if (g.shape === "r") { g.w = g.w || tw(text) + 26; g.hw = g.w / 2; g.hh = boxH(text) / 2; }
      if (g.shape === "d") { g.w = g.w || tw(text) + 50; g.hw = g.w / 2; g.hh = Math.max(28, lines(text).length * 10 + 22); }
      G[id] = g;
    });
    var svg = newSvg(W, H);
    var edges = s.edges || [];
    var has = {};
    edges.forEach(function (e) { has[e[0] + ">" + e[1]] = true; });
    edges.forEach(function (e) {
      var a = G[e[0]], b = G[e[1]], dir = s.dir !== false && s.dir !== undefined ? s.dir : false;
      if (e[0] === e[1]) {
        var top = a.y - (a.shape === "c" || a.shape === "f" ? a.r : a.hh);
        path(svg, "M" + (a.x - 10) + "," + top + " C" + (a.x - 34) + "," + (top - 44) + " " + (a.x + 34) + "," + (top - 44) + " " + (a.x + 10) + "," + top, svg, dir);
        if (e[2]) label(svg, a.x, top - 50, e[2], "d-small");
        return;
      }
      if (e[3] === "curve") {
        var cxm = (a.x + b.x) / 2, cym = Math.max(a.y, b.y) + 70;
        var ax = cxm - a.x, ay = cym - a.y, al = Math.sqrt(ax * ax + ay * ay) || 1;
        var bx = cxm - b.x, by = cym - b.y, bl = Math.sqrt(bx * bx + by * by) || 1;
        var da = boundary(a, ax / al, ay / al) + 1, db = boundary(b, bx / bl, by / bl) + (dir ? 4 : 1);
        var sx = a.x + ax / al * da, sy = a.y + ay / al * da, ex = b.x + bx / bl * db, ey = b.y + by / bl * db;
        path(svg, "M" + sx + "," + sy + " Q" + cxm + "," + cym + " " + ex + "," + ey, svg, dir);
        if (e[2]) label(svg, 0.25 * sx + 0.5 * cxm + 0.25 * ex, 0.25 * sy + 0.5 * cym + 0.25 * ey + 12, e[2], "d-small");
        return;
      }
      var dx = b.x - a.x, dy = b.y - a.y, d = Math.sqrt(dx * dx + dy * dy) || 1, ux = dx / d, uy = dy / d;
      var off = has[e[1] + ">" + e[0]] ? 7 : 0, nx = -uy * off, ny = ux * off;
      var d1 = boundary(a, ux, uy) + 1, d2 = boundary(b, -ux, -uy) + (dir ? 4 : 1);
      var x1 = a.x + ux * d1 + nx, y1 = a.y + uy * d1 + ny, x2 = b.x - ux * d2 + nx, y2 = b.y - uy * d2 + ny;
      ln(svg, x1, y1, x2, y2, svg, dir, e[3] === "dash");
      if (e[2] != null && e[2] !== "") label(svg, (x1 + x2) / 2 + nx * 1.2, (y1 + y2) / 2 + ny * 1.2 - (off ? 0 : 0), e[2], "d-small");
    });
    ids.forEach(function (id) {
      var g = G[id];
      if (g.shape === "c" || g.shape === "f") {
        mk("circle", { cx: g.x, cy: g.y, r: g.r, "class": "d-box" }, svg);
        if (g.shape === "f") mk("circle", { cx: g.x, cy: g.y, r: g.r - 4, "class": "d-box" }, svg);
      } else if (g.shape === "d") {
        mk("polygon", { points: [g.x - g.hw, g.y, g.x, g.y - g.hh, g.x + g.hw, g.y, g.x, g.y + g.hh].join(","), "class": "d-box" }, svg);
      } else {
        rect(svg, g.x - g.hw, g.y - g.hh, g.w, g.hh * 2, "d-box alt");
      }
      label(svg, g.x, g.y, g.text);
    });
    return svg;
  }

  /* ---------------- sequence ---------------- */
  function seq(s) {
    var A = s.actors, pad = 14, cw = Math.max(150, maxTw(A) + 40), rh = 42;
    var longest = 0; s.msgs.forEach(function (m) { if (m[0] !== m[1]) longest = Math.max(longest, tw(m[2])); });
    if (A.length > 1 && longest + 30 > cw) cw = Math.min(260, longest + 30);
    var W = pad * 2 + cw * A.length, H = 70 + s.msgs.length * rh + 20, X = {};
    var svg = newSvg(W, H);
    A.forEach(function (a, i) {
      X[a] = pad + cw * i + cw / 2;
      var bw = Math.max(90, tw(a) + 20);
      rect(svg, X[a] - bw / 2, 8, bw, 30, "d-head");
      label(svg, X[a], 23, a, "d-head-text");
      ln(svg, X[a], 38, X[a], H - 8, svg, false, true);
    });
    s.msgs.forEach(function (m, i) {
      var y = 70 + i * rh;
      if (m[0] === m[1]) {
        var nw = tw(m[2]) + 18;
        rect(svg, X[m[0]] - nw / 2, y - 14, nw, 28, "d-box alt", 6);
        label(svg, X[m[0]], y, m[2], "d-small-t");
      } else {
        ln(svg, X[m[0]], y, X[m[1]], y, svg, true, m[3] === "d");
        label(svg, (X[m[0]] + X[m[1]]) / 2, y - 9, m[2], "d-small-t");
      }
    });
    return svg;
  }

  /* ---------------- gantt ---------------- */
  function gantt(s) {
    var lanes = s.lanes || [["", s.bars]], max = s.max, pad = 14, lw = lanes[0][0] ? maxTw(lanes.map(function (l) { return l[0]; })) + 12 : 0;
    var W = 640, bh = 28, laneH = 44, H = pad * 2 + lanes.length * laneH + 28;
    var unit = (W - pad * 2 - lw) / max, svg = newSvg(W, H);
    lanes.forEach(function (ln0, li) {
      var y = pad + li * laneH;
      if (ln0[0]) label(svg, pad, y + bh / 2 + 2, ln0[0], "d-text", "start");
      ln0[1].forEach(function (b, bi) {
        var x = pad + lw + b[1] * unit, w = (b[2] - b[1]) * unit;
        rect(svg, x, y, w, bh, "d-bar b" + (bi % 4), 4);
        if (tw(b[0]) + 8 <= w) label(svg, x + w / 2, y + bh / 2, b[0], "d-text");
        else label(svg, x + w / 2, y - 6, b[0], "d-small b");
      });
    });
    var ay = pad + lanes.length * laneH - 6, step = Math.max(1, Math.ceil(max / 14));
    ln(svg, pad + lw, ay, W - pad, ay, svg, false);
    for (var t = 0; t <= max; t += step) {
      ln(svg, pad + lw + t * unit, ay, pad + lw + t * unit, ay + 5, svg, false);
      label(svg, pad + lw + t * unit, ay + 18, String(t), "d-small");
    }
    return svg;
  }

  /* ---------------- nested sets ---------------- */
  function nest(s) {
    var n = s.n, pad = 10, W = 560, H = 70 + n.length * 40, svg = newSvg(W, H);
    n.forEach(function (t, i) {
      var x = pad + i * 30, y = pad + i * 38, w = W - pad * 2 - i * 60, h = H - pad * 2 - i * 38 - i * 8;
      rect(svg, x, y, w, h, i % 2 ? "d-box alt" : "d-box", 14);
      var parts = lines(t);
      label(svg, x + 12, y + 18, parts[0], "d-text b", "start");
      if (parts[1]) label(svg, x + 16 + parts[0].length * 7.8, y + 18, "(" + parts[1] + ")", "d-small", "start");
    });
    return svg;
  }

  /* ---------------- table (HTML) ---------------- */
  function table(s) {
    var wrap = document.createElement("div"); wrap.className = "fig-table";
    var t = document.createElement("table"), thead = document.createElement("thead"), tr = document.createElement("tr");
    s.head.forEach(function (h) { var th = document.createElement("th"); th.textContent = h; tr.appendChild(th); });
    thead.appendChild(tr); t.appendChild(thead);
    var tb = document.createElement("tbody");
    s.rows.forEach(function (r) {
      var row = document.createElement("tr");
      r.forEach(function (c, i) { var td = document.createElement(i === 0 && s.rowHead ? "th" : "td"); td.textContent = c; row.appendChild(td); });
      tb.appendChild(row);
    });
    t.appendChild(tb); wrap.appendChild(t);
    return wrap;
  }

  /* ---------------- logic gates ---------------- */
  function gateSym(p, name, x, y, svg) {
    var g = mk("g", { transform: "translate(" + x + "," + y + ")" }, p);
    var base = name.replace(/^N/, "").replace(/^X/, ""), neg = /^(NAND|NOR|XNOR|NOT)$/.test(name), xo = /^X/.test(name);
    var endX = 40, ins = [10, 30];
    if (name === "NOT") { path(g, "M0,0 L34,20 L0,40 Z", svg, false, "d-box"); endX = 34; ins = [20]; }
    else if (/AND/.test(name)) { path(g, "M0,0 H20 A20,20 0 0 1 20,40 H0 Z", svg, false, "d-box"); endX = 40; }
    else { path(g, "M0,0 Q22,0 42,20 Q22,40 0,40 Q12,20 0,0 Z", svg, false, "d-box"); endX = 42; }
    if (xo) path(g, "M-7,0 Q5,20 -7,40", svg, false, "d-line");
    ins.forEach(function (iy) { ln(g, -20, iy, (name === "NOT" ? 0 : 4), iy, svg, false); });
    if (neg) { mk("circle", { cx: endX + 4, cy: 20, r: 4, "class": "d-box" }, g); endX += 8; }
    ln(g, endX, 20, endX + 20, 20, svg, false);
    var ex = { AND: "A·B", OR: "A+B", NOT: "A'", NAND: "(A·B)'", NOR: "(A+B)'", XOR: "A⊕B", XNOR: "(A⊕B)'" }[name] || "";
    label(g, 20, 58, name, "d-text b");
    label(g, 20, 76, ex, "d-small");
  }
  function gates(s) {
    var n = s.n, W = n.length * 118 + 20, svg = newSvg(W, 100);
    n.forEach(function (name, i) { gateSym(svg, name, 36 + i * 118, 6, svg); });
    return svg;
  }

  /* ---------------- electrical schematic ---------------- */
  function sym(p, kind, svg) {
    var d = {
      R: "M-25,0 L-15,0 L-11,-8 L-3,8 L5,-8 L13,8 L17,0 L25,0",
      L: "M-25,0 H-16 a5,6 0 0 1 10,0 a5,6 0 0 1 10,0 a5,6 0 0 1 10,0 a5,6 0 0 1 10,0 H25",
      C: "M-25,0 H-4 M-4,-12 V12 M4,-12 V12 M4,0 H25",
      V: "M-25,0 H-5 M-5,-13 V13 M5,-7 V7 M5,0 H25",
      D: "M-25,0 H-8 M-8,-10 L8,0 L-8,10 Z M8,-10 V10 M8,0 H25",
      A: "M-25,0 H-20 M-20,0 a10,10 0 1 0 20,0 a10,10 0 1 0 -20,0 M0,0 q5,-9 10,0 t10,0 M20,0 H25"
    }[kind] || "M-25,0 H25";
    rect(p, -26, -14, 52, 28, "d-mask", 0);
    path(p, d, svg, false, "d-line");
  }
  function sch(s) {
    var W = 560, H = 200, L = 70, R = W - 70, T = 56, B = 150, svg = newSvg(W, H);
    var series = s.top || [], shunt = s.shunt || [], src = s.src;
    ln(svg, L, T, R, T, svg, false); ln(svg, L, B, R, B, svg, false);
    ln(svg, L, T, L, B, svg, false); ln(svg, R, T, R, B, svg, false);
    var gSrc;
    if (src) {
      gSrc = mk("g", { transform: "translate(" + L + "," + ((T + B) / 2) + ") rotate(90)" }, svg);
      sym(gSrc, src.split(" ")[0], svg);
      label(svg, L - 14, (T + B) / 2, src.split(" ").slice(1).join(" "), "d-text", "end");
    }
    var spanEnd = shunt.length ? (L + R) / 2 : R, nS = series.length;
    series.forEach(function (c, i) {
      var x = L + (i + 1) * (spanEnd - L) / (nS + 1);
      var g = mk("g", { transform: "translate(" + x + "," + T + ")" }, svg);
      sym(g, c.split(" ")[0], svg);
      label(svg, x, T - 24, c.split(" ").slice(1).join(" "), "d-text");
    });
    shunt.forEach(function (c, i) {
      var x = spanEnd + (i + 1) * (R - spanEnd) / (shunt.length + 1);
      if (shunt.length === 1 && !nS) x = (L + R) / 2;
      ln(svg, x, T, x, B, svg, false);
      var g = mk("g", { transform: "translate(" + x + "," + ((T + B) / 2) + ") rotate(90)" }, svg);
      sym(g, c.split(" ")[0], svg);
      label(svg, x + 18, (T + B) / 2, c.split(" ").slice(1).join(" "), "d-text", "start");
      mk("circle", { cx: x, cy: T, r: 3, "class": "d-dot" }, svg); mk("circle", { cx: x, cy: B, r: 3, "class": "d-dot" }, svg);
    });
    return svg;
  }
  function zig(p, x, y, svg) { path(p, "M" + x + "," + y + " h8 l5,-9 l10,18 l10,-18 l10,18 l5,-9 h8", svg, false, "d-line"); }
  function opamp() {
    var svg = newSvg(480, 190);
    path(svg, "M210,40 L210,150 L330,95 Z", svg, false, "d-box");
    label(svg, 222, 66, "−", "d-text b"); label(svg, 222, 126, "+", "d-text b");
    label(svg, 18, 66, "Vin", "d-text b", "start");
    ln(svg, 44, 66, 56, 66, svg, false); zig(svg, 56, 66, svg); ln(svg, 120, 66, 210, 66, svg, false);
    label(svg, 88, 44, "Rin", "d-small");
    mk("circle", { cx: 160, cy: 66, r: 3, "class": "d-dot" }, svg);
    path(svg, "M160,66 V18 H190", svg, false, "d-line"); zig(svg, 190, 18, svg);
    path(svg, "M254,18 H380 V95 H330", svg, false, "d-line"); label(svg, 222, 4, "Rf", "d-small");
    ln(svg, 210, 126, 170, 126, svg, false); ln(svg, 170, 126, 170, 150, svg, false);
    ln(svg, 156, 150, 184, 150, svg, false); ln(svg, 162, 156, 178, 156, svg, false); ln(svg, 167, 162, 173, 162, svg, false);
    ln(svg, 380, 95, 420, 95, svg, false); label(svg, 424, 95, "Vout", "d-text b", "start");
    label(svg, 330, 170, "Vout = −(Rf / Rin)·Vin", "d-small");
    return svg;
  }
  function xfmr() {
    var svg = newSvg(480, 190), i;
    function coil(x, dir) {
      var d = "M" + x + ",40";
      for (i = 0; i < 6; i++) d += " a10,10 0 0 " + (dir > 0 ? 1 : 0) + " 0,20";
      path(svg, d, svg, false, "d-line");
    }
    ln(svg, 160, 20, 160, 40, svg, false); ln(svg, 160, 160, 160, 170, svg, false); ln(svg, 160, 160, 160, 160, svg, false);
    coil(160, 1);
    ln(svg, 320, 20, 320, 40, svg, false); coil(320, 0);
    ln(svg, 160, 20, 90, 20, svg, false); ln(svg, 160, 170, 90, 170, svg, false); ln(svg, 90, 20, 90, 30, svg, false);
    ln(svg, 320, 20, 390, 20, svg, false); ln(svg, 320, 160, 390, 160, svg, false);
    ln(svg, 236, 30, 236, 170, svg, false); ln(svg, 244, 30, 244, 170, svg, false);
    label(svg, 70, 95, "V1|N1 turns", "d-text", "end"); label(svg, 410, 95, "V2|N2 turns", "d-text", "start");
    label(svg, 240, 14, "iron core", "d-small"); label(svg, 240, 186, "V1 / V2 = N1 / N2 = I2 / I1", "d-small");
    return svg;
  }
  function bjt() {
    var svg = newSvg(420, 210);
    mk("circle", { cx: 190, cy: 105, r: 56, "class": "d-box" }, svg);
    ln(svg, 80, 105, 170, 105, svg, false); ln(svg, 170, 80, 170, 130, svg, false);
    ln(svg, 170, 92, 215, 62, svg, false); ln(svg, 215, 62, 215, 18, svg, false);
    ln(svg, 170, 118, 215, 148, svg, false); path(svg, "M215,148 V190", svg, true);
    label(svg, 70, 105, "B", "d-text b", "end"); label(svg, 230, 22, "C (collector)", "d-text", "start"); label(svg, 230, 188, "E (emitter)", "d-text", "start");
    label(svg, 130, 90, "Ib", "d-small"); label(svg, 262, 62, "Ic = β·Ib", "d-small", "start");
    label(svg, 262, 148, "Ie = Ib + Ic", "d-small", "start");
    label(svg, 190, 205, "NPN transistor (active region)", "d-small");
    return svg;
  }

  /* ---------------- plots ---------------- */
  function area(svg, x, y, w, h, xr, yr, opt) {
    opt = opt || {};
    var m = {
      x: function (v) { return x + (v - xr[0]) / (xr[1] - xr[0]) * w; },
      y: function (v) { return y + h - (v - yr[0]) / (yr[1] - yr[0]) * h; }
    };
    ln(svg, x, y + h, x + w, y + h, svg, true); ln(svg, x, y + h, x, y - 4, svg, true);
    if (yr[0] < 0 && yr[1] > 0 && !opt.noZero) ln(svg, x, m.y(0), x + w, m.y(0), svg, false, true);
    if (opt.xl) label(svg, x + w, y + h + 16, opt.xl, "d-small", "end");
    if (opt.yl) label(svg, x + 4, y - 8, opt.yl, "d-small", "start");
    if (opt.title) label(svg, x + w / 2, y - 8, opt.title, "d-small b");
    return m;
  }
  function curve(svg, m, f, xr, cls, n, clip) {
    var pts = [], i, x, y; n = n || 240;
    var seg = [];
    for (i = 0; i <= n; i++) {
      x = xr[0] + (xr[1] - xr[0]) * i / n; y = f(x);
      if (y === null || isNaN(y)) { if (pts.length) seg.push(pts); pts = []; continue; }
      pts.push(m.x(x).toFixed(1) + "," + m.y(y).toFixed(1));
    }
    if (pts.length) seg.push(pts);
    seg.forEach(function (p) { mk("polyline", { points: p.join(" "), "class": "d-curve " + (cls || "c1") }, svg); });
  }
  function erfc(x) {
    var z = Math.abs(x), t = 1 / (1 + 0.5 * z);
    var r = t * Math.exp(-z * z - 1.26551223 + t * (1.00002368 + t * (0.37409196 + t * (0.09678418 + t * (-0.18628806 + t * (0.27886807 + t * (-1.13520398 + t * (1.48851587 + t * (-0.82215223 + t * 0.17087277)))))))));
    return x >= 0 ? r : 2 - r;
  }
  function Q(z) { return 0.5 * erfc(z / Math.SQRT2); }

  function plot(s) {
    var k = s.k, TAU = Math.PI * 2, svg, m, i;
    if (k === "am" || k === "fm") {
      svg = newSvg(580, 300);
      var xr = [0, 1];
      m = area(svg, 40, 24, 500, 60, xr, [-1.3, 1.3], { yl: "Message (low frequency)" });
      curve(svg, m, function (t) { return Math.sin(TAU * 2 * t); }, xr, "c1");
      m = area(svg, 40, 120, 500, 60, xr, [-1.3, 1.3], { yl: "Carrier (high frequency)" });
      curve(svg, m, function (t) { return Math.sin(TAU * 24 * t); }, xr, "c2", 600);
      m = area(svg, 40, 216, 500, 60, xr, [-1.8, 1.8], { yl: k === "am" ? "AM wave: amplitude follows the message" : "FM wave: frequency follows the message", xl: "time" });
      if (k === "am") {
        curve(svg, m, function (t) { return (1 + 0.5 * Math.sin(TAU * 2 * t)) * Math.sin(TAU * 24 * t); }, xr, "c3", 800);
        curve(svg, m, function (t) { return 1 + 0.5 * Math.sin(TAU * 2 * t); }, xr, "c1 dash", 120);
        curve(svg, m, function (t) { return -(1 + 0.5 * Math.sin(TAU * 2 * t)); }, xr, "c1 dash", 120);
      } else {
        curve(svg, m, function (t) { return Math.sin(TAU * 20 * t + 5 * Math.sin(TAU * 2 * t)); }, xr, "c3", 900);
      }
      return svg;
    }
    if (k === "dig") {
      svg = newSvg(580, 330);
      var bits = [1, 0, 1, 1, 0, 1], nb = bits.length, xr2 = [0, nb], names = ["Data bits", "ASK (amplitude)", "FSK (frequency)", "PSK (phase)"];
      var fns = [
        function (t) { return bits[Math.min(nb - 1, Math.floor(t))] ? 1 : -0.6; },
        function (t) { return (bits[Math.min(nb - 1, Math.floor(t))] ? 1 : 0.2) * Math.sin(TAU * 4 * t); },
        function (t) { return Math.sin(TAU * (bits[Math.min(nb - 1, Math.floor(t))] ? 6 : 3) * t); },
        function (t) { return Math.sin(TAU * 4 * t + (bits[Math.min(nb - 1, Math.floor(t))] ? 0 : Math.PI)); }
      ];
      fns.forEach(function (f, j) {
        var mm = area(svg, 40, 24 + j * 76, 500, 52, xr2, [-1.3, 1.3], { yl: names[j], xl: j === 3 ? "time" : "" });
        curve(svg, mm, f, xr2, "c" + (j % 3 + 1), 900);
        if (j === 0) bits.forEach(function (b, bi) { label(svg, mm.x(bi + 0.5), mm.y(1.15), String(b), "d-small"); });
      });
      return svg;
    }
    if (k === "sample" || k === "adc") {
      svg = newSvg(580, 220);
      var xr3 = [0, 1];
      m = area(svg, 40, 24, 500, 150, xr3, [-1.2, 1.2], { xl: "time", yl: k === "adc" ? "Analog signal and quantised levels" : "Signal and its samples (fs ≥ 2·fmax)" });
      curve(svg, m, function (t) { return Math.sin(TAU * t); }, xr3, "c1", 300);
      for (i = 0; i < 12; i++) {
        var t0 = (i + 0.5) / 12, v = Math.sin(TAU * t0);
        if (k === "sample") { ln(svg, m.x(t0), m.y(0), m.x(t0), m.y(v), svg, false); mk("circle", { cx: m.x(t0), cy: m.y(v), r: 3.5, "class": "d-dot" }, svg); }
        else {
          var q = Math.round(v * 3.5 - 0.5) / 3.5 + 0.5 / 3.5, qv = Math.max(-1, Math.min(1, Math.round(v * 3.5) / 3.5));
          ln(svg, m.x(t0 - 0.04), m.y(qv), m.x(t0 + 0.04), m.y(qv), svg, false); ln(svg, m.x(t0), m.y(v), m.x(t0), m.y(qv), svg, false, true);
        }
      }
      return svg;
    }
    if (k === "rc") {
      svg = newSvg(520, 230);
      var xr4 = [0, 5];
      m = area(svg, 50, 24, 440, 160, xr4, [0, 1.1], { xl: "time / τ", yl: "Vc / V", noZero: true });
      curve(svg, m, function (t) { return 1 - Math.exp(-t); }, xr4, "c1");
      curve(svg, m, function (t) { return Math.exp(-t); }, xr4, "c2 dash");
      ln(svg, m.x(0), m.y(1), m.x(5), m.y(1), svg, false, true);
      ln(svg, m.x(1), m.y(0), m.x(1), m.y(0.632), svg, false, true); ln(svg, m.x(0), m.y(0.632), m.x(1), m.y(0.632), svg, false, true);
      label(svg, m.x(1) + 6, m.y(0.632) + 16, "63.2% at t = τ", "d-small", "start");
      label(svg, m.x(3.2), m.y(0.92) - 6, "charging", "d-small"); label(svg, m.x(2.2), m.y(0.18), "discharging (dashed)", "d-small", "start");
      return svg;
    }
    if (k === "c414") {
      svg = newSvg(560, 520);
      /* panel A: transient between two steady states */
      var xa = [-1, 6.5], ma = area(svg, 50, 40, 470, 150, xa, [-0.05, 1.15], { xl: "time (in units of τ)", yl: "A  Transient analysis: capacitor voltage after a switch is closed at t = 0", noZero: true });
      mk("rect", { x: ma.x(0), y: ma.y(1.1), width: ma.x(5) - ma.x(0), height: ma.y(0) - ma.y(1.1), fill: "rgba(37,99,235,.08)" }, svg);
      curve(svg, ma, function (t) { return t < 0 ? 0 : 1 - Math.exp(-t); }, xa, "c1", 400);
      ln(svg, ma.x(-1), ma.y(1), ma.x(6.5), ma.y(1), svg, false, true);
      ln(svg, ma.x(0), ma.y(0), ma.x(0), ma.y(1.1), svg, false, true);
      ln(svg, ma.x(1), ma.y(0), ma.x(1), ma.y(0.632), svg, false, true); ln(svg, ma.x(0), ma.y(0.632), ma.x(1), ma.y(0.632), svg, false, true);
      mk("circle", { cx: ma.x(1), cy: ma.y(0.632), r: 4, "class": "d-dot" }, svg);
      label(svg, ma.x(0) - 6, ma.y(0) - 8, "steady state 1", "d-small", "end");
      label(svg, ma.x(5.7), ma.y(1) + 14, "steady state 2", "d-small");
      label(svg, ma.x(3.3), ma.y(0.18), "TRANSIENT = the temporary\nresponse in between", "d-small b");
      label(svg, ma.x(1) + 10, ma.y(0.5), "Time constant τ = RC (or L/R)\n63.2% of the change at t = τ", "d-small", "start");
      label(svg, ma.x(4.6), ma.y(0.78), "≈99% at 5τ", "d-small");
      label(svg, ma.x(0) - 6, ma.y(0.5), "switch\ncloses", "d-small", "end");
      /* panel B: filters */
      var xb = [-2, 2], mb = area(svg, 50, 260, 470, 190, xb, [-36, 5], { xl: "frequency (log scale)", yl: "B  Filters: gain in dB versus frequency", noZero: true });
      var lp = function (x) { var f = Math.pow(10, x); return -10 * Math.log10(1 + f * f); };
      var hp = function (x) { var f = Math.pow(10, x); return -10 * Math.log10(1 + 1 / (f * f)); };
      curve(svg, mb, lp, xb, "c1", 300); curve(svg, mb, hp, xb, "c2", 300);
      ln(svg, mb.x(-2), mb.y(-3), mb.x(2), mb.y(-3), svg, false, true);
      ln(svg, mb.x(0), mb.y(5), mb.x(0), mb.y(-36), svg, false, true);
      mk("circle", { cx: mb.x(0), cy: mb.y(-3), r: 4, "class": "d-dot" }, svg);
      label(svg, mb.x(0), mb.y(-36) + 14, "CUT-OFF frequency fc = 1/(2πRC)", "d-small b");
      label(svg, mb.x(-1.95), mb.y(-3) + 14, "−3 dB = half power", "d-small", "start");
      label(svg, mb.x(-1.1), mb.y(2.3), "LOW-PASS: passes f < fc", "d-small b");
      label(svg, mb.x(1.1), mb.y(2.3), "HIGH-PASS: passes f > fc", "d-small b");
      label(svg, mb.x(1.0), mb.y(-8), "LOW-PASS blocks this", "d-small", "start"); label(svg, mb.x(1.0), mb.y(-13), "(falls 20 dB per decade)", "d-small", "start");
      label(svg, mb.x(-1.95), mb.y(-12), "HIGH-PASS blocks this", "d-small", "start");
      return svg;
    }
    if (k === "diode") {
      svg = newSvg(520, 260);
      var xr5 = [-2, 1.2], yr5 = [-1, 1.2];
      m = area(svg, 30, 20, 470, 210, xr5, yr5, { xl: "V (volts)", yl: "I" });
      ln(svg, m.x(0), m.y(yr5[0]), m.x(0), m.y(yr5[1]), svg, false);
      curve(svg, m, function (v) { if (v > 0.45) return Math.min(1.15, 0.02 * (Math.exp((v - 0.45) * 9) - 1)); if (v < -1.7) return Math.max(-1, -(-1.7 - v) * 3); return -0.01; }, xr5, "c1", 400);
      label(svg, m.x(0.7), m.y(-0.08), "knee ≈ 0.7 V", "d-small", "start");
      label(svg, m.x(-1.7), m.y(0.12), "reverse breakdown", "d-small", "start");
      label(svg, m.x(0.5), m.y(1.0), "forward conduction", "d-small", "end");
      return svg;
    }
    if (k === "lp" || k === "band") {
      svg = newSvg(540, 250);
      var xr6 = k === "lp" ? [-2, 2] : [0, 6], yr6 = [-45, 6];
      m = area(svg, 50, 24, 460, 180, xr6, yr6, { xl: "log f", yl: "Gain (dB)", noZero: true });
      var f1 = function (x) { var f = Math.pow(10, x); return -10 * Math.log10(1 + f * f); };
      var f2 = function (x) { var f = Math.pow(10, x), fL = 10, fH = 1e4; return -10 * Math.log10(1 + Math.pow(fL / f, 2)) - 10 * Math.log10(1 + Math.pow(f / fH, 2)); };
      curve(svg, m, k === "lp" ? f1 : f2, xr6, "c1", 300);
      ln(svg, m.x(xr6[0]), m.y(-3), m.x(xr6[1]), m.y(-3), svg, false, true);
      label(svg, m.x(xr6[1]), m.y(-3) - 5, "−3 dB", "d-small", "end");
      if (k === "lp") { ln(svg, m.x(0), m.y(-3), m.x(0), m.y(-45), svg, false, true); label(svg, m.x(0), m.y(-45) - 6, "fc = 1/(2πRC)", "d-small"); label(svg, m.x(-1.2), m.y(3), "pass band", "d-small"); label(svg, m.x(1.2), m.y(-24), "−20 dB/decade", "d-small"); }
      else { label(svg, m.x(1), m.y(-3) + 16, "fL", "d-small"); label(svg, m.x(4), m.y(-3) + 16, "fH", "d-small"); label(svg, m.x(2.5), m.y(1), "mid-band flat gain; BW = fH − fL", "d-small"); }
      return svg;
    }
    if (k === "cwnd") {
      svg = newSvg(560, 260);
      var P = [[0, 1], [1, 2], [2, 4], [3, 8], [4, 16], [5, 17], [6, 18], [7, 19], [8, 20], [9, 21], [10, 22], [11, 23], [12, 24], [12, 1], [13, 2], [14, 4], [15, 8], [16, 12], [17, 13], [18, 14], [19, 15], [20, 16]];
      m = area(svg, 50, 20, 480, 190, [0, 21], [0, 27], { xl: "time (RTT)", yl: "cwnd (MSS)", noZero: true });
      mk("polyline", { points: P.map(function (p) { return m.x(p[0]) + "," + m.y(p[1]); }).join(" "), "class": "d-curve c1" }, svg);
      ln(svg, m.x(0), m.y(16), m.x(21), m.y(16), svg, false, true); label(svg, m.x(20.8), m.y(16) - 5, "ssthresh = 16", "d-small", "end");
      ln(svg, m.x(12), m.y(0), m.x(12), m.y(24), svg, false, true); label(svg, m.x(12.3), m.y(25.6), "timeout: ssthresh = 12, cwnd = 1", "d-small", "start");
      label(svg, m.x(2), m.y(12), "slow start", "d-small"); label(svg, m.x(8), m.y(14), "congestion avoidance", "d-small");
      return svg;
    }
    if (k === "bigo") {
      svg = newSvg(540, 260);
      var xr7 = [1, 10];
      m = area(svg, 50, 20, 400, 200, xr7, [0, 40], { xl: "n", yl: "operations", noZero: true });
      var defs = [["O(1)", function () { return 1; }, "c3"], ["O(log n)", function (n) { return Math.log2(n); }, "c3"], ["O(n)", function (n) { return n; }, "c1"], ["O(n log n)", function (n) { return n * Math.log2(n); }, "c2"], ["O(n²)", function (n) { return n * n; }, "c2"], ["O(2ⁿ)", function (n) { return Math.pow(2, n); }, "c2"]];
      defs.forEach(function (d) {
        var lastX = null, lastY = null;
        curve(svg, m, function (n) { var v = d[1](n); return v > 40 ? null : v; }, xr7, d[2], 200);
        for (var nn = 10; nn >= 1; nn -= 0.05) { var vv = d[1](nn); if (vv <= 40) { lastX = nn; lastY = vv; break; } }
        label(svg, m.x(lastX) + 6, m.y(lastY) + (d[0] === "O(1)" ? -2 : 0), d[0], "d-small", "start");
      });
      return svg;
    }
    if (k === "lag") {
      svg = newSvg(560, 220);
      var xr8 = [0, 2];
      m = area(svg, 40, 24, 490, 150, xr8, [-1.3, 1.3], { xl: "time (cycles)", yl: "inductor: current lags voltage by 90°" });
      curve(svg, m, function (t) { return Math.sin(TAU * t); }, xr8, "c1");
      curve(svg, m, function (t) { return Math.sin(TAU * t - Math.PI / 2); }, xr8, "c2");
      label(svg, m.x(0.27), m.y(1.2), "v", "d-text b"); label(svg, m.x(0.52), m.y(1.2), "i", "d-text b");
      return svg;
    }
    if (k === "halfwave") {
      svg = newSvg(560, 250);
      var xr9 = [0, 2];
      m = area(svg, 40, 24, 490, 70, xr9, [-1.3, 1.3], { yl: "AC input" });
      curve(svg, m, function (t) { return Math.sin(TAU * t); }, xr9, "c1");
      m = area(svg, 40, 140, 490, 70, xr9, [-1.3, 1.3], { yl: "Half-wave rectified output (one diode)", xl: "time" });
      curve(svg, m, function (t) { return Math.max(0, Math.sin(TAU * t)); }, xr9, "c2");
      return svg;
    }
    if (k === "loadline") {
      svg = newSvg(540, 260);
      m = area(svg, 50, 20, 440, 190, [0, 12], [0, 12], { xl: "VCE", yl: "IC", noZero: true });
      [1, 2, 3, 4].forEach(function (b) { curve(svg, m, function (v) { return 2.2 * b * (1 - Math.exp(-v * 1.4)); }, [0, 12], "c3", 120); label(svg, m.x(12) + 2, m.y(2.2 * b), "IB" + b, "d-small", "start"); });
      ln(svg, m.x(12), m.y(0), m.x(0), m.y(10.5), svg, false);
      mk("circle", { cx: m.x(6), cy: m.y(5.2), r: 5, "class": "d-dot" }, svg); label(svg, m.x(6) + 8, m.y(5.2) - 8, "Q-point", "d-text b", "start");
      label(svg, m.x(12), m.y(0) - 6, "VCC (cut-off)", "d-small", "end"); label(svg, m.x(0) + 6, m.y(10.5) - 4, "VCC / RC (saturation)", "d-small", "start");
      return svg;
    }
    if (k === "ber") {
      svg = newSvg(540, 260);
      m = area(svg, 50, 20, 440, 190, [0, 14], [-8, 0], { xl: "Eb/N0 (dB)", yl: "log10 (BER)", noZero: true });
      curve(svg, m, function (d) { var g = Math.pow(10, d / 10); return Math.max(-8, Math.log10(Math.max(1e-12, Q(Math.sqrt(2 * g))))); }, [0, 14], "c1", 140);
      curve(svg, m, function (d) { var g = Math.pow(10, d / 10); return Math.max(-8, Math.log10(Math.max(1e-12, Q(Math.sqrt(g))))); }, [0, 14], "c2", 140);
      label(svg, m.x(5.2), m.y(-6.5), "PSK", "d-text b", "start"); label(svg, m.x(7.6), m.y(-0.9), "ASK / FSK (worse)", "d-text b", "start");
      label(svg, m.x(14), m.y(-1.6), "higher Eb/N0 gives lower BER", "d-small", "end");
      return svg;
    }
    if (k === "scan") {
      svg = newSvg(540, 250);
      var req = [[53, 0], [65, 1], [67, 2], [98, 3], [122, 4], [124, 5], [183, 6], [199, 7], [37, 8], [14, 9]];
      m = area(svg, 40, 20, 460, 190, [0, 200], [9.5, -0.5], { xl: "track number", yl: "service order", noZero: true });
      mk("polyline", { points: req.map(function (p) { return m.x(p[0]) + "," + m.y(p[1]); }).join(" "), "class": "d-curve c1" }, svg);
      req.forEach(function (p) { mk("circle", { cx: m.x(p[0]), cy: m.y(p[1]), r: 3.5, "class": "d-dot" }, svg); });
      label(svg, m.x(53), m.y(0) - 10, "start 53", "d-small"); label(svg, m.x(14), m.y(9) + 14, "14", "d-small"); label(svg, m.x(199), m.y(7) + 14, "end 199", "d-small", "end");
      label(svg, m.x(100), m.y(9), "SCAN: up to the end, then reverse", "d-small");
      return svg;
    }
    if (k === "pix") {
      var gw = s.w, gh = s.h, cs = 36, pad = 30;
      svg = newSvg(pad * 2 + gw * cs, pad * 2 + gh * cs);
      for (i = 0; i <= gw; i++) ln(svg, pad + i * cs, pad, pad + i * cs, pad + gh * cs, svg, false);
      for (i = 0; i <= gh; i++) ln(svg, pad, pad + i * cs, pad + gw * cs, pad + i * cs, svg, false);
      s.cells.forEach(function (c) { rect(svg, pad + c[0] * cs, pad + (gh - 1 - c[1]) * cs, cs, cs, "d-bar b1", 0); });
      for (i = 0; i < gw; i++) label(svg, pad + i * cs + cs / 2, pad + gh * cs + 16, String(i), "d-small");
      for (i = 0; i < gh; i++) label(svg, pad - 12, pad + (gh - 1 - i) * cs + cs / 2, String(i), "d-small");
      if (s.line) path(svg, "M" + (pad + (s.line[0][0] + 0.5) * cs) + "," + (pad + (gh - 0.5 - s.line[0][1]) * cs) + " L" + (pad + (s.line[1][0] + 0.5) * cs) + "," + (pad + (gh - 0.5 - s.line[1][1]) * cs), svg, false, "d-line dash red");
      return svg;
    }
    if (k === "poly2d") {
      svg = newSvg(540, 280);
      m = area(svg, 40, 20, 460, 230, s.xr, s.yr, { noZero: true });
      ln(svg, m.x(0), m.y(s.yr[0]), m.x(0), m.y(s.yr[1]), svg, false); ln(svg, m.x(s.xr[0]), m.y(0), m.x(s.xr[1]), m.y(0), svg, false);
      [[s.a, "d-box", "original"], [s.b, "d-box alt", "transformed"]].forEach(function (pp, idx) {
        mk("polygon", { points: pp[0].map(function (p) { return m.x(p[0]) + "," + m.y(p[1]); }).join(" "), "class": pp[1] }, svg);
        label(svg, m.x(pp[0][0][0]) - 4, m.y(pp[0][0][1]) + 14, idx ? "P'" : "P", "d-text b", "end");
      });
      label(svg, 270, 272, s.cap || "", "d-small");
      return svg;
    }
    if (k === "proj") {
      svg = newSvg(600, 230);
      label(svg, 150, 16, "Orthographic (parallel rays)", "d-text b"); label(svg, 450, 16, "Perspective (rays meet at the eye)", "d-text b");
      ln(svg, 230, 40, 230, 200, svg, false); ln(svg, 530, 40, 530, 200, svg, false);
      label(svg, 230, 216, "view plane", "d-small"); label(svg, 530, 216, "view plane", "d-small");
      [70, 110, 150, 190].forEach(function (y, j) { ln(svg, 40, y, 230, y, svg, true); });
      rect(svg, 30, 62, 18, 136, "d-box alt", 2); label(svg, 39, 210, "object", "d-small");
      [70, 110, 150, 190].forEach(function (y) { ln(svg, 340, y, 530, 100 + (y - 130) * 0.6, svg, true, false); });
      rect(svg, 332, 62, 18, 136, "d-box alt", 2);
      mk("circle", { cx: 585, cy: 100, r: 5, "class": "d-dot" }, svg); ln(svg, 530, 100 + (70 - 130) * 0.6, 585, 100, svg, false, true); ln(svg, 530, 100 + (190 - 130) * 0.6, 585, 100, svg, false, true);
      label(svg, 585, 120, "eye", "d-small");
      return svg;
    }
    if (k === "trilat") {
      svg = newSvg(560, 480);
      var P0 = [280, 210], C = [[160, 150], [400, 140], [310, 320]];
      C.forEach(function (c, j) {
        var r = Math.sqrt((c[0] - P0[0]) * (c[0] - P0[0]) + (c[1] - P0[1]) * (c[1] - P0[1]));
        mk("circle", { cx: c[0], cy: c[1], r: r, "class": "d-ring" }, svg);
        mk("circle", { cx: c[0], cy: c[1], r: 6, "class": "d-dot" }, svg);
        label(svg, c[0], c[1] - 14, "Satellite " + (j + 1), "d-small b");
      });
      mk("circle", { cx: P0[0], cy: P0[1], r: 6, "class": "d-dot red" }, svg); label(svg, P0[0] + 12, P0[1] - 8, "receiver", "d-text b", "start");
      label(svg, 280, 466, "3 distances fix x, y, z; the 4th satellite removes the receiver clock error", "d-small");
      return svg;
    }
    return newSvg(10, 10);
  }

  var DRAW = { flow: flow, stack: stack, cols: cols, tree: tree, graph: graph, seq: seq, gantt: gantt, nest: nest, table: table, gates: gates, sch: sch, xfmr: xfmr, opamp: opamp, bjt: bjt, plot: plot };

  DRAW.img = function (sp) {
    var im = document.createElement("img");
    im.src = sp.src; im.alt = sp.c || ""; im.className = "fig-img"; im.loading = "lazy";
    return im;
  };

  /* concept sheet: grouped colour cards with arrows and "vs" markers (HTML, wraps on any width) */
  DRAW.cmap = function (sp) {
    var box = document.createElement("div"); box.className = "cmap";
    function add(parent, tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; parent.appendChild(e); return e; }
    if (sp.title) add(box, "div", "cm-title", sp.title);
    sp.rows.forEach(function (row, ri) {
      var r = Array.isArray(row) ? { g: row } : row;
      var rw = r.g.length ? add(box, "div", "cm-row") : null;
      r.g.forEach(function (g, gi) {
        if (gi > 0 && r.s) add(rw, "div", "cm-sep", r.s);
        var gd = add(rw, "div", "cm-g k" + (g[1] || 0));
        add(gd, "div", "cm-h", g[0]);
        g[2].forEach(function (it) {
          var p = it.split("|"), li = add(gd, "div", "cm-i");
          add(li, "b", "", p[0]);
          if (p[1]) add(li, "span", "", p[1]);
        });
      });
      if (ri < sp.rows.length - 1 && r.g.length) add(box, "div", "cm-next", "\u2193");
    });
    return box;
  };

  /* radial memory map: centre topic, concepts on a ring, numbered clockwise */
  DRAW.radial = function (sp) {
    var items = sp.items, n = items.length, W = 760, cx = W / 2;
    var rx = n <= 4 ? 230 : 290, ry = n <= 4 ? 150 : n <= 7 ? 175 : 205, H = ry * 2 + 150, cy = H / 2;
    var svg = newSvg(W, H), cols = ["#2f5bea", "#c2410c", "#15803d", "#7e22ce", "#0e7490", "#b45309"];
    function wrap(t, max) {
      var words = String(t).split(" "), out = [], cur = "";
      words.forEach(function (w) { if (cur && (cur + " " + w).length > max) { out.push(cur); cur = w; } else cur = cur ? cur + " " + w : w; });
      if (cur) out.push(cur); return out;
    }
    var nodes = items.map(function (it, i) {
      var a = -Math.PI / 2 + i * 2 * Math.PI / n;
      var t = wrap(it[0], 17), f = it[1] ? wrap(it[1], 26) : [], c = it[2] ? wrap(it[2], 24) : [], em = it[3] || "";
      var all = t.concat(f, c), w = 0; all.forEach(function (l) { w = Math.max(w, l.length); });
      return { x: cx + rx * Math.cos(a), y: cy + ry * Math.sin(a), t: t, f: f, c: c, em: em, w: Math.max(110, w * 6.6 + 18), h: all.length * 14 + 12 + (em ? 34 : 0), col: cols[i % cols.length], i: i };
    });
    nodes.forEach(function (o) { mk("line", { x1: cx, y1: cy, x2: o.x, y2: o.y, stroke: o.col, "stroke-width": 1.6, "stroke-opacity": .55 }, svg); });
    var cw = 70, ch = 52;
    mk("ellipse", { cx: cx, cy: cy, rx: cw, ry: ch, fill: "var(--accent)" }, svg);
    var ct = wrap(sp.center, 15).slice(0, 4);
    var tx = mk("text", { x: cx, y: cy - (ct.length - 1) * 7 + 4, "text-anchor": "middle", "class": "d-head-text" }, svg);
    ct.forEach(function (l, i) { var ts = mk("tspan", { x: cx, dy: i ? 14 : 0 }, tx); ts.textContent = l; });
    nodes.forEach(function (o) {
      mk("rect", { x: o.x - o.w / 2, y: o.y - o.h / 2, width: o.w, height: o.h, rx: 9, fill: "var(--card)", stroke: o.col, "stroke-width": 2 }, svg);
      var y = o.y - o.h / 2 + 17;
      if (o.em) { var et = mk("text", { x: o.x, y: y + 16, "text-anchor": "middle", "font-size": 28 }, svg); et.textContent = o.em; y += 34; }
      o.t.forEach(function (l) { var e = mk("text", { x: o.x, y: y, "text-anchor": "middle", "class": "d-text", "font-weight": 700, fill: o.col }, svg); e.textContent = l; e.style.fill = o.col; e.style.fontWeight = "700"; y += 14; });
      o.f.forEach(function (l) { var e = mk("text", { x: o.x, y: y, "text-anchor": "middle", "class": "d-small" }, svg); e.textContent = l; y += 14; });
      o.c.forEach(function (l) { var e = mk("text", { x: o.x, y: y, "text-anchor": "middle", "class": "d-small-t" }, svg); e.textContent = l; y += 14; });
      mk("circle", { cx: o.x - o.w / 2, cy: o.y - o.h / 2, r: 10, fill: o.col }, svg);
      var nt = mk("text", { x: o.x - o.w / 2, y: o.y - o.h / 2 + 4, "text-anchor": "middle", "class": "d-head-text", "font-size": 11 }, svg); nt.textContent = o.i + 1;
    });
    return svg;
  };

  /* chain: ordered story, each step caused by the previous (HTML) */
  // Split a two-stage animated picture into two still-stage copies (stage 1 | stage 2), shown side by side.
  function splitStages(svg) {
    var re = /<g opacity="0"><animate attributeName="opacity" calcMode="discrete" values="([^"]*)" keyTimes="([^"]*)" dur="10s" repeatCount="indefinite"\/>/g;
    if (!re.test(svg)) return [svg];
    function at(vals, keys, f) { var v = vals[0]; for (var i = 0; i < keys.length; i++) if (keys[i] <= f + 1e-9) v = vals[i]; return v; }
    function make(f) {
      return svg.replace(re, function (m, vs, ks) {
        var v = at(vs.split(";").map(Number), ks.split(";").map(Number), f);
        return '<g opacity="' + (v ? 1 : 0) + '">';
      });
    }
    return [make(0.25), make(0.75)];
  }

  DRAW.chain = function (sp) {
    var box = document.createElement("div"); box.className = "chain";
    function add(p, tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; p.appendChild(e); return e; }
    sp.steps.forEach(function (st, i) {
      if (i > 0) { var ar = add(box, "div", "ch-arrow"); add(ar, "span", "ch-down", "\u2193"); add(ar, "span", "ch-why", st.why || ""); }
      var c = add(box, "div", "ch-card k" + (i % 4));
      add(c, "div", "ch-num", String(i + 1));
      if (st.pic) { var pc = add(c, "div", "ch-pic"); var parts = splitStages(st.pic);
        if (parts.length === 2) { pc.className = "ch-pic ch-pair"; pc.innerHTML = '<div class="ch-st">' + parts[0] + '</div><div class="ch-then">\u2192</div><div class="ch-st">' + parts[1] + '</div>'; }
        else pc.innerHTML = st.pic; } else add(c, "div", "ch-em", st.em || "");
      var tx = add(c, "div", "ch-tx");
      var h = add(tx, "div", "ch-name", st.n); if (st.full) add(h, "small", "", " " + st.full);
      if (st.cue) add(tx, "div", "ch-cue", st.cue);
      if (st.lab) c.appendChild(st.lab());
    });
    return box;
  };

  /* circuit: gate-level diagrams. els = terms, gates, ffs, boxes, texts; wires = polylines with auto elbows */
  DRAW.circuit = function (sp) {
    var svg = newSvg(sp.w, sp.h), P = {};
    var GW = { AND: 40, NAND: 40, OR: 42, NOR: 42, XOR: 42, XNOR: 42, NOT: 34 };
    function gate(e) {
      var g = mk("g", { transform: "translate(" + e.x + "," + e.y + ")" }, svg), name = e.g;
      var neg = /^(NAND|NOR|XNOR|NOT)$/.test(name), xo = /^X/.test(name), w = GW[name];
      if (name === "NOT") path(g, "M0,0 L34,20 L0,40 Z", svg, false, "d-box");
      else if (/AND/.test(name)) path(g, "M0,0 H20 A20,20 0 0 1 20,40 H0 Z", svg, false, "d-box");
      else path(g, "M0,0 Q22,0 42,20 Q22,40 0,40 Q12,20 0,0 Z", svg, false, "d-box");
      if (xo) path(g, "M-7,0 Q5,20 -7,40", svg, false, "d-line");
      var ox = w;
      if (neg) { mk("circle", { cx: w + 4, cy: 20, r: 4, "class": "d-box" }, g); ox = w + 8; }
      var ix = xo ? -7 : 0;
      if (name === "NOT") { P[e.id + ".in"] = [e.x, e.y + 20]; }
      else { P[e.id + ".in0"] = [e.x + ix, e.y + 10]; P[e.id + ".in1"] = [e.x + ix, e.y + 30]; if (/OR/.test(name) && !xo) { ln(g, 0, 10, 5, 10, svg); ln(g, 0, 30, 5, 30, svg); } }
      P[e.id + ".out"] = [e.x + ox, e.y + 20];
      if (e.t) label(svg, e.x + w / 2, e.y + 56, e.t, "d-small");
    }
    function ff(e) {
      var w = 64, h = 80;
      rect(svg, e.x, e.y, w, h, "d-box alt", 6);
      label(svg, e.x + 12, e.y + 24, "D", "d-text", "middle"); label(svg, e.x + w - 12, e.y + 24, "Q", "d-text", "middle"); label(svg, e.x + w - 12, e.y + 60, "Q\u0305", "d-text", "middle");
      path(svg, "M" + e.x + "," + (e.y + 52) + " l10,8 l-10,8", svg, false, "d-line");
      if (e.t) label(svg, e.x + w / 2, e.y - 8, e.t, "d-small b");
      P[e.id + ".D"] = [e.x, e.y + 20]; P[e.id + ".CLK"] = [e.x, e.y + 60]; P[e.id + ".Q"] = [e.x + w, e.y + 20]; P[e.id + ".Qn"] = [e.x + w, e.y + 60];
      P[e.id + ".top"] = [e.x + w / 2, e.y]; P[e.id + ".bot"] = [e.x + w / 2, e.y + h];
    }
    (sp.boxes || []).forEach(function (b) {
      rect(svg, b.x, b.y, b.w, b.h, b.alt ? "d-box alt" : "d-box", 8);
      var ls = lines(b.t); ls.forEach(function (l, i) { label(svg, b.x + b.w / 2, b.y + b.h / 2 + (i - (ls.length - 1) / 2) * 15 + 4, l, i ? "d-small-t" : "d-text b"); });
      P[b.id + ".w"] = [b.x, b.y + b.h / 2]; P[b.id + ".e"] = [b.x + b.w, b.y + b.h / 2]; P[b.id + ".n"] = [b.x + b.w / 2, b.y]; P[b.id + ".s"] = [b.x + b.w / 2, b.y + b.h];
      for (var k = 1; k <= 4; k++) { P[b.id + ".w" + k] = [b.x, b.y + b.h * k / 5]; P[b.id + ".e" + k] = [b.x + b.w, b.y + b.h * k / 5]; P[b.id + ".n" + k] = [b.x + b.w * k / 5, b.y]; P[b.id + ".s" + k] = [b.x + b.w * k / 5, b.y + b.h]; }
    });
    (sp.gates || []).forEach(gate);
    (sp.ffs || []).forEach(ff);
    (sp.terms || []).forEach(function (t) {
      P[t.id + ".p"] = [t.x, t.y];
      mk("circle", { cx: t.x, cy: t.y, r: 3.5, "class": "d-dot" }, svg);
      label(svg, t.x + (t.side === "r" ? 10 : -10), t.y + 1, t.t || t.id, "d-text b", t.side === "r" ? "start" : "end");
    });
    function pt(p) { return typeof p === "string" ? P[p] : p; }
    (sp.wires || []).forEach(function (w) {
      var pts = w.p.map(pt), d = "M" + pts[0][0] + "," + pts[0][1];
      for (var i = 1; i < pts.length; i++) {
        var a = pts[i - 1], b = pts[i];
        if (a[0] !== b[0] && a[1] !== b[1]) { var mx = (i === 1 && w.mx != null) ? w.mx : (a[0] + b[0]) / 2; d += " H" + mx + " V" + b[1] + " H" + b[0]; }
        else d += " L" + b[0] + "," + b[1];
      }
      path(svg, d, svg, !!w.arrow, w.dash ? "d-line dash" : "d-line");
      (w.dots || []).forEach(function (q) { q = pt(q); mk("circle", { cx: q[0], cy: q[1], r: 3.2, "class": "d-dot" }, svg); });
    });
    (sp.texts || []).forEach(function (t) { label(svg, t.x, t.y, t.t, t.cls || "d-small", t.a || "middle"); });
    return svg;
  };

  window.renderDiagram = function (spec) {
    var list = Array.isArray(spec) ? spec : [spec];
    var wrap = document.createElement("div");
    wrap.className = "fig";
    list.forEach(function (sp) {
      try {
        var fig = document.createElement("figure");
        var el = DRAW[sp.t](sp);
        fig.appendChild(el);
        if (sp.c) { var cap = document.createElement("figcaption"); cap.textContent = sp.c; fig.appendChild(cap); }
        wrap.appendChild(fig);
      } catch (e) { /* skip a broken diagram instead of breaking the page */ if (window.console) console.error("diagram error", sp, e); }
    });
    return wrap;
  };
})();
