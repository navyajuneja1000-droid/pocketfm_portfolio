/* Navya Juneja · Pronto portfolio · interactions (vanilla, no build step) */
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
    bag: '<path d="M5 8h14l-1 13H6z"/><path d="M9 8V6a3 3 0 016 0v2"/>',
    chat: '<path d="M21 12a8 8 0 01-11.5 7.2L4 21l1.8-5.5A8 8 0 1121 12z"/><path d="M8 11h8M8 14h5"/>'
  };
  var svg = function (k) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + (ICON[k] || ICON.rocket) + "</svg>"; };

  /* ---------- clock + nav ---------- */
  var clock = $("#clock");
  function tick() {
    try { clock.textContent = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false }).format(new Date()) + " IST"; } catch (e) { }
  }
  tick(); setInterval(tick, 1000);
  var nav = $("#nav");
  addEventListener("scroll", function () { nav.classList.toggle("sc", scrollY > 8); }, { passive: true });

  /* ---------- hero ETA ---------- */
  var eta = $("#eta"), trk = $$(".trk li"), T = 900;
  function etaTick() {
    T = T <= 0 ? 900 : T - 1;
    eta.textContent = String(Math.floor(T / 60)).padStart(2, "0") + ":" + String(T % 60).padStart(2, "0");
    var stage = T > 675 ? 0 : T > 450 ? 1 : T > 225 ? 2 : 3;
    trk.forEach(function (li, i) { li.classList.toggle("on", i <= stage); });
  }
  if (!RM) setInterval(etaTick, 1000);

  /* ---------- marquee ---------- */
  var mq = $("#mq");
  var items = D.marquee.map(function (m) { return "<span>" + esc(m) + "</span>"; }).join("");
  mq.innerHTML = items + items.replace(/<span>/g, '<span aria-hidden="true">');

  /* ---------- stats ---------- */
  var stats = $("#stats");
  stats.innerHTML = D.stats.map(function (s, i) {
    return '<button class="stat rv" type="button" data-case="' + s.c + '"><span class="go" aria-hidden="true">↗</span><span class="n" data-i="' + i + '">' + (s.pre || "") + "0" + (s.suf || "") + '</span><span class="l">' + esc(s.l) + "</span>" + tag(s.p) + "</button>";
  }).join("");
  function fmt(s, v) {
    var n = s.v % 1 ? v.toFixed(1) : Math.round(v).toLocaleString("en-IN");
    return (s.pre || "") + n + (s.suf || "");
  }
  function countUp(el) {
    var s = D.stats[+el.dataset.i];
    if (RM) { el.textContent = fmt(s, s.v); return; }
    var t0 = performance.now(), dur = 1300;
    (function f(t) { var k = Math.min(1, (t - t0) / dur); el.textContent = fmt(s, s.v * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(f); })(t0);
  }

  /* ---------- services ---------- */
  var filters = $("#filters"), svc = $("#svc");
  filters.innerHTML = D.cats.map(function (c, i) { return '<button type="button" data-f="' + c[0] + '" aria-pressed="' + (i === 0) + '">' + esc(c[1]) + "</button>"; }).join("");
  svc.innerHTML = D.cases.map(function (c) {
    return '<button class="tile rv" type="button" data-case="' + c.id + '" data-cats="' + c.cats.join(" ") + '">' +
      '<span class="ic">' + svg(c.icon) + '</span><span class="org">' + esc(c.org) + "</span><b>" + esc(c.name) + '</b><span class="hk">' + esc(c.hook) + "</span>" +
      '<span class="pr"><span><strong>' + esc(c.price) + "</strong><small>" + esc(c.unit) + "</small> " + tag(c.p) + '</span><span class="add" aria-hidden="true">+</span></span></button>';
  }).join("");
  function setFilter(f) {
    $$("button", filters).forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.f === f)); });
    $$(".tile", svc).forEach(function (t) { t.classList.toggle("hide", f !== "all" && t.dataset.cats.split(" ").indexOf(f) < 0); t.classList.add("in"); });
  }
  filters.addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) setFilter(b.dataset.f); });
  $$(".live .chip").forEach(function (a) { a.addEventListener("click", function () { setFilter(a.dataset.filter); }); });

  /* ---------- sheet ---------- */
  var sheet = $("#sheet"), scrim = $("#scrim"), lastFocus = null;
  function openCase(id) {
    var c = byId[id]; if (!c) return;
    lastFocus = document.activeElement;
    var media = (c.media || []).map(function (m) {
      return m.video ? '<video controls muted playsinline preload="none" poster="' + m.poster + '" aria-label="' + esc(m.alt) + '"><source src="' + m.video + '" type="video/mp4"></video>'
        : '<img src="' + m.img + '" alt="' + esc(m.alt) + '" loading="lazy">';
    }).join("");
    sheet.innerHTML = '<div class="sh-top"><small>' + esc(c.org) + " · " + esc(c.when) + '</small><button class="x" type="button" aria-label="Close">✕</button></div>' +
      '<div class="sh-b"><p class="kicker">' + esc(c.name) + '</p><h2 id="shT">' + esc(c.title) + '</h2><p class="hk">' + esc(c.hook) + "</p>" +
      "<h4>The problem</h4><p>" + esc(c.problem) + "</p>" +
      "<h4>What I did</h4><ul>" + c.did.map(function (d) { return "<li>" + esc(d) + "</li>"; }).join("") + "</ul>" +
      '<h4>Where it landed</h4><div class="mets">' + c.metrics.map(function (m) { return '<div class="met"><b>' + esc(m[0]) + "</b><small>" + esc(m[1]) + "</small>" + tag(m[2]) + "</div>"; }).join("") + "</div>" +
      (media ? '<h4>Look inside</h4><div class="media">' + media + "</div>" : "") +
      '<div class="why"><b>Why it matters at Pronto</b><p>' + esc(c.pronto) + "</p></div>" +
      '<div class="lnks">' + (c.links || []).map(function (l) { return '<a class="btn pri sm" href="' + l[1] + '" target="_blank" rel="noopener">' + esc(l[0]) + " ↗</a>"; }).join("") +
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
  sheet.addEventListener("click", function (e) {
    if (e.target.closest(".x")) closeSheet();
    var dc = e.target.closest("[data-close]"); if (dc) { closeSheet(); }
  });
  scrim.addEventListener("click", closeSheet);
  sheet.addEventListener("keydown", function (e) {
    if (e.key !== "Tab") return;
    var f = $$("a[href],button,video[controls]", sheet); if (!f.length) return;
    if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
  });
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-case]"); if (b && !sheet.contains(b)) openCase(b.dataset.case);
  });

  /* ---------- how it works ---------- */
  var steps = $("#steps"), screen = $("#screen"), cur = 0, stepTimer;
  steps.innerHTML = D.steps.map(function (s, i) {
    return '<button class="step" type="button" role="tab" id="st' + i + '" aria-selected="' + (i === 0) + '" aria-controls="screen"><span class="k">' + s.k + "</span><span><b>" + esc(s.t) + '</b><span class="d">' + esc(s.d) + "</span></span></button>";
  }).join("");
  function showStep(i) {
    cur = i; var s = D.steps[i].screen;
    $$(".step", steps).forEach(function (b, j) { b.setAttribute("aria-selected", String(j === i)); b.tabIndex = j === i ? 0 : -1; });
    screen.innerHTML = '<span class="st">STEP ' + D.steps[i].k + " / 03</span><h4>" + esc(s.title) + '</h4><div class="bar"><i style="width:' + ((i + 1) / 3 * 100) + '%"></i></div>' +
      '<div class="cs">' + s.chips.map(function (c) { return "<span>" + esc(c) + "</span>"; }).join("") + "</div>" +
      s.rows.map(function (r, k) { return '<div class="rw ' + r[2] + '" style="animation-delay:' + k * 0.08 + 's"><span>' + esc(r[0]) + "</span><b>" + esc(r[1]) + "</b></div>"; }).join("") +
      '<div class="scta">' + esc(s.cta) + "</div>";
  }
  steps.addEventListener("click", function (e) { var b = e.target.closest(".step"); if (b) { clearInterval(stepTimer); showStep($$(".step", steps).indexOf(b)); } });
  steps.addEventListener("keydown", function (e) {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return; e.preventDefault(); clearInterval(stepTimer);
    var n = (cur + (e.key === "ArrowDown" ? 1 : 2)) % 3; showStep(n); $("#st" + n).focus();
  });
  showStep(0);
  if (!RM) stepTimer = setInterval(function () { showStep((cur + 1) % 3); }, 4500);

  /* ---------- dispatch lab (M/M/c, Erlang C) ---------- */
  var IN = [
    { k: "lam", l: "Bookings per hour", min: 4, max: 80, step: 1, v: 24, u: "", h: "Demand in one micro-market" },
    { k: "c", l: "Pros on shift", min: 4, max: 80, step: 1, v: 34, u: "", h: "Supply available to dispatch" },
    { k: "dur", l: "Average job length", min: 30, max: 180, step: 5, v: 60, u: " min", h: "Time a Pro is busy at the home" },
    { k: "trv", l: "Travel to the home", min: 2, max: 14, step: 1, v: 8, u: " min", h: "Counted inside the 15-minute promise" }
  ];
  var PRE = [["Weekday morning", { lam: 24, c: 34, dur: 60, trv: 8 }], ["Sunday rush", { lam: 40, c: 54, dur: 65, trv: 9 }], ["New micro-market", { lam: 10, c: 15, dur: 60, trv: 12 }]];
  var labIn = $("#labIn"), viz = $("#viz"), labK = $("#labK"), labV = $("#labV"), S = {};
  labIn.innerHTML = IN.map(function (x) {
    S[x.k] = x.v;
    return '<div class="rng"><label for="r-' + x.k + '">' + x.l + ' <output id="o-' + x.k + '">' + x.v + x.u + '</output></label><input type="range" id="r-' + x.k + '" min="' + x.min + '" max="' + x.max + '" step="' + x.step + '" value="' + x.v + '"><small>' + x.h + "</small></div>";
  }).join("") + '<div><small style="color:#7E978A;font-size:12px">Try a scenario</small><div class="presets">' + PRE.map(function (p, i) { return '<button type="button" data-p="' + i + '">' + p[0] + "</button>"; }).join("") + "</div></div>";
  function erlangC(a, c) {
    var B = 1; for (var k = 1; k <= c; k++) B = a * B / (k + a * B);
    var r = a / c; return B / (1 - r * (1 - B));
  }
  var model = {};
  function calc() {
    var lam = S.lam, c = S.c, busy = (S.dur + S.trv) / 60, mu = 1 / busy, a = lam * busy, rho = a / c;
    var m = { rho: rho, c: c };
    if (rho >= 1) { m.pw = 1; m.within = 0; m.wq = Infinity; m.lq = 30; }
    else {
      var C = erlangC(a, c), slack = Math.max(0, 15 - S.trv) / 60;
      m.pw = C; m.within = 1 - C * Math.exp(-(c * mu - lam) * slack);
      m.wq = C / (c * mu - lam) * 60; m.lq = C * rho / (1 - rho);
    }
    m.idle = Math.max(0, c - a);
    return m;
  }
  function render() {
    var m = model = calc();
    IN.forEach(function (x) { $("#o-" + x.k).textContent = S[x.k] + x.u; });
    var w = m.within, cls = w >= 0.9 ? "ok" : w >= 0.7 ? "warn" : "bad";
    var u = Math.min(m.rho, 9.99);
    labK.innerHTML =
      '<div class="kpi ' + (u < 0.85 ? "ok" : u < 1 ? "warn" : "bad") + '"><b>' + Math.round(u * 100) + '%</b><small>Pro utilisation</small></div>' +
      '<div class="kpi ' + cls + '"><b>' + Math.round(w * 100) + '%</b><small>arrive within 15 min</small></div>' +
      '<div class="kpi ' + (m.wq < 3 ? "ok" : m.wq < 8 ? "warn" : "bad") + '"><b>' + (isFinite(m.wq) ? m.wq.toFixed(1) : "∞") + '</b><small>min avg wait for a Pro</small></div>' +
      '<div class="kpi"><b>' + m.idle.toFixed(1) + '</b><small>Pros idle on average</small></div>';
    var msg;
    if (m.rho >= 1) msg = "<b>The promise breaks.</b> Demand needs " + Math.ceil(S.lam * (S.dur + S.trv) / 60) + " Pros busy at once and only " + S.c + " are on shift, so the queue grows without limit. Add supply, or stop offering ‘instant’ here and nudge to scheduled.";
    else if (cls === "ok") msg = "<b>Promise holds.</b> " + Math.round(w * 100) + "% of homes get a Pro within 15 minutes at " + Math.round(m.rho * 100) + "% utilisation. The trade-off: ~" + m.idle.toFixed(1) + " Pros idle on average, which is the cost of the promise.";
    else if (cls === "warn") msg = "<b>Promise wobbles.</b> Only " + Math.round(w * 100) + "% arrive within 15 minutes. Past ~85% utilisation, waiting rises steeply; a few more Pros, or a shorter travel radius, buys most of it back.";
    else msg = "<b>Promise is mostly broken.</b> " + Math.round(w * 100) + "% within 15 minutes. Show an honest ETA, offer the next scheduled slot, and treat this as a supply problem for this micro-market.";
    labV.className = "verdict " + (m.rho >= 1 ? "bad" : cls); labV.innerHTML = msg;
    drawViz(true);
  }
  function drawViz(full) {
    var m = model, c = S.c, mean = Math.min(c, m.rho * c);
    var jitter = RM || full ? 0 : (Math.random() - 0.5) * Math.sqrt(Math.max(mean, 1)) * 1.2;
    var busy = Math.max(0, Math.min(c, Math.round(mean + jitter)));
    var q = Math.min(30, Math.round(m.lq + (busy >= c && !RM && !full ? Math.random() * 2 : 0)));
    var html = '<div class="vleg"><span><i style="background:#1CAE62"></i>Busy Pro</span><span><i style="background:#2A3D33"></i>Free Pro</span><span><i style="background:#F59F00;border-radius:3px"></i>Home waiting</span></div>';
    var order = []; for (var i = 0; i < c; i++) order.push(i < busy);
    for (var j = order.length - 1; j > 0; j--) { var r = (j * 7919 + busy * 31) % (j + 1); var t = order[j]; order[j] = order[r]; order[r] = t; }
    html += order.map(function (b) { return '<span class="p' + (b ? " busy" : "") + '"></span>'; }).join("");
    for (var k = 0; k < q; k++) html += '<span class="p q"></span>';
    viz.innerHTML = html;
  }
  labIn.addEventListener("input", function (e) { if (e.target.type === "range") { S[e.target.id.slice(2)] = +e.target.value; render(); } });
  labIn.addEventListener("click", function (e) {
    var b = e.target.closest("[data-p]"); if (!b) return;
    var p = PRE[+b.dataset.p][1]; Object.keys(p).forEach(function (k) { S[k] = p[k]; $("#r-" + k).value = p[k]; }); render();
    toast("Scenario: " + PRE[+b.dataset.p][0]);
  });
  render();
  if (!RM) setInterval(function () { if (labVisible) drawViz(false); }, 1400);
  var labVisible = false;

  /* ---------- for Pronto ---------- */
  $("#facts").innerHTML = D.facts.map(function (f) {
    return '<div class="fact rv"><b>' + esc(f.v) + "</b><p>" + esc(f.l) + '</p><a href="' + f.u + '" target="_blank" rel="noopener">' + esc(f.src) + " ↗</a>" + tag("src") + "</div>";
  }).join("");
  $("#hyps").innerHTML = D.hyps.map(function (h, i) {
    return '<div class="hyp rv"' + (i === 0 ? " data-open" : "") + '><button type="button" aria-expanded="' + (i === 0) + '" aria-controls="hb' + i + '"><span class="hn">H' + (i + 1) + '</span><span class="ht">' + esc(h.t) + '</span><span class="pl" aria-hidden="true">+</span></button>' +
      '<div class="hb" id="hb' + i + '">' + esc(h.w) + '<div class="lk"><span style="font-size:12px;color:#5B6470">Built on:</span>' + h.c.map(function (id) { return '<button type="button" data-case="' + id + '">' + esc(byId[id].name) + " →</button>"; }).join("") + "</div></div></div>";
  }).join("");
  $("#hyps").addEventListener("click", function (e) {
    var b = e.target.closest(".hyp > button"); if (!b) return;
    var h = b.parentNode, open = h.hasAttribute("data-open");
    if (open) h.removeAttribute("data-open"); else h.setAttribute("data-open", "");
    b.setAttribute("aria-expanded", String(!open));
  });
  $("#plan").innerHTML = D.plan.map(function (p, i) {
    return '<div class="pc rv"><small>' + esc(p[0]) + "</small><b>" + esc(p[1]) + "</b><p>" + esc(p[2]) + '</p><div class="bar"><i style="width:' + ((i + 1) * 33.3) + '%"></i></div></div>';
  }).join("");

  /* ---------- timeline + faq ---------- */
  $("#tl").innerHTML = D.timeline.map(function (t) {
    return '<div class="ti rv"><div class="lg"><img src="' + t.logo + '" alt="" loading="lazy"></div><div class="card"><div class="hd"><b>' + esc(t.org) + '</b><span class="ok">✓ ' + esc(t.when) + '</span></div><p class="rl">' + esc(t.role) + "</p><ul>" + t.pts.map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("") + "</ul></div></div>";
  }).join("");
  $("#faq").innerHTML = D.faq.map(function (f, i) { return "<details" + (i === 0 ? " open" : "") + "><summary>" + esc(f[0]) + "</summary><p>" + esc(f[1]) + "</p></details>"; }).join("");

  /* ---------- booking cart ---------- */
  var MODES = [["instant", "Instant", "intro call this week"], ["scheduled", "Scheduled", "pick a slot"], ["recurring", "Recurring", "hire full-time"]];
  var TOPICS = [["0→1 launches", "H2H"], ["Supply onboarding & SLAs", "PhonePe"], ["Payments & reconciliation", "PhonePe"], ["AI workflow builds", "MID · ReconOS"], ["The dispatch lab & hypotheses", "Pronto"]];
  var cart = $("#cart");
  cart.innerHTML = '<h3>Your booking</h3><div class="seg" role="radiogroup" aria-label="Booking type">' +
    MODES.map(function (m, i) { return '<label><input type="radio" name="mode" value="' + m[0] + '"' + (i === 0 ? " checked" : "") + ">" + m[1] + "<small>" + m[2] + "</small></label>"; }).join("") + "</div>" +
    '<div class="items" role="group" aria-label="Topics">' + TOPICS.map(function (t, i) { return '<label class="it"><input type="checkbox" name="t" value="' + esc(t[0]) + '"' + (i < 2 ? " checked" : "") + "><span>" + esc(t[0]) + "</span><em>" + esc(t[1]) + "</em></label>"; }).join("") + "</div>" +
    '<div class="fld"><label for="cName">Your name</label><input id="cName" autocomplete="name" placeholder="e.g. Hiring manager, Pronto"></div>' +
    '<div class="fld" id="slotF" hidden><label for="cSlot">Preferred slot</label><input id="cSlot" type="datetime-local"></div>' +
    '<div class="tot"><span><span id="cnt">2</span> topics · flat pricing</span><b>₹0</b></div>' +
    '<button class="btn pri" type="submit">Send booking</button>';
  function cartSync() {
    var mode = $("input[name=mode]:checked", cart).value;
    $("#slotF").hidden = mode !== "scheduled";
    $("#cnt").textContent = $$("input[name=t]:checked", cart).length;
  }
  cart.addEventListener("change", cartSync);
  cart.addEventListener("submit", function (e) {
    e.preventDefault();
    var mode = $("input[name=mode]:checked", cart).value, ts = $$("input[name=t]:checked", cart).map(function (i) { return i.value; });
    var who = $("#cName").value.trim(), slot = $("#cSlot").value;
    var subj = "Booking: " + MODES.filter(function (m) { return m[0] === mode; })[0][1] + " conversation with Navya (Product, Pronto)";
    var body = "Hi Navya,\n\n" + (mode === "recurring" ? "We'd like to talk about the Product role at Pronto." : mode === "scheduled" ? "Could we speak" + (slot ? " on " + slot.replace("T", " at ") : " at a time that suits you") + "?" : "Are you free for a quick intro call this week?") +
      "\n\nTopics:\n" + (ts.length ? ts.map(function (t) { return "- " + t; }).join("\n") : "- Open conversation") + "\n\n" + (who || "");
    location.href = "mailto:" + D.person.email + "?subject=" + encodeURIComponent(subj) + "&body=" + encodeURIComponent(body);
    toast("Opening your email app…");
  });

  /* ---------- command palette ---------- */
  var kpal = $("#kpal"), kq = $("#kq"), klist = $("#klist"), kSel = 0, kItems = [];
  var CMDS = [
    ["Why me", "section", function () { go("#why"); }], ["Work", "section", function () { go("#services"); }], ["How I build", "section", function () { go("#how"); }],
    ["Dispatch lab", "tool", function () { go("#dispatch"); }], ["For Pronto: hypotheses & 90 days", "section", function () { go("#pronto"); }],
    ["Experience", "section", function () { go("#experience"); }], ["FAQs", "section", function () { go("#faqs"); }], ["Book an interview", "action", function () { go("#book"); }],
    ["Open résumé (PDF)", "action", function () { window.open(D.person.resume, "_blank", "noopener"); }],
    ["Copy email", "action", function () { copy(D.person.email); }],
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
  function kRun(i) { var c = kItems[i]; if (!c) return; kClose(); c[2](); }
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
    else if (e.key === "/" && kpal.hidden && sheet.hidden && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) { e.preventDefault(); kOpen(); }
    else if (e.key === "Escape") { if (!kpal.hidden) kClose(); else closeSheet(); }
  });

  /* ---------- toast / copy ---------- */
  var toastEl = $("#toast"), tt;
  function toast(m) { toastEl.textContent = m; toastEl.classList.add("on"); clearTimeout(tt); tt = setTimeout(function () { toastEl.classList.remove("on"); }, 2200); }
  function copy(t) {
    if (navigator.clipboard) navigator.clipboard.writeText(t).then(function () { toast("Email copied"); }, function () { toast(t); });
    else toast(t);
  }

  /* ---------- reveal + counters + nav highlight ---------- */
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add("in");
        var n = $(".n", e.target); if (n && !n.dataset.done) { n.dataset.done = 1; countUp(n); }
        io.unobserve(e.target);
      });
    }, { threshold: 0.12 });
    $$(".rv").forEach(function (el) { io.observe(el); });
    var labIO = new IntersectionObserver(function (es) { labVisible = es[0].isIntersecting; });
    labIO.observe($("#dispatch"));
    var links = $$(".nav nav a");
    var secIO = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) links.forEach(function (a) { a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id); }); });
    }, { rootMargin: "-45% 0px -50% 0px" });
    links.forEach(function (a) { var s = $(a.getAttribute("href")); if (s) secIO.observe(s); });
  } else {
    $$(".rv").forEach(function (el) { el.classList.add("in"); });
    $$(".stat .n").forEach(countUp);
  }

  /* deep link: #work/<id> */
  var m = location.hash.match(/^#work\/([\w-]+)/); if (m) openCase(m[1]);
})();
