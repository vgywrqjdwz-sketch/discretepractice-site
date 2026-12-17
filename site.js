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
    var h = '<div class="intro"><h1 style="margin:0 0 4px;font-size:13px">Attention Residue</h1><p class="muted" style="margin:0 0 14px">the context switching tax, week by week</p><p>A running record of the practice, week by week: the work that got made, the obligations that interrupted it, and the stretches where nothing was made at all. Since ' + nice(start) + ' each working day also leaves a drawing made from that day\'s email, a Shadow Practice in which the interruptions themselves become material.</p></div>';
    h += '<div class="wk head"><span>Week</span><span>Dates</span><span>Interruptions</span><span>Shadow Practice, Mon–Fri</span><span>Other work made</span></div>';
    S.timeline.forEach(function (r) {
      if (r.type === "marker") { h += '<div class="marker">' + esc(validDate(r.date) ? nice(d(r.date)) : r.date) + " · " + esc(r.text) + "</div>"; return; }
      if (r.type === "gap") { h += '<div class="gap"><span>—</span><span>' + esc(r.from) + "–" + esc(r.to) + "</span><span>" + esc(r.text) + "</span></div>"; return; }
      var mon = d(r.start), fri = add(mon, 4), days = "", hasSeries = fri >= start;
      for (var i = 0; i < 5; i++) {
        var day = add(mon, i), key = iso(day), lab = DAY[day.getUTCDay()] + " " + day.getUTCDate(), s = sm[key];
        if (s) days += '<a class="day" href="sheet.html?d=' + key + '"><img class="sh" src="' + esc(s.img) + '" alt="Email drawing, ' + nice(day) + '" loading="lazy">' + lab + "</a>";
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
    if (w.ongoing) items = sortedSheets().reverse().slice(0, 8).map(function (s) { return '<a href="sheet.html?d=' + s.date + '"><img src="' + esc(s.img) + '" alt="Email drawing, ' + nice(d(s.date)) + '" loading="lazy"></a>'; });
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
    var w = series(), sm = sheetsByDate(), start = d(S.seriesStart), now = today();
    var months = [], m = new Date(Date.UTC(start.getUTCFullYear(), start.getUTCMonth(), 1)), last = sortedSheets().length ? d(sortedSheets().slice(-1)[0].date) : now;
    var end = last > now ? last : now;
    while (m <= end) { months.push(iso(m).slice(0, 7)); m = new Date(Date.UTC(m.getUTCFullYear(), m.getUTCMonth() + 1, 1)); }
    months.reverse();
    var cur = q.get("m") && months.indexOf(q.get("m")) >= 0 ? q.get("m") : months[0];
    var h = '<div class="row b"><span>' + esc(w.no) + "</span><span>" + esc(w.title) + '</span><span class="k" style="font-weight:400">' + esc(w.kind) + ', ongoing</span><span style="font-weight:400">' + esc(w.year) + "</span></div>";
    h += '<div class="panel" style="border:0"><p class="b">' + esc(w.spec) + " / " + S.sheets.length + " sheet" + (S.sheets.length === 1 ? "" : "s") + " so far</p><p>" + esc(w.text) + "</p>";
    h += '<div class="months">' + months.map(function (k) { var dt = d(k); return '<a href="email-drawings.html?m=' + k + '"' + (k === cur ? ' class="on"' : "") + ">" + MONTH[dt.getUTCMonth()] + " " + dt.getUTCFullYear() + "</a>"; }).join("") + '<span class="muted" style="font-weight:400">· newest first</span></div>';
    h += '<div class="cal"><span class="head">Mon</span><span class="head">Tue</span><span class="head">Wed</span><span class="head">Thu</span><span class="head">Fri</span>';
    var first = d(cur), mon = add(first, -((first.getUTCDay() + 6) % 7)), lastDay = new Date(Date.UTC(first.getUTCFullYear(), first.getUTCMonth() + 1, 0));
    var no = {}; sortedSheets().forEach(function (s, i) { no[s.date] = String(i + 1).padStart(3, "0"); });
    for (var day = mon; day <= lastDay; day = add(day, 1)) {
      var wd = day.getUTCDay(); if (wd === 0 || wd === 6) continue;
      var key = iso(day), lab = DAY[wd] + " " + day.getUTCDate() + (day.getUTCMonth() !== first.getUTCMonth() ? " " + MON[day.getUTCMonth()] : ""), s = sm[key];
      if (s) h += '<a class="c" href="sheet.html?d=' + key + '"><img class="pic" src="' + esc(s.img) + '" alt="Email drawing, ' + nice(day) + '" loading="lazy"><span><b>' + lab + "</b> · sheet " + no[key] + (s.emails != null ? "<br>" + esc(s.emails) + " emails" : "") + "</span></a>";
      else if (day > now && day >= start) h += '<span class="c"><span class="next"></span><span class="muted">' + lab + "</span></span>";
      else if (day < start) h += '<span class="c" aria-hidden="true"></span>';
      else h += '<span class="c"><span class="off"></span><span class="muted">' + lab + "</span></span>";
    }
    h += '</div><p class="muted">Grey: a working day with no sheet. Dashed: days still to come.</p></div>';
    return h;
  }

  // ---------- one sheet ----------
  function sheet() {
    var list = sortedSheets(), key = q.get("d"), i = list.findIndex(function (s) { return s.date === key; }), w = series();
    if (i < 0) return '<div class="panel"><p>No sheet for that day. <a href="email-drawings.html">All sheets →</a></p></div>';
    var s = list[i], dt = d(s.date), prev = list[i - 1], next = list[i + 1];
    var h = '<div class="row b"><span>' + esc(w.no) + '</span><a href="email-drawings.html">' + esc(w.title) + '</a><span class="k" style="font-weight:400">Sheet ' + String(i + 1).padStart(3, "0") + '</span><span style="font-weight:400">' + nice(dt) + "</span></div>";
    h += '<div class="panel" style="border:0"><p class="b">' + DAY[dt.getUTCDay()] + " " + nice(dt) + (s.emails != null ? " / " + esc(s.emails) + " emails" : "") + (s.up != null ? " / " + esc(s.up) + " up, " + esc(s.across) + " across, " + esc(s.down) + " down" : "") + "</p>" +
      (s.note ? '<p class="muted">' + esc(s.note) + "</p>" : "") + '<div class="big"><img src="' + esc(s.img) + '" alt="Email drawing, ' + nice(dt) + '"></div>' +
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

  var page = document.body.dataset.page, out = { timeline: timeline, email: emailDrawings, index: index, sheet: sheet, work: work }[page];
  var main = document.getElementById("main");
  document.getElementById("header").innerHTML = header(page === "sheet" ? "email" : page === "work" ? "index" : page);
  if (out) main.innerHTML = out();
  document.getElementById("footer").innerHTML = footer();
  if (page === "index") wireIndex();
})();
