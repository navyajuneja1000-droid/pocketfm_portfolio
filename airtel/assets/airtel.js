/* Navya × Airtel Payments Bank: app logic (vanilla JS, no build step) */
(function () {
  "use strict";
  var D = window.NJ, P = D.person;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var byId = {}; D.products.forEach(function (p) { byId[p.id] = p; });
  var claims = D.claimOrder.filter(function (id) { return byId[id]; });
  var cno = function (id) { return "CLM-" + String(claims.indexOf(id) + 1).padStart(3, "0"); };
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var S = { tab: "want", vf: "all" };
  var MAIL = "mailto:" + P.email + "?subject=" + encodeURIComponent("Airtel Payments Bank · Product Manager, Insurance · Interview") + "&body=" + encodeURIComponent("Hi Navya,\n\nWe'd like to set up a conversation about the Product Manager role in the Insurance vertical at Airtel Payments Bank.\n\nSome times that work for us:\n\n");

  function pv(p) { var x = D.prov[p]; return x ? '<span class="pv ' + p + '" title="' + esc(x.tip) + '">' + x.label + "</span>" : ""; }
  function ic(d) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + d + "</svg>"; }
  var I = {
    check: ic('<path d="M5 12.5l4.5 4.5L19 7.5" stroke-linecap="round" stroke-linejoin="round"/>'),
    half: ic('<circle cx="12" cy="12" r="8"/><path d="M12 4v16" />'),
    clock: ic('<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2" stroke-linecap="round"/>'),
    x: ic('<path d="M6 6l12 12M18 6L6 18" stroke-linecap="round"/>'),
    plus: ic('<path d="M12 5v14M5 12h14" stroke-linecap="round"/>'),
    l: ic('<path d="M15 6l-6 6 6 6" stroke-linecap="round" stroke-linejoin="round"/>'),
    r: ic('<path d="M9 6l6 6-6 6" stroke-linecap="round" stroke-linejoin="round"/>'),
    ext: ic('<path d="M14 5h5v5M19 5l-8 8M18 14v4a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h4" stroke-linecap="round" stroke-linejoin="round"/>'),
    doc: ic('<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" stroke-linejoin="round"/><path d="M14 3v5h5" stroke-linejoin="round"/>'),
    mail: ic('<rect x="3.5" y="5.5" width="17" height="13" rx="2"/><path d="M4 7l8 6 8-6" stroke-linejoin="round"/>'),
    moon: ic('<path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z" stroke-linejoin="round"/>'),
    sun: ic('<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" stroke-linecap="round"/>')
  };

  /* ---------------- theme ---------------- */
  function isDark() { var t = document.documentElement.getAttribute("data-theme"); return t ? t === "dark" : (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches); }
  function themeBtn() { var b = $("#themeBtn"); b.innerHTML = isDark() ? I.sun : I.moon; b.setAttribute("aria-label", isDark() ? "Switch to light theme" : "Switch to dark theme"); }
  $("#themeBtn").onclick = function () { var t = isDark() ? "light" : "dark"; document.documentElement.setAttribute("data-theme", t); try { localStorage.setItem("napb_theme", t); } catch (e) {} themeBtn(); };
  themeBtn();

  /* ---------------- splash ---------------- */
  function splash() {
    var sp = $("#splash"), seen = false;
    try { seen = sessionStorage.getItem("napb_seen") === "1"; } catch (e) {}
    function done() { sp.classList.add("out"); setTimeout(function () { sp.classList.add("gone"); }, 520); try { sessionStorage.setItem("napb_seen", "1"); } catch (e) {} }
    if (seen || reduce || location.hash.indexOf("#/claim/") === 0) { sp.classList.add("gone"); return; }
    $("#spSkip").onclick = done;
    setTimeout(function () { $("#spMsg").textContent = "Consent verified"; sp.classList.add("done"); setTimeout(done, 1600); }, 1300);
  }

  /* ---------------- notice + hero ---------------- */
  function hero() {
    $("#notice").innerHTML = 'A portfolio for the Product Manager role in the Insurance vertical. Built from public information only. <a href="' + MAIL + '">Book an interview</a>';
    $("#hero").innerHTML =
      "<div>" +
        '<span class="eyebrow">Product Manager · Insurance · Airtel Payments Bank</span>' +
        "<h1>A payments PM,<br><em>covered</em> for insurance.</h1>" +
        '<p class="lede">~3 years making payments succeed at PhonePe, a pricing pivot from pay-later to pay-upfront, partner integrations with banks and PSPs, and two products I built myself. Laid out as a policy, with every number labelled by where it came from.</p>' +
        '<div class="row"><a class="pill red" href="' + MAIL + '">' + I.mail + 'Book an interview</a><a class="pill ghost" href="#cover">Check coverage</a><a class="pill ghost" href="' + P.resume + '" target="_blank" rel="noopener">' + I.doc + "Résumé</a></div>" +
        '<div class="ticks"><span>' + I.check + "Based in Gurgaon</span><span>" + I.check + "Every Result matches the CV</span><span>" + I.check + "Gaps marked as gaps</span></div>" +
      "</div>" +
      '<div class="policy" aria-label="Policy schedule">' +
        '<div class="pol-top"><img src="assets/portrait.jpg" alt="Portrait of Navya Juneja" width="64" height="64"><div><small>Policyholder</small><b>Navya Juneja</b></div><span class="st"><i></i>Active</span></div>' +
        '<div class="pol-body"><dl>' +
          "<div><dt>Plan</dt><dd>Product Manager, Insurance</dd></div>" +
          "<div><dt>Policy no.</dt><dd>NJ / APB / 2026</dd></div>" +
          "<div><dt>Sum assured</dt><dd>~3 years, payments product</dd></div>" +
          "<div><dt>Cover</dt><dd>Payments · Partners · Pricing · Research</dd></div>" +
          "<div><dt>Nominee</dt><dd>Your insurance roadmap</dd></div>" +
          "<div><dt>Waiting period</dt><dd>Insurance domain (<a href=\"#cover\">see schedule</a>)</dd></div>" +
          '<div class="full"><dt>Issued at</dt><dd>Gurgaon · Airtel Payments Bank\'s head office is in Gurugram</dd></div>' +
        "</dl></div>" +
        '<div class="pol-f"><span>Premium</span><span><b>₹0</b> per interview</span></div>' +
      "</div>";
  }
  function kpis() {
    var k = [["78→82%", "travel payment success at PhonePe"], ["₹15 Cr", "recovered in payment-processing leakages"], ["5+", "bank and PSP integrations, requirements to go-live"], ["53%", "cut in Cards onboarding TAT, on Salesforce"], ["~$95K", "gross bookings in 2 months (H2H launch)"], ["4.6×", "monthly sign-ups (65→300), organically"]];
    $("#kpis").innerHTML = k.map(function (x) { return '<div class="kpi"><b>' + x[0] + "</b><span>" + esc(x[1]) + "</span></div>"; }).join("");
  }

  /* ---------------- coverage schedule ---------------- */
  function dchips(ids) { return ids.map(function (id) { return '<a class="chip" href="#/claim/' + id + '">' + cno(id) + " · " + esc(byId[id].short) + "</a>"; }).join(""); }
  var TAG = { yes: ["yes", I.check, "Covered"], part: ["part", I.half, "Partly covered"], wait: ["wait", I.clock, "Waiting period"] };
  function cover() {
    var rows = S.tab === "want" ? D.fit.want : D.fit.doo;
    $("#cover").innerHTML =
      '<div class="sec-hd"><div><span class="eyebrow">Schedule of coverage</span><h2 class="h2">The JD, line by line</h2>' +
      '<p class="lede">Each line of the job description, with the evidence and a link to the work. Where I fall short, it says so: partly covered, or still in a waiting period.</p></div>' +
      '<div class="seg" role="tablist"><button role="tab" type="button" data-tab="want" aria-selected="' + (S.tab === "want") + '">What you need</button><button role="tab" type="button" data-tab="doo" aria-selected="' + (S.tab === "doo") + '">What you\'ll do</button></div></div>' +
      (S.tab === "want" ? '<div class="legend"><span class="tag yes">' + I.check + 'Covered</span><span class="tag part">' + I.half + 'Partly covered</span><span class="tag wait">' + I.clock + "Waiting period</span></div>" : '<div class="legend">What I\'ve already done that looks like the job.</div>') +
      '<div class="cov" role="tabpanel">' + rows.map(function (r) {
        var t = S.tab === "want" ? TAG[r.fit] : ["do", I.check, "Done before"];
        return '<div class="cv-row"><div class="rq">' + esc(r.req) + '</div><div><span class="tag ' + t[0] + '">' + t[1] + t[2] + '</span></div><div class="ev">' + esc(r.ev) + (r.drops.length ? '<div class="dl">' + dchips(r.drops) + "</div>" : "") + "</div></div>";
      }).join("") + "</div>";
    $$("[data-tab]", $("#cover")).forEach(function (b) { b.onclick = function () { S.tab = b.dataset.tab; cover(); }; });
  }

  /* ---------------- claims history ---------------- */
  function status(p) {
    if (/^(Live|Live prototype|Live build)$/.test(p.badge)) return ["live", "Live"];
    if (/^(Pitched to CEO|Placed 3rd|Proposed|Prototype)$/.test(p.badge)) return ["pend", p.badge];
    return ["", "Settled"];
  }
  function card(p) {
    var st = status(p);
    return '<article class="claim">' +
      '<div class="top"><span class="no">' + cno(p.id) + (p.date ? " · " + esc(p.date) : "") + '</span><span class="st ' + st[0] + '"><i></i>' + esc(st[1]) + "</span></div>" +
      "<h3>" + esc(p.short) + '</h3><p class="k">' + esc(p.kind) + "</p>" +
      '<p class="hook">' + esc(p.hook) + "</p>" +
      '<div class="amt"><b>' + esc(p.price.v) + "</b><span>" + esc(p.price.u) + "</span>" + pv(p.price.prov) + "</div>" +
      '<span class="cta2">View claim ' + I.r + "</span>" +
      '<a class="open" href="#/claim/' + p.id + '" aria-label="View claim: ' + esc(p.short) + '"></a>' +
    "</article>";
  }
  function claimsSec() {
    var list = claims.filter(function (id) { return S.vf === "all" || (D.vmap[id] || []).indexOf(S.vf) >= 0; }).map(function (id) { return byId[id]; });
    $("#claims").innerHTML =
      '<div class="sec-hd"><div><span class="eyebrow">Claims history</span><h2 class="h2">Thirteen claims, each one documented</h2>' +
      '<p class="lede">Case studies and shipped work, filed like claims: the problem, what I did, where it landed, and why it matters for APB\'s insurance vertical.</p></div>' +
      '<span class="fine">Showing ' + list.length + " of " + claims.length + "</span></div>" +
      '<div class="filters" role="group" aria-label="Filter claims">' + D.vcats.map(function (c) { return '<button type="button" data-vf="' + c.id + '" aria-pressed="' + (S.vf === c.id) + '">' + esc(c.name) + "</button>"; }).join("") + "</div>" +
      '<div class="grid">' + list.map(card).join("") + "</div>";
    $$("[data-vf]", $("#claims")).forEach(function (b) { b.onclick = function () { S.vf = b.dataset.vf; claimsSec(); }; });
  }

  /* ---------------- claim sheet ---------------- */
  var lastFocus = null;
  function secBody(s) {
    var h = "";
    if (s.tiers) h += '<div class="tiers">' + s.tiers.map(function (x) { return "<div><i>" + esc(x[2]) + "</i><b>" + esc(x[1]) + "</b><span>" + esc(x[0]) + "</span></div>"; }).join("") + "</div>";
    if (s.p) h += "<p>" + esc(s.p) + "</p>";
    if (s.list) h += "<ul>" + s.list.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>";
    if (s.steps) h += "<ol>" + s.steps.map(function (x) { return "<li><div><b>" + esc(x[0]) + "</b>" + esc(x[1]) + "</div></li>"; }).join("") + "</ol>";
    if (s.compare) h += '<div class="cmp">' + s.compare.map(function (x) { return "<div><b>" + esc(x[0]) + "</b>" + esc(x[1]) + "</div>"; }).join("") + "</div>";
    return h;
  }
  function openClaim(id) {
    var p = byId[id]; if (!p) return;
    var i = claims.indexOf(id), prev = claims[(i - 1 + claims.length) % claims.length], next = claims[(i + 1) % claims.length], st = status(p);
    var sh = $("#sheet");
    sh.setAttribute("aria-label", p.short);
    sh.innerHTML =
      '<div class="sh-top"><button class="icon-btn" type="button" data-close aria-label="Close">' + I.x + '</button><span class="cr">Claims history / ' + cno(id) + " / " + esc(p.short) + '</span><div class="sh-nav"><button class="icon-btn" type="button" data-go="' + prev + '" aria-label="Previous claim">' + I.l + '</button><button class="icon-btn" type="button" data-go="' + next + '" aria-label="Next claim">' + I.r + "</button></div></div>" +
      '<div class="sh-body">' +
        '<div class="sh-head"><div><span class="eyebrow">' + cno(id) + " · " + esc(p.kind) + (p.date ? " · " + esc(p.date) : "") + "</span><h2>" + esc(p.name) + '</h2><p class="hook">' + esc(p.hook) + "</p></div>" +
          '<div class="slip"><small>Claim amount</small><b>' + esc(p.price.v) + '</b><span class="u">' + esc(p.price.u) + '</span><div class="row">' + (p.price.strike ? "<s>from " + esc(p.price.strike) + "</s>" : "") + pv(p.price.prov) + '<span class="tag ' + (st[0] === "pend" ? "part" : st[0] === "live" ? "do" : "yes") + '">' + esc(st[1]) + "</span></div></div></div>" +
        (p.apb ? '<div class="why"><h4>Why it matters for APB Insurance</h4><p>' + esc(p.apb) + "</p></div>" : "") +
        '<div class="pdl"><div><b>Problem</b><span>' + esc(p.summary.problem) + "</span></div><div><b>What I did</b><span>" + esc(p.summary.did) + "</span></div><div><b>Where it landed</b><span>" + esc(p.summary.landed) + "</span></div></div>" +
        (p.metrics.length ? '<div class="mx">' + p.metrics.map(function (m) { return "<div><b>" + esc(m.v) + "</b><span>" + esc(m.l) + "</span>" + pv(m.p) + "</div>"; }).join("") + "</div>" : "") +
        ((p.links && p.links.length) || p.deck ? '<div class="lnks">' + (p.deck ? '<a class="pill sm ghost" href="' + p.deck.u + '" target="_blank" rel="noopener">' + I.doc + "Open the deck · " + p.deck.pages + " pages</a>" : "") + (p.links || []).map(function (l) { return '<a class="pill sm ghost" href="' + l.u + '" target="_blank" rel="noopener">' + I.ext + esc(l.t) + "</a>"; }).join("") + "</div>" : "") +
        (p.media && p.media.length ? '<div class="media">' + p.media.map(function (m) { return '<img src="' + m.src + '" alt="' + esc(m.alt) + '" loading="lazy">'; }).join("") + "</div>" : "") +
        (p.details.length ? '<div class="sx"><h3>Details</h3><div class="c"><div class="pdl" style="grid-template-columns:1fr 1fr">' + p.details.map(function (d) { return "<div><b>" + esc(d[0]) + "</b><span>" + esc(d[1]) + "</span></div>"; }).join("") + "</div></div></div>" : "") +
        p.sections.map(function (s) { return '<div class="sx"><h3>' + esc(s.h) + '</h3><div class="c">' + secBody(s) + "</div></div>"; }).join("") +
      "</div>";
    $$("[data-close]", sh).forEach(function (b) { b.onclick = closeAll; });
    $$("[data-go]", sh).forEach(function (b) { b.onclick = function () { location.hash = "#/claim/" + b.dataset.go; }; });
    if (!sh.classList.contains("on")) lastFocus = document.activeElement;
    sh.classList.add("on"); $("#scrim").classList.add("on"); document.body.classList.add("lock");
    sh.scrollTop = 0; $("[data-close]", sh).focus({ preventScroll: true });
  }
  function closeAll() {
    var was = $("#sheet").classList.contains("on");
    $("#sheet").classList.remove("on"); $("#scrim").classList.remove("on"); document.body.classList.remove("lock");
    if (was && location.hash.indexOf("#/claim/") === 0) history.replaceState(null, "", location.pathname + location.search + "#claims");
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }
  function route() {
    var m = location.hash.match(/^#\/claim\/([\w-]+)/);
    if (m && byId[m[1]]) openClaim(m[1]);
    else if ($("#sheet").classList.contains("on")) { $("#sheet").classList.remove("on"); $("#scrim").classList.remove("on"); document.body.classList.remove("lock"); }
  }

  /* ---------------- first 90 days ---------------- */
  function ninety() {
    $("#ninety").innerHTML = '<div class="inner">' +
      '<span class="eyebrow">First 90 days</span><h2 class="h2">Five bets for APB Insurance</h2>' +
      '<p class="lede">Built from APB\'s public terms, product pages and FY26 results. Each bet starts from what APB has published (Sourced), then states what I\'d test and how I\'d know. These are hypotheses to check with the team, not findings.</p>' +
      '<div class="facts">' + D.apbFacts.map(function (f) { return "<div><b>" + esc(f.v) + "</b><span>" + esc(f.l) + "</span>" + pv(f.p) + "</div>"; }).join("") + "</div>" +
      '<div class="bets">' + D.pilot.map(function (b, i) {
        return '<div class="bet' + (i === 0 ? " open" : "") + '"><button type="button" aria-expanded="' + (i === 0) + '"><span class="n">' + b.n + "</span><h3>" + esc(b.t) + '</h3><span class="pl" aria-hidden="true">' + I.plus + "</span></button>" +
          '<div class="bd"><div><h4>What APB has published ' + pv("sourced") + "</h4><p>" + esc(b.s) + "</p></div>" +
          "<div><h4>The bet " + pv("modelled") + "</h4><p>" + esc(b.w) + "</p></div>" +
          "<div><h4>How I'd know</h4><ul>" + b.m.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + '</ul><div style="margin-top:12px">' + dchips(b.ev) + "</div></div></div></div>";
      }).join("") + "</div>" +
      '<div class="srcs"><b>Sources</b><ol>' + D.sources.map(function (s) { return '<li><a href="' + s[1] + '" target="_blank" rel="noopener">' + esc(s[0]) + "</a></li>"; }).join("") + "</ol></div></div>";
    $$(".bet > button", $("#ninety")).forEach(function (b) { b.onclick = function () { var o = b.parentNode.classList.toggle("open"); b.setAttribute("aria-expanded", o); }; });
  }

  /* ---------------- renewal desk ---------------- */
  function num(v) { return Math.round(v).toLocaleString("en-IN"); }
  function inr(v) { var n = Math.round(v); if (n >= 1e7) return "₹" + (n / 1e7).toFixed(2) + " Cr"; if (n >= 1e5) return "₹" + (n / 1e5).toFixed(2) + " L"; return "₹" + n.toLocaleString("en-IN"); }
  var L = [
    { k: "n", l: "Policies due for renewal", min: 10000, max: 500000, step: 10000, v: 100000, f: num, p: "modelled", note: "An illustrative cohort, not APB's number" },
    { k: "prem", l: "Annual Suraksha fee", min: 99, max: 999, step: 10, v: 249, f: function (v) { return "₹" + v; }, p: "sourced", note: "Suraksha's published annual subscription" },
    { k: "opt", l: "Customers who choose not to renew", min: 0, max: 40, step: 1, v: 10, f: function (v) { return v + "%"; }, p: "modelled", note: "A decision, not a failure" },
    { k: "s1", l: "Auto-debit success, first attempt", min: 30, max: 95, step: 1, v: 62, f: function (v) { return v + "%"; }, p: "modelled", note: "Needs enough balance on renewal day" },
    { k: "rec", l: "Failed debits recovered on retry", min: 0, max: 80, step: 1, v: 30, f: function (v) { return v + "%"; }, p: "modelled", note: "Within the published retry period" }
  ];
  function renew() {
    $("#renew").innerHTML =
      '<div class="sec-hd"><div><span class="eyebrow">Renewal desk</span><h2 class="h2">Where renewals actually leak</h2>' +
      '<p class="lede">Suraksha renews by auto-debit from the savings balance, with a retry window. This splits a renewal cohort into customers who chose to leave and customers who lapsed because a payment failed. Move the sliders.</p></div></div>' +
      '<div class="lab"><div class="ctrls">' + L.map(function (c) {
        return '<div class="ctl"><label for="c_' + c.k + '">' + esc(c.l) + '<output id="o_' + c.k + '">' + c.f(c.v) + '</output></label><input type="range" id="c_' + c.k + '" min="' + c.min + '" max="' + c.max + '" step="' + c.step + '" value="' + c.v + '"><small>' + pv(c.p) + esc(c.note) + "</small></div>";
      }).join("") + '</div><div class="out" aria-live="polite" id="rOut"></div></div>';
    L.forEach(function (c) { $("#c_" + c.k).oninput = function () { c.v = +this.value; $("#o_" + c.k).textContent = c.f(c.v); rOut(); }; });
    rOut();
  }
  function rOut() {
    var x = {}; L.forEach(function (c) { x[c.k] = c.v; });
    var stay = x.n * (1 - x.opt / 100), first = stay * x.s1 / 100, fail = stay - first, back = fail * x.rec / 100, lapsed = fail - back, renewed = first + back;
    var perPp = stay * 0.01 * (1 - x.rec / 100);
    function row(l, v, cls) { return '<div class="row"><span>' + l + '</span><span class="bar"><i class="' + cls + '" style="width:' + (v / x.n * 100).toFixed(1) + '%"></i></span><span class="v">' + num(v) + "</span></div>"; }
    $("#rOut").innerHTML =
      '<div class="big2"><div><b>' + num(renewed) + "</b><span>policies renewed (" + (renewed / x.n * 100).toFixed(0) + "%)</span></div>" +
      "<div><b>" + num(lapsed) + "</b><span>lapsed only because a debit failed</span></div></div>" +
      '<div class="flow">' + row("Due for renewal", x.n, "") + row("Want to stay covered", stay, "") + row("Paid on first attempt", first, "g") + row("Recovered on retry", back, "g") + row("Lapsed: failed debit", lapsed, "r") + row("Chose not to renew", x.n - stay, "") + "</div>" +
      '<div class="insight">In this cohort, <b>' + num(lapsed) + "</b> customers wanted cover and lost it to a failed payment, more than the <b>" + num(x.n - stay) + "</b> who chose to leave" + (lapsed > x.n - stay ? "" : " (not at these inputs)") + ". Each extra point of first-attempt success keeps <b>" + num(perPp) + "</b> more customers covered and <b>" + inr(perPp * x.prem) + "</b> of premium. That's why I'd treat renewal as a payment-success problem (bet 02).</div>" +
      '<p class="fine">' + pv("modelled") + " An illustration, not APB's data. Only the ₹249 fee is published; every rate here is my assumption.</p>";
  }

  /* ---------------- passbook ---------------- */
  var CR = { mu: ["PGP-TBM", "in progress"], cogent: ["~$95K", "gross bookings"], "phonepe-sr": ["78→82%", "payment success"], phonepe: ["−53%", "onboarding TAT"], christ: ["9.07", "GPA"], school: ["94.8%", "Class XII"], gurukul: ["93.4%", "Class X"] };
  function passbook() {
    $("#passbook").innerHTML =
      '<div class="sec-hd"><div><span class="eyebrow">Passbook</span><h2 class="h2">Account statement</h2><p class="lede">Experience and education, newest first. Tap an entry for the details.</p></div></div>' +
      '<div class="pb"><div class="pb-h"><b>Navya Juneja · Statement</b><span>Jun 2023 – today · ~3 years of experience</span></div>' +
      D.orders.map(function (o, i) {
        var c = CR[o.id] || ["", ""];
        return '<div class="txn' + (i < 2 ? " open" : "") + '"><button class="txn-h" type="button" aria-expanded="' + (i < 2) + '"><img src="' + o.logo + '" alt="" width="44" height="44"><div><h3>' + esc(o.org) + "</h3><p>" + esc(o.title) + " · " + esc(o.when) + " · " + esc(o.where) + '</p></div><span class="cr"><b>' + esc(c[0]) + "</b><small>" + esc(c[1]) + "</small></span></button>" +
          '<div class="txn-b"><p>' + esc(o.body) + "</p>" +
            (o.bullets ? "<ul>" + o.bullets.map(function (b) { return "<li><span>" + esc(b[1]) + "</span><b>" + esc(b[0]) + "</b></li>"; }).join("") + "</ul>" : "") +
            (o.related ? '<div class="dl">' + dchips(o.related.filter(function (id) { return byId[id] && claims.indexOf(id) >= 0; })) + "</div>" : "") +
          "</div></div>";
      }).join("") + "</div>";
    $$(".txn-h", $("#passbook")).forEach(function (b) { b.onclick = function () { var o = b.parentNode.classList.toggle("open"); b.setAttribute("aria-expanded", o); }; });
  }

  function how() {
    $("#how").innerHTML = '<div class="sec-hd"><div><span class="eyebrow">How I work</span><h2 class="h2">Terms &amp; conditions</h2></div></div>' +
      '<div class="how">' + D.habits.map(function (h) { return "<div><b>" + esc(h[0]) + "</b><p>" + esc(h[1].replace(/ — /g, ": ")) + "</p></div>"; }).join("") + "</div>" +
      '<div class="two"><div class="lst"><h3>Leadership &amp; achievements</h3>' + D.offclock.map(function (o) { return "<div><b>" + esc(o[0]) + "</b><span>" + esc(o[1]) + "</span></div>"; }).join("") + "</div>" +
      '<div class="lst"><h3>Certifications &amp; research</h3>' + D.certs.map(function (c) { return '<div><b style="font-size:13px">' + esc(c[0]) + "</b><span>" + esc(c[1]) + "</span></div>"; }).join("") +
      '<div><b style="font-size:13px">Dissertation</b><span>UPI adoption in India (sole researcher, Mar 2023): 211 users across 7 behavioural constructs in SPSS, with trust and usability identified as the drivers.</span></div></div></div>';
  }
  function faq() {
    $("#faq").innerHTML = '<div class="sec-hd"><div><span class="eyebrow">Help &amp; support</span><h2 class="h2">FAQs</h2></div></div>' +
      '<div class="faq">' + D.faq.map(function (q, i) { return "<details" + (i === 0 ? " open" : "") + "><summary>" + esc(q[0]) + "</summary><p>" + esc(q[1]) + "</p></details>"; }).join("") + "</div>";
  }
  function contact() {
    $("#contact").innerHTML = '<div class="box"><div><h2>Ready to issue the policy?</h2><p>Thirty minutes is enough to see whether the cover fits. Based in Gurgaon, a short ride from Airtel Centre.</p></div>' +
      '<div class="acts"><a class="pill" href="' + MAIL + '">' + I.mail + 'Book an interview</a><a class="pill ghost" href="' + P.resume + '" target="_blank" rel="noopener">' + I.doc + 'Download résumé</a><span class="meta">' + esc(P.email) + " · " + esc(P.phone) + "</span></div></div>";
  }
  function footer() {
    $("#ftr").innerHTML = '<div class="inner">' +
      '<div><div class="tagl">Payments that succeed.<br>Cover that renews.</div><div class="qr"><img src="assets/qr-linkedin.svg" alt="QR code to LinkedIn" width="72" height="72"><span>Scan for LinkedIn</span></div></div>' +
      '<div><h4>Contact</h4><a href="mailto:' + P.email + '">' + esc(P.email) + '</a><a href="' + P.phoneHref + '">' + esc(P.phone) + '</a><a href="' + P.linkedin + '" target="_blank" rel="noopener">' + esc(P.linkedinShort) + "</a></div>" +
      '<div><h4>Quick links</h4><a href="#cover">Coverage</a><a href="#claims">Claims history</a><a href="#ninety">First 90 days</a><a href="#renew">Renewal desk</a><a href="' + P.resume + '" target="_blank" rel="noopener">Résumé (PDF)</a></div>' +
      '</div><p class="legal">An independent job-application portfolio by Navya Juneja. Not affiliated with, or endorsed by, Airtel Payments Bank, Bharti Airtel, its insurance partners, or PhonePe. "Policy", "claims" and "passbook" are a theme, not financial products. Airtel Payments Bank facts come from its public website, terms and results, linked in the First 90 days section.</p>';
  }

  var tt;
  function toast(m) { var t = $("#toast"); t.textContent = m; t.classList.add("on"); clearTimeout(tt); tt = setTimeout(function () { t.classList.remove("on"); }, 2200); }
  function spy() {
    if (!("IntersectionObserver" in window)) return;
    var links = $$(".nav a"), io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) links.forEach(function (a) { a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id); }); });
    }, { rootMargin: "-45% 0px -50% 0px" });
    ["cover", "claims", "ninety", "renew", "passbook", "faq"].forEach(function (id) { io.observe(document.getElementById(id)); });
  }

  splash(); hero(); kpis(); cover(); claimsSec(); ninety(); renew(); passbook(); how(); faq(); contact(); footer(); spy();
  $("#scrim").onclick = closeAll;
  document.addEventListener("keydown", function (e) {
    if (!$("#sheet").classList.contains("on")) return;
    if (e.key === "Escape") closeAll();
    var m = location.hash.match(/^#\/claim\/([\w-]+)/); if (!m) return;
    var i = claims.indexOf(m[1]);
    if (e.key === "ArrowRight") location.hash = "#/claim/" + claims[(i + 1) % claims.length];
    if (e.key === "ArrowLeft") location.hash = "#/claim/" + claims[(i - 1 + claims.length) % claims.length];
  });
  document.addEventListener("click", function (e) {
    var a = e.target.closest("a[href^='#']"); if (!a) return;
    var h = a.getAttribute("href"); if (h.indexOf("#/claim/") === 0) return;
    if ($("#sheet").classList.contains("on")) { e.preventDefault(); closeAll(); setTimeout(function () { var t = document.querySelector(h); if (t) t.scrollIntoView(); history.replaceState(null, "", h); }, 30); }
  });
  window.addEventListener("hashchange", route);
  route();
  void toast;
})();
