(function () {
  "use strict";

  var STORE_KEY = "loksewa-paper2-sub-done";
  var topics = window.TOPICS;
  var sections = window.SECTIONS;
  var subs = window.SUBS;

  var done = {};
  try { done = JSON.parse(localStorage.getItem(STORE_KEY)) || {}; } catch (e) { done = {}; }
  function save() { try { localStorage.setItem(STORE_KEY, JSON.stringify(done)); } catch (e) { /* ignore */ } }

  var navList = document.getElementById("navList");
  var topicsEl = document.getElementById("topics");
  var sidebar = document.getElementById("sidebar");
  var searchEl = document.getElementById("search");
  var emptyEl = document.getElementById("empty");

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  }
  /* collapsible "explain simply" box: expl = [[term, text], ...], defs = [[term, def], ...] */
  function termEl(t) {
    var dt = el("dt", "", t);
    var f = window.FULL && window.FULL[t];
    if (f) dt.appendChild(el("span", "full", f));
    return dt;
  }

  function explainBox(expl, defs) {
    var map = {};
    expl.forEach(function (x) { map[x[0]] = x[1]; });
    var rows = defs.filter(function (d) { return map[d[0]]; });
    if (!rows.length) return document.createDocumentFragment();
    var det = el("details", "explain");
    det.appendChild(el("summary", "", "Explain in simple words"));
    var wrap = el("div", "explain-body");
    rows.forEach(function (d) {
      var p = el("p", "");
      p.appendChild(el("strong", "", d[0] + ": "));
      p.appendChild(document.createTextNode(map[d[0]]));
      wrap.appendChild(p);
    });
    det.appendChild(wrap);
    return det;
  }

  function fold(parent, label, node) {
    var det = el("details", "figbox");
    det.appendChild(el("summary", "", label + " - click to show"));
    det.appendChild(node);
    det.addEventListener("toggle", function () {
      var sm = det.querySelector("summary");
      sm.textContent = sm.textContent.replace(det.open ? "click to show" : "click to hide", det.open ? "click to hide" : "click to show");
    });
    parent.appendChild(det);
  }
  function addFig(parent, key) {
    return; /* diagrams are hidden everywhere: the memory story replaces them (data kept in diagrams*.js) */
    if (window.DIAG && window.DIAG[key] && window.renderDiagram) {
      var fig = window.renderDiagram(window.DIAG[key]);
      var n = fig.querySelectorAll("figure").length;
      fold(parent, n > 1 ? "Diagrams (" + n + ")" : "Diagram", fig);
    }
  }
  /* circular memory map of every defined concept (only for subtopics listed in window.MAPON while we review the design) */
  function addMap(parent, key, center, defs, trick) {
    if (!window.MAPON || !window.MAPON[key] || !defs.length || !window.renderDiagram) return;
    var order = (window.ORDER && window.ORDER[key]) || defs.map(function (d) { return d[0]; });
    var steps = order.map(function (t) {
      var p = ((window.CUES && window.CUES[t]) || "").split("|");
      return { n: t, full: window.FULL && window.FULL[t], em: p[0], cue: p[1], why: p[2], pic: window.PICS && window.PICS[t] };
    });
    var f = window.renderDiagram({ t: "chain", steps: steps, c: ((window.STORY && window.STORY[key]) ? "Story: " + window.STORY[key] + "  " : "") + (trick ? "Trick: " + trick : "") });
    fold(parent, "Memory story (all concepts in order)", f);
  }
  function topicOf(code) { return parseInt(code.split(".")[0], 10); }

  var byTopic = {};
  subs.forEach(function (s) { (byTopic[topicOf(s.code)] = byTopic[topicOf(s.code)] || []).push(s); });

  /* ---------- sidebar ---------- */
  var navItems = {};
  Object.keys(sections).forEach(function (key) {
    var group = el("div", "nav-group");
    group.appendChild(el("h3", null, sections[key].name + " · " + sections[key].weight));
    topics.filter(function (t) { return t.section === key; }).forEach(function (t) {
      var wrap = el("div", "nav-topic");
      var row = el("div", "nav-row");
      var tg = el("button", "nav-toggle", "\u25B8");
      tg.type = "button"; tg.setAttribute("aria-label", "Show subtopics of " + t.title);
      var a = el("a", "nav-item");
      a.href = "#topic-" + t.id;
      a.appendChild(el("span", "num", t.id + "."));
      a.appendChild(el("span", "nav-title", t.title));
      var cnt = el("span", "nav-count", "");
      a.appendChild(cnt);
      a.addEventListener("click", function () { sidebar.classList.remove("open"); });
      row.appendChild(tg); row.appendChild(a); wrap.appendChild(row);
      var subList = el("div", "nav-subs");
      var links = {};
      (byTopic[t.id] || []).forEach(function (s) {
        var l = el("a", "nav-sub");
        l.href = "#sub-" + s.code.replace(/\./g, "-");
        l.title = s.title;
        l.appendChild(el("span", "num", s.code));
        l.appendChild(el("span", "nav-title", s.title.split(":")[0].split(",")[0]));
        l.addEventListener("click", function () { sidebar.classList.remove("open"); });
        links[s.code] = l; subList.appendChild(l);
      });
      wrap.appendChild(subList);
      function setOpen(o) { wrap.classList.toggle("open", o); tg.textContent = o ? "\u25BE" : "\u25B8"; }
      tg.addEventListener("click", function () { setOpen(!wrap.classList.contains("open")); });
      navItems[t.id] = { a: a, cnt: cnt, wrap: wrap, links: links, setOpen: setOpen };
      group.appendChild(wrap);
    });
    navList.appendChild(group);
  });

  /* ---------- topic and subtopic cards ---------- */
  var topicCards = {};
  var subCards = {};
  topics.forEach(function (t) {
    var card = el("section", "topic");
    card.id = "topic-" + t.id;
    card.dataset.sec = t.section;

    var head = el("div", "topic-head");
    head.appendChild(el("h2", null, t.id + ". " + t.title));
    head.appendChild(el("span", "badge", sections[t.section].name));
    card.appendChild(head);
    var tdefs = (window.TDEFS && window.TDEFS[t.id]) || [];
    if (tdefs.length) {
      var tbox = el("div", "defs topic-defs");
      tbox.appendChild(el("div", "defs-title", "Definition"));
      var tdl = el("dl", "defs-list");
      tdefs.forEach(function (d) { tdl.appendChild(termEl(d[0])); tdl.appendChild(el("dd", "", d[1])); });
      tbox.appendChild(tdl);
      tbox.appendChild(explainBox((window.TEXPL && window.TEXPL[t.id]) || [], tdefs));
      card.appendChild(tbox);
    }
    var tapp = (window.TAPPS && window.TAPPS[t.id]) || "";
    if (tapp) {
      var tp = el("div", "app topic-app");
      tp.appendChild(el("span", "label", "General application (use this if you forget a subtopic's)"));
      tp.appendChild(el("span", "line", tapp));
      card.appendChild(tp);
    }
    addFig(card, "T" + t.id);

    (byTopic[t.id] || []).forEach(function (s) {
      var sc = el("article", "sub");
      sc.id = "sub-" + s.code.replace(/\./g, "-");

      var h = el("h3");
      h.appendChild(el("span", "code", s.code));
      h.appendChild(document.createTextNode(" " + s.title));
      sc.appendChild(h);

      var trick = el("div", "trick");
      trick.appendChild(el("span", "label", "Trick"));
      trick.appendChild(el("span", "line", s.trick));
      sc.appendChild(trick);

      var defs = (window.DEFS && window.DEFS[s.code]) || [];
      if (defs.length) {
        var dbox = el("div", "defs");
        dbox.appendChild(el("div", "defs-title", "Definitions"));
        var dl = el("dl", "defs-list");
        defs.forEach(function (d) {
          dl.appendChild(termEl(d[0]));
          dl.appendChild(el("dd", "", d[1]));
        });
        dbox.appendChild(dl);
        dbox.appendChild(explainBox((window.EXPL && window.EXPL[s.code]) || [], defs));
        sc.appendChild(dbox);
      }

      var ex = (window.EXTRA && window.EXTRA[s.code]) || null;
      if (ex) {
        var imp = el("div", "impress");
        imp.appendChild(el("span", "label", "Examiner line"));
        imp.appendChild(el("span", "line", ex[0]));
        sc.appendChild(imp);
      }

      addFig(sc, s.code);
      addMap(sc, s.code, s.title.split(":")[0].split(",")[0], defs, s.trick);

      var ol = el("ol", "points");
      s.pts.forEach(function (p) { ol.appendChild(el("li", null, p)); });
      sc.appendChild(ol);

      if (ex) {
        var pe = el("div", "example");
        pe.appendChild(el("span", "label", "Practical example"));
        pe.appendChild(el("span", "line", ex[1]));
        sc.appendChild(pe);
      }

      var app = (window.APPS && window.APPS[s.code]) || "";
      if (app) {
        var ap = el("div", "app");
        ap.appendChild(el("span", "label", "Real-world application"));
        ap.appendChild(el("span", "line", app));
        sc.appendChild(ap);
      }

      var more = (window.MORE && window.MORE[s.code]) || [];
      if (more.length) {
        var md = el("details", "more");
        md.appendChild(el("summary", "", "More examples (" + more.length + ")"));
        var ul = el("ul", "more-list");
        more.forEach(function (m) { ul.appendChild(el("li", null, m)); });
        md.appendChild(ul);
        sc.appendChild(md);
      }

      var label = el("label", "rev");
      var cb = document.createElement("input");
      cb.type = "checkbox";
      cb.checked = !!done[s.code];
      cb.addEventListener("change", function () {
        if (cb.checked) done[s.code] = true; else delete done[s.code];
        save();
        refreshProgress();
      });
      label.appendChild(cb);
      label.appendChild(document.createTextNode(" Revised"));
      sc.appendChild(label);

      subCards[s.code] = { card: sc, cb: cb };
      card.appendChild(sc);
    });

    topicCards[t.id] = card;
    topicsEl.appendChild(card);
  });

  /* ---------- progress ---------- */
  function refreshProgress() {
    var total = subs.length, count = 0;
    var perTopic = {};
    subs.forEach(function (s) {
      var d = !!done[s.code];
      if (d) count++;
      var tid = topicOf(s.code);
      perTopic[tid] = perTopic[tid] || { d: 0, n: 0 };
      perTopic[tid].n++;
      if (d) perTopic[tid].d++;
      subCards[s.code].card.classList.toggle("done", d);
      subCards[s.code].cb.checked = d;
      if (navItems[tid] && navItems[tid].links[s.code]) navItems[tid].links[s.code].classList.toggle("done", d);
    });
    topics.forEach(function (t) {
      var p = perTopic[t.id] || { d: 0, n: 0 };
      navItems[t.id].cnt.textContent = p.d + "/" + p.n;
      navItems[t.id].a.classList.toggle("done", p.n > 0 && p.d === p.n);
    });
    document.getElementById("barFill").style.width = (count / total * 100) + "%";
    document.getElementById("progressText").textContent = count + " of " + total + " subtopics revised";
  }
  refreshProgress();

  document.getElementById("resetBtn").addEventListener("click", function () {
    if (window.confirm("Clear all revised ticks?")) { done = {}; save(); refreshProgress(); }
  });

  /* ---------- search ---------- */
  var index = {};
  subs.forEach(function (s) {
    var xx = (window.EXTRA && window.EXTRA[s.code]) || [];
    index[s.code] = (s.code + " " + s.title + " " + s.trick + " " + s.pts.join(" ") + " " + xx.join(" ") + " " + ((window.DEFS && window.DEFS[s.code]) || []).map(function (d) { return d[0] + " " + d[1]; }).join(" ")).toLowerCase();
  });
  function applySearch() {
    var q = searchEl.value.trim().toLowerCase();
    var shown = 0;
    topics.forEach(function (t) {
      var any = 0;
      (byTopic[t.id] || []).forEach(function (s) {
        var m = !q || index[s.code].indexOf(q) !== -1 || t.title.toLowerCase().indexOf(q) !== -1;
        subCards[s.code].card.hidden = !m;
        if (m) any++;
      });
      topicCards[t.id].hidden = any === 0;
      navItems[t.id].wrap.hidden = any === 0;
      (byTopic[t.id] || []).forEach(function (s) { navItems[t.id].links[s.code].hidden = subCards[s.code].card.hidden; });
      if (q) navItems[t.id].setOpen(any > 0);
      shown += any;
    });
    emptyEl.hidden = shown !== 0;
  }
  searchEl.addEventListener("input", applySearch);

  /* ---------- sidebar: highlight the subtopic being read, open its topic ---------- */
  var lastActive = null, ticking = false;
  function spy() {
    ticking = false;
    var cur = null;
    subs.forEach(function (s) {
      var c = subCards[s.code].card;
      if (!c.hidden && c.getBoundingClientRect().top <= 110) cur = s.code;
    });
    if (cur === lastActive) return;
    if (lastActive) { var o = navItems[topicOf(lastActive)].links[lastActive]; o.classList.remove("active"); }
    lastActive = cur;
    if (cur) {
      var n = navItems[topicOf(cur)], l = n.links[cur];
      topics.forEach(function (t) { if (t.id !== topicOf(cur) && !searchEl.value) navItems[t.id].setOpen(false); });
      n.setOpen(true); l.classList.add("active");
      var sb = navList.parentElement;
      var r = l.getBoundingClientRect(), sr = sb.getBoundingClientRect();
      if (r.top < sr.top + 40 || r.bottom > sr.bottom - 20) sb.scrollTop += r.top - sr.top - sr.height / 2;
    }
  }
  window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(spy); } }, { passive: true });
  spy();

  /* ---------- tricks only + menu ---------- */
  var tricksOnly = document.getElementById("tricksOnly");
  try { tricksOnly.checked = localStorage.getItem("loksewa-paper2-tricks") === "1"; } catch (e) { /* ignore */ }
  function applyTricks() {
    document.body.classList.toggle("tricks-only", tricksOnly.checked);
    try { localStorage.setItem("loksewa-paper2-tricks", tricksOnly.checked ? "1" : "0"); } catch (e) { /* ignore */ }
  }
  tricksOnly.addEventListener("change", applyTricks);
  applyTricks();

  document.getElementById("menuBtn").addEventListener("click", function () {
    sidebar.classList.toggle("open");
  });
})();
