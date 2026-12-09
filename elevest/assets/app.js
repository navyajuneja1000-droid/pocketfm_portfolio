/* Navya Juneja · Elevest portfolio · interactions (vanilla, no build step) */
(function () {
  "use strict";
  var D = window.NJ;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var RM = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var P = { res: ["t-res", "Result"], bld: ["t-bld", "Built"], tgt: ["t-tgt", "Target"], mod: ["t-mod", "Modelled"], src: ["t-src", "Sourced"] };
  var tag = function (p) { var x = P[p] || P.res; return '<span class="tag ' + x[0] + '">' + x[1] + "</span>"; };
  var byId = {}; D.cases.forEach(function (c) { byId[c.id] = c; });
  var inr = function (n) { return Math.round(n).toLocaleString("en-IN"); };
  var money = function (n) { return n >= 1e7 ? "₹" + (n / 1e7).toFixed(2) + " Cr" : n >= 1e5 ? "₹" + (n / 1e5).toFixed(1) + " L" : "₹" + inr(n); };

  var ICON = {
    rocket: '<path d="M5 15c-1.5 1.5-2 5-2 5s3.5-.5 5-2"/><path d="M9 15l-3-3c1-4 4-8 11-9-1 7-5 10-9 11z"/><circle cx="14" cy="8" r="1.5"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2 20c0-3.5 3-6 7-6s7 2.5 7 6"/><path d="M16 4.5a3.5 3.5 0 010 7M22 20c0-3-2-5-5-5.7"/>',
    link: '<path d="M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 00-5.7 0l-3 3a4 4 0 005.7 5.7l1-1"/>',
    card: '<rect x="2" y="5" width="20" height="14" rx="3"/><path d="M2 10h20M6 15h4"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-5-5M8 11h6"/>',
    flow: '<rect x="3" y="3" width="6" height="6" rx="1.5"/><rect x="15" y="15" width="6" height="6" rx="1.5"/><path d="M6 9v4a3 3 0 003 3h6M15 6h3a3 3 0 013 3v2"/>',
    shield: '<path d="M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
    route: '<circle cx="6" cy="19" r="2.5"/><circle cx="18" cy="5" r="2.5"/><path d="M8.5 19H16a3.5 3.5 0 000-7H8a3.5 3.5 0 010-7h7.5"/>',
    tag: '<path d="M3 12V4a1 1 0 011-1h8l9 9-9 9z"/><circle cx="8" cy="8" r="1.5"/>',
    trend: '<path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/>',
    chat: '<path d="M21 12a8 8 0 01-11.5 7.2L4 21l1.8-5.5A8 8 0 1121 12z"/><path d="M8 11h8M8 14h5"/>'
  };
  var svg = function (k) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + (ICON[k] || ICON.rocket) + "</svg>"; };

  /* ---------- nav + market status ---------- */
  var nav = $("#nav");
  addEventListener("scroll", function () { nav.classList.toggle("sc", scrollY > 8); }, { passive: true });
  var mkt = $("#mkt");
  function market() {
    try {
      var parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", weekday: "short", hour: "2-digit", minute: "2-digit", hour12: false }).formatToParts(new Date());
      var g = {}; parts.forEach(function (p) { g[p.type] = p.value; });
      var mins = (+g.hour % 24) * 60 + (+g.minute), wk = ["Sat", "Sun"].indexOf(g.weekday) < 0;
      var open = wk && mins >= 555 && mins < 930;
      mkt.classList.toggle("open", open);
      $("span", mkt).textContent = (open ? "NSE open · " : "NSE closed · ") + g.hour + ":" + g.minute + " IST";
    } catch (e) { }
  }
  market(); setInterval(market, 20000);

  /* ---------- hero card ---------- */
  $("#ret").innerHTML = D.returns.map(function (r) {
    return "<div><b" + (r[0].charAt(0) === "−" ? ' class="dn"' : "") + ">" + esc(r[0]) + "</b><small>" + esc(r[1]) + "</small><em>" + esc(r[2]) + "</em></div>";
  }).join("");
  var tot = D.alloc.reduce(function (a, x) { return a + x[1]; }, 0);
  var alloc = $("#alloc");
  alloc.setAttribute("aria-label", D.alloc.map(function (a) { return a[0] + ": " + a[1] + " months"; }).join("; "));
  alloc.innerHTML = D.alloc.map(function (a) { return '<i style="background:' + a[2] + '" data-w="' + (a[1] / tot * 100) + '"></i>'; }).join("");
  $("#allocL").innerHTML = D.alloc.map(function (a) { return '<li style="--c:' + a[2] + '">' + esc(a[0]) + "<b>" + a[1] + "m</b></li>"; }).join("");
  setTimeout(function () { $$("i", alloc).forEach(function (i) { i.style.width = i.dataset.w + "%"; }); }, RM ? 0 : 300);

  /* ---------- ticker ---------- */
  var tk = D.ticker.map(function (t) { return "<span>" + esc(t[0]) + '<b class="' + t[2] + '">' + (t[2] === "up" ? "▲ " : "▼ ") + esc(t[1]) + "</b></span>"; }).join("");
  $("#tk").innerHTML = tk + tk.replace(/<span>/g, '<span aria-hidden="true">');

  /* ---------- journeys ---------- */
  var jtabs = $("#jtabs"), jpanel = $("#jpanel");
  jtabs.innerHTML = D.journeys.map(function (j, i) { return '<button type="button" role="tab" id="jt' + i + '" aria-selected="' + (i === 0) + '" aria-controls="jpanel">' + esc(j.t) + "</button>"; }).join("");
  function showJ(i) {
    var j = D.journeys[i];
    $$("button", jtabs).forEach(function (b, k) { b.setAttribute("aria-selected", String(k === i)); b.tabIndex = k === i ? 0 : -1; });
    jpanel.setAttribute("aria-labelledby", "jt" + i);
    jpanel.style.animation = "none"; void jpanel.offsetWidth; jpanel.style.animation = "";
    jpanel.innerHTML = '<div><p class="jd">' + esc(j.jd) + "</p><h3>" + esc(j.t) + '</h3><div class="jpts">' +
      j.pts.map(function (p) { return '<div class="jpt"><b>' + esc(p[0]) + "</b><div><p>" + esc(p[1]) + "</p>" + tag(p[2]) + "</div></div>"; }).join("") + "</div></div>" +
      '<div class="jside"><p>The work behind it</p>' + j.cases.map(function (id) { var c = byId[id]; return '<button class="jcase" type="button" data-case="' + id + '"><span><b>' + esc(c.name) + "</b><small>" + esc(c.org) + " · " + esc(c.big) + " " + esc(c.unit) + '</small></span><span class="ar" aria-hidden="true">→</span></button>'; }).join("") +
      (j.lab ? '<a class="jlink" href="#lab">Try the KYC funnel lab →</a>' : "") + (j.track ? '<a class="jlink" href="#tracking">See my tracking plan →</a>' : "") + "</div>";
  }
  jtabs.addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) showJ($$("button", jtabs).indexOf(b)); });
  jtabs.addEventListener("keydown", function (e) {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return; e.preventDefault();
    var bs = $$("button", jtabs), cur = bs.indexOf(document.activeElement), n = (cur + (e.key === "ArrowRight" ? 1 : bs.length - 1)) % bs.length;
    showJ(n); bs[n].focus();
  });
  showJ(0);

  /* ---------- fit table ---------- */
  var ST = { yes: ["st-yes", "✓ Match"], adj: ["st-adj", "◐ Adjacent"], ramp: ["st-ramp", "○ Ramping"] };
  var cnt = { yes: 0, adj: 0, ramp: 0 }; D.fit.forEach(function (f) { cnt[f.st]++; });
  $("#fitS").innerHTML = "<b>" + cnt.yes + "</b> match · <b>" + cnt.adj + "</b> adjacent · <b>" + cnt.ramp + "</b> ramping";
  $("#fitF").innerHTML = [["all", "All six"], ["yes", "Matches"], ["gap", "Adjacent & gaps"]].map(function (f, i) { return '<button type="button" data-f="' + f[0] + '" aria-pressed="' + (i === 0) + '">' + f[1] + "</button>"; }).join("");
  $("#fitT").innerHTML = '<div class="fr h" role="row"><div role="columnheader">Must-have (from the JD)</div><div role="columnheader">My evidence</div><div role="columnheader">Status</div></div>' +
    D.fit.map(function (f) {
      var s = ST[f.st];
      var more = f.c ? '<br><button type="button" data-case="' + f.c + '">See the case →</button>' : f.link ? '<br><a href="' + f.link + '">See the tracking plan →</a>' : "";
      return '<div class="fr rv" role="row" data-st="' + f.st + '"><div class="rq" role="cell">' + esc(f.req) + '</div><div class="ev" role="cell">' + esc(f.ev) + more + '</div><div class="st" role="cell"><span class="pillst ' + s[0] + '">' + s[1] + "</span></div></div>";
    }).join("");
  $("#fitF").addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return; var f = b.dataset.f;
    $$("#fitF button").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
    $$("#fitT .fr[data-st]").forEach(function (r) { var st = r.dataset.st; r.classList.toggle("hide", f === "yes" ? st !== "yes" : f === "gap" ? st === "yes" : false); r.classList.add("in"); });
  });

  /* ---------- KYC funnel lab ---------- */
  var on = { kra: true, digi: false, browse: false, penny: false, upi: false, nudge: false };
  $("#levers").innerHTML = D.levers.map(function (l) {
    return '<label class="lv"><input type="checkbox" data-l="' + l.k + '"' + (on[l.k] ? " checked" : "") + '><span class="sw" aria-hidden="true"></span><span><b>' + esc(l.t) + "</b><small>" + esc(l.d) + "</small></span></label>";
  }).join("");
  var vis = $("#vis"), sip = $("#sip"), abStep = $("#abStep"), mde = $("#mde");
  abStep.innerHTML = D.stages.map(function (s, i) { return '<option value="' + i + '"' + (s.k === "kyc" ? " selected" : "") + ">" + esc(s.l) + "</option>"; }).join("");
  function rates(useLevers) {
    return D.stages.map(function (s) {
      var r = s.b;
      if (useLevers) D.levers.forEach(function (l) { if (on[l.k] && l.fx[s.k]) r += l.fx[s.k]; });
      return Math.max(0.02, Math.min(0.98, r));
    });
  }
  function counts(rs, v) { var out = [], c = v; rs.forEach(function (r) { c = c * r; out.push(c); }); return out; }
  function lab() {
    var V = +vis.value, S = +sip.value;
    $("#visO").textContent = inr(V); $("#sipO").textContent = "₹" + inr(S); $("#mdeO").textContent = "+" + (+mde.value) + " pp";
    var r0 = rates(false), r1 = rates(true), c0 = counts(r0, V), c1 = counts(r1, V);
    var lost = c1.map(function (c, i) { var prev = i ? c1[i - 1] : V; return prev - c; });
    var leakI = 1 + lost.slice(1).indexOf(Math.max.apply(null, lost.slice(1)));
    $("#funnel").innerHTML = D.stages.map(function (s, i) {
      var w1 = Math.max(1.5, c1[i] / V * 100 / r1[0] * 0.98), w0 = Math.max(1.5, c0[i] / V * 100 / r1[0] * 0.98);
      var d = Math.round((r1[i] - r0[i]) * 100);
      return '<div class="fs' + (i === leakI ? " leak" : "") + '"><span class="nm">' + esc(s.l) + '</span><span class="bar"><i class="base" style="width:' + Math.min(100, w0) + '%"></i><i style="width:' + Math.min(100, w1) + '%"></i><span>' + inr(c1[i]) + '</span></span><span class="cv"><b>' + Math.round(r1[i] * 100) + "%</b> step" + (d ? ' <span class="d">' + (d > 0 ? "+" : "") + d + "pp</span>" : "") + "</span></div>";
    }).join("");
    var e0 = c0[4] / V, e1 = c1[4] / V, inv0 = c0[4], inv1 = c1[4];
    $("#fk").innerHTML =
      '<div class="fk"><b>' + (e1 * 100).toFixed(1) + "%</b><small>visitor → first investment</small><br><em>" + (e1 >= e0 ? "+" : "") + ((e1 - e0) * 100).toFixed(1) + " pp vs no levers</em></div>" +
      '<div class="fk"><b>' + inr(inv1) + "</b><small>first investors a month</small><br><em>" + (inv1 >= inv0 ? "+" : "") + inr(inv1 - inv0) + " vs no levers</em></div>" +
      '<div class="fk"><b>' + money(inv1 * S) + "</b><small>new monthly SIP flow, if each starts a ₹" + inr(S) + " SIP</small><br><em>" + (inv1 >= inv0 ? "+" : "") + money(Math.abs(inv1 - inv0) * S).replace("₹", (inv1 < inv0 ? "−₹" : "₹")) + "</em></div>";
    // A/B sample size
    var i = +abStep.value, p1 = r1[i], p2 = Math.min(0.99, p1 + (+mde.value) / 100), pb = (p1 + p2) / 2;
    var n = Math.pow(1.959964 * Math.sqrt(2 * pb * (1 - pb)) + 0.841621 * Math.sqrt(p1 * (1 - p1) + p2 * (1 - p2)), 2) / Math.pow(p2 - p1, 2);
    var entering = i ? c1[i - 1] : V, perDay = entering / 30, days = Math.ceil(2 * n / perDay);
    var verdict = days <= 14 ? "Fast enough: run it for at least one full week to cover weekday and weekend behaviour." : days <= 42 ? "Workable: plan the test as a 2–6 week sprint and don’t peek early." : "Too slow at this traffic: test a bolder change, or test it on a higher-traffic step.";
    $("#abOut").innerHTML = "Baseline <b>" + Math.round(p1 * 100) + "%</b> → <b>" + Math.round(p2 * 100) + "%</b> needs about <b>" + inr(n) + "</b> users per variant. With ~" + inr(perDay) + " users reaching this step a day, that’s <b>" + days + " day" + (days === 1 ? "" : "s") + "</b>. " + verdict;
  }
  $("#lab").addEventListener("input", function (e) {
    if (e.target.dataset.l) on[e.target.dataset.l] = e.target.checked;
    lab();
  });
  lab();

  /* ---------- tracking plan ---------- */
  $("#evs").innerHTML = D.events.map(function (e) { return "<li><code>" + esc(e[0]) + "</code><span>" + esc(e[1]) + "</span></li>"; }).join("");
  var tools = Object.keys(D.code), ctabs = $("#ctabs"), codeB = $("#codeB"), curTool = tools[0];
  ctabs.innerHTML = tools.map(function (t, i) { return '<button type="button" role="tab" aria-selected="' + (i === 0) + '">' + t + "</button>"; }).join("");
  function hl(src) {
    return src.split("\n").map(function (line) {
      var ci = line.search(/\/\/|--/), code = ci < 0 ? line : line.slice(0, ci), cm = ci < 0 ? "" : line.slice(ci);
      code = code.replace(/[&<>]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]; })
        .replace(/("[^"]*"|'[^']*')/g, '<span class="st">$1</span>')
        .replace(/\b(SELECT|FROM|WHERE|GROUP BY|WITH|AS|SUM|MAX|NULLIF|CURRENT_DATE|CASE|WHEN|THEN|ELSE|END)\b/g, '<span class="kw">$1</span>')
        .replace(/\b(mixpanel|clevertap|gtag)\b/g, '<span class="fn">$1</span>');
      return code + (cm ? '<span class="cm">' + cm.replace(/[&<>]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]; }) + "</span>" : "");
    }).join("\n");
  }
  function showCode(t) { curTool = t; codeB.innerHTML = hl(D.code[t]); $$("button", ctabs).forEach(function (b) { b.setAttribute("aria-selected", String(b.textContent === t)); }); }
  ctabs.addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) showCode(b.textContent); });
  showCode(curTool);
  $("#copy").addEventListener("click", function () { copy(D.code[curTool], curTool + " snippet copied"); });

  /* ---------- work cards ---------- */
  var filters = $("#filters"), cards = $("#cards");
  filters.innerHTML = D.cats.map(function (c, i) { return '<button type="button" data-f="' + c[0] + '" aria-pressed="' + (i === 0) + '">' + esc(c[1]) + "</button>"; }).join("");
  cards.innerHTML = D.cases.map(function (c) {
    return '<button class="card rv" type="button" data-case="' + c.id + '" data-cats="' + c.cats.join(" ") + '"><span class="top"><span class="ic">' + svg(c.icon) + '</span><span class="org">' + esc(c.org) + "</span></span><h3>" + esc(c.name) + '</h3><p class="hk">' + esc(c.hook) + '</p><span class="big"><b>' + esc(c.big) + "</b><small>" + esc(c.unit) + "</small> " + tag(c.p) + '</span><span class="go">View case →</span></button>';
  }).join("");
  filters.addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return; var f = b.dataset.f;
    $$("button", filters).forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
    $$(".card", cards).forEach(function (c) { c.classList.toggle("hide", f !== "all" && c.dataset.cats.split(" ").indexOf(f) < 0); c.classList.add("in"); });
  });

  /* ---------- sheet ---------- */
  var sheet = $("#sheet"), scrim = $("#scrim"), lastFocus = null;
  function openCase(id) {
    var c = byId[id]; if (!c) return;
    lastFocus = document.activeElement;
    var media = (c.media || []).map(function (m) {
      return m.video ? '<video controls muted playsinline preload="none" poster="' + m.poster + '" aria-label="' + esc(m.alt) + '"><source src="' + m.video + '" type="video/mp4"></video>' : '<img src="' + m.img + '" alt="' + esc(m.alt) + '" loading="lazy">';
    }).join("");
    sheet.innerHTML = '<div class="sh-top"><small>' + esc(c.org) + " · " + esc(c.when) + '</small><button class="x" type="button" aria-label="Close">✕</button></div>' +
      '<div class="sh-b"><p class="kick">' + esc(c.name) + '</p><h2 id="shT">' + esc(c.title) + '</h2><p class="hk">' + esc(c.hook) + "</p>" +
      "<h4>The problem</h4><p>" + esc(c.problem) + "</p><h4>What I did</h4><ul>" + c.did.map(function (d) { return "<li>" + esc(d) + "</li>"; }).join("") + "</ul>" +
      '<h4>Where it landed</h4><div class="mets">' + c.metrics.map(function (m) { return '<div class="met"><b>' + esc(m[0]) + "</b><small>" + esc(m[1]) + "</small>" + tag(m[2]) + "</div>"; }).join("") + "</div>" +
      (media ? '<h4>Look inside</h4><div class="media">' + media + "</div>" : "") +
      '<div class="why"><b>Why it matters at Elevest</b><p>' + esc(c.fit) + "</p></div>" +
      '<div class="lnks">' + (c.links || []).map(function (l) { return '<a class="btn dk sm" href="' + l[1] + '" target="_blank" rel="noopener">' + esc(l[0]) + " ↗</a>"; }).join("") +
      '<a class="btn sm" href="#book" data-close>Discuss this in an interview</a></div></div>';
    sheet.hidden = false; scrim.hidden = false; document.body.style.overflow = "hidden";
    sheet.scrollTop = 0; $(".x", sheet).focus();
    history.replaceState(null, "", "#work/" + id);
  }
  function closeSheet() {
    if (sheet.hidden) return;
    $$("video", sheet).forEach(function (v) { v.pause(); });
    sheet.hidden = true; scrim.hidden = true; document.body.style.overflow = "";
    history.replaceState(null, "", location.pathname);
    if (lastFocus) lastFocus.focus();
  }
  sheet.addEventListener("click", function (e) { if (e.target.closest(".x") || e.target.closest("[data-close]")) closeSheet(); });
  scrim.addEventListener("click", closeSheet);
  sheet.addEventListener("keydown", function (e) {
    if (e.key !== "Tab") return;
    var f = $$("a[href],button,video[controls]", sheet); if (!f.length) return;
    if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
  });
  document.addEventListener("click", function (e) { var b = e.target.closest("[data-case]"); if (b && !sheet.contains(b)) openCase(b.dataset.case); });

  /* ---------- for Elevest ---------- */
  $("#facts").innerHTML = D.facts.map(function (f) {
    return '<div class="fact rv"><b>' + esc(f.v) + "</b><p>" + esc(f.l) + "</p>" + (f.u ? '<a href="' + f.u + '" target="_blank" rel="noopener">' + esc(f.src) + " ↗</a>" : '<span class="s">' + esc(f.src) + "</span>") + tag("src") + "</div>";
  }).join("");
  $("#hyps").innerHTML = D.hyps.map(function (h, i) {
    return '<div class="hyp rv"' + (i === 0 ? " data-open" : "") + '><button type="button" aria-expanded="' + (i === 0) + '" aria-controls="hb' + i + '"><span class="hn">H' + (i + 1) + '</span><span class="ht">' + esc(h.t) + '</span><span class="pl" aria-hidden="true">+</span></button>' +
      '<div class="hb" id="hb' + i + '">' + esc(h.w) + '<div class="lk2"><span style="font-size:12px">Built on:</span>' + h.c.map(function (id) { return '<button type="button" data-case="' + id + '">' + esc(byId[id].name) + " →</button>"; }).join("") + "</div></div></div>";
  }).join("");
  $("#hyps").addEventListener("click", function (e) {
    var b = e.target.closest(".hyp > button"); if (!b) return;
    var h = b.parentNode, open = h.hasAttribute("data-open");
    if (open) h.removeAttribute("data-open"); else h.setAttribute("data-open", "");
    b.setAttribute("aria-expanded", String(!open));
  });
  $("#plan").innerHTML = D.plan.map(function (p) { return '<div class="pc rv"><small>' + esc(p[0]) + "</small><b>" + esc(p[1]) + "</b><p>" + esc(p[2]) + "</p></div>"; }).join("");

  /* ---------- timeline + faq ---------- */
  $("#tl").innerHTML = D.timeline.map(function (t) {
    return '<div class="ti rv"><div class="l"><span class="lg"><img src="' + t.logo + '" alt="" loading="lazy"></span><span class="w">' + esc(t.when) + '</span></div><div><b>' + esc(t.org) + '</b><p class="rl">' + esc(t.role) + "</p><ul>" + t.pts.map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("") + "</ul></div></div>";
  }).join("");
  $("#faq").innerHTML = D.faq.map(function (f, i) { return "<details" + (i === 0 ? " open" : "") + "><summary>" + esc(f[0]) + "</summary><p>" + esc(f[1]) + "</p></details>"; }).join("");

  /* ---------- booking form ---------- */
  var TOPICS = ["Onboarding & KYC", "Payments & mandates", "Analytics & experiments", "Lending integrations", "The funnel lab", "My first 90 days"];
  var form = $("#form");
  form.innerHTML = '<h3>Book in 2 minutes <small>★ Free</small></h3><p class="hint">Add your name, pick topics, and your email app opens ready to send.</p>' +
    '<div class="fld"><label for="fName">Your name</label><input id="fName" autocomplete="name" placeholder="e.g. Hiring manager, Elevest"></div>' +
    '<div class="fld"><label for="fWhen">Preferred time (optional)</label><input id="fWhen" type="datetime-local"></div>' +
    '<div class="chips" role="group" aria-label="Topics">' + TOPICS.map(function (t, i) { return '<label><input type="checkbox" value="' + esc(t) + '"' + (i < 2 ? " checked" : "") + ">" + esc(t) + "</label>"; }).join("") + "</div>" +
    '<button class="btn dk" type="submit">Start the conversation <span aria-hidden="true">→</span></button><p class="ok"><span>✓ Nothing sent from this page</span><span>✓ Replies within a day</span></p>';
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var who = $("#fName").value.trim(), when = $("#fWhen").value, ts = $$(".chips input:checked", form).map(function (i) { return i.value; });
    var body = "Hi Navya,\n\nWe'd like to talk about the Product Manager (B2C) role at Elevest" + (when ? ", ideally on " + when.replace("T", " at ") : "") + ".\n\nTopics:\n" + (ts.length ? ts.map(function (t) { return "- " + t; }).join("\n") : "- Open conversation") + "\n\n" + (who || "");
    location.href = "mailto:" + D.person.email + "?subject=" + encodeURIComponent("Interview: Product Manager (B2C), Elevest") + "&body=" + encodeURIComponent(body);
    toast("Opening your email app…");
  });

  /* ---------- command palette ---------- */
  var kpal = $("#kpal"), kq = $("#kq"), klist = $("#klist"), kSel = 0, kItems = [];
  var CMDS = [
    ["Journeys: what you’ll do → what I’ve done", "section", "#journeys"], ["JD fit: must-haves, checked", "section", "#fit"], ["KYC funnel lab", "tool", "#lab"],
    ["Tracking plan: Mixpanel, CleverTap, GA4, SQL", "tool", "#tracking"], ["Work", "section", "#work"], ["For Elevest: hypotheses & 90 days", "section", "#elevest"],
    ["Experience", "section", "#experience"], ["FAQ", "section", "#faqs"], ["Book an interview", "action", "#book"],
    ["Open résumé (PDF)", "action", function () { window.open(D.person.resume, "_blank", "noopener"); }],
    ["Copy email", "action", function () { copy(D.person.email, "Email copied"); }],
    ["LinkedIn", "link", function () { window.open(D.person.linkedin, "_blank", "noopener"); }]
  ].concat(D.cases.map(function (c) { return [c.name + ": " + c.title, "work", function () { openCase(c.id); }]; }));
  function go(h) { var el = $(h); if (el) el.scrollIntoView({ behavior: RM ? "auto" : "smooth" }); }
  function kRender() {
    var q = kq.value.toLowerCase().trim();
    kItems = CMDS.filter(function (c) { return !q || c[0].toLowerCase().indexOf(q) > -1 || c[1].indexOf(q) > -1; });
    kSel = Math.min(kSel, Math.max(0, kItems.length - 1));
    klist.innerHTML = kItems.length ? kItems.map(function (c, i) { return '<li role="option" id="ko' + i + '" aria-selected="' + (i === kSel) + '" data-i="' + i + '"><span>' + esc(c[0]) + "</span><small>" + c[1] + "</small></li>"; }).join("") : '<li aria-disabled="true"><span>No matches</span></li>';
    kq.setAttribute("aria-activedescendant", kItems.length ? "ko" + kSel : "");
    var s = $("#ko" + kSel); if (s) s.scrollIntoView({ block: "nearest" });
  }
  function kOpen() { closeSheet(); kpal.hidden = false; kq.value = ""; kSel = 0; kRender(); kq.focus(); }
  function kClose() { kpal.hidden = true; }
  function kRun(i) { var c = kItems[i]; if (!c) return; kClose(); typeof c[2] === "string" ? go(c[2]) : c[2](); }
  $("#kOpen").addEventListener("click", kOpen);
  kq.addEventListener("input", function () { kSel = 0; kRender(); });
  kq.addEventListener("keydown", function (e) {
    if (e.key === "ArrowDown") { e.preventDefault(); kSel = Math.min(kItems.length - 1, kSel + 1); kRender(); }
    else if (e.key === "ArrowUp") { e.preventDefault(); kSel = Math.max(0, kSel - 1); kRender(); }
    else if (e.key === "Enter") { e.preventDefault(); kRun(kSel); }
  });
  klist.addEventListener("click", function (e) { var li = e.target.closest("li[data-i]"); if (li) kRun(+li.dataset.i); });
  kpal.addEventListener("click", function (e) { if (e.target === kpal) kClose(); });
  document.addEventListener("keydown", function (e) {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); kpal.hidden ? kOpen() : kClose(); }
    else if (e.key === "/" && kpal.hidden && sheet.hidden && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { e.preventDefault(); kOpen(); }
    else if (e.key === "Escape") { if (!kpal.hidden) kClose(); else closeSheet(); }
  });

  /* ---------- toast / copy ---------- */
  var toastEl = $("#toast"), tt;
  function toast(m) { toastEl.textContent = m; toastEl.classList.add("on"); clearTimeout(tt); tt = setTimeout(function () { toastEl.classList.remove("on"); }, 2200); }
  function copy(t, msg) {
    if (navigator.clipboard) navigator.clipboard.writeText(t).then(function () { toast(msg); }, function () { toast("Couldn’t copy; select the text instead"); });
    else toast("Couldn’t copy; select the text instead");
  }

  /* ---------- reveal + nav highlight ---------- */
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }); }, { threshold: 0.12 });
    $$(".rv").forEach(function (el) { io.observe(el); });
    var links = $$(".nav nav a");
    var secIO = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) links.forEach(function (a) { a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id); }); });
    }, { rootMargin: "-45% 0px -50% 0px" });
    links.forEach(function (a) { var s = $(a.getAttribute("href")); if (s) secIO.observe(s); });
  } else { $$(".rv").forEach(function (el) { el.classList.add("in"); }); }

  var m = location.hash.match(/^#work\/([\w-]+)/); if (m) openCase(m[1]);
})();
