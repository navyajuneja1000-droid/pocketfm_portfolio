/* Navya Juneja · Delhivery Wallet & Payments portfolio · interactions */
(function () {
  "use strict";
  var D = window.NJ;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var TAGS = { res: "Result", bld: "Built", tgt: "Target", mod: "Modelled", src: "Sourced" };
  var tag = function (p) { return '<span class="tg ' + p + '">' + TAGS[p] + "</span>"; };
  var inr = function (n) { return "₹" + Math.round(n).toLocaleString("en-IN"); };
  var sleep = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var caseById = {}; D.cases.forEach(function (c) { caseById[c.id] = c; });

  function toast(msg) { var t = $("#toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(toast.h); toast.h = setTimeout(function () { t.classList.remove("show"); }, 2600); }

  /* alerts */
  var al = D.alerts.map(function (a) { return "<span>" + esc(a) + "</span>"; }).join("");
  $("#alerts").innerHTML = al + al.replace(/<span>/g, '<span aria-hidden="true">');

  /* tracker */
  var tmode = "awb";
  var tvals = { awb: "NJ-TPM-WALLET-2026", role: "Technical Product Manager – Wallet & Payments", skill: "recon" };
  $$(".ttabs button").forEach(function (b) {
    b.addEventListener("click", function () {
      $$(".ttabs button").forEach(function (x) { x.setAttribute("aria-selected", x === b ? "true" : "false"); });
      tmode = b.dataset.tt; $("#tinput").value = tvals[tmode];
      $(".track-h .mono").textContent = b.textContent.toUpperCase();
      runTrack();
    });
  });
  var trackTok = 0;
  function runTrack() {
    var tok = ++trackTok, ol = $("#scans"), q = $("#tinput").value.trim().toLowerCase(), items;
    if (tmode === "skill") {
      var hits = D.cases.filter(function (c) { return q && [c.name, c.title, c.problem, c.fit].concat(c.did).join(" ").toLowerCase().indexOf(q) > -1; });
      items = hits.length ? hits.map(function (c, i) { return { s: i ? "Scan" : "Found", where: c.org + " · " + c.name, when: c.when, note: c.title, id: c.id, on: !i }; })
        : [{ s: "No scan found", where: "Try: UPI, recon, KYC, routing, onboarding", when: "", note: "" }];
    } else items = D.scans;
    ol.innerHTML = items.map(function (s) {
      return '<li class="' + (s.on ? "on" : "") + '"><b>' + esc(s.s) + '</b><span class="w">' + esc(s.where) + '</span> <span class="t">' + esc(s.when) + "</span>" +
        (s.note ? '<span class="nt">' + esc(s.note) + "</span>" : "") + (s.id ? '<button class="ev" style="margin-top:6px;padding:4px 8px;font-size:12px;width:auto" data-case="' + s.id + '">Open case</button>' : "") + "</li>";
    }).join("");
    $$("li", ol).forEach(function (li, i) { setTimeout(function () { if (tok === trackTok) li.classList.add("in"); }, reduce ? 0 : 90 * i); });
  }
  $("#tform").addEventListener("submit", function (e) { e.preventDefault(); runTrack(); });
  runTrack();

  /* architecture */
  var lcol = { ch: "#FF3131", core: "#101218", rail: "#6C4DF6", pt: "#0CA678" };
  var nodeName = {};
  $("#layers").innerHTML = D.layers.map(function (L) {
    return '<div class="layer"><div class="layer-t"><i style="background:' + lcol[L.k] + '"></i>' + L.t + '</div><div class="nodes">' +
      L.nodes.map(function (n) { nodeName[n[0]] = n[1]; return '<button class="node" type="button" data-n="' + n[0] + '" style="--c:' + D.nodes[n[0]].c + '"><b>' + esc(n[1]) + "</b><span>" + esc(n[2]) + '</span><i class="n"></i></button>'; }).join("") +
      "</div></div>";
  }).join("");
  var RBI = "https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=12156";
  function showNode(id) {
    var n = D.nodes[id];
    $$(".node").forEach(function (b) { b.classList.toggle("sel", b.dataset.n === id); b.classList.toggle("rel", n.link.indexOf(b.dataset.n) > -1); });
    var d = $("#ndetail"); d.style.setProperty("--dc", n.c);
    d.innerHTML = "<h3>" + esc(nodeName[id]) + "</h3><p>" + esc(n.d) + "</p><h4>Week-one questions</h4><ul>" + n.q.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>" +
      (n.reg ? '<div class="reg"><b>RBI rule:</b> ' + esc(n.reg) + ' <a href="' + RBI + '" target="_blank" rel="noopener">Source</a></div>' : "") +
      "<h4>Connects to</h4><p>" + n.link.map(function (l) { return esc(nodeName[l]); }).join(" · ") + "</p>" +
      (n.ev ? '<button class="ev" data-case="' + n.ev + '">My closest work: ' + esc(caseById[n.ev].name) + " →</button>" : '<p class="dim" style="font-size:13px;margin-top:12px">Not yet worked on directly. Researched for this application.</p>');
  }
  function clearTrace() { $("#layers").classList.remove("tracing"); $$(".node").forEach(function (b) { b.classList.remove("lit"); }); $$("#traces .chip").forEach(function (c) { c.classList.remove("on"); }); }
  $("#layers").addEventListener("click", function (e) { var b = e.target.closest(".node"); if (b) { clearTrace(); showNode(b.dataset.n); } });
  $("#traces").innerHTML = '<span class="lbl">Trace a flow:</span>' + D.traces.map(function (t, i) { return '<button class="chip" type="button" data-tr="' + i + '">' + esc(t[0]) + "</button>"; }).join("");
  $("#traces").addEventListener("click", function (e) {
    var b = e.target.closest(".chip"); if (!b) return;
    var t = D.traces[+b.dataset.tr], was = b.classList.contains("on");
    clearTrace(); if (was) { showNode("ledger"); return; }
    b.classList.add("on"); $("#layers").classList.add("tracing");
    $$(".node").forEach(function (n) { n.classList.remove("sel", "rel"); });
    t[1].forEach(function (id, i) {
      var el = $('.node[data-n="' + id + '"]');
      setTimeout(function () { if (b.classList.contains("on")) { el.classList.add("lit"); $(".n", el).textContent = i + 1; } }, reduce ? 0 : 140 * i);
    });
    var d = $("#ndetail"); d.style.setProperty("--dc", "#FF3131");
    d.innerHTML = "<h3>" + esc(t[0]) + '</h3><p>The blocks a single request touches, in order. Each hop is a place it can fail, wait or need reconciling.</p><ol class="steps">' + t[1].map(function (id) { return "<li>" + esc(nodeName[id]) + "</li>"; }).join("") + '</ol><button class="ev" data-goto="#lifecycle">Run it in the lifecycle lab →</button>';
  });
  showNode("ledger");

  /* lifecycle lab */
  var S = { flow: "load", kyc: "full", fail: "none", running: false };
  $("#flows").innerHTML = Object.keys(D.flows).map(function (k) { var f = D.flows[k]; return '<button class="chip' + (k === S.flow ? " on" : "") + '" type="button" data-f="' + k + '" style="--c:' + f.c + '">' + esc(f.t) + "</button>"; }).join("");
  $("#fails").innerHTML = D.fails.map(function (f) { return '<button class="chip' + (f[0] === S.fail ? " on" : "") + '" type="button" data-x="' + f[0] + '" style="--c:' + (f[0] === "none" ? "#0CA678" : "#FF3131") + '">' + esc(f[1]) + "</button>"; }).join("");
  function pick(sel, attr, key) {
    $(sel).addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b || S.running) return; S[key] = b.dataset[attr]; $$(sel + " button").forEach(function (x) { x.classList.toggle("on", x === b); }); syncLab(); });
  }
  pick("#flows", "f", "flow"); pick("#fails", "x", "fail"); pick("#kyc", "k", "kyc");
  ["amt", "bal"].forEach(function (id) { $("#" + id).addEventListener("input", syncLab); });
  function limitCheck() {
    var f = S.flow, a = +$("#amt").value, b = +$("#bal").value, small = S.kyc === "small";
    if (small && b > 10000) return { ok: false, why: "A small PPI can’t hold more than ₹10,000. Lower the balance or switch to full-KYC." };
    if (f === "load") {
      if (small && a > 10000) return { ok: false, why: "Small PPI: loads are capped at ₹10,000 a month." };
      if (small && a + b > 10000) return { ok: false, why: "Small PPI: the balance after loading would exceed ₹10,000." };
      if (!small && a + b > 200000) return { ok: false, why: "Full-KYC PPI: the balance after loading would exceed ₹2,00,000." };
    } else {
      if (f === "withdraw" && small) return { ok: false, why: "Small PPIs can’t withdraw or transfer funds. Upgrade to full-KYC first." };
      if (a > b) return { ok: false, why: "Insufficient wallet balance for this payment." };
    }
    return { ok: true };
  }
  function syncLab() {
    $("#amtV").textContent = inr($("#amt").value); $("#balV").textContent = inr($("#bal").value);
    var c = limitCheck();
    $("#limitNote").innerHTML = c.ok ? "✓ Passes limit checks for a " + (S.kyc === "small" ? "small PPI" : "full-KYC PPI") + "." : '<span style="color:#C8102E">✕ ' + esc(c.why) + "</span> Run it to see the rejection.";
  }
  syncLab();

  var cons = $("#console"), t0;
  function stamp() { var d = new Date(Date.UTC(2026, 11, 10, 10, 0, 0) + t0); return d.toISOString().substr(11, 12); }
  function log(cls, msg) { cons.insertAdjacentHTML("beforeend", '<p><span class="t">' + stamp() + '</span> <span class="' + cls + '">' + msg + "</span></p>"); cons.scrollTop = cons.scrollHeight; }
  function state(name, cls) {
    var s = $("#states"); if (s.children.length) s.insertAdjacentHTML("beforeend", '<span class="arrow">→</span>');
    s.insertAdjacentHTML("beforeend", '<span class="st ' + cls + '">' + name + "</span>");
  }
  var posts, wallet;
  function post(step, dr, cr, a) {
    posts.push([step, dr, cr, a]);
    if (cr === "Customer wallet") wallet += a; if (dr === "Customer wallet") wallet -= a;
    var tb = $("#ledger"); if (posts.length === 1) tb.innerHTML = "";
    tb.insertAdjacentHTML("beforeend", '<tr class="new"><td>' + esc(step) + "</td><td>" + esc(dr) + "</td><td>" + esc(cr) + '</td><td class="r">' + Math.round(a).toLocaleString("en-IN") + "</td></tr>");
    $("#balPill").textContent = "Wallet " + inr(wallet);
    $("#chk").className = "chk ok"; $("#chk").textContent = "Σ debits = Σ credits = " + inr(posts.reduce(function (s, p) { return s + p[3]; }, 0)) + " ✓";
  }
  function reconRows(rows) { $("#recon").innerHTML = rows.map(function (r) { return '<div class="rrow"><span>' + r[0] + "</span><b>" + r[1] + "</b></div>"; }).join(""); }
  var W = function (ms) { t0 += ms; return sleep(reduce ? 0 : Math.min(ms, 700)); };

  async function run() {
    if (S.running) return; S.running = true; $("#run").disabled = true;
    var f = D.flows[S.flow], a = +$("#amt").value, fail = S.fail, txn = "txn_" + Math.random().toString(36).slice(2, 7).toUpperCase(), key = "idem-" + Math.random().toString(36).slice(2, 8);
    var ref = (S.flow === "load" ? "UPI" : S.flow === "withdraw" ? "IMPS" : S.flow === "fastag" ? "NETC" : "FUEL") + "-" + Math.floor(1e7 + Math.random() * 9e7);
    posts = []; wallet = +$("#bal").value; t0 = 0;
    cons.innerHTML = ""; $("#states").innerHTML = ""; $("#ledger").innerHTML = '<tr><td colspan="4" class="dim">No postings yet</td></tr>'; $("#chk").textContent = ""; $("#balPill").textContent = "Wallet " + inr(wallet);
    $("#recon").innerHTML = '<p class="dim">Waiting for T+1…</p>'; $("#takeaway").classList.remove("show");
    if (window.innerWidth < 900) $("#states").scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
    log("b", f.api + "  Idempotency-Key: " + key + "  amount=" + inr(a));
    state("INITIATED", "info"); await W(300);
    var c = limitCheck();
    if (!c.ok) {
      log("r", "422 limit_check_failed · " + esc(c.why)); state("REJECTED", "bad");
      reconRows([["Ledger postings", "none"], ["Money moved", "none"], ["Outcome", '<span class="pill r">REJECTED</span>']]);
      showTake("Limits are product. Check KYC level and PPI limits before money moves, and explain the block in plain words with the fix (here: " + (S.kyc === "small" ? "upgrade to full-KYC" : "adjust the amount") + ").");
      return done();
    }
    log("g", "limits ok · kyc=" + S.kyc + " · " + (S.kyc === "small" ? "small PPI caps ₹10,000" : "full-KYC caps ₹2,00,000"));
    if (f.hold) { post("Hold", "Customer wallet", "Holds", a); log("y", "hold placed " + inr(a) + " · Dr Customer wallet / Cr Holds"); state("HELD", "pend"); await W(300); }
    log("c", f.call + " · ref " + ref); state("PENDING", "pend"); await W(600);
    var payable = f.payable, outcome = "SUCCESS";
    function succeed(step) {
      if (f.hold) { post(step || "Success", "Holds", payable, a); log("g", "Dr Holds / Cr " + payable); }
      else { post(step || "Success", payable, "Customer wallet", a); log("g", "Dr " + payable + " / Cr Customer wallet · balance " + inr(wallet)); }
    }
    if (fail === "declined") {
      log("r", "partner response: DECLINED (U30 · debit failed at remitter)"); state("FAILED", "bad"); outcome = "FAILED";
      if (f.hold) { post("Release", "Holds", "Customer wallet", a); log("y", "hold released · Dr Holds / Cr Customer wallet"); }
      log("b", "user notified: “Payment didn’t go through. No money was deducted.” Offered: retry with net banking");
    } else if (fail === "timeout") {
      log("r", "no response after 30s · timeout"); log("y", "NOT re-sending payment · scheduling status query");
      await W(400); log("c", "client retries " + f.api.split(" ")[0] + " with the same Idempotency-Key " + key);
      log("g", "200 · returns original " + txn + " (status PENDING) · no second debit"); await W(500);
      log("c", "status query +30s → PENDING"); await W(500); log("c", "status query +2m → SUCCESS"); state("SUCCESS", "ok"); succeed("Success (status query)");
    } else if (fail === "lost") {
      log("r", "callback never arrived · status API unavailable"); state("PENDING_RECON", "pend"); outcome = "RECON";
      log("y", "moved to recon queue · user sees “Processing, we’ll confirm by tomorrow”");
    } else {
      log("c", "webhook " + (S.flow === "load" ? "upi" : S.flow) + ".succeeded · event_id evt_" + ref.slice(-4) + " · signature ok"); state("SUCCESS", "ok"); succeed();
      if (fail === "dupe") { await W(500); log("r", "webhook received again · event_id evt_" + ref.slice(-4)); log("y", "event_id already processed → 200 OK, ignored · ledger unchanged"); }
    }
    await W(700); log("dim", "// ---- T+1 settlement & reconciliation ----");
    if (outcome === "RECON") {
      await W(400); log("c", "partner settlement file has " + ref + " " + inr(a) + " · ledger has no success entry");
      log("g", "IN_FILE_NOT_LEDGER → provable from file · auto-close"); succeed("Success (recon)"); state("SUCCESS", "ok"); outcome = "SUCCESS";
      reconRows([["Ledger vs partner file", '<span class="pill y">IN_FILE_NOT_LEDGER</span>'], ["Action", "auto-closed from file"], ["Escrow statement", "matched"], ["Outcome", '<span class="pill">SUCCESS</span>']]);
    } else if (outcome === "FAILED") {
      reconRows([["Partner file", "no entry (expected)"], ["Hold", f.hold ? "released same minute" : "none placed"], ["Escrow statement", "no movement"], ["Outcome", '<span class="pill r">FAILED · closed</span>']]);
    }
    if (outcome === "SUCCESS") {
      await W(400);
      if (S.flow === "load") { post("T+1 settle", "Escrow bank", payable, a); log("g", "PSP settles to escrow · Dr Escrow bank / Cr " + payable); }
      else { post("T+1 settle", payable, "Escrow bank", a); log("g", (S.flow === "withdraw" ? "payout debited from escrow" : "settled to partner from escrow") + " · Dr " + payable + " / Cr Escrow bank"); }
      state("SETTLED", "ok");
      if ($("#recon .pill.y") === null) reconRows([["Ledger vs partner file", '<span class="pill">MATCHED</span>'], ["Ledger vs escrow statement", '<span class="pill">MATCHED</span>'], [payable, "nets to ₹0"], ["Escrow change = wallet change", (S.flow === "load" ? "+" : "−") + inr(a) + " ✓"]]);
      log("g", "3-way match: ledger = partner file = escrow statement");
    }
    showTake(D.takeaways[fail]);
    done();
  }
  function showTake(t) { var k = $("#takeaway"); k.innerHTML = "<b>PM takeaway ·</b> " + esc(t); k.classList.add("show"); }
  function done() { S.running = false; $("#run").disabled = false; }
  $("#run").addEventListener("click", run);

  /* code tabs */
  var cc = ["#6C4DF6", "#00B8D9", "#F59F00", "#E64980"], ck = Object.keys(D.code), cur = ck[0];
  function hl(src) {
    return src.split("\n").map(function (line) {
      var m = line.match(/(^|\s)(\/\/.*|--\s.*)$/), code = line, cm = "";
      if (m) { code = line.slice(0, m.index + m[1].length); cm = m[2]; }
      code = esc(code).replace(/(&quot;[^&]*?&quot;|&#39;[^&]*?&#39;)/g, '<span class="s">$1</span>').replace(/\b(SELECT|FROM|WHERE|CASE|WHEN|THEN|ELSE|END|AS|ON|OR|IS|NULL|FULL OUTER JOIN|COALESCE|POST)\b/g, '<span class="k">$1</span>');
      return code + (cm ? '<span class="cm">' + esc(cm) + "</span>" : "");
    }).join("\n");
  }
  $("#ctabs").innerHTML = ck.map(function (k, i) { return '<button role="tab" aria-selected="' + (i ? "false" : "true") + '" style="--c:' + cc[i] + '" data-c="' + esc(k) + '">' + esc(k) + "</button>"; }).join("");
  function showCode(k) { cur = k; $("#code").innerHTML = hl(D.code[k]); $$("#ctabs button").forEach(function (b) { b.setAttribute("aria-selected", b.dataset.c === k ? "true" : "false"); }); }
  $("#ctabs").addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) showCode(b.dataset.c); });
  $("#copy").addEventListener("click", function () { (navigator.clipboard ? navigator.clipboard.writeText(D.code[cur]) : Promise.reject()).then(function () { toast("Copied " + cur); }, function () { toast("Copy not available here"); }); });
  showCode(cur);

  /* fit */
  var FS = { yes: ["Match", "#0CA678"], adj: ["Adjacent", "#6C4DF6"], ramp: ["Gap", "#F59F00"] };
  $("#fitList").innerHTML = D.fit.map(function (r) {
    return '<div class="frow" data-st="' + r.st + '" style="--fc:' + FS[r.st][1] + '"><div class="fst">' + FS[r.st][0] + '</div><div class="freq">' + esc(r.req) + '</div><div class="fev">' + esc(r.ev) +
      (r.c ? '<br><button data-case="' + r.c + '">See: ' + esc(caseById[r.c].name) + "</button>" : "") + (r.link ? ' <a href="' + r.link + '">' + (r.link === "#lifecycle" ? "Try the lab" : "See the architecture") + "</a>" : "") + "</div></div>";
  }).join("");
  var cnt = function (s) { return D.fit.filter(function (r) { return r.st === s; }).length; };
  $("#fbar").innerHTML = '<button class="chip on" data-fs="all">All ' + D.fit.length + "</button>" + Object.keys(FS).map(function (k) { return '<button class="chip" data-fs="' + k + '">' + FS[k][0] + " " + cnt(k) + "</button>"; }).join("");
  $("#fbar").addEventListener("click", function (e) {
    var b = e.target.closest(".chip"); if (!b) return;
    $$("#fbar .chip").forEach(function (x) { x.classList.toggle("on", x === b); });
    $$(".frow").forEach(function (r) { r.hidden = b.dataset.fs !== "all" && r.dataset.st !== b.dataset.fs; });
  });

  /* work */
  var IC = {
    card: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h4"/>', search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
    link: '<path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1"/><path d="M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/>', users: '<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0M17 4a4 4 0 0 1 0 8M22 21a7 7 0 0 0-4-6"/>',
    rocket: '<path d="M5 15c-2 2-2 5-2 5s3 0 5-2M9 13a14 14 0 0 1 12-10 14 14 0 0 1-10 12z"/><circle cx="15" cy="9" r="1.5"/>', flow: '<rect x="3" y="3" width="6" height="6"/><rect x="15" y="15" width="6" height="6"/><path d="M6 9v6h9M12 12l3 3-3 3"/>',
    shield: '<path d="M12 2 4 5v6c0 5 3.5 9 8 11 4.5-2 8-6 8-11V5z"/><path d="m9 12 2 2 4-4"/>', route: '<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M6 17V9a4 4 0 0 1 4-4h6M18 7v8a4 4 0 0 1-4 4H8"/>',
    chat: '<path d="M21 12a8 8 0 0 1-12 7l-6 2 2-6A8 8 0 1 1 21 12z"/>'
  };
  var svg = function (k) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + IC[k] + "</svg>"; };
  $("#cards").innerHTML = D.cases.map(function (c) {
    return '<button class="wc rv" type="button" data-case="' + c.id + '" data-cats="' + c.cats.join(" ") + '" style="--c:' + c.c + '"><div class="wc-top"><div><span class="big">' + esc(c.big) + '</span><span class="u">' + esc(c.unit) + "</span></div>" + svg(c.icon) +
      '</div><div class="wc-b"><span class="wc-org">' + esc(c.org) + " · " + esc(c.when) + "</span><h3>" + esc(c.title) + "</h3><p>" + esc(c.hook) + "</p><div>" + tag(c.p) + '</div><span class="wc-go">Open case →</span></div></button>';
  }).join("");
  $("#cats").innerHTML = D.cats.map(function (c, i) { return '<button class="chip' + (i ? "" : " on") + '" data-cat="' + c[0] + '">' + esc(c[1]) + "</button>"; }).join("");
  $("#cats").addEventListener("click", function (e) {
    var b = e.target.closest(".chip"); if (!b) return;
    $$("#cats .chip").forEach(function (x) { x.classList.toggle("on", x === b); });
    $$(".wc").forEach(function (w) { w.hidden = b.dataset.cat !== "all" && w.dataset.cats.split(" ").indexOf(b.dataset.cat) < 0; });
  });

  /* sheet */
  var sheet = $("#sheet"), lastFocus = null;
  function openCase(id, push) {
    var c = caseById[id]; if (!c) return;
    lastFocus = document.activeElement;
    var media = (c.media || []).map(function (m) { return m.video ? '<video src="' + m.video + '" poster="' + m.poster + '" controls muted playsinline preload="none" aria-label="' + esc(m.alt) + '"></video>' : '<img src="' + m.img + '" alt="' + esc(m.alt) + '" loading="lazy">'; }).join("");
    $("#shBody").innerHTML = '<div class="sh-top" style="--c:' + c.c + '"><span class="wc-org">' + esc(c.org) + " · " + esc(c.when) + '</span><h2 id="shTitle">' + esc(c.title) + '</h2></div><div class="sh-b" style="--c:' + c.c + '">' +
      "<h4>Problem</h4><p>" + esc(c.problem) + "</p><h4>What I did</h4><ul>" + c.did.map(function (d) { return "<li>" + esc(d) + "</li>"; }).join("") + "</ul>" +
      '<h4>Numbers</h4><div class="mets">' + c.metrics.map(function (m) { return '<div class="met"><b>' + esc(m[0]) + "</b><span>" + esc(m[1]) + "</span>" + tag(m[2]) + "</div>"; }).join("") + "</div>" +
      (media ? '<h4>From the build</h4><div class="media">' + media + "</div>" : "") +
      '<h4>Why it matters for a wallet</h4><p class="fitbox">' + esc(c.fit) + "</p>" +
      (c.links ? '<div class="lnks">' + c.links.map(function (l, i) { return '<a class="btn ' + (i ? "ghost" : "red") + ' sm" href="' + l[1] + '" target="_blank" rel="noopener">' + esc(l[0]) + " ↗</a>"; }).join("") + "</div>" : "") + "</div>";
    sheet.hidden = false; document.body.style.overflow = "hidden"; $(".sheet-in").scrollTop = 0; $(".x", sheet).focus();
    if (push !== false) history.replaceState(null, "", "#work/" + id);
  }
  function closeCase() {
    if (sheet.hidden) return; sheet.hidden = true; document.body.style.overflow = "";
    $$("video", sheet).forEach(function (v) { v.pause(); });
    if (/^#work\//.test(location.hash)) history.replaceState(null, "", location.pathname + location.search);
    if (lastFocus) lastFocus.focus();
  }
  sheet.addEventListener("click", function (e) { if (e.target.closest("[data-close]")) closeCase(); });
  sheet.addEventListener("keydown", function (e) {
    if (e.key !== "Tab") return;
    var f = $$("a[href],button,video,[tabindex]:not([tabindex='-1'])", sheet).filter(function (x) { return x.offsetParent !== null; }); if (!f.length) return;
    if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
  });
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-case]"); if (b && !b.closest("#sheet")) { e.preventDefault(); openCase(b.dataset.case); return; }
    var g = e.target.closest("[data-goto]"); if (g) { var t = $(g.dataset.goto); if (t) t.scrollIntoView({ behavior: reduce ? "auto" : "smooth" }); }
  });
  var hm = location.hash.match(/^#work\/([\w-]+)/); if (hm) setTimeout(function () { openCase(hm[1], false); }, 300);

  /* delhivery */
  var fc = ["#FF3131", "#6C4DF6", "#0CA678", "#F59F00", "#1E88E5"];
  $("#facts").innerHTML = D.facts.map(function (f, i) { return '<div class="fact" style="--fc:' + fc[i % 5] + '"><b>' + esc(f.v) + "</b><p>" + esc(f.l) + '</p><a href="' + f.u + '" target="_blank" rel="noopener">' + tag("src") + " " + esc(f.src) + " ↗</a></div>"; }).join("");
  $("#hyps").innerHTML = D.hyps.map(function (h) { return '<div class="hyp"><h4>' + esc(h.t) + "</h4><p>" + esc(h.w) + '</p><div class="lk">' + h.c.map(function (id) { return '<button data-case="' + id + '">' + esc(caseById[id].name) + "</button>"; }).join("") + "</div></div>"; }).join("");
  $("#plan").innerHTML = D.plan.map(function (p) { return '<div class="pl"><span class="d">' + esc(p[0]) + "</span><h4>" + esc(p[1]) + "</h4><p>" + esc(p[2]) + "</p></div>"; }).join("");
  $("#faq").innerHTML = D.faq.map(function (q, i) { return "<details" + (i ? "" : " open") + "><summary>" + esc(q[0]) + "</summary><p>" + esc(q[1]) + "</p></details>"; }).join("");

  /* form */
  $("#pickup").addEventListener("submit", function (e) {
    e.preventDefault(); var f = e.target;
    var body = "Hi Navya,\n\n" + (f.m.value || "I'd like to talk about the Wallet & Payments role.") + "\n\nSlot: " + f.slot.value + "\n\n" + f.n.value;
    location.href = "mailto:" + D.person.email + "?subject=" + encodeURIComponent("Delhivery Wallet & Payments · " + f.slot.value) + "&body=" + encodeURIComponent(body);
    toast("Opening your email app…");
  });

  /* palette */
  var pal = $("#pal"), pq = $("#palQ"), pl = $("#palL"), sel = 0, items = [];
  var all = [["Wallet architecture", "#architecture", "section"], ["Transaction lifecycle lab", "#lifecycle", "section"], ["API & PRD spec", "#spec", "section"], ["Role fit", "#fit", "section"], ["Work", "#work", "section"], ["For Delhivery", "#delhivery", "section"], ["Experience & FAQ", "#journey", "section"], ["Contact", "#contact", "section"], ["Open résumé (PDF)", "res", "file"]]
    .concat(D.cases.map(function (c) { return [c.name + " · " + c.org, "case:" + c.id, "case"]; }));
  function renderPal() {
    var q = pq.value.toLowerCase(); items = all.filter(function (i) { return i[0].toLowerCase().indexOf(q) > -1; }); sel = Math.min(sel, Math.max(items.length - 1, 0));
    pl.innerHTML = items.map(function (i, k) { return '<li role="option" data-k="' + k + '" class="' + (k === sel ? "on" : "") + '" aria-selected="' + (k === sel) + '">' + esc(i[0]) + "<small>" + i[2] + "</small></li>"; }).join("") || '<li class="dim">No matches</li>';
  }
  function openPal() { pal.hidden = false; pq.value = ""; sel = 0; renderPal(); pq.focus(); }
  function closePal() { pal.hidden = true; }
  function go(i) {
    if (!i) return; closePal();
    if (i[1] === "res") window.open(D.person.resume, "_blank", "noopener");
    else if (i[1].indexOf("case:") === 0) openCase(i[1].slice(5));
    else $(i[1]).scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  }
  $("#kOpen").addEventListener("click", openPal);
  pq.addEventListener("input", function () { sel = 0; renderPal(); });
  pq.addEventListener("keydown", function (e) {
    if (e.key === "ArrowDown") { sel = Math.min(sel + 1, items.length - 1); renderPal(); e.preventDefault(); }
    else if (e.key === "ArrowUp") { sel = Math.max(sel - 1, 0); renderPal(); e.preventDefault(); }
    else if (e.key === "Enter") go(items[sel]);
  });
  pl.addEventListener("click", function (e) { var li = e.target.closest("li[data-k]"); if (li) go(items[+li.dataset.k]); });
  pal.addEventListener("click", function (e) { if (e.target.closest("[data-pclose]")) closePal(); });
  document.addEventListener("keydown", function (e) {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); pal.hidden ? openPal() : closePal(); }
    else if (e.key === "Escape") { if (!pal.hidden) closePal(); else closeCase(); }
  });

  /* reveal + nav */
  var io = "IntersectionObserver" in window ? new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }); }, { threshold: .08 }) : null;
  $$(".rv").forEach(function (el) { io ? io.observe(el) : el.classList.add("in"); });
  var navs = $$(".nav a"), secs = navs.map(function (a) { return $(a.getAttribute("href")); });
  window.addEventListener("scroll", function () {
    var y = window.scrollY + 140, on = -1; secs.forEach(function (s, i) { if (s && s.offsetTop <= y) on = i; });
    navs.forEach(function (a, i) { a.classList.toggle("on", i === on); });
  }, { passive: true });
})();
