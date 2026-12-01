/* Navya × Comet: app logic (vanilla JS, no build step) */
(function () {
  "use strict";
  var D = window.NJ, P = D.person;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var byId = {}; D.products.forEach(function (p) { byId[p.id] = p; });
  var drops = D.dropOrder.filter(function (id) { return byId[id]; });
  var dropNo = function (id) { var i = drops.indexOf(id); return "#" + String(i + 1).padStart(3, "0"); };
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function load(k, d) { try { var v = localStorage.getItem("ncm_" + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
  function save(k, v) { try { localStorage.setItem("ncm_" + k, JSON.stringify(v)); } catch (e) {} }
  var S = { cart: load("cart", []).filter(function (id) { return id === "navya" || byId[id]; }), cw: 0, size: -1, vf: "all", tab: "want", pack: "intro" };

  function pv(p) { var x = D.prov[p]; return x ? '<span class="pv ' + p + '" title="' + esc(x.tip) + '">' + x.label + "</span>" : ""; }
  function ic(d) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + d + "</svg>"; }
  var I = {
    plus: ic('<path d="M12 5v14M5 12h14" stroke-linecap="round"/>'),
    check: ic('<path d="M5 12.5l4.5 4.5L19 7.5" stroke-linecap="round" stroke-linejoin="round"/>'),
    x: ic('<path d="M6 6l12 12M18 6L6 18" stroke-linecap="round"/>'),
    l: ic('<path d="M15 6l-6 6 6 6" stroke-linecap="round" stroke-linejoin="round"/>'),
    r: ic('<path d="M9 6l6 6-6 6" stroke-linecap="round" stroke-linejoin="round"/>'),
    ext: ic('<path d="M14 5h5v5M19 5l-8 8M18 14v4a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h4" stroke-linecap="round" stroke-linejoin="round"/>'),
    doc: ic('<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" stroke-linejoin="round"/><path d="M14 3v5h5" stroke-linejoin="round"/>'),
    truck: ic('<path d="M3 6h11v10H3zM14 9h4l3 3v4h-7z" stroke-linejoin="round"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>'),
    swap: ic('<path d="M7 7h12l-3-3M17 17H5l3 3" stroke-linecap="round" stroke-linejoin="round"/>'),
    shield: ic('<path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z" stroke-linejoin="round"/><path d="M9 12l2 2 4-4" stroke-linecap="round" stroke-linejoin="round"/>'),
    pin: ic('<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" stroke-linejoin="round"/><circle cx="12" cy="9.5" r="2.5"/>')
  };

  /* ---------------- an original sneaker illustration ---------------- */
  var CW = [
    { name: "Payments", sub: "Black / Volt", upper: "#151515", panel: "#ECEB0B", sole: "#F4F1E8", lace: "#ECEB0B", tag: "#ECEB0B",
      note: "Two years in PhonePe's payment rails: travel payment success from ~78% to ~82%, ₹8 Cr in projected annual savings identified, ₹15 Cr recovered. For Comet, that means drop-day checkout, COD and refunds.", drop: "pp-routing" },
    { name: "Growth", sub: "Cobalt / White", upper: "#2765FA", panel: "#FFFFFF", sole: "#FFFFFF", lace: "#FFFFFF", tag: "#111111",
      note: "Funnels over budget: monthly sign-ups up 4.6× organically, sign-up drop-off cut from 72% to 45%, and a D2C plan that gets 70% of its growth from fixing leaks.", drop: "h2h" },
    { name: "D2C", sub: "Sand / Rust", upper: "#E9DFC9", panel: "#B4532A", sole: "#3B2A20", lace: "#B4532A", tag: "#B4532A",
      note: "A D2C brand co-founded and run on a weekly P&L (₹6.94 L in 3 months), a growth plan pitched to Perfora's CEO, and ReconOS for Shopify brands' courier bills.", drop: "perfora" },
    { name: "0→1", sub: "Volt / Black", upper: "#ECEB0B", panel: "#111111", sole: "#111111", lace: "#111111", tag: "#2765FA",
      note: "ReconOS (live MVP) and MID Procurement (live prototype), built as founder and product lead, and a 0→1 launch with ~$95K of gross bookings in two months.", drop: "reconos" }
  ];
  function shoe(c, cls) {
    return '<svg class="shoe ' + (cls || "") + '" viewBox="0 0 420 220" role="img" aria-label="Illustration of a low-top sneaker in the ' + esc(c.name) + ' colourway">' +
      '<ellipse cx="210" cy="204" rx="190" ry="9" fill="rgba(0,0,0,.10)"/>' +
      // outsole + midsole
      '<path d="M22 168 C20 186 30 194 52 194 L372 194 C396 194 404 182 400 164 L22 164 Z" fill="' + c.sole + '" stroke="#111" stroke-width="3"/>' +
      '<path d="M26 182 L398 182" stroke="#111" stroke-width="2" opacity=".35"/>' +
      // upper
      '<path d="M26 166 L26 92 C26 72 38 60 60 58 L118 60 C138 62 150 72 166 80 L232 88 C284 94 334 110 366 128 C388 140 400 152 400 166 Z" fill="' + c.upper + '" stroke="#111" stroke-width="3" stroke-linejoin="round"/>' +
      // collar opening
      '<path d="M60 58 C86 50 130 54 166 80 C132 84 96 80 66 72 Z" fill="#111"/>' +
      // heel tab
      '<path d="M26 92 C26 72 38 60 60 58 L62 120 L26 128 Z" fill="' + c.panel + '" stroke="#111" stroke-width="3" stroke-linejoin="round"/>' +
      // toe cap
      '<path d="M318 112 C344 120 372 134 388 148 C396 156 400 162 400 166 L300 166 C300 146 306 124 318 112 Z" fill="' + c.panel + '" stroke="#111" stroke-width="3" stroke-linejoin="round"/>' +
      // side stripe: an N
      '<path d="M86 150 L112 112 L138 146 L164 108" fill="none" stroke="' + c.panel + '" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M86 150 L112 112 L138 146 L164 108" fill="none" stroke="#111" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" opacity=".55"/>' +
      // laces
      '<g stroke="' + c.lace + '" stroke-width="6" stroke-linecap="round"><path d="M178 84 L192 104"/><path d="M200 86 L214 108"/><path d="M222 89 L236 112"/><path d="M244 92 L258 116"/></g>' +
      '<g fill="#111"><circle cx="176" cy="104" r="3.5"/><circle cx="198" cy="108" r="3.5"/><circle cx="220" cy="112" r="3.5"/><circle cx="242" cy="116" r="3.5"/></g>' +
      // tag
      '<rect x="36" y="134" width="40" height="16" fill="' + c.tag + '" stroke="#111" stroke-width="2"/>' +
      '<text x="56" y="146" text-anchor="middle" font-family="Space Grotesk, sans-serif" font-weight="700" font-size="10" fill="' + (c.tag === "#ECEB0B" || c.tag === "#FFFFFF" ? "#111" : "#fff") + '">NJ-25</text>' +
      "</svg>";
  }

  /* ---------------- ticker ---------------- */
  function ticker() {
    var items = ["Drop #025 is live", "Navya Juneja · Product Manager", "~3 years · payments, D2C, 0→1", "Bengaluru, in-office: yes", "Every number labelled by where it came from", "Free shipping on all interviews", "1 of 1 · never restocked"];
    var h = items.map(function (t) { return "<span>" + esc(t) + "</span>"; }).join("");
    $("#ticker").innerHTML = h + h;
  }

  /* ---------------- splash ---------------- */
  function splash() {
    var sp = $("#splash"), seen = false;
    try { seen = sessionStorage.getItem("ncm_seen") === "1"; } catch (e) {}
    function done() { sp.classList.add("out"); setTimeout(function () { sp.classList.add("gone"); }, 550); try { sessionStorage.setItem("ncm_seen", "1"); } catch (e) {} }
    if (seen || reduce || location.hash.indexOf("#/drop/") === 0) { sp.classList.add("gone"); return; }
    $("#spSkip").onclick = done;
    var n = 3, el = $("#spCount");
    var t = setInterval(function () {
      n--;
      if (n > 0) { el.textContent = n; el.style.animation = "none"; void el.offsetWidth; el.style.animation = ""; }
      else { clearInterval(t); sp.classList.add("live"); setTimeout(done, 1500); }
    }, 750);
  }

  /* ---------------- PDP hero ---------------- */
  var SIZES = [
    { l: "Own a charter", i: 2 }, { l: "Move metrics", i: 1 }, { l: "Run experiments", i: 3 },
    { l: "Talk to users", i: 4 }, { l: "Align teams", i: 5 }, { l: "E-commerce", i: 6 }, { l: "Mentor APMs", i: 7 }
  ];
  function fitNote() {
    if (S.size < 0) return "<b>Select your size</b>Pick what the role needs most, and I'll show you the evidence for it.";
    var f = D.fit.want[SIZES[S.size].i];
    var badge = f.fit === "stretch" ? "Close fit: analysts, not PMs yet" : "True to size";
    return "<b>" + badge + "</b>" + esc(f.ev) + ' <a href="#/drop/' + f.drops[0] + '">See drop ' + dropNo(f.drops[0]) + " →</a>";
  }
  function pdp() {
    var c = CW[S.cw];
    $("#pdp").innerHTML =
      '<nav class="crumbs" aria-label="Breadcrumb">Home <span>/</span> Product <span>/</span> <b>Drop #025</b></nav>' +
      '<div class="gal">' +
        '<div class="g-main" id="gMain"><span class="g-tag">NEW · DROP #025</span><span class="g-tag r">1 OF 1</span>' + shoe(c) + "</div>" +
        '<div class="g-sm"><img src="assets/portrait.jpg" alt="Portrait of Navya Juneja" width="400" height="400" loading="eager"></div>' +
        '<div class="g-sm note"><b>~3 yrs</b><span>PhonePe payments → 0→1 launch at Cogent → ReconOS & MID builds → PGP at Masters\' Union</span></div>' +
      "</div>" +
      '<div class="buy">' +
        '<span class="eyebrow"><i class="dot"></i>Product Manager · Comet, Bengaluru</span>' +
        "<h1>Navya<br>Juneja</h1>" +
        '<p class="sub">Payments · D2C growth · Pricing · 0→1</p>' +
        '<div class="price"><b>₹0</b><s>to interview</s><span class="off">Free shipping to Bengaluru</span></div>' +
        '<div><div class="opt-h">Colourway <span id="cwName">' + esc(c.name + " · " + c.sub) + "</span></div>" +
          '<div class="sw" role="group" aria-label="Colourway">' + CW.map(function (w, i) {
            return '<button type="button" data-cw="' + i + '" aria-pressed="' + (i === S.cw) + '" aria-label="' + esc(w.name) + '" title="' + esc(w.name) + '"><i style="background:linear-gradient(135deg,' + w.upper + " 0 55%," + w.panel + ' 55% 100%)"></i></button>';
          }).join("") + "</div>" +
          '<p class="fine" id="cwNote" style="margin-top:10px;color:var(--ink2);font-size:13.5px">' + esc(c.note) + ' <a href="#/drop/' + c.drop + '">Drop ' + dropNo(c.drop) + " →</a></p></div>" +
        '<div><div class="opt-h">Size <span>what does the role need most?</span></div>' +
          '<div class="sizes" role="group" aria-label="What the role needs">' + SIZES.map(function (s, i) {
            return '<button type="button" data-sz="' + i + '" aria-pressed="' + (i === S.size) + '">' + esc(s.l) + "</button>";
          }).join("") + "</div></div>" +
        '<div class="fitnote" id="fitNote" aria-live="polite">' + fitNote() + "</div>" +
        '<div class="ctas"><button class="btn k" type="button" id="addMe">' + I.plus + 'Add to cart</button><a class="btn y" href="#fit">Check the fit</a><a class="btn wide" href="' + P.resume + '" target="_blank" rel="noopener">' + I.doc + 'View résumé (PDF)</a></div>' +
        '<div class="perks">' +
          "<div>" + I.pin + "<span>Lived and worked in Bengaluru for 5 years. In-office: yes.</span></div>" +
          "<div>" + I.shield + "<span>Every number labelled Result, Built, Modelled, Target or Sourced.</span></div>" +
          "<div>" + I.truck + "<span>Ships with a résumé, two pitch decks, a live MVP and a live prototype.</span></div>" +
          "<div>" + I.swap + "<span>Seven-day trial? Try a 90-day plan below.</span></div>" +
        "</div>" +
        '<div class="specs">' +
          '<details open><summary>Product details</summary><div class="sp-b"><dl>' +
            "<dt>Upper</dt><dd>Product thinking: problem framing, PRDs with non-goals, prioritisation under ambiguity</dd>" +
            "<dt>Sole</dt><dd>Analytics: SQL dashboards, driver trees, A/B tests with kill criteria, unit economics</dd>" +
            "<dt>Lining</dt><dd>User research: 60+ interviews, a 101-person survey, on-camera shopper interviews</dd>" +
            "<dt>Laces</dt><dd>Stakeholders: Growth, Engineering, Ops, Finance, bank and PSP partners, two CEOs</dd>" +
            "<dt>Tools</dt><dd>SQL, Advanced Excel, Jira, Figma, Salesforce, AI/LLM workflows</dd>" +
            "<dt>Made in</dt><dd>PhonePe (Bengaluru) · Cogent Infotech (remote, US market) · Masters' Union (Gurgaon)</dd>" +
          "</dl></div></details>" +
          '<details><summary>Fit &amp; sizing</summary><div class="sp-b">True to size on 7 of the JD\'s 8 asks. A close fit on the eighth: I\'ve mentored and trained analysts at PhonePe, not PMs yet. The <a href="#fit">Fit check</a> goes line by line.</div></details>' +
          '<details><summary>Delivery &amp; returns</summary><div class="sp-b">Based in Gurgaon and open to relocating to Bengaluru. No returns on limited drops, but there\'s a 90-day plan you can hold me to: <a href="#ninety">First 90 days</a>.</div></details>' +
        "</div>" +
      "</div>";
    $$("[data-cw]", $("#pdp")).forEach(function (b) { b.onclick = function () { S.cw = +b.dataset.cw; pdpLite(); }; });
    $$("[data-sz]", $("#pdp")).forEach(function (b) { b.onclick = function () { S.size = S.size === +b.dataset.sz ? -1 : +b.dataset.sz; $$("[data-sz]").forEach(function (x) { x.setAttribute("aria-pressed", +x.dataset.sz === S.size); }); $("#fitNote").innerHTML = fitNote(); }; });
    $("#addMe").onclick = function () { addCart("navya"); openCart(); };
  }
  function pdpLite() {
    var c = CW[S.cw];
    $("#gMain svg.shoe").outerHTML = shoe(c);
    $("#cwName").textContent = c.name + " · " + c.sub;
    $("#cwNote").innerHTML = esc(c.note) + ' <a href="#/drop/' + c.drop + '">Drop ' + dropNo(c.drop) + " →</a>";
    $$("[data-cw]").forEach(function (x) { x.setAttribute("aria-pressed", +x.dataset.cw === S.cw); });
  }

  /* ---------------- stats ---------------- */
  function stats() {
    var s = [["78→82%", "travel payment success at PhonePe"], ["₹15 Cr", "recovered in payment leakages; ₹8 Cr projected savings identified"], ["~$95K", "gross bookings in 2 months (H2H launch)"], ["4.6×", "monthly sign-ups (65→300), organically"], ["60+", "user interviews behind a pricing pivot"], ["99%", "automation at 100% precision (MID prototype, synthetic test)"]];
    $("#stats").innerHTML = '<div class="wrap">' + s.map(function (x) { return '<div class="st"><b>' + x[0] + "</b><span>" + esc(x[1]) + "</span></div>"; }).join("") + "</div>";
  }

  /* ---------------- fit check ---------------- */
  function dchips(ids) { return ids.map(function (id) { return '<a class="chip" href="#/drop/' + id + '">' + dropNo(id) + " · " + esc(byId[id].short) + "</a>"; }).join(""); }
  function fit() {
    var rows = S.tab === "want" ? D.fit.want : D.fit.doo;
    $("#fit").innerHTML =
      '<div class="sec-hd"><div><span class="eyebrow"><i class="dot"></i>Size guide</span><h2 class="h2">Fit check: the JD, line by line</h2>' +
      '<p class="lede">Every line of Comet\'s job description, with the evidence next to it and a link to the work. Where I fall short, it says so.</p></div>' +
      '<div class="tabs" role="tablist"><button role="tab" type="button" data-tab="want" aria-selected="' + (S.tab === "want") + '">What you\'re looking for</button><button role="tab" type="button" data-tab="doo" aria-selected="' + (S.tab === "doo") + '">What you\'ll do</button></div></div>' +
      (S.tab === "want" ? '<div class="fit-legend"><span><i class="fb true">True to size</i> evidence on the page</span><span><i class="fb stretch">Close fit</i> near, with the gap said plainly</span></div>' : '<div class="fit-legend"><span>What I\'ve already done that looks like the job.</span></div>') +
      '<div class="fit-tbl" role="tabpanel"><div class="fr hd"><span>The JD says</span><span>Fit</span><span>The evidence</span></div>' +
      rows.map(function (r) {
        var b = S.tab === "want" ? (r.fit === "stretch" ? '<span class="fb stretch">Close fit</span>' : '<span class="fb true">' + I.check + "True to size</span>") : '<span class="fb do">Done before</span>';
        return '<div class="fr"><div class="rq">' + esc(r.req) + "</div><div>" + b + '</div><div class="ev">' + esc(r.ev) + (r.drops.length ? '<div class="dl">' + dchips(r.drops) + "</div>" : "") + "</div></div>";
      }).join("") + "</div>";
    $$("[data-tab]", $("#fit")).forEach(function (b) { b.onclick = function () { S.tab = b.dataset.tab; fit(); }; });
  }

  /* ---------------- the vault ---------------- */
  function cover(p, big) {
    var img = p.cardImg || (p.media && p.media.filter(function (m) { return m.type === "img"; })[0] || {}).src;
    if (p.id === "prolectro") img = "assets/work/prolectro-keyvisual.jpg";
    if (p.id === "reconos") img = "assets/work/reconos-teaser-poster.jpg";
    var useImg = img && ["wowworld", "prolectro", "reconos"].indexOf(p.id) >= 0;
    return { bg: p.poster.bg, fg: p.poster.fg, img: useImg ? img : "" };
  }
  function card(p) {
    var c = cover(p), inC = S.cart.indexOf(p.id) >= 0;
    var bd = p.badge === "PhonePe" ? "Shipped" : p.badge, st = [bd, /^(Live|Launched|Real revenue|Live build)$/.test(p.badge) ? 1 : 0];
    return '<article class="card">' +
      '<a class="open" href="#/drop/' + p.id + '" aria-label="Open ' + esc(p.short) + '"></a>' +
      '<div class="cv" style="background:' + c.bg + ";color:" + c.fg + '">' +
        '<span class="no">DROP ' + dropNo(p.id) + "</span>" +
        '<span class="st8' + (st[1] ? " y" : "") + '">' + st[0] + "</span>" +
        (c.img ? '<img src="' + c.img + '" alt="" loading="lazy">' : '<span class="big">' + esc(p.poster.big) + '</span><span class="sm">' + esc(p.poster.small) + "</span>") +
        '<span class="qv">Quick view</span>' +
      "</div>" +
      '<div class="meta"><div><h3>' + esc(p.short) + '</h3><p class="k">' + esc(p.kind) + '</p></div><button class="add" type="button" data-add="' + p.id + '" aria-pressed="' + inC + '" aria-label="' + (inC ? "Remove " : "Add ") + esc(p.short) + ' to cart">' + (inC ? I.check : I.plus) + "</button></div>" +
      '<div class="pr">' + esc(p.price.v) + ' <span class="mut" style="font-weight:500">' + esc(p.price.u) + "</span> " + pv(p.price.prov) + "</div>" +
    "</article>";
  }
  function vault() {
    var list = drops.filter(function (id) { return S.vf === "all" || (D.vmap[id] || []).indexOf(S.vf) >= 0; }).map(function (id) { return byId[id]; });
    $("#vault").innerHTML =
      '<div class="sec-hd"><div><span class="eyebrow"><i class="dot"></i>The Vault</span><h2 class="h2">Thirteen drops. Never restocked.</h2>' +
      '<p class="lede">Case studies and shipped work, numbered like Vault drops. Open one for the problem, what I did, where it landed, and why it matters at Comet. Add any to your cart to talk them through.</p></div>' +
      '<span class="fine">Showing ' + list.length + " of " + drops.length + "</span></div>" +
      '<div class="filters" role="group" aria-label="Filter drops">' + D.vcats.map(function (c) {
        return '<button type="button" data-vf="' + c.id + '" aria-pressed="' + (S.vf === c.id) + '">' + esc(c.name) + "</button>";
      }).join("") + "</div>" +
      '<div class="grid">' + (list.length ? list.map(card).join("") : '<p class="empty">Nothing in this filter.</p>') + "</div>";
    $$("[data-vf]", $("#vault")).forEach(function (b) { b.onclick = function () { S.vf = b.dataset.vf; vault(); }; });
    bindAdd($("#vault"));
  }
  function bindAdd(root) {
    $$("[data-add]", root).forEach(function (b) { b.onclick = function (e) { e.preventDefault(); e.stopPropagation(); toggleCart(b.dataset.add); }; });
  }

  /* ---------------- drop detail sheet ---------------- */
  var lastFocus = null;
  function secBody(s) {
    var h = "";
    if (s.p) h += "<p>" + esc(s.p) + "</p>";
    if (s.list) h += "<ul>" + s.list.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>";
    if (s.steps) h += "<ol>" + s.steps.map(function (x) { return "<li><div><b>" + esc(x[0]) + "</b>" + esc(x[1]) + "</div></li>"; }).join("") + "</ol>";
    if (s.compare) h += '<div class="cmp">' + s.compare.map(function (x) { return "<div><b>" + esc(x[0]) + "</b>" + esc(x[1]) + "</div>"; }).join("") + "</div>";
    if (s.tiers) h += '<div class="tiers">' + s.tiers.map(function (x) { return "<div><i>" + esc(x[2]) + "</i><b>" + esc(x[1]) + "</b><span>" + esc(x[0]) + "</span></div>"; }).join("") + "</div>";
    if (s.tiers && s.p) h = h.replace("<p>" + esc(s.p) + "</p>", "") + "<p>" + esc(s.p) + "</p>";
    return h;
  }
  function mediaMain(m) {
    if (!m) return "";
    if (m.type === "video") return '<video src="' + m.src + '" poster="' + (m.poster || "") + '" controls playsinline preload="none" aria-label="' + esc(m.alt) + '"></video>';
    return '<img src="' + m.src + '" alt="' + esc(m.alt) + '">';
  }
  function openDrop(id) {
    var p = byId[id]; if (!p) return;
    var i = drops.indexOf(id), prev = drops[(i - 1 + drops.length) % drops.length], next = drops[(i + 1) % drops.length];
    var media = p.media || [], inC = S.cart.indexOf(id) >= 0;
    var sh = $("#sheet");
    sh.setAttribute("aria-label", p.short);
    sh.innerHTML =
      '<div class="sh-top"><button class="x" type="button" data-close aria-label="Close">' + I.x + '</button><span class="cr">The Vault / Drop ' + dropNo(id) + " / " + esc(p.short) + '</span>' +
        '<div class="sh-nav"><button type="button" data-go="' + prev + '" aria-label="Previous drop">' + I.l + '</button><button type="button" data-go="' + next + '" aria-label="Next drop">' + I.r + "</button></div></div>" +
      '<div class="sh-body">' +
        '<div class="sh-media">' +
          (media.length ? '<div id="mMain">' + mediaMain(media[0]) + "</div>" +
            (media.length > 1 ? '<div class="thumbs">' + media.map(function (m, k) { return '<button type="button" data-m="' + k + '" aria-pressed="' + (k === 0) + '" aria-label="' + esc(m.alt) + '"><img src="' + (m.poster || m.src) + '" alt="" loading="lazy"></button>'; }).join("") + "</div>" : "")
            : '<div class="poster" style="background:' + p.poster.bg + ";color:" + p.poster.fg + '"><b>' + esc(p.poster.big) + "</b><span>" + esc(p.poster.small) + "</span></div>") +
          (p.deck ? '<a class="btn sm" href="' + p.deck.u + '" target="_blank" rel="noopener">' + I.doc + "Open the deck · " + p.deck.pages + " pages</a>" : "") +
        "</div>" +
        '<div class="sh-info">' +
          '<span class="no">Drop ' + dropNo(id) + " · " + esc(p.kind) + (p.date ? " · " + esc(p.date) : "") + "</span>" +
          "<h2>" + esc(p.name) + "</h2>" +
          '<p class="hook">' + esc(p.hook) + "</p>" +
          '<div class="price"><b>' + esc(p.price.v) + "</b><span>" + esc(p.price.u) + "</span>" + (p.price.strike ? "<s>" + esc(p.price.strike) + "</s>" : "") + (p.price.off ? '<span class="off">' + esc(p.price.off) + "</span>" : "") + pv(p.price.prov) + "</div>" +
          '<div class="why"><h4>Why it matters at Comet</h4><p>' + esc(p.comet) + "</p></div>" +
          '<div class="pdl"><div><b>Problem</b><span>' + esc(p.summary.problem) + "</span></div><div><b>What I did</b><span>" + esc(p.summary.did) + "</span></div><div><b>Landed</b><span>" + esc(p.summary.landed) + "</span></div></div>" +
          (p.metrics.length ? '<div class="mx">' + p.metrics.map(function (m) { return "<div><b>" + esc(m.v) + "</b><span>" + esc(m.l) + "</span>" + pv(m.p) + "</div>"; }).join("") + "</div>" : "") +
          '<div class="lnks"><button class="btn ' + (inC ? "" : "k") + ' sm" type="button" data-add="' + id + '">' + (inC ? I.check + "In your cart" : I.plus + "Add to cart") + "</button>" +
            (p.links || []).map(function (l) { return '<a class="btn sm" href="' + l.u + '" target="_blank" rel="noopener">' + I.ext + esc(l.t) + "</a>"; }).join("") + "</div>" +
        "</div>" +
        ((p.details.length || p.sections.length) ? '<div class="sh-more">' +
          (p.details.length ? '<div class="sx"><h3>Credits</h3><div class="c"><div class="pdl" style="border:0">' + p.details.map(function (d) { return "<div><b>" + esc(d[0]) + "</b><span>" + esc(d[1]) + "</span></div>"; }).join("") + "</div></div></div>" : "") +
          p.sections.map(function (s) { return '<div class="sx"><h3>' + esc(s.h) + '</h3><div class="c">' + secBody(s) + "</div></div>"; }).join("") +
        "</div>" : "") +
      "</div>";
    $$("[data-close]", sh).forEach(function (b) { b.onclick = closeAll; });
    $$("[data-go]", sh).forEach(function (b) { b.onclick = function () { location.hash = "#/drop/" + b.dataset.go; }; });
    $$("[data-m]", sh).forEach(function (b) { b.onclick = function () { $("#mMain").innerHTML = mediaMain(media[+b.dataset.m]); $$("[data-m]", sh).forEach(function (x) { x.setAttribute("aria-pressed", x === b); }); }; });
    $$("[data-add]", sh).forEach(function (b) { b.onclick = function () { toggleCart(id); openDrop(id); }; });
    if (!sh.classList.contains("on")) lastFocus = document.activeElement;
    sh.classList.add("on"); $("#scrim").classList.add("on"); document.body.classList.add("lock");
    sh.scrollTop = 0; $(".x", sh).focus({ preventScroll: true });
  }
  function closeAll() {
    var wasSheet = $("#sheet").classList.contains("on");
    $("#sheet").classList.remove("on"); $("#drawer").classList.remove("on"); $("#scrim").classList.remove("on"); document.body.classList.remove("lock");
    $$("video", $("#sheet")).forEach(function (v) { v.pause(); });
    if (wasSheet && location.hash.indexOf("#/drop/") === 0) history.replaceState(null, "", location.pathname + location.search + "#vault");
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }
  function route() {
    var m = location.hash.match(/^#\/drop\/([\w-]+)/);
    if (m && byId[m[1]]) { $("#drawer").classList.remove("on"); openDrop(m[1]); }
    else if ($("#sheet").classList.contains("on")) { $("#sheet").classList.remove("on"); $("#scrim").classList.remove("on"); document.body.classList.remove("lock"); }
  }

  /* ---------------- first 90 days ---------------- */
  function ninety() {
    $("#ninety").innerHTML = '<div class="inner">' +
      '<span class="eyebrow"><i class="dot"></i>Comet Design Lab</span><h2 class="h2">First 90 days: five bets</h2>' +
      '<p class="lede">Built from public information only. Each bet starts from what Comet has said or filed (Sourced), then states what I\'d test and how I\'d know. These are hypotheses to check with the team, not findings.</p>' +
      '<div class="facts">' + D.cometFacts.map(function (f) { return "<div><b>" + esc(f.v) + "</b><span>" + esc(f.l) + "</span>" + pv(f.p) + "</div>"; }).join("") + "</div>" +
      '<div class="bets">' + D.pilot.map(function (b, i) {
        return '<div class="bet' + (i === 0 ? " open" : "") + '"><button type="button" aria-expanded="' + (i === 0) + '"><span class="n">' + b.n + "</span><h3>" + esc(b.t) + '</h3><span class="pl" aria-hidden="true">+</span></button>' +
          '<div class="bd">' +
            "<div><h4>What Comet has said " + pv("sourced") + "</h4><p>" + esc(b.s) + "</p></div>" +
            "<div><h4>The bet " + pv("modelled") + "</h4><p>" + esc(b.w) + "</p></div>" +
            "<div><h4>How I'd know</h4><ul>" + b.m.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + '</ul><div style="margin-top:14px">' + dchips(b.ev) + "</div></div>" +
          "</div></div>";
      }).join("") + "</div>" +
      '<div class="srcs"><b>Sources</b><ol>' + D.sources.map(function (s) { return '<li><a href="' + s[1] + '" target="_blank" rel="noopener">' + esc(s[0]) + "</a></li>"; }).join("") + "</ol></div>" +
    "</div>";
    $$(".bet > button", $("#ninety")).forEach(function (b) { b.onclick = function () { var o = b.parentNode.classList.toggle("open"); b.setAttribute("aria-expanded", o); }; });
  }

  /* ---------------- pair P&L lab ---------------- */
  var L = [
    { k: "mrp",  l: "Price per pair (MRP, incl. GST)", min: 3499, max: 6999, step: 100, v: 4299, f: function (v) { return inr(v); }, p: "sourced", n: "Comet's range starts at ₹4,299" },
    { k: "cogs", l: "Product cost, % of net price", min: 30, max: 60, step: 1, v: 45, f: function (v) { return v + "%"; }, p: "sourced", n: "FY26 material cost ₹33.5 Cr ÷ ₹74 Cr revenue" },
    { k: "ship", l: "Courier cost per leg", min: 60, max: 260, step: 10, v: 140, f: function (v) { return inr(v); }, p: "modelled", n: "Shipping is free both ways, so every leg is Comet's" },
    { k: "exch", l: "Size exchanges, % of delivered pairs", min: 0, max: 30, step: 1, v: 12, f: function (v) { return v + "%"; }, p: "modelled", n: "Each exchange = pickup + reship" },
    { k: "ret",  l: "Returns refunded, % of delivered", min: 0, max: 20, step: 1, v: 4, f: function (v) { return v + "%"; }, p: "modelled", n: "Pair comes back to stock; revenue doesn't" },
    { k: "rto",  l: "RTO, % of orders (mostly COD)", min: 0, max: 25, step: 1, v: 6, f: function (v) { return v + "%"; }, p: "modelled", n: "Shipped out and back, never sold" },
    { k: "cac",  l: "Ad cost per new customer", min: 300, max: 2500, step: 50, v: 1100, f: function (v) { return inr(v); }, p: "modelled", n: "FY26 advertising was ~29% of revenue" }
  ];
  function inr(v) { var n = Math.round(Math.abs(v)); return (v < 0 ? "−₹" : "₹") + n.toLocaleString("en-IN"); }
  function calc(x) {
    var net = x.mrp / 1.18, deliv = 1 - x.rto / 100, kept = deliv * (1 - x.ret / 100);
    var legs = 1 + x.rto / 100 + deliv * x.ret / 100 + deliv * (x.exch / 100) * 2;
    var rev = kept * net, cogs = rev * x.cogs / 100, ship = legs * x.ship, fee = rev * 0.02;
    var contrib = rev - cogs - ship - fee;
    return { net: net, kept: kept, deliv: deliv, cogsK: cogs / kept, shipK: ship / kept, feeK: fee / kept, cK: contrib / kept, cacK: x.cac / kept, firstK: (contrib - x.cac) / kept, pay: contrib > 0 ? x.cac / contrib : Infinity, exch1: 1000 * 0.01 * deliv * 2 * x.ship };
  }
  function lab() {
    $("#lab").innerHTML =
      '<div class="sec-hd"><div><span class="eyebrow"><i class="dot"></i>Comet Design Lab</span><h2 class="h2">The pair P&amp;L</h2>' +
      '<p class="lede">What one pair earns after the costs that product decisions control: size exchanges, returns, RTO and the ad cost of a first-time buyer. Two inputs are anchored to public numbers; the rest are my assumptions, so move them.</p></div></div>' +
      '<div class="lab"><div class="ctrls">' + L.map(function (c) {
        return '<div class="ctl"><label for="c_' + c.k + '">' + esc(c.l) + '<output id="o_' + c.k + '">' + c.f(c.v) + '</output></label><input type="range" id="c_' + c.k + '" min="' + c.min + '" max="' + c.max + '" step="' + c.step + '" value="' + c.v + '"><small>' + pv(c.p) + esc(c.n) + "</small></div>";
      }).join("") + '<p class="fine">Fixed: 18% GST on footwear above ₹2,500, and a 2% payment gateway fee. Per pair kept by the customer.</p></div>' +
      '<div class="out" aria-live="polite" id="labOut"></div></div>';
    L.forEach(function (c) { $("#c_" + c.k).oninput = function () { c.v = +this.value; $("#o_" + c.k).textContent = c.f(c.v); labOut(); }; });
    labOut();
  }
  function labOut() {
    var x = {}; L.forEach(function (c) { x[c.k] = c.v; });
    var r = calc(x), mx = r.net;
    function row(lbl, v, kind) {
      var w = Math.min(100, Math.abs(v) / mx * 100);
      return '<div class="row"><span>' + lbl + '</span><span class="bar"><i class="' + kind + '" style="left:0;width:' + w.toFixed(1) + '%"></i></span><span class="v">' + inr(v) + "</span></div>";
    }
    var payTxt = r.pay === Infinity ? "never, at these inputs" : (r.pay <= 1 ? "on the first order" : "after " + r.pay.toFixed(1) + " orders");
    $("#labOut").innerHTML =
      '<div class="big2"><div class="' + (r.firstK < 0 ? "neg" : "") + '"><b>' + inr(r.firstK) + "</b><span>first order, after ad cost</span></div>" +
      '<div class="' + (r.cK < 0 ? "neg" : "") + '"><b>' + inr(r.cK) + "</b><span>every repeat order (no ad cost)</span></div></div>" +
      '<div class="wf">' +
        row("Net price (ex-GST)", r.net, "") + row("− Product cost", -r.cogsK, "neg") + row("− Courier legs", -r.shipK, "neg") + row("− Gateway fee", -r.feeK, "neg") +
        row("= Contribution", r.cK, "pos") + row("− Ad cost, first order", -r.cacK, "neg") + row("= First-order profit", r.firstK, r.firstK >= 0 ? "pos" : "neg") +
      "</div>" +
      '<div class="insight">A new customer pays back their ad cost <b>' + payTxt + "</b>. Each 1-point cut in the size-exchange rate saves <b>" + inr(r.exch1) + " per 1,000 orders</b> in courier legs alone, before counting the customer who got the right size first time. That's why fit (bet 02) and the second pair (bet 03) are product problems, not just ops problems.</div>" +
      '<p class="fine">' + pv("modelled") + " An illustration, not Comet's actual economics. It leaves out warehousing, packaging, store costs and salaries.</p>";
  }

  /* ---------------- order history ---------------- */
  function orderHistory() {
    $("#history").innerHTML =
      '<div class="sec-hd"><div><span class="eyebrow"><i class="dot"></i>Your orders</span><h2 class="h2">Order history</h2>' +
      '<p class="lede">Experience and education, newest first. Tap an order for the details.</p></div></div>' +
      '<div class="orders">' + D.orders.map(function (o, i) {
        var on = o.status === "ongoing";
        return '<div class="ord' + (i < 3 ? " open" : "") + '"><button class="ord-h" type="button" aria-expanded="' + (i < 3) + '"><img src="' + o.logo + '" alt="" width="48" height="48"><div><h3>' + esc(o.org) + "</h3><p>" + esc(o.title) + " · " + esc(o.when) + " · " + esc(o.where) + '</p></div><span class="stt' + (on ? " on" : "") + '">' + esc(o.statusText) + "</span></button>" +
          '<div class="ord-b"><p>' + esc(o.body) + "</p>" +
            (o.bullets ? "<ul>" + o.bullets.map(function (b) { return "<li><b>" + esc(b[0]) + "</b><span>" + esc(b[1]) + "</span></li>"; }).join("") + "</ul>" : "") +
            (o.track ? '<div class="track">' + o.track.map(function (t) { return "<div><b>" + esc(t[0]) + "</b><span>" + esc(t[1]) + "</span></div>"; }).join("") + "</div>" : "") +
            (o.related ? '<div class="dl">' + dchips(o.related.filter(function (id) { return byId[id]; })) + "</div>" : "") +
          "</div></div>";
      }).join("") + "</div>";
    $$(".ord-h", $("#history")).forEach(function (b) { b.onclick = function () { var o = b.parentNode.classList.toggle("open"); b.setAttribute("aria-expanded", o); }; });
  }

  /* ---------------- how I work ---------------- */
  function how() {
    $("#how").innerHTML =
      '<div class="sec-hd"><div><span class="eyebrow"><i class="dot"></i>Craftsmanship</span><h2 class="h2">How I work</h2></div></div>' +
      '<div class="how">' + D.habits.map(function (h) { return "<div><b>" + esc(h[0]) + "</b><p>" + esc(h[1]) + "</p></div>"; }).join("") + "</div>" +
      '<div class="two"><div class="lst"><h3>Off the clock</h3>' + D.offclock.map(function (o) { return "<div><b>" + esc(o[0]) + "</b><span>" + esc(o[1]) + "</span></div>"; }).join("") + "</div>" +
      '<div class="lst"><h3>Certifications</h3>' + D.certs.map(function (c) { return '<div><b style="font-size:13px">' + esc(c[0]) + "</b><span>" + esc(c[1]) + "</span></div>"; }).join("") +
      '<div><b style="font-size:13px">Dissertation</b><span>UPI adoption in India: 211 users, 7 behavioural constructs, regression in SPSS.</span></div></div></div>';
  }

  /* ---------------- FAQ, CTA, footer ---------------- */
  function faq() {
    $("#faq").innerHTML = '<div class="sec-hd"><div><span class="eyebrow"><i class="dot"></i>Support</span><h2 class="h2">Frequently asked</h2></div></div>' +
      '<div class="faq">' + D.faq.map(function (q, i) { return "<details" + (i === 0 ? " open" : "") + "><summary>" + esc(q[0]) + "</summary><p>" + esc(q[1]) + "</p></details>"; }).join("") + "</div>";
  }
  function cta() {
    $("#cta").innerHTML = "<h2>Don't miss<br>this drop.</h2><p>One pair. Never restocked. Thirty minutes is enough to decide whether it fits.</p>" +
      '<div class="row"><button class="btn k" type="button" id="ctaBuy">' + I.plus + 'Add to cart</button><a class="btn" href="' + P.resume + '" target="_blank" rel="noopener">' + I.doc + "Résumé (PDF)</a></div>";
    $("#ctaBuy").onclick = function () { addCart("navya"); openCart(); };
  }
  function footer() {
    $("#ftr").innerHTML = '<div class="inner">' +
      '<div><div class="big">Never shy.<br>Always labelled.</div><p style="font-size:14px;max-width:380px">' + esc(P.name) + ", Product Manager. " + esc(P.location) + '.</p><div class="qr"><img src="assets/qr-linkedin.svg" alt="QR code to LinkedIn" width="72" height="72"><span>Scan for LinkedIn</span></div></div>' +
      '<div><h4>Get in touch</h4><a href="mailto:' + P.email + '">' + esc(P.email) + '</a><a href="' + P.phoneHref + '">' + esc(P.phone) + '</a><a href="' + P.linkedin + '" target="_blank" rel="noopener">' + esc(P.linkedinShort) + "</a></div>" +
      '<div><h4>Quick links</h4><a href="#fit">Fit check</a><a href="#vault">The Vault</a><a href="#ninety">First 90 days</a><a href="#lab">Pair P&amp;L</a><a href="' + P.resume + '" target="_blank" rel="noopener">Résumé (PDF)</a></div>' +
      '</div><p class="legal">An independent job-application portfolio by Navya Juneja. Not affiliated with, or endorsed by, Comet (Grails Marketing Pvt. Ltd.) or PhonePe. The sneaker is an original illustration. Comet facts come from public sources linked in the First 90 days section.</p>';
  }

  /* ---------------- cart ---------------- */
  var PACKS = [
    { id: "intro", t: "Intro call", d: "30 minutes: fit, role and timelines", p: "₹0" },
    { id: "case", t: "Case walk-through", d: "Go deep on the drops in your cart", p: "₹0" },
    { id: "founder", t: "Founder round", d: "Bring the hardest problem on your roadmap", p: "₹0" }
  ];
  function cartCount() { var n = $("#cartN"); n.textContent = S.cart.length; n.classList.remove("bump"); void n.offsetWidth; n.classList.add("bump"); }
  function addCart(id) { if (S.cart.indexOf(id) < 0) { S.cart.push(id); save("cart", S.cart); cartCount(); } }
  function toggleCart(id) {
    var i = S.cart.indexOf(id);
    if (i >= 0) { S.cart.splice(i, 1); toast("Removed from cart"); } else { S.cart.push(id); toast("Added " + (byId[id] ? "drop " + dropNo(id) + ", " + byId[id].short : "Navya") + " to cart"); }
    save("cart", S.cart); cartCount(); vault(); if ($("#drawer").classList.contains("on")) drawer();
  }
  function drawer() {
    var items = S.cart.slice().sort(function (a, b) { return a === "navya" ? -1 : b === "navya" ? 1 : 0; });
    var dr = $("#drawer");
    dr.innerHTML = '<div class="dr-h"><h2>Your cart (' + items.length + ')</h2><button class="x" type="button" data-close aria-label="Close cart">' + I.x + "</button></div>" +
      '<div class="dr-b">' +
        (items.length ? items.map(function (id) {
          if (id === "navya") return '<div class="li"><div class="th" style="background:var(--bg2)">' + shoe(CW[S.cw]) + "</div><div><h3>Navya Juneja · Drop #025</h3><p>Product Manager · " + esc(CW[S.cw].name) + (S.size >= 0 ? " · " + esc(SIZES[S.size].l) : "") + '</p></div><button class="rm" type="button" data-rm="navya">Remove</button></div>';
          var p = byId[id];
          return '<div class="li"><div class="th" style="background:' + p.poster.bg + ";color:" + p.poster.fg + '">' + dropNo(id) + "</div><div><h3>" + esc(p.short) + "</h3><p>" + esc(p.price.v + " " + p.price.u) + '</p></div><button class="rm" type="button" data-rm="' + id + '">Remove</button></div>';
        }).join("") : '<p class="mut">Your cart is empty. No pairs yet, let\'s fix that.</p><button class="btn y" type="button" id="drAdd">' + I.plus + "Add Navya to cart</button>") +
        (S.cart.indexOf("navya") >= 0 && S.cart.length === 1 ? '<p class="fine">Tip: add drops from <a href="#vault" data-close>The Vault</a> to choose what we talk through.</p>' : "") +
        '<p class="sub-h">Choose a pack</p><div class="packs">' + PACKS.map(function (k) {
          return '<label><input type="radio" name="pack" value="' + k.id + '"' + (S.pack === k.id ? " checked" : "") + "><span><b>" + esc(k.t) + "</b>" + esc(k.d) + "</span><em>" + k.p + "</em></label>";
        }).join("") + "</div>" +
      "</div>" +
      '<div class="dr-f"><div class="tot"><span>Total</span><span>₹0</span></div><p class="fine">Payment: Cash on Delivery. I deliver first.</p>' +
        '<a class="btn k" id="checkout" href="' + mailto() + '">Checkout: request an interview</a>' +
        '<a class="btn sm" href="' + P.resume + '" target="_blank" rel="noopener">' + I.doc + "Download résumé</a></div>";
    $$("[data-close]", dr).forEach(function (b) { b.onclick = closeAll; });
    $$("[data-rm]", dr).forEach(function (b) { b.onclick = function () { toggleCart(b.dataset.rm); }; });
    $$("input[name=pack]", dr).forEach(function (r) { r.onchange = function () { S.pack = r.value; $("#checkout").href = mailto(); }; });
    var da = $("#drAdd"); if (da) da.onclick = function () { addCart("navya"); drawer(); };
  }
  function mailto() {
    var pk = PACKS.filter(function (k) { return k.id === S.pack; })[0];
    var ds = S.cart.filter(function (id) { return byId[id]; }).map(function (id) { return "- Drop " + dropNo(id) + ": " + byId[id].name; });
    var body = "Hi Navya,\n\nWe'd like to set up a " + pk.t.toLowerCase() + " for the Product Manager role at Comet.\n\n" +
      (ds.length ? "Drops we'd like to discuss:\n" + ds.join("\n") + "\n\n" : "") + "Some times that work for us:\n\n";
    return "mailto:" + P.email + "?subject=" + encodeURIComponent("Comet · Product Manager · " + pk.t) + "&body=" + encodeURIComponent(body);
  }
  function openCart() {
    lastFocus = document.activeElement;
    $("#sheet").classList.remove("on");
    drawer(); $("#drawer").classList.add("on"); $("#scrim").classList.add("on"); document.body.classList.add("lock");
    $(".x", $("#drawer")).focus({ preventScroll: true });
  }

  var tt;
  function toast(m) { var t = $("#toast"); t.textContent = m; t.classList.add("on"); clearTimeout(tt); tt = setTimeout(function () { t.classList.remove("on"); }, 2200); }

  /* ---------------- nav highlight ---------------- */
  function spy() {
    if (!("IntersectionObserver" in window)) return;
    var links = $$(".nav a"), io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) links.forEach(function (a) { a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id); }); });
    }, { rootMargin: "-45% 0px -50% 0px" });
    ["fit", "vault", "ninety", "lab", "history", "faq"].forEach(function (id) { io.observe(document.getElementById(id)); });
  }

  /* ---------------- boot ---------------- */
  ticker(); splash(); pdp(); stats(); fit(); vault(); ninety(); lab(); orderHistory(); how(); faq(); cta(); footer(); cartCount(); spy();
  $("#cartBtn").onclick = openCart;
  $("#scrim").onclick = closeAll;
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && ($("#sheet").classList.contains("on") || $("#drawer").classList.contains("on"))) closeAll();
    if ($("#sheet").classList.contains("on") && !e.target.closest("input")) {
      var m = location.hash.match(/^#\/drop\/([\w-]+)/); if (!m) return;
      var i = drops.indexOf(m[1]);
      if (e.key === "ArrowRight") location.hash = "#/drop/" + drops[(i + 1) % drops.length];
      if (e.key === "ArrowLeft") location.hash = "#/drop/" + drops[(i - 1 + drops.length) % drops.length];
    }
  });
  document.addEventListener("click", function (e) {
    var a = e.target.closest("a[href^='#']");
    if (!a) return;
    var h = a.getAttribute("href");
    if (h.indexOf("#/drop/") === 0) return;
    if ($("#sheet").classList.contains("on") || $("#drawer").classList.contains("on")) {
      e.preventDefault(); closeAll();
      setTimeout(function () { var t = document.querySelector(h); if (t) t.scrollIntoView(); history.replaceState(null, "", h); }, 30);
    }
  });
  window.addEventListener("hashchange", route);
  route();
})();
