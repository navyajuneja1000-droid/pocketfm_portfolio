/* Navya Juneja × Airtel Digital · vanilla JS, hash routing, no build step */
(function () {
  "use strict";
  var D = window.NJ, P = D.person;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var byId = function (id) { return D.cases.filter(function (c) { return c.id === id; })[0]; };

  /* ---------- icons (original, stroke) ---------- */
  var I = {
    home: '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
    work: '<rect x="3" y="7" width="18" height="13" rx="3"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M3 13h18"/>',
    lab: '<path d="M9 3h6"/><path d="M10 3v6L4.5 18.5A2 2 0 0 0 6.2 21h11.6a2 2 0 0 0 1.7-2.5L14 9V3"/><path d="M7 15h10"/>',
    fit: '<path d="M4 20v-3"/><path d="M9 20v-7"/><path d="M14 20v-11"/><path d="M19 20V5"/>',
    exp: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3 7l9 6 9-6"/>',
    cv: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M9 13h6M9 17h4"/>',
    dl: '<path d="M12 4v11"/><path d="M7 10l5 5 5-5"/><path d="M5 20h14"/>',
    ext: '<path d="M14 4h6v6"/><path d="M20 4l-9 9"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
    check: '<circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.5 2.5L16 9.5"/>',
    x: '<circle cx="12" cy="12" r="9"/><path d="M9 9l6 6M15 9l-6 6"/>',
    arrow: '<path d="M5 12h14"/><path d="M13 6l6 6-6 6"/>',
    back: '<path d="M19 12H5"/><path d="M11 6l-6 6 6 6"/>',
    phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
    in: '<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>'
  };
  function ic(n, extra) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"' + (extra || "") + ">" + I[n] + "</svg>"; }
  function pv(p) { var l = D.labels[p]; return l ? '<span class="pv ' + p + '" title="' + esc(l.tip) + '">' + esc(l.t) + "</span>" : ""; }
  function ext(u, t, cls) { return '<a class="btn ' + (cls || "ghost") + '" href="' + esc(u) + '" target="_blank" rel="noopener">' + esc(t) + " " + ic("ext") + "</a>"; }

  /* ---------- chrome ---------- */
  var NAV = [["#/", "Home", "home"], ["#/work", "Work", "work"], ["#/lab", "AI Lab", "lab"], ["#/fit", "JD fit", "fit"], ["#/experience", "Experience", "exp"], ["#/contact", "Contact", "mail"]];
  function chrome() {
    $("#hdr").innerHTML = '<div class="wrap"><a class="brand" href="#/"><span class="mark" aria-hidden="true">nj</span><span>Navya Juneja<small>Product Manager – AI/ML · for Airtel Digital</small></span></a>' +
      '<nav class="nav" aria-label="Primary">' + NAV.map(function (n) { return '<a href="' + n[0] + '">' + n[1] + "</a>"; }).join("") + "</nav>" +
      '<a class="btn" href="' + esc(P.cv) + '" target="_blank" rel="noopener">' + ic("cv") + "Resume</a>" +
      '<a class="cvmini" href="' + esc(P.cv) + '" target="_blank" rel="noopener">Resume</a></div>';
    $("#tabs").innerHTML = NAV.filter(function (n) { return n[2] !== "exp"; }).map(function (n) { return '<a href="' + n[0] + '">' + ic(n[2]) + "<span>" + n[1] + "</span></a>"; }).join("");
    $("#ftr").innerHTML = '<div class="wrap"><span>© 2026 Navya Juneja · An independent job-application portfolio. Not affiliated with or endorsed by Bharti Airtel or Airtel Digital. No Airtel logos or artwork are used.</span>' +
      '<span><a href="' + esc(P.portfolio) + '" target="_blank" rel="noopener">General portfolio</a> · <a href="' + esc(P.linkedin) + '" target="_blank" rel="noopener">LinkedIn</a> · <a href="mailto:' + esc(P.email) + '">' + esc(P.email) + "</a></span></div>";
  }
  function markNav(path) {
    var top = "#/" + (path.split("/")[1] || "");
    if (top === "#/case") top = "#/work";
    Array.prototype.forEach.call(document.querySelectorAll(".nav a, .tabs a"), function (a) {
      if (a.getAttribute("href") === top) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
  }

  /* ---------- shared blocks ---------- */
  function ring(n) {
    var r = 30, c = 2 * Math.PI * r;
    return '<svg viewBox="0 0 74 74"><circle class="bgc" cx="37" cy="37" r="' + r + '" fill="none" stroke-width="8"/><circle class="fgc" cx="37" cy="37" r="' + r + '" fill="none" stroke-width="8" stroke-dasharray="' + c.toFixed(1) + '" stroke-dashoffset="' + c.toFixed(1) + '" data-to="' + (c * (1 - n / 100)).toFixed(1) + '"/></svg>';
  }
  function meter(m) {
    return '<a class="card meter rise" href="#/' + (m.c === "lab" ? "lab" : "case/" + m.c) + '"><div class="ring">' + ring(m.n) + "<b>" + esc(m.ring) + '</b></div><div><div class="v">' + esc(m.v) + '</div><div class="l">' + esc(m.l) + "</div>" + pv(m.p) + "</div></a>";
  }
  function workCard(c) {
    return '<a class="card wc rise" href="#/case/' + c.id + '"><div class="top"><div class="row"><span class="org">' + esc(c.org) + '</span><span class="badge">' + esc(c.tag) + '</span></div><div class="big">' + esc(c.head.v) + '</div><div class="u">' + esc(c.head.u) + "</div></div>" +
      '<div class="body"><h3>' + esc(c.name) + "</h3><p>" + esc(c.hook) + '</p><div class="foot">' + pv(c.head.p) + '<span class="go">View ' + ic("arrow", ' width="14" height="14" style="vertical-align:-2px"') + "</span></div></div></a>";
  }
  function sec(inner, cls) { return '<section class="sec ' + (cls || "") + '"><div class="wrap">' + inner + "</div></section>"; }
  function head(eb, h, p, more) { return '<div class="sec-h"><div><div class="eyebrow">' + esc(eb) + "</div><h2>" + esc(h) + "</h2>" + (p ? "<p>" + esc(p) + "</p>" : "") + "</div>" + (more || "") + "</div>"; }

  /* ---------- views ---------- */
  function home() {
    var feat = ["mid", "reconos", "h2h", "phonepe-analytics"].map(byId);
    return '<section class="hero"><div class="wrap hero-in">' +
      '<div class="acct hero-acct rise"><figure class="ph"><img src="assets/portrait.jpg" alt="Portrait of Navya Juneja" width="600" height="750"><figcaption><b>Navya Juneja</b><span>PM – AI/ML</span></figcaption></figure><div class="ht"><div class="hi"><div><b>Hi, Airtel Digital team</b><span>' + esc(P.location) + "</span></div></div>" +
      "<h1>Customer-first product, built and checked with data.</h1>" +
      '<p class="lede">I find the customer and business problem, turn it into requirements and a success metric, then prototype it with AI-assisted development and measure whether it works. ~3 years across consumer products, fintech and 0→1 builds.</p>' +
      '<div class="cta"><a class="btn white" href="#/work">See the work ' + ic("arrow") + '</a><a class="btn line-w" href="' + esc(P.cv) + '" target="_blank" rel="noopener">' + ic("cv") + "Resume</a></div>" +
      '<div class="chips"><span>Product discovery</span><span>SQL & experimentation</span><span>AI-assisted prototyping</span><span>Human-in-the-loop automation</span></div></div></div>' +
      '<div class="card plan rise"><div class="plan-top"><div><div class="eyebrow">Your plan</div><h3 style="margin-top:8px">Product Manager – AI/ML</h3></div><span class="tag">Recommended</span></div>' +
      '<div class="price">~3 yrs <small>experience</small></div><ul>' +
      ["0→1 product from discovery to launch (H2H, ~$95K in 2 months)", "SQL-led RCA and split-traffic experiments at PhonePe scale", "2 live products built with AI-assisted development", "Automation judged on precision, with a person for the uncertain cases"].map(function (b) { return "<li>" + ic("check") + "<span>" + esc(b) + "</span></li>"; }).join("") +
      '</ul><div class="val"><span>Notice: <b>Available</b></span><a href="#/contact"><b style="color:var(--red-2)">Get in touch →</b></a></div></div>' +
      "</div></section>" +
      sec('<nav class="qa" aria-label="Quick links">' +
        [["#/work", "work", "Work"], ["#/lab", "lab", "AI Lab"], ["#/fit", "fit", "JD fit"], ["#/experience", "exp", "Experience"], [P.cv, "cv", "Resume"], ["#/contact", "mail", "Contact"]].map(function (q) {
          return '<a href="' + esc(q[0]) + '"' + (q[1] === "cv" ? ' target="_blank" rel="noopener"' : "") + "><i>" + ic(q[1]) + "</i>" + q[2] + "</a>"; }).join("") + "</nav>", "") +
      sec(head("Usage", "What the numbers say", "Every figure is labelled: what happened, what I built, and what was measured on synthetic data.") + '<div class="grid g3">' + D.meters.map(meter).join("") + "</div>") +
      sec(head("Featured", "Built, shipped, measured", null, '<a class="more" href="#/work">All work →</a>') + '<div class="grid g4">' + feat.map(workCard).join("") + "</div>") +
      sec(head("How I work", "Discover → define → prioritise → build → evaluate") + '<div class="loop">' + D.loop.map(function (s) {
        return '<a class="card rise" href="#/' + (s.c === "lab" ? "lab" : "case/" + s.c) + '"><h3>' + esc(s.k) + "</h3><p>" + esc(s.d) + "</p></a>"; }).join("") + "</div>") +
      sec(head("Straight talk", "What I've done with AI, and what I haven't") + scopeBlock());
  }
  function scopeBlock() {
    return '<div class="scope"><div class="card yes"><h3>Done</h3><ul>' + D.scope.have.map(function (s) { return "<li>" + ic("check") + "<span>" + esc(s) + "</span></li>"; }).join("") +
      '</ul></div><div class="card no"><h3>Not done (yet)</h3><ul>' + D.scope.havent.map(function (s) { return "<li>" + ic("x") + "<span>" + esc(s) + "</span></li>"; }).join("") +
      '</ul></div></div><p class="note">' + esc(D.scope.note) + "</p>";
  }

  var filter = "all";
  function work() {
    var list = D.cases.filter(function (c) { return filter === "all" || c.cat === filter; });
    return sec('<div class="crumbs"><a href="#/">Home</a> / Work</div>' + head("Work", "Plans that shipped", "Pick a category. Each card opens the problem, what I did, how it was measured, and what it would mean at Airtel.") +
      '<div class="filters" role="group" aria-label="Filter work">' + D.cats.map(function (c) { return '<button type="button" data-f="' + c.id + '" aria-pressed="' + (c.id === filter) + '">' + esc(c.t) + "</button>"; }).join("") + "</div>" +
      '<div class="grid g3" id="wlist">' + list.map(workCard).join("") + "</div>");
  }

  function kase(id) {
    var c = byId(id); if (!c) return notFound();
    var i = D.cases.indexOf(c), prev = D.cases[(i - 1 + D.cases.length) % D.cases.length], next = D.cases[(i + 1) % D.cases.length];
    var links = (c.links || []).map(function (l, k) { return ext(l.u, l.t, k ? "ghost" : ""); }).join("") + (c.deck ? ext(c.deck.u, c.deck.t, "ghost") : "");
    var media = (c.media || []).map(function (m) {
      return "<figure>" + (m.type === "video" ? '<video src="' + esc(m.src) + '" poster="' + esc(m.poster) + '" controls muted playsinline preload="none" aria-label="' + esc(m.alt) + '"></video>' : '<img src="' + esc(m.src) + '" alt="' + esc(m.alt) + '" loading="lazy">') + "<figcaption>" + esc(m.alt) + "</figcaption></figure>"; }).join("");
    return sec('<div class="crumbs"><a href="#/">Home</a> / <a href="#/work">Work</a> / ' + esc(c.name) + "</div>" +
      '<div class="card case-hero rise"><div><div class="eyebrow">' + esc(c.org) + " · " + esc(c.when) + "</div><h1 style=\"margin-top:10px\">" + esc(c.name) + '</h1><div class="kick">' + esc(c.kicker) + '</div><div class="hook">' + esc(c.hook) + '</div><div class="links">' + links + "</div></div>" +
      '<div class="statbox"><div class="v">' + esc(c.head.v) + '</div><div class="u">' + esc(c.head.u) + "</div>" + pv(c.head.p) + "</div></div>" +
      '<div class="story"><div class="card rise"><h3><i>1</i>The problem</h3><p>' + esc(c.problem) + '</p></div><div class="card rise"><h3><i>2</i>What I did</h3><ul>' + c.did.map(function (d) { return "<li>" + esc(d) + "</li>"; }).join("") +
      '</ul></div><div class="card rise"><h3><i>3</i>Where it landed</h3><p>' + esc(c.landed) + "</p></div></div>" +
      '<div class="mgrid">' + c.metrics.map(function (m) { return '<div class="card m"><div class="v">' + esc(m.v) + '</div><div class="l">' + esc(m.l) + "</div>" + pv(m.p) + "</div>"; }).join("") + "</div>" +
      (c.eval && c.eval.length ? '<div class="sec-h" style="margin-top:28px"><div><div class="eyebrow">Evaluation</div><h2 style="font-size:22px">How it was judged</h2></div></div><div class="card" style="overflow-x:auto"><table class="evl"><tbody>' + c.eval.map(function (r) { return "<tr><th scope=\"row\">" + esc(r[0]) + "</th><td>" + esc(r[1]) + "</td></tr>"; }).join("") + "</tbody></table></div>" : "") +
      (media ? '<div class="media">' + media + "</div>" : "") +
      (c.airtel ? '<div class="callout">' + pv("hypothesis") + "<p><b>At Airtel:</b> " + esc(c.airtel) + "</p></div>" : "") +
      '<div class="next"><a class="btn ghost" href="#/case/' + prev.id + '">' + ic("back") + esc(prev.name) + '</a><a class="btn ghost" href="#/case/' + next.id + '">' + esc(next.name) + " " + ic("arrow") + "</a></div>");
  }

  function lab() {
    var L = D.lab;
    return sec('<div class="crumbs"><a href="#/">Home</a> / AI Lab</div>' + head("AI Lab", "Let the system act only when it is sure", L.intro) +
      '<div class="lab"><div class="card"><h3>Confidence bar</h3><p class="muted" style="font-size:14px">Cases at or above the bar update automatically. Everything below goes to a person for review.</p>' +
      '<div class="slider"><label for="thr"><span>Auto-apply when match score ≥</span><output id="thrv">0.80</output></label><input id="thr" type="range" min="0.30" max="0.98" step="0.01" value="0.80" aria-describedby="labdisc"></div>' +
      '<div class="kpis"><div class="kpi"><b id="k-cov">–</b><span>coverage: handled with no person</span></div><div class="kpi"><b id="k-prec">–</b><span>precision of automatic updates</span></div><div class="kpi"><b id="k-q">–</b><span>sent to manual review</span></div><div class="kpi" id="k-wrongbox"><b id="k-wrong">–</b><span>wrong automatic updates</span></div></div>' +
      '<p class="disc" id="labdisc">' + esc(L.disclaimer) + "</p></div>" +
      '<div class="card"><h3>Where the bar cuts</h3><p class="muted" style="font-size:14px">Score distribution of the 1,000 invented matches. Right of the line is automated.</p><svg id="dist" class="dist" viewBox="0 0 520 220" role="img" aria-label="Histogram of match scores for correct and incorrect matches, with the threshold line"></svg>' +
      '<div class="legend"><span><i style="background:#0B8A4B"></i>Correct match</span><span><i style="background:#E40000"></i>Wrong match</span><span><i style="background:#16161A"></i>Confidence bar</span></div>' +
      '<div class="flow"><div><b id="f-in">1,000</b>bank replies in</div><div><b id="f-auto">–</b>auto-applied</div><div><b id="f-man">–</b>to a person</div></div></div></div>') +
      sec(head("Scorecard", "How I evaluate an automated feature", "Six questions I answer before calling an AI-assisted feature 'done'.") + '<div class="card" style="overflow-x:auto"><table class="evl"><thead><tr><th scope="col">Measure</th><th scope="col">What it asks</th><th scope="col">In my MID build</th></tr></thead><tbody>' +
        L.scorecard.map(function (r) { return '<tr><th scope="row">' + esc(r[0]) + "</th><td>" + esc(r[1]) + "</td><td>" + esc(r[2]) + "</td></tr>"; }).join("") + "</tbody></table></div>") +
      sec(head("Choosing the tool", "Rules, ML or an LLM?", "Identifying the AI use case is a product decision before it is a technical one.") + '<div class="rvm">' + L.rules_vs_ml.map(function (r) { return '<div class="card rise"><h3>' + esc(r.k) + "</h3><p>" + esc(r.d) + "</p></div>"; }).join("") + "</div>") +
      sec(head("Straight talk", "What I've done with AI, and what I haven't") + scopeBlock());
  }

  /* deterministic invented data for the lab */
  var LAB = (function () {
    var s = 7, rnd = function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
    var norm = function () { var u = 0, v = 0; while (!u) u = rnd(); while (!v) v = rnd(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
    var out = [], i, x;
    for (i = 0; i < 1000; i++) {
      var ok = i < 930; // 93% of invented replies are correct matches
      x = ok ? 0.86 + norm() * 0.08 : 0.55 + norm() * 0.13;
      out.push({ ok: ok, x: Math.max(0.01, Math.min(0.999, x)) });
    }
    return out;
  })();
  function labWire() {
    var thr = $("#thr"); if (!thr) return;
    var svg = $("#dist"), W = 520, H = 220, pad = 24, bins = 40, lo = 0.2, hi = 1;
    var hOk = new Array(bins).fill(0), hBad = new Array(bins).fill(0);
    LAB.forEach(function (d) { var b = Math.min(bins - 1, Math.max(0, Math.floor((d.x - lo) / (hi - lo) * bins))); (d.ok ? hOk : hBad)[b]++; });
    var mx = Math.max.apply(null, hOk.map(function (v, i) { return v + hBad[i]; }));
    var bw = (W - pad * 2) / bins, base = "";
    for (var i = 0; i < bins; i++) {
      var x = pad + i * bw, h1 = hOk[i] / mx * (H - 50), h2 = hBad[i] / mx * (H - 50);
      base += '<rect x="' + (x + 1).toFixed(1) + '" y="' + (H - 26 - h1).toFixed(1) + '" width="' + (bw - 2).toFixed(1) + '" height="' + h1.toFixed(1) + '" fill="#0B8A4B" rx="2"/>';
      base += '<rect x="' + (x + 1).toFixed(1) + '" y="' + (H - 26 - h1 - h2).toFixed(1) + '" width="' + (bw - 2).toFixed(1) + '" height="' + h2.toFixed(1) + '" fill="#E40000" rx="2"/>';
    }
    base += '<line x1="' + pad + '" x2="' + (W - pad) + '" y1="' + (H - 26) + '" y2="' + (H - 26) + '" stroke="#C9C9D1"/>';
    [0.2, 0.4, 0.6, 0.8, 1].forEach(function (t) { var x = pad + (t - lo) / (hi - lo) * (W - pad * 2); base += '<text x="' + x + '" y="' + (H - 8) + '" font-size="11" text-anchor="middle" fill="#62626C" font-family="Inter,sans-serif">' + t.toFixed(1) + "</text>"; });
    function upd() {
      var t = +thr.value, auto = LAB.filter(function (d) { return d.x >= t; }), wrong = auto.filter(function (d) { return !d.ok; }).length;
      var cov = auto.length / LAB.length, prec = auto.length ? (auto.length - wrong) / auto.length : 1;
      $("#thrv").textContent = t.toFixed(2);
      thr.style.setProperty("--p", ((t - 0.3) / (0.98 - 0.3) * 100).toFixed(1) + "%");
      $("#k-cov").textContent = (cov * 100).toFixed(1) + "%";
      $("#k-prec").textContent = (prec * 100).toFixed(1) + "%";
      $("#k-q").textContent = (LAB.length - auto.length).toLocaleString("en-IN");
      $("#k-wrong").textContent = wrong;
      $("#k-wrongbox").className = "kpi " + (wrong ? "bad" : "good");
      $("#f-auto").textContent = auto.length.toLocaleString("en-IN");
      $("#f-man").textContent = (LAB.length - auto.length).toLocaleString("en-IN");
      var x = pad + (t - lo) / (hi - lo) * (W - pad * 2);
      svg.innerHTML = base + '<rect x="' + x + '" y="8" width="' + (W - pad - x) + '" height="' + (H - 34) + '" fill="#E40000" opacity=".05"/><line x1="' + x + '" x2="' + x + '" y1="8" y2="' + (H - 26) + '" stroke="#16161A" stroke-width="2" stroke-dasharray="4 3"/><text x="' + (x + 6) + '" y="20" font-size="11" font-weight="700" fill="#16161A" font-family="Inter,sans-serif">auto →</text><text x="' + (x - 6) + '" y="20" font-size="11" font-weight="700" fill="#62626C" text-anchor="end" font-family="Inter,sans-serif">← review</text>';
    }
    thr.addEventListener("input", upd); upd();
  }

  function fit() {
    var A = D.airtel;
    return sec('<div class="crumbs"><a href="#/">Home</a> / JD fit</div>' + head("Coverage map", "The JD, mapped to evidence", "Each competency from the role, with signal strength and the work that backs it. Tap a row for the proof.") +
      '<div class="siglegend" style="margin-bottom:16px"><span><span class="sig s4"><i></i><i></i><i></i><i></i></span>Done it, with results</span><span><span class="sig s3"><i></i><i></i><i></i><i></i></span>Done it, smaller scope</span><span><span class="sig s1"><i></i><i></i><i></i><i></i></span>Not done; how I would cover it</span></div>' +
      '<div class="grid">' + D.fit.map(function (g) {
        return '<div class="card fit-g rise"><h3>' + esc(g.g) + "</h3>" + g.items.map(function (it) {
          return '<a class="fit-row" href="#/' + (it.c === "lab" ? "lab" : "case/" + it.c) + '"><span class="k">' + esc(it.k) + '</span><span class="sig s' + it.s + '" role="img" aria-label="Signal ' + it.s + ' of 4"><i></i><i></i><i></i><i></i></span><span class="e">' + esc(it.e) + '</span><span class="ar">' + ic("arrow", ' width="16" height="16"') + "</span></a>"; }).join("") + "</div>"; }).join("") + "</div>" +
      '<p class="small" style="margin-top:12px">This is my own reading of the job description, not an ATS score.</p>') +
      sec(head("Context", "What Airtel has said in public") + '<div class="grid g2">' + A.facts.map(function (f) { return '<div class="card fact">' + pv("sourced") + "<p>" + esc(f.t) + '</p><a href="' + esc(f.u) + '" target="_blank" rel="noopener">Source: ' + esc(f.src) + " ↗</a></div>"; }).join("") + "</div>") +
      sec(head("First 90 days", "Where I would start", "Hypotheses from public information only. I'd test each against Airtel's data before committing to any.") + '<div class="grid g3">' + A.ideas.map(function (d) { return '<div class="card idea rise">' + pv("hypothesis") + "<h3>" + esc(d.k) + "</h3><p>" + esc(d.d) + '</p><div class="mt"><b>Metric:</b> ' + esc(d.m) + "</div></div>"; }).join("") + "</div>");
  }

  function experience() {
    return sec('<div class="crumbs"><a href="#/">Home</a> / Experience</div>' + head("Experience", "~3 years, three roles", null, '<a class="btn" href="' + esc(P.cv) + '" target="_blank" rel="noopener">' + ic("cv") + "Resume</a>") +
      '<div class="tl">' + D.roles.map(function (r) {
        return '<article class="card role rise"><div class="lg"><img src="' + esc(r.logo) + '" alt="' + esc(r.org) + ' logo"></div><div><h3>' + esc(r.org) + " · " + esc(r.role) + '</h3><div class="meta"><span>' + esc(r.when) + "</span><span>" + esc(r.where) + '</span><a href="#/case/' + r.c + '">Case study →</a></div>' + (r.line ? '<div class="line">' + esc(r.line) + "</div>" : "") +
          r.groups.map(function (g) { return "<h4>" + esc(g.h) + "</h4><ul>" + g.b.map(function (b) { return "<li>" + esc(b) + "</li>"; }).join("") + "</ul>"; }).join("") + "</div></article>"; }).join("") + "</div>") +
      sec(head("Projects", "Independent builds and research") + '<div class="grid g4">' + ["mid", "reconos", "foundit", "upi"].map(byId).map(workCard).join("") + "</div>") +
      sec(head("Education", "Where I studied") + '<div class="grid g2">' + D.education.map(function (e) {
        return '<div class="card role"><div class="lg"><img src="' + esc(e.logo) + '" alt="' + esc(e.org) + ' logo"></div><div><h3>' + esc(e.org) + '</h3><div class="meta"><span>' + esc(e.what) + "</span><span>" + esc(e.when) + "</span><span>" + esc(e.where) + '</span></div><div class="line" style="font-style:normal">' + esc(e.note) + "</div></div></div>"; }).join("") + "</div>") +
      sec('<div class="grid g2"><div>' + head("Leadership", "Teams and mentoring") + '<div class="card list">' + D.leadership.map(li).join("") + "</div></div><div>" + head("Achievements", "Pitches and competitions") + '<div class="card list">' + D.achievements.map(li).join("") + "</div></div></div>") +
      sec('<div class="grid g2"><div>' + head("Certifications", "Completed") + '<div class="card list">' + D.certs.map(function (c) { return '<div class="it"><span><b>' + esc(c[0]) + "</b><br><span class=\"muted\">" + esc(c[1]) + "</span></span><span>" + esc(c[2]) + "</span></div>"; }).join("") + "</div></div><div>" +
        head("Skills", "Toolkit") + '<div class="skills">' + D.skills.map(function (g) { return '<div class="card"><h4>' + esc(g.g) + '</h4><div class="pills">' + g.s.map(function (s) { return "<span>" + esc(s) + "</span>"; }).join("") + "</div></div>"; }).join("") + "</div></div></div>");
  }
  function li(r) { return '<div class="it"><span>' + esc(r[0]) + "</span><span>" + esc(r[1]) + "</span></div>"; }

  function contact() {
    return sec('<div class="crumbs"><a href="#/">Home</a> / Contact</div><div class="contact"><div class="acct"><img class="cph" src="assets/portrait.jpg" alt="Portrait of Navya Juneja" width="600" height="750"><div class="eyebrow" style="color:#fff;opacity:.85">Get in touch</div><h2 style="color:#fff;margin-top:10px;position:relative;z-index:1">Let\'s talk about the PM – AI/ML role.</h2><p class="lede" style="font-size:15px">I reply within a day. The CV is one page and matches every number on this site.</p><ul class="cl">' +
      '<li><a href="mailto:' + esc(P.email) + '">' + ic("mail") + esc(P.email) + "</a></li>" +
      '<li><a href="' + esc(P.phoneHref) + '">' + ic("phone") + esc(P.phone) + "</a></li>" +
      '<li><a href="' + esc(P.linkedin) + '" target="_blank" rel="noopener">' + ic("in") + esc(P.linkedinShort) + "</a></li>" +
      '<li><a href="' + esc(P.portfolio) + '" target="_blank" rel="noopener">' + ic("globe") + "General portfolio</a></li>" +
      '<li><a href="' + esc(P.cv) + '" target="_blank" rel="noopener">' + ic("cv") + "Open resume (PDF, 1 page)</a></li></ul></div>" +
      '<form class="card" id="cform"><div><div class="eyebrow">Compose</div><h3 style="margin-top:8px">Draft an email</h3><p class="small">This opens your email app with the message filled in. Nothing is sent from this site.</p></div>' +
      '<div class="fld"><label for="cn">Your name</label><input id="cn" autocomplete="name" required></div>' +
      '<div class="fld"><label for="ct">What would you like?</label><select id="ct"><option>Schedule an interview for Product Manager – AI/ML</option><option>An intro call</option><option>A question about a case study</option></select></div>' +
      '<div class="fld"><label for="cm">Message (optional)</label><textarea id="cm" placeholder="A good time to talk, or anything you\'d like me to prepare."></textarea></div>' +
      '<button class="btn" type="submit">' + ic("mail") + "Open in email</button></form></div>");
  }
  function contactWire() {
    var f = $("#cform"); if (!f) return;
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var n = $("#cn").value.trim(), t = $("#ct").value, m = $("#cm").value.trim();
      var body = "Hi Navya,\n\n" + t + ".\n\n" + (m ? m + "\n\n" : "") + "Best,\n" + n;
      location.href = "mailto:" + P.email + "?subject=" + encodeURIComponent(t + " · Airtel Digital") + "&body=" + encodeURIComponent(body);
    });
  }
  function notFound() { return sec('<h2 style="margin-top:30px">No signal here.</h2><p class="muted">That page doesn\'t exist.</p><a class="btn" href="#/">Go home</a>'); }

  /* ---------- router ---------- */
  var titles = { "": "Home", work: "Work", lab: "AI Lab", fit: "JD fit", experience: "Experience", contact: "Contact" };
  function route() {
    var h = location.hash.replace(/^#/, "") || "/", parts = h.split("/").filter(Boolean), v = $("#view"), html, t;
    switch (parts[0] || "") {
      case "": html = home(); break;
      case "work": html = work(); break;
      case "case": html = kase(parts[1]); t = (byId(parts[1]) || {}).name; break;
      case "lab": html = lab(); break;
      case "fit": html = fit(); break;
      case "experience": html = experience(); break;
      case "contact": html = contact(); break;
      default: html = notFound();
    }
    v.innerHTML = html;
    document.title = (t || titles[parts[0] || ""] || "Not found") + " · Navya Juneja × Airtel Digital, PM – AI/ML";
    markNav("/" + (parts[0] || ""));
    window.scrollTo(0, 0);
    if (route.n++) v.focus({ preventScroll: true });
    labWire(); contactWire();
    Array.prototype.forEach.call(v.querySelectorAll("[data-f]"), function (b) {
      b.addEventListener("click", function () { filter = b.getAttribute("data-f"); var y = window.scrollY; route(); window.scrollTo(0, y); });
    });
    requestAnimationFrame(function () { requestAnimationFrame(function () {
      Array.prototype.forEach.call(v.querySelectorAll(".fgc"), function (c) { c.style.strokeDashoffset = c.getAttribute("data-to"); });
    }); });
  }
  route.n = 0;
  chrome();
  window.addEventListener("hashchange", route);
  route();
})();
