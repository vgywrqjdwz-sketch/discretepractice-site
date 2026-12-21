// Discrete Practice: builds every page from data.js. Content edits belong in data.js, not here.
(function () {
  var S = window.SITE;
  var MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var MONTH = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  var DAY = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  var q = new URLSearchParams(location.search);

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function d(iso) { var p = iso.split("-"); return new Date(Date.UTC(+p[0], +p[1] - 1, +(p[2] || 1))); }
  function iso(dt) { return dt.toISOString().slice(0, 10); }
  function add(dt, n) { return new Date(dt.getTime() + n * 864e5); }
  function nice(dt) { return dt.getUTCDate() + " " + MON[dt.getUTCMonth()] + " " + dt.getUTCFullYear(); }
  function isoWeek(dt) { var t = new Date(dt.getTime()); t.setUTCDate(t.getUTCDate() + 4 - (t.getUTCDay() || 7)); var y = new Date(Date.UTC(t.getUTCFullYear(), 0, 1)); return Math.ceil(((t - y) / 864e5 + 1) / 7); }
  function today() { var n = new Date(); return new Date(Date.UTC(n.getFullYear(), n.getMonth(), n.getDate())); }
  function sheetsByDate() { var m = {}; S.sheets.forEach(function (s) { m[s.date] = s; }); return m; }
  function sortedSheets() { return S.sheets.slice().sort(function (a, b) { return a.date < b.date ? -1 : 1; }); }
  function series() { return S.works.filter(function (w) { return w.ongoing; })[0]; }
  function workUrl(w) { return w.page || ("work.html?no=" + encodeURIComponent(w.no)); }
  // A sheet is a photo (img) or, until it is photographed, the drawing from the controller's live data.
  function pic(s, cls, alt) {
    if (s.live) return '<svg class="' + cls + ' drawn" viewBox="0 0 215.9 279.4" preserveAspectRatio="xMidYMid meet" role="img" aria-label="' + esc(alt) + '" data-day="' + s.date + '"></svg>';
    return '<img class="' + cls + '" src="' + esc(s.img) + '" alt="' + esc(alt) + '" loading="lazy">';
  }
  function validDate(s) { return /^\d{4}-\d{2}(-\d{2})?$/.test(s || ""); }

  // ---------- shared header and footer ----------
  function header(active) {
    var links = [["index.html", "Attention Residue", "timeline"], ["email-drawings.html", "Shadow Practice", "email"], ["works.html", "Index", "index"]];
    return '<div class="row top"><span></span><a class="b" href="index.html">' + esc(S.name) + '</a>' +
      '<form action="works.html"><label><span class="sr">Search the index</span><input class="search" type="search" name="q" placeholder="search" value="' + esc(q.get("q") || "") + '"></label></form>' +
      '<a class="b" href="about.html">about</a></div>' +
      '<div class="row nav"><span></span><span>' + links.map(function (l) { return '<a href="' + l[0] + '"' + (l[2] === active ? ' class="on"' : "") + ">" + l[1] + "</a>"; }).join("") + "</span><span></span><span></span></div>";
  }
  function footer() {
    return "<footer>" + esc(S.name) + " · " + esc(S.contact) + (S.instagram ? ' · <a href="' + esc(S.instagram) + '">Instagram</a>' : "") + "</footer>";
  }

  // ---------- timeline (home) ----------
  function timeline() {
    var sm = sheetsByDate(), start = d(S.seriesStart), now = today();
    var h = '<div class="intro"><h1 style="margin:0 0 4px;font-size:13px">Attention Residue</h1><p class="muted" style="margin:0 0 14px">' + esc(S.residueSubtitle) + '</p>' + S.residueText.map(function (p) { return '<p style="margin:0 0 10px">' + esc(p) + '</p>'; }).join('') + '</div>';
    h += '<div class="wk head"><span>Week</span><span>Dates</span><span>Interruptions</span><span>Shadow Practice, Fri–Mon</span><span>Other work made</span></div>';
    // Every week from the start of Shadow Practice up to now gets a row, even before it is written up in data.js.
    var rows = S.timeline.slice(), have = {};
    rows.forEach(function (r) { if (r.type === "week") have[r.start] = true; });
    var thisMon = add(now, -((now.getUTCDay() + 6) % 7)), firstMon = add(start, -((start.getUTCDay() + 6) % 7)), extra = [];
    for (var m = thisMon; m >= firstMon; m = add(m, -7)) if (!have[iso(m)]) extra.push({ type: "week", start: iso(m), interruptions: [] });
    extra.forEach(function (row) {   // place it above the first row that is older
      var at = rows.findIndex(function (r) { var k = r.type === "week" ? r.start : r.type === "marker" ? r.date : null; return k && k < row.start; });
      rows.splice(at < 0 ? rows.length : at, 0, row);
    });
    rows.forEach(function (r) {
      if (r.type === "marker") { h += '<div class="marker">' + esc(validDate(r.date) ? nice(d(r.date)) : r.date) + " · " + esc(r.text) + "</div>"; return; }
      if (r.type === "gap") { h += '<div class="gap"><span>—</span><span>' + esc(r.from) + "–" + esc(r.to) + "</span><span>" + esc(r.text) + "</span></div>"; return; }
      var mon = d(r.start), fri = add(mon, 4), days = "", hasSeries = fri >= start;
      for (var i = 4; i >= 0; i--) {   // newest first: Fri at the left
        var day = add(mon, i), key = iso(day), lab = DAY[day.getUTCDay()] + " " + day.getUTCDate(), s = sm[key];
        if (s) days += '<a class="day" href="sheet.html?d=' + key + '">' + pic(s, "sh", "Shadow Practice, " + nice(day)) + lab + "</a>";
        else if (day > now && day >= start) days += '<span class="day"><span class="next"></span>' + lab + "</span>";
        else days += '<span class="day"><span class="none"></span>' + lab + "</span>";
      }
      var works = S.works.filter(function (w) { return !w.ongoing && validDate(w.made) && d(w.made) >= mon && d(w.made) <= add(mon, 6); });
      var other = works.map(function (w) {
        var img = w.images && w.images[0] ? '<img class="sh" src="' + esc(w.images[0].src) + '" alt="" loading="lazy">' : '<span class="none"></span>';
        return '<a class="work" href="' + workUrl(w) + '">' + img + "<span><b>" + esc(w.title) + "</b><br>" + esc(w.kind) + "</span></a>";
      }).join("") || '<span class="muted">—</span>';
      h += '<div class="wk"><span class="b">' + isoWeek(mon) + '</span><span class="b">' + mon.getUTCDate() + (mon.getUTCMonth() !== fri.getUTCMonth() ? " " + MON[mon.getUTCMonth()] : "") + "–" + nice(fri) + "</span>" +
        "<span>" + (r.interruptions || []).map(esc).join("<br>") + "</span>" +
        (hasSeries ? '<span class="days">' + days + "</span>" : '<span class="muted">—</span>') + "<span>" + other + "</span></div>";
    });
    return h;
  }

  // ---------- index of works ----------
  function index() {
    var term = (q.get("q") || "").toLowerCase(), kind = q.get("kind") || "";
    var kinds = ["Text", "Drawing series", "Drawing", "Painting", "Sculptural object"];
    var h = '<div class="row" style="padding-top:8px;padding-bottom:8px"><span></span><span class="links" style="font-weight:400"><span class="muted">Show:</span>' +
      '<a href="works.html"' + (!kind ? ' class="on"' : "") + ">All</a>" +
      kinds.map(function (k) { return '<a href="works.html?kind=' + encodeURIComponent(k) + '"' + (k === kind ? ' class="on"' : "") + ">" + (k === "Drawing series" ? k : k + "s") + "</a>"; }).join("") + "</span><span></span><span></span></div>";
    h += '<div class="row head"><span>No. ▼</span><span>Title</span><span class="k">Kind</span><span>Year</span></div>';
    var list = S.works.slice().sort(function (a, b) { return a.no < b.no ? 1 : -1; }).filter(function (w) {
      return (!kind || w.kind === kind) && (!term || (w.title + " " + w.kind + " " + (w.text || "")).toLowerCase().indexOf(term) >= 0);
    });
    if (!list.length) h += '<div class="panel"><p>Nothing matches.</p></div>';
    list.forEach(function (w) {
      h += '<div class="row index-row" role="button" tabindex="0" aria-expanded="false" data-no="' + esc(w.no) + '"><span>' + esc(w.no) + '</span><span class="t">' + esc(w.title) + '</span><span class="k">' + esc(w.kind) + (w.ongoing ? ", ongoing" : "") + "</span><span>" + esc(w.year) + "</span></div>";
      h += '<div class="panel" hidden data-panel="' + esc(w.no) + '">' + (w.spec ? '<p class="b">' + esc(w.spec) + "</p>" : "") + (w.text ? "<p>" + esc(w.text) + "</p>" : "") + thumbs(w) +
        '<span class="links"><a href="' + workUrl(w) + '">' + (w.ongoing ? "All sheets, day by day" : w.kind === "Text" ? "Read" : "Open") + " →</a></span></div>";
    });
    return h;
  }
  function thumbs(w) {
    var items = [];
    if (w.ongoing) items = sortedSheets().reverse().slice(0, 8).map(function (s) { return '<a href="sheet.html?d=' + s.date + '">' + pic(s, "pic", "Shadow Practice, " + nice(d(s.date))) + "</a>"; });
    else items = (w.images || []).map(function (im, i) { return '<a href="work.html?no=' + encodeURIComponent(w.no) + "#img" + i + '"><img src="' + esc(im.src) + '" alt="' + esc(im.caption || w.title) + '" loading="lazy"></a>'; });
    return items.length ? '<div class="thumbs">' + items.join("") + "</div>" : "";
  }
  function wireIndex() {
    document.querySelectorAll(".index-row").forEach(function (r) {
      function toggle() {
        var p = document.querySelector('[data-panel="' + r.dataset.no + '"]'), open = p.hidden;
        p.hidden = !open; r.setAttribute("aria-expanded", open); r.classList.toggle("b", open);
        if (open) history.replaceState(null, "", "#" + r.dataset.no);
      }
      r.addEventListener("click", toggle);
      r.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); } });
    });
    var openNo = location.hash.slice(1) || (S.works[0] && S.works.slice().sort(function (a, b) { return a.no < b.no ? 1 : -1; })[0].no);
    var r = document.querySelector('.index-row[data-no="' + openNo + '"]'); if (r) r.click();
  }

  // ---------- email drawings calendar ----------
  function emailDrawings() {
    var w = series(), sm = sheetsByDate(), start = d(S.seriesStart), list = sortedSheets();
    var no = {}; list.forEach(function (s, i) { no[s.date] = String(i + 1).padStart(3, "0"); });
    var h = '<div class="row b"><span>' + esc(w.no) + "</span><span>" + esc(w.title) + '</span><span class="k" style="font-weight:400">' + esc(w.kind) + ', ongoing</span><span style="font-weight:400">' + esc(w.year) + "</span></div>";
    h += '<div class="panel" style="border:0"><p class="b">' + esc(w.spec) + " / " + list.length + " sheet" + (list.length === 1 ? "" : "s") + " so far</p>" + (S.shadowText || [w.text]).map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("");
    h += '<p class="muted">Newest first. Today\'s sheet fills in here while I work, updated every few minutes. Grey marks a working day with no sheet.</p><div class="cal">';
    if (list.length) {
      // every working day from the newest sheet back to the first day of the series
      for (var day = d(list[list.length - 1].date); day >= start; day = add(day, -1)) {
        var wd = day.getUTCDay(); if (wd === 0 || wd === 6) continue;
        var key = iso(day), lab = DAY[wd] + " " + nice(day), s = sm[key];
        if (s) h += '<a class="c" href="sheet.html?d=' + key + '">' + pic(s, "pic", "Shadow Practice, " + nice(day)) + '<span><b>' + lab + "</b><br>sheet " + no[key] + (s.live && !s.signed && key === iso(today()) ? ' · <span class="now">drawing today</span>' : "") + (s.emails != null ? " · " + esc(s.emails) + " emails" : "") + "</span></a>";
        else h += '<span class="c"><span class="off"></span><span class="muted">' + lab + "</span></span>";
      }
    }
    h += "</div></div>";
    return h;
  }

  // ---------- one sheet ----------
  function sheet() {
    var list = sortedSheets(), key = q.get("d"), i = list.findIndex(function (s) { return s.date === key; }), w = series();
    if (i < 0) return '<div class="panel"><p>No sheet for that day. <a href="email-drawings.html">All sheets →</a></p></div>';
    var s = list[i], dt = d(s.date), prev = list[i - 1], next = list[i + 1];
    var h = '<div class="row b"><span>' + esc(w.no) + '</span><a href="email-drawings.html">' + esc(w.title) + '</a><span class="k" style="font-weight:400">Sheet ' + String(i + 1).padStart(3, "0") + '</span><span style="font-weight:400">' + nice(dt) + "</span></div>";
    h += '<div class="panel" style="border:0"><p class="b">' + DAY[dt.getUTCDay()] + " " + nice(dt) + (s.emails != null ? " / " + esc(s.emails) + " emails" : "") + (s.up != null ? " / " + esc(s.up) + " up, " + esc(s.across) + " across, " + esc(s.down) + " down" : "") + "</p>" +
      (s.note && !s.live ? '<p class="muted">' + esc(s.note) + "</p>" : "") + '<div class="big">' + pic(s, "full", "Shadow Practice, " + nice(dt)) + "</div>" + (s.live && !s.signed && s.date === iso(today()) ? '<p class="muted"><span class="now">Drawing today.</span> This sheet fills in while I work and updates every few minutes.</p>' : "") +
      '<span class="links">' + (prev ? '<a href="sheet.html?d=' + prev.date + '">← ' + nice(d(prev.date)) + "</a>" : "") + (next ? '<a href="sheet.html?d=' + next.date + '">' + nice(d(next.date)) + " →</a>" : "") + '<a href="index.html">That week in Attention Residue</a></span></div>';
    return h;
  }

  // ---------- one work or text ----------
  function work() {
    var w = S.works.filter(function (x) { return x.no === q.get("no"); })[0];
    if (!w) return '<div class="panel"><p>Not found. <a href="works.html">Back to the index →</a></p></div>';
    if (w.page) { location.replace(w.page); return ""; }
    document.title = w.title + " · " + S.name;
    var h = '<div class="row b"><span>' + esc(w.no) + "</span><span>" + esc(w.title) + '</span><span class="k" style="font-weight:400">' + esc(w.kind) + '</span><span style="font-weight:400">' + esc(w.year) + "</span></div>";
    h += '<div class="panel" style="border:0">' + (w.spec ? '<p class="b">' + esc(w.spec) + "</p>" : "") + (w.text ? "<p>" + esc(w.text) + "</p>" : "");
    if (w.body) h += '<div class="prose">' + w.body.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") + "</div>";
    if (w.images) h += '<div class="big">' + w.images.map(function (im, i) { return '<figure id="img' + i + '" style="margin:0"><img src="' + esc(im.src) + '" alt="' + esc(im.caption || w.title) + '">' + (im.caption ? '<figcaption class="muted" style="margin-top:6px">' + esc(im.caption) + "</figcaption>" : "") + "</figure>"; }).join("") + "</div>";
    h += '<span class="links"><a href="works.html#' + esc(w.no) + '">← Index</a><a href="index.html">Attention Residue</a></span></div>';
    return h;
  }

  // ---------- drawings from the controller's live data (live/data/, sent from the studio computer) ----------
  var INK = { black: "#24262a", blue: "#1f3f9c", red: "#c3262e", green: "#1f7a4a", violet: "#6a3c9c", purple: "#6a3c9c", orange: "#e0711d", pink: "#d6528f", brown: "#7a4b2a", turquoise: "#1a9aa6", teal: "#16777c", gray: "#777777" };
  var OPACITY = { f: .62, m: .72, s: .84, k: .9 };
  var SVGNS = "http://www.w3.org/2000/svg", shown = {};
  function getData(name) {
    return fetch("live/data/" + name + ".json?t=" + Date.now(), { cache: "no-store" }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); });
  }
  function drawMarks(svg, marks, animate) {
    marks.forEach(function (mark) {
      mark.paths.forEach(function (path) {
        var line = document.createElementNS(SVGNS, "polyline"), mid = path[Math.floor(path.length / 2)] || [];
        line.setAttribute("points", path.map(function (p) { return p[0] + "," + p[1]; }).join(" "));
        var c = mark.color || mark.pen;
        line.setAttribute("stroke", /^#[0-9a-f]{6}$/i.test(c || "") ? c : INK[c] || "#777777");
        line.setAttribute("stroke-opacity", OPACITY[mid[2]] || .75);
        if (animate) { line.setAttribute("pathLength", "1"); line.setAttribute("class", "fresh"); }
        svg.appendChild(line);
      });
    });
  }
  function fillDrawings() {
    document.querySelectorAll("svg.drawn").forEach(function (svg) {
      var day = svg.getAttribute("data-day");
      getData(day).then(function (sheet) { drawMarks(svg, sheet.marks, false); svg.setAttribute("data-count", sheet.marks.length); }).catch(function () {});
    });
  }
  function followToday() {
    var key = iso(today()), s = sheetsByDate()[key];
    if (!s || !s.live || s.signed || (page !== "email" && page !== "sheet" && page !== "timeline")) return;
    setInterval(function () {
      getData(key).then(function (sheet) {
        document.querySelectorAll('svg.drawn[data-day="' + key + '"]').forEach(function (svg) {
          var had = +(svg.getAttribute("data-count") || 0);
          if (sheet.marks.length > had) { drawMarks(svg, sheet.marks.slice(had), true); svg.setAttribute("data-count", sheet.marks.length); }
        });
      }).catch(function () {});
    }, 60000);
  }
  function mergeLive(days) {
    var sm = sheetsByDate();
    (days || []).forEach(function (day) {
      if (!validDate(day.date) || day.date < S.seriesStart) return;
      var s = sm[day.date];
      if (s && s.photo) return;               // a photograph of the paper wins
      if (s) { s.live = true; s.signed = day.signed; }
      else S.sheets.push({ date: day.date, live: true, signed: day.signed });
    });
  }

  var page = document.body.dataset.page, out = { timeline: timeline, email: emailDrawings, index: index, sheet: sheet, work: work }[page];
  var main = document.getElementById("main");
  function render() {
    document.getElementById("header").innerHTML = header(page === "sheet" ? "email" : page === "work" ? "index" : page);
    if (out) main.innerHTML = out();
    document.getElementById("footer").innerHTML = footer();
    if (page === "index") wireIndex();
    fillDrawings();
    followToday();
  }
  if (page === "about" || page === "work") render();
  else getData("days").then(mergeLive, function () {}).then(render);
})();
