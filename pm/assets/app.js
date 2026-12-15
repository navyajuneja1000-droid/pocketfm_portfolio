/* =========================================================
   navya — the product · app
   Vanilla JS SPA: hash router, bento overview, roadmap, PRDs,
   changelog, feature flags, README, pricing, ⌘K palette, motion.
   ========================================================= */
(function () {
  "use strict";
  const NJ = window.NJ, PM = window.PM, P = NJ.person;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };

  /* ---------------- icons ---------------- */
  const I = {
    home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    board: '<rect x="3" y="4" width="5" height="16" rx="1.5"/><rect x="10" y="4" width="5" height="10" rx="1.5"/><rect x="17" y="4" width="4" height="13" rx="1.5"/>',
    git: '<circle cx="6" cy="6" r="2.5"/><circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="9" r="2.5"/><path d="M6 8.5v7M18 11.5c0 3-3 4-9.5 5.5"/>',
    flag: '<rect x="2" y="7" width="20" height="10" rx="5"/><circle cx="16" cy="12" r="3"/>',
    book: '<path d="M4 4.5A1.5 1.5 0 0 1 5.5 3H20v15H5.5A1.5 1.5 0 0 0 4 19.5zM4 19.5A1.5 1.5 0 0 0 5.5 21H20"/><path d="M8 7h8M8 11h6"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    ext: '<path d="M7 17 17 7M8 7h9v9"/>',
    dl: '<path d="M12 3v12M7 10l5 5 5-5M4 20h16"/>',
    copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',
    in: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7"/>',
    phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
    sun: '<circle cx="12" cy="12" r="4.5"/><path d="M12 2v2.5M12 19.5V22M4.2 4.2l1.8 1.8M18 18l1.8 1.8M2 12h2.5M19.5 12H22"/>',
    spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>',
    doc: '<path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"/>',
    bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>'
  };
  const ic = (n, cls = "") => `<svg class="${cls}" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${I[n] || ""}</svg>`;

  /* ---------------- data ---------------- */
  const stageOrder = ["live", "shipped", "spec"];
  const cases = NJ.products
    .filter((p) => PM.layer[p.id])
    .map((p) => Object.assign({}, p, PM.layer[p.id], { org: NJ.sellers[p.seller] }))
    .sort((a, b) => stageOrder.indexOf(a.stage) - stageOrder.indexOf(b.stage) || b.sort - a.sort);
  const byId = Object.fromEntries(cases.map((c) => [c.id, c]));
  const flagCount = Object.fromEntries(PM.flags.map((f) => [f.id, cases.filter((c) => c.flags.includes(f.id)).length]));
  const flagName = Object.fromEntries(PM.flags.map((f) => [f.id, f.name]));
  const provLabel = (p) => (NJ.prov[p] ? NJ.prov[p].label : p);
  const prov = (p) => (p ? `<span class="prov ${p}" title="${esc(NJ.prov[p] ? NJ.prov[p].tip : "")}">${esc(provLabel(p))}</span>` : "");
  const resume = P.resume;

  const state = {
    flags: new Set(store.get("nv-flags", [])),
    view: store.get("nv-view", "board")
  };
  const saveFlags = () => store.set("nv-flags", Array.from(state.flags));

  /* ---------------- number helpers ---------------- */
  function parseNum(s) {
    const m = String(s).match(/^([^\d]*?)(\d[\d,]*\.?\d*)([^\d]*)$/);
    if (!m) return null;
    const raw = m[2], n = parseFloat(raw.replace(/,/g, ""));
    if (isNaN(n)) return null;
    const dec = raw.includes(".") ? raw.split(".")[1].length : 0;
    return { pre: m[1], n, suf: m[3], dec, comma: raw.includes(",") };
  }
  const fmt = (n, dec, comma) => (comma ? n.toLocaleString("en-IN", { maximumFractionDigits: dec, minimumFractionDigits: dec }) : n.toFixed(dec));
  function countEl(v) {
    const p = parseNum(v);
    if (!p) return esc(v);
    return `<span data-count="${p.n}" data-dec="${p.dec}" data-comma="${p.comma ? 1 : ""}" data-pre="${esc(p.pre)}" data-suf="${esc(p.suf)}">${esc(p.pre)}${fmt(0, p.dec, p.comma)}${esc(p.suf)}</span>`;
  }

  /* ---------------- nav ---------------- */
  const NAV = [
    { sec: "Product" },
    { r: "", t: "Overview", i: "home", k: "G O", key: "o" },
    { r: "roadmap", t: "Roadmap", i: "board", n: cases.length, key: "r" },
    { r: "changelog", t: "Changelog", i: "git", k: "G C", key: "c" },
    { sec: "Configure" },
    { r: "flags", t: "Feature flags", i: "flag", k: "G F", key: "f" },
    { r: "readme", t: "README", i: "book", k: "G D", key: "d" },
    { sec: "Sales" },
    { r: "contact", t: "Contact sales", i: "mail", k: "G S", key: "s" }
  ];
  $("#nav").innerHTML = NAV.map((n) => n.sec ? `<div class="nav-sec">${n.sec}</div>` :
    `<a href="#/${n.r}" data-r="${n.r}">${ic(n.i)}<span>${n.t}</span>${n.n ? `<span class="n">${n.n}</span>` : `<span class="k">${n.k}</span>`}</a>`).join("");
  $("#tabbar").innerHTML = [["", "Home", "home"], ["roadmap", "Roadmap", "board"], ["changelog", "Releases", "git"], ["flags", "Skills", "flag"], ["contact", "Contact", "mail"]]
    .map(([r, t, i]) => `<a href="#/${r}" data-r="${r}">${ic(i)}<span>${t}</span></a>`).join("");

  /* =========================================================
     PAGES
     ========================================================= */
  function sparkSVG(arr, color, id) {
    const w = 200, h = 46, max = Math.max(...arr), min = Math.min(...arr);
    const pts = arr.map((v, i) => [i * (w / (arr.length - 1)), h - 4 - ((v - min) / (max - min || 1)) * (h - 10)]);
    let d = `M${pts[0][0]},${pts[0][1]}`;
    for (let i = 1; i < pts.length; i++) {
      const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], cx = (x0 + x1) / 2;
      d += ` C${cx},${y0} ${cx},${y1} ${x1},${y1}`;
    }
    const last = pts[pts.length - 1];
    return `<svg class="spark" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none"><defs><linearGradient id="${id}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="${color}" stop-opacity=".28"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></linearGradient></defs><path class="a" d="${d} L${w},${h} L0,${h}Z" fill="url(#${id})"/><path class="l" d="${d}" stroke="${color}"/><circle cx="${last[0]}" cy="${last[1]}" r="3.5" fill="${color}"/></svg>`;
  }

  function radarSVG(size = 300) {
    const n = PM.flags.length, cx = size / 2, cy = size / 2, R = size / 2 - 76;
    const max = Math.max(...Object.values(flagCount));
    const pt = (i, r) => { const a = -Math.PI / 2 + (i * 2 * Math.PI) / n; return [cx + Math.cos(a) * r, cy + Math.sin(a) * r]; };
    let rings = "";
    for (let k = 1; k <= 4; k++) rings += `<polygon class="ring" points="${PM.flags.map((_, i) => pt(i, (R * k) / 4).join(",")).join(" ")}"/>`;
    const axes = PM.flags.map((_, i) => { const [x, y] = pt(i, R); return `<line class="ax" x1="${cx}" y1="${cy}" x2="${x}" y2="${y}"/>`; }).join("");
    const vals = PM.flags.map((f, i) => pt(i, R * (0.18 + 0.82 * (flagCount[f.id] / max))));
    const shape = `<polygon class="shape" points="${vals.map((p) => p.join(",")).join(" ")}" style="transform-origin:${cx}px ${cy}px"/>`;
    const dots = vals.map(([x, y]) => `<circle class="pt" cx="${x}" cy="${y}" r="3.2"/>`).join("");
    const labels = PM.flags.map((f, i) => {
      const [x, y] = pt(i, R + 16), a = x < cx - 5 ? "end" : x > cx + 5 ? "start" : "middle";
      const short = { discovery: "Discovery", pricing: "Pricing", experiment: "Experiments", payments: "Payments", data: "Data", zero: "0→1", execution: "Execution", gtm: "GTM" }[f.id];
      return `<text class="lbl" data-flag="${f.id}" x="${x}" y="${y}" text-anchor="${a}" dominant-baseline="middle">${esc(short)} <tspan fill="var(--acc2)">${flagCount[f.id]}</tspan></text>`;
    }).join("");
    return `<svg class="radar" viewBox="0 0 ${size} ${size}"><defs><radialGradient id="rg"><stop offset="0" stop-color="var(--acc2)" stop-opacity=".45"/><stop offset="1" stop-color="var(--acc)" stop-opacity=".25"/></radialGradient></defs>${rings}${axes}${shape}${dots}${labels}</svg>`;
  }

  function heartbeat(color, k) {
    return `<svg viewBox="0 0 120 20" style="width:100%;height:20px;grid-column:1/-1;margin-top:2px;overflow:visible"><path d="M0 10 H38 L44 3 L50 17 L56 10 H120" fill="none" stroke="${color}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="40 200" style="animation:hb 2.6s linear ${k * 0.45}s infinite;opacity:.9"/></svg>`;
  }

  /* ---------- Overview ---------- */
  function pageOverview() {
    const headline = ["I", "find", "where", "products", "<span class='serif'>leak</span>", "—", "and", "ship", "the", "fix."];
    const h1 = headline.map((w, i) => `<span class="w" style="--i:${i}">${w}</span>`).join(" ");
    const colors = ["var(--acc)", "var(--acc2)", "var(--live)", "var(--pink)"];
    const kpis = PM.kpis.map((k, i) => `
      <a class="tile kpi rv lift" style="--i:${i + 2}" href="#/prd/${k.id}" data-prd="${k.id}">
        <div class="row">${prov(k.prov)}${ic("ext")}</div>
        <div class="num"><span data-count="${k.v}" data-dec="${k.dec || 0}" data-pre="${esc(k.pre)}" data-suf="${esc(k.suf)}">${esc(k.pre)}0${esc(k.suf)}</span></div>
        <small>${esc(k.label)}</small>
        ${sparkSVG(k.spark, colors[i], "sg" + i)}
      </a>`).join("");
    const builds = PM.builds.map((b, i) => {
      const proto = !b.status.startsWith("Live");
      return `<a href="${b.url}" target="_blank" rel="noopener">
        <span class="nm"><i class="dot ${proto ? "warn" : "live"}"></i>${esc(b.name)}</span>
        <span class="st ${proto ? "proto" : ""}">${esc(b.status)}</span>
        <span class="host">${esc(b.host)} · ${esc(b.note)}</span>
        <span class="open">Open ↗</span>
        ${proto ? "" : heartbeat("var(--live)", i)}
      </a>`;
    }).join("");
    const rels = PM.releases.slice(0, 4).map((r) => `<a href="#/changelog"><span class="v">v${r.v}${r.tag === "latest" ? " · latest" : ""}</span><b>${esc(r.org)}</b><small>${esc(r.date)}</small></a>`).join("");
    const tick = [
      ["Shipped", "ReconOS, live at reconos.in"], ["Recovered", "₹15 Cr in excess charges"], ["Identified", "₹8 Cr a year in projected savings"],
      ["Launched", "H2H, ~$95K gross bookings in 2 months"], ["Automated", "99% of MID records in synthetic tests"], ["Migrated", "95%+ of card traffic in ~5 months"],
      ["Pitched", "Perfora a 2x plan to ₹6 Cr/month"], ["Placed 3rd", "of 60+ teams, WOW! Momo category"], ["Co-built", "Found It, ₹6.94 L in sales"], ["Won", "MU Startup Weekend, 20+ teams"]
    ].map(([a, b]) => `<span><i class="dot acc2"></i><b>${a}</b>${esc(b)}</span>`).join("");
    return `
    <div class="bento">
      <section class="tile hero rv" style="--i:0">
        <i class="hero-orb"></i>
        <div class="hero-top"><span class="pill"><i class="dot live"></i>v3.0 shipped · Dec 2026</span><span class="pill ghost">Product Manager · Payments · 0→1</span></div>
        <h1>${h1}</h1>
        <div class="typed">&gt; navya --role <b id="typed"></b><span class="caret"></span></div>
        <p class="sub">Two years inside PhonePe's payment rails, a 0→1 launch that generated ~$95K in gross bookings in two months, and products I've built and put live myself. Explore me like you'd explore a product.</p>
        <div class="hero-cta">
          <a class="btn primary mag" href="#/roadmap"><span>Explore the roadmap</span>${ic("arrow")}</a>
          <a class="btn mag" href="#/changelog"><span>Read the changelog</span></a>
          <a class="btn mag" href="${resume}" download><span>Résumé</span>${ic("dl")}</a>
        </div>
      </section>

      <section class="tile profile rv" style="--i:1">
        <div class="pf-top">
          <div class="pf-img"><img src="assets/portrait.jpg" alt="Navya Juneja"><i class="pf-scan"></i></div>
          <div class="pf-id">
            <span class="pf-badge"><i class="dot live"></i>Open to PM roles</span>
            <div class="pf-name">Navya<br>Juneja</div>
            <div class="pf-role">Product Manager<br>PGP-TBM · Masters' Union</div>
            <div class="pf-tag">ID · NJ-2026</div>
          </div>
        </div>
        <div class="pf-body">
          <div class="pf-rows">
            <div><small>Local time</small><b id="clock">--:--</b></div>
            <div><small>Based in</small><b>Gurgaon, IN</b></div>
            <div><small>Experience</small><b>~3 yrs</b></div>
            <div><small>Cases</small><b>${cases.length} · ${PM.builds.filter((b) => b.status.startsWith("Live")).length} live</b></div>
          </div>
          <div class="pf-actions">
            <a class="btn sm" href="${P.linkedin}" target="_blank" rel="noopener">${ic("in")}<span>LinkedIn</span></a>
            <button class="btn sm" data-copy="${P.email}">${ic("copy")}<span>Copy email</span></button>
          </div>
        </div>
      </section>

      ${kpis}

      <section class="tile builds rv" style="--i:6">
        <div class="t-h"><h3>${ic("bolt")}Live builds</h3><span class="meta"><i class="dot live"></i> ALL SYSTEMS OPERATIONAL</span></div>
        <div class="bl">${builds}</div>
      </section>

      <section class="tile radar-t rv" style="--i:7">
        <div class="t-h"><h3>Evidence radar</h3><span class="meta">CASES PER SKILL</span></div>
        ${radarSVG(300)}
        <p class="radar-note">Each axis counts the cases that prove a skill. Not a self-rating. Tap one to filter.</p>
      </section>

      <section class="tile cl-t rv" style="--i:8">
        <div class="t-h"><h3>Changelog</h3><a class="meta" href="#/changelog">ALL →</a></div>
        <div class="cl">${rels}</div>
      </section>

      <section class="tile leak-t rv" style="--i:9">
        <div class="t-h"><h3>Leak detector</h3><span class="meta">LIVE SIM</span></div>
        <div class="leak-state" id="leakState"></div>
        <canvas id="leakCv" aria-label="Animated funnel: users flow down, leak at checkout, then a fix ships"></canvas>
        <div class="leak-stat" id="leakStat">reaching paid · --</div>
      </section>

      <section class="tile principle rv" style="--i:9">
        <div class="t-h" style="margin:0"><span class="eyebrow">How I work</span><div class="pdots" id="pdots">${NJ.habits.map((_, i) => `<button aria-label="Principle ${i + 1}" data-p="${i}"></button>`).join("")}</div></div>
        <blockquote id="pq"></blockquote>
        <p id="pp"></p>
      </section>

      <section class="tile stack-t rv" style="--i:10">
        <div class="t-h"><h3>Toolkit</h3><span class="meta">USED IN THE CASES</span></div>
        <div class="stack">${PM.toolkit.map((t) => `<span>${esc(t)}</span>`).join("")}</div>
      </section>

      <div class="ticker rv"><div class="ticker-in">${tick}${tick}</div></div>

      <section class="tile cta-band rv">
        <h2>Hiring a PM who <span class="serif">ships?</span><br>Let's talk this week.</h2>
        <div class="acts">
          <a class="btn grad mag" href="#/contact"><span>Book a call</span>${ic("arrow")}</a>
          <button class="btn mag" data-copy="${P.email}">${ic("copy")}<span>${esc(P.email)}</span></button>
        </div>
      </section>
    </div>`;
  }

  /* ---------- Roadmap ---------- */
  function caseCard(c, i) {
    return `<a class="tile card lift" href="#/prd/${c.id}" data-prd="${c.id}" data-flags="${c.flags.join(" ")}" style="--i:${i}">
      <div class="top-r"><span class="code">${esc(c.code)}</span><span class="org"><img src="${c.org.logo}" alt="">${esc(c.org.name)}</span></div>
      <h4>${esc(c.short)}</h4>
      <p>${esc(c.hook)}</p>
      <div class="fl">${c.flags.slice(0, 3).map((f) => `<span class="chip">${esc(flagName[f].split(" & ")[0])}</span>`).join("")}</div>
      <div class="out"><b>${esc(c.outcome)}</b>${prov(c.price.prov)}</div>
    </a>`;
  }
  function pageRoadmap() {
    const chips = `<button class="fchip ${state.flags.size ? "" : "on"}" data-fall>All <span class="c">${cases.length}</span></button>` +
      PM.flags.map((f) => `<button class="fchip ${state.flags.has(f.id) ? "on" : ""}" data-f="${f.id}">${esc(f.name)} <span class="c">${flagCount[f.id]}</span></button>`).join("");
    const board = stageOrder.map((s) => {
      const list = cases.filter((c) => c.stage === s);
      return `<div class="col rv" data-stage="${s}">
        <div class="col-h"><span class="stage ${s}"><i class="dot"></i></span><div><b>${PM.stages[s].name}</b><p>${PM.stages[s].desc}</p></div><span class="cnt">${list.length}</span></div>
        <div class="cards">${list.map(caseCard).join("")}<div class="empty" hidden>No cases match these flags</div></div>
      </div>`;
    }).join("");
    const list = `<div class="list">${cases.map((c, i) => `<a class="tile lrow rv" style="--i:${i}" href="#/prd/${c.id}" data-prd="${c.id}" data-flags="${c.flags.join(" ")}">
        <span class="code">${esc(c.code)}</span>
        <div><h4>${esc(c.short)}</h4><small>${esc(c.kind)}</small></div>
        <span class="o o2">${esc(c.outcome)}</span>
        <span class="stage ${c.stage}"><i class="dot"></i>${PM.stages[c.stage].short}</span>
        ${ic("arrow")}
      </a>`).join("")}</div>`;
    return `
      <div class="page-head">
        <div><div class="eyebrow">${ic("board")}Roadmap · ${cases.length} cases</div>
        <h1 class="h1">What I've <span class="serif">shipped,</span> built and spec'd</h1>
        <p class="lede">Every card opens a one-page PRD: problem, what I did, the outcome, and the trade-offs. Filter by skill to see the proof.</p></div>
        <div class="seg" id="seg"><i class="ind"></i><button data-v="board" class="${state.view === "board" ? "on" : ""}">Board</button><button data-v="list" class="${state.view === "list" ? "on" : ""}">List</button></div>
      </div>
      <div class="filters" id="filters">${chips}</div>
      <div id="rmBody">${state.view === "board" ? `<div class="board">${board}</div>` : list}</div>`;
  }
  function applyFilter(root = document) {
    const on = state.flags;
    $$("[data-flags]", root).forEach((el) => {
      const f = el.dataset.flags.split(" ");
      const show = !on.size || f.some((x) => on.has(x));
      const was = !el.classList.contains("hide");
      if (el.closest(".match")) el.classList.toggle("out", !show);
      else {
        el.classList.toggle("hide", !show);
        if (show && !was) { el.classList.remove("flash"); void el.offsetWidth; el.classList.add("flash"); }
      }
    });
    $$(".col", root).forEach((col) => {
      const vis = $$(".card:not(.hide)", col).length;
      $(".cnt", col).textContent = vis;
      $(".empty", col).hidden = vis > 0;
    });
    $$("#filters .fchip", root).forEach((b) => b.classList.toggle("on", b.dataset.fall != null ? !on.size : on.has(b.dataset.f)));
  }

  /* ---------- PRD ---------- */
  function renderSection(s, idx) {
    let h = `<section class="sec rv" id="s${idx}"><h2><span class="no">${String(idx).padStart(2, "0")}</span>${esc(s.h)}</h2>`;
    if (s.p && !s.steps && !s.compare && !s.tiers && !s.list) h += `<p>${esc(s.p)}</p>`;
    if (s.list) { if (s.p) h += `<p>${esc(s.p)}</p>`; h += `<ul class="bul">${s.list.map((l) => `<li>${esc(l)}</li>`).join("")}</ul>`; }
    if (s.steps) { h += `<div class="steps">${s.steps.map(([a, b]) => `<div><b>${esc(a)}</b><span>${esc(b)}</span></div>`).join("")}</div>`; if (s.p) h += `<p>${esc(s.p)}</p>`; }
    if (s.compare) { h += `<div class="cmp">${s.compare.map(([a, b]) => `<div class="tile"><div class="lab">${esc(a)}</div><p>${esc(b)}</p></div>`).join("")}</div>`; if (s.p) h += `<p>${esc(s.p)}</p>`; }
    if (s.tiers) { h += `<div class="tiers">${s.tiers.map(([a, b, c]) => `<div class="tile"><b>${esc(a)}</b><div class="pr">${esc(b)}</div><small>${esc(c)}</small></div>`).join("")}</div>`; if (s.p) h += `<p>${esc(s.p)}</p>`; }
    return h + `</section>`;
  }
  function pagePRD(id) {
    const c = byId[id];
    if (!c) return pageNotFound();
    const idx = cases.indexOf(c), prev = cases[(idx - 1 + cases.length) % cases.length], next = cases[(idx + 1) % cases.length];
    const toc = [];
    let n = 0, body = "";
    toc.push(["tldr", "TL;DR"]);
    if (c.metrics && c.metrics.length) {
      n++; toc.push(["s" + n, "Key metrics"]);
      body += `<section class="sec rv" id="s${n}"><h2><span class="no">${String(n).padStart(2, "0")}</span>Key metrics</h2><div class="metrics">${c.metrics.map((m, i) => `<div class="tile metric rv" style="--i:${i}"><div class="num">${countEl(m.v)}</div><p>${esc(m.l)}</p>${prov(m.p)}</div>`).join("")}</div></section>`;
    }
    if (c.media && c.media.length) {
      n++; toc.push(["s" + n, "Artifacts"]);
      body += `<section class="sec rv" id="s${n}"><h2><span class="no">${String(n).padStart(2, "0")}</span>Artifacts</h2><div class="media">${c.media.map((m, i) => m.type === "video"
        ? `<button data-lb="${i}"><img src="${m.poster}" alt="${esc(m.alt)}" loading="lazy"><span class="play"><i>▶</i></span><figcaption>${esc(m.alt)}</figcaption></button>`
        : `<button data-lb="${i}"><img src="${m.src}" alt="${esc(m.alt)}" loading="lazy"><figcaption>${esc(m.alt)}</figcaption></button>`).join("")}</div></section>`;
    }
    (c.sections || []).forEach((s) => { n++; toc.push(["s" + n, s.h]); body += renderSection(s, n); });
    toc.push(["lens", "PM lens"]);
    const links = (c.links || []).map((l) => `<a class="btn primary mag" href="${l.u}" target="_blank" rel="noopener"><span>${esc(l.t)}</span>${ic("ext")}</a>`).join("") +
      (c.deck ? `<a class="btn mag" href="${c.deck.u}" download><span>${esc(c.deck.t)} · PDF ${c.deck.pages}p</span>${ic("dl")}</a>` : "");
    const details = [["Owner", "Navya Juneja"], ["Status", PM.stages[c.stage].name + (c.badge ? " · " + c.badge : "")]].concat((c.details || []).slice(0, 4));
    return `
      <article class="prd" data-case="${c.id}">
        <div>
          <header class="tile doc-head rv">
            <div class="doc-meta"><span class="chip">${esc(c.code)}</span><span class="stage ${c.stage}"><i class="dot"></i>${PM.stages[c.stage].name}</span><span class="chip"><img src="${c.org.logo}" alt="" style="width:14px;height:14px;border-radius:3px;background:#fff">${esc(c.org.name)}</span>${c.date ? `<span class="chip">${esc(c.date)}</span>` : ""}</div>
            <h1 style="view-transition-name:prd-title">${esc(c.name)}</h1>
            <p class="hook">${esc(c.hook)}</p>
            <div class="kv" style="grid-template-columns:repeat(${details.length <= 4 ? details.length : 3},minmax(0,1fr))">${details.map(([k, v]) => `<div><small>${esc(k)}</small><b>${esc(v)}</b></div>`).join("")}</div>
          </header>
          <section class="sec" id="tldr" style="margin-top:14px">
            <div class="tldr">
              <div class="tile rv" style="--i:0"><div class="n"><i style="background:var(--pink)">?</i>PROBLEM</div><p>${esc(c.summary.problem)}</p></div>
              <div class="tile rv" style="--i:1"><div class="n"><i style="background:var(--acc)">→</i>WHAT I DID</div><p>${esc(c.summary.did)}</p></div>
              <div class="tile rv" style="--i:2"><div class="n"><i style="background:var(--live)">✓</i>OUTCOME</div><p>${esc(c.summary.landed)}</p></div>
            </div>
          </section>
          ${body}
          <aside class="lens rv sec" id="lens"><div class="eyebrow">${ic("spark")}PM lens · what this says about how I work</div><p>${esc(c.lens)}</p></aside>
          ${links ? `<div class="sec rv"><div class="links">${links}</div></div>` : ""}
          <nav class="pager">
            <a class="tile lift" href="#/prd/${prev.id}" data-prd="${prev.id}"><small>← PREVIOUS · ${esc(prev.code)}</small><b>${esc(prev.short)}</b></a>
            <a class="tile lift" href="#/prd/${next.id}" data-prd="${next.id}"><small>NEXT · ${esc(next.code)} →</small><b>${esc(next.short)}</b></a>
          </nav>
        </div>
        <aside class="toc" id="toc">
          <div class="eyebrow">On this page</div>
          ${toc.map(([a, t]) => `<a href="#${a}" data-toc="${a}">${esc(t)}</a>`).join("")}
          <div class="toc-card"><b>Every number is labelled</b>${Object.keys(NJ.prov).map((k) => `<div style="margin-top:7px;display:flex;gap:8px;align-items:center">${prov(k)}<span>${esc(NJ.prov[k].tip)}</span></div>`).join("")}</div>
        </aside>
      </article>`;
  }

  /* ---------- Changelog ---------- */
  function pageChangelog() {
    return `
      <div class="page-head"><div><div class="eyebrow">${ic("git")}Changelog</div>
        <h1 class="h1">Release <span class="serif">notes</span></h1>
        <p class="lede">My career, versioned. Each release lists what was added, improved and fixed, and every line links to the work behind it.</p></div>
        <div class="filters" style="margin:0"><span class="tag new">New</span><span class="tag improved">Improved</span><span class="tag fixed">Fixed</span></div>
      </div>
      <div class="rels">${PM.releases.map((r, i) => `
        <div class="rel rv">
          <i class="rel-line"><i></i></i><i class="rel-node"></i>
          <div class="rel-l"><div class="v">v${r.v.split(".")[0]}<span>.${r.v.split(".")[1]}</span></div><div class="d">${esc(r.date)}</div>${r.tag ? `<span class="tag tg ${r.tag}">${r.tag}</span>` : ""}</div>
          <div class="tile rel-c">
            <div class="org"><img src="${r.logo}" alt="">${esc(r.org)}</div>
            <h3>${esc(r.title)}</h3>
            <p>${esc(r.body)}</p>
            ${r.changes.length ? `<ul class="chg">${r.changes.map(([t, txt, id]) => `<li><a href="#/prd/${id}" data-prd="${id}"><span class="tag ${t}">${t}</span><span>${esc(txt)}</span>${ic("arrow")}</a></li>`).join("")}</ul>` : ""}
          </div>
        </div>`).join("")}
      </div>`;
  }

  /* ---------- Feature flags ---------- */
  function flagsCode() {
    const lines = PM.flags.map((f, i) => `  <span class="s">${f.id}</span>: ${state.flags.has(f.id) ? '<span class="b">true</span>' : '<span class="f">false</span>'},${i === 0 ? '   <span class="c">// ' + flagCount[f.id] + " cases</span>" : ""}`);
    const on = cases.filter((c) => !state.flags.size || c.flags.some((x) => state.flags.has(x))).length;
    return `<span class="k">const</span> navya = <span class="k">new</span> ProductManager({\n  version: <span class="s">"3.0"</span>,\n  flags: {\n${lines.map((l) => "  " + l).join("\n")}\n  }\n});\n\n<span class="c">// → ${on} of ${cases.length} cases match</span>`;
  }
  function pageFlags() {
    return `
      <div class="page-head"><div><div class="eyebrow">${ic("flag")}Feature flags</div>
        <h1 class="h1">Toggle a <span class="serif">skill.</span> See the proof.</h1>
        <p class="lede">Each flag is a skill. Switch it on and the cases that prove it light up. Keys 1–8 work too.</p></div>
        <button class="btn sm" id="flagsReset">Reset flags</button>
      </div>
      <div class="flags-wrap">
        <section class="tile rv">
          ${PM.flags.map((f, i) => `<div class="flag ${state.flags.has(f.id) ? "on" : ""}" data-flag="${f.id}" role="switch" tabindex="0" aria-checked="${state.flags.has(f.id)}"><div class="ft"><b>${esc(f.name)} <span class="chip">${flagCount[f.id]} cases</span></b><small>${esc(f.desc)}</small></div><span class="key">${i + 1}</span><span class="sw"></span></div>`).join("")}
        </section>
        <div style="display:flex;flex-direction:column;gap:14px">
          <section class="tile rv" style="--i:1"><div class="t-h"><h3>navya.config.js</h3><span class="meta">LIVE</span></div><div class="code-blk" id="flagCode">${flagsCode()}</div></section>
          <section class="tile radar-t rv" style="--i:2;grid-column:auto"><div class="t-h"><h3>Evidence radar</h3><span class="meta">CASES PER SKILL</span></div>${radarSVG(300)}</section>
        </div>
      </div>
      <section class="sec rv"><h2><span class="no">→</span>Matching cases</h2>
        <div class="match">${cases.map((c) => `<a class="tile" href="#/prd/${c.id}" data-prd="${c.id}" data-flags="${c.flags.join(" ")}"><span class="code">${esc(c.code)} · ${PM.stages[c.stage].short}</span><b>${esc(c.short)}</b><small>${esc(c.outcome)}</small></a>`).join("")}</div>
      </section>`;
  }

  /* ---------- README ---------- */
  function pageReadme() {
    const edu = NJ.orders.filter((o) => o.type === "edu");
    return `
      <div class="readme">
        <article class="tile md rv">
          <div class="file">${ic("doc")}navya / README.md <span style="margin-left:auto">updated Dec 2026</span></div>
          <h1>Hi, I'm Navya. I build products that <span class="serif" style="color:var(--acc2)">move money.</span></h1>
          <p style="margin-top:16px">I spent two years at <b>PhonePe</b> in payments: payment economics, MDR reconciliation, MID migration, merchant onboarding and bank integrations. At <b>Cogent Infotech</b> I took a US career-prep product from pay-after-placement to fixed pricing and launched it to ~$95K in gross bookings in two months. Now at <b>Masters' Union</b>, I build my own products (ReconOS and MID Procurement are live) and pitch strategy to CEOs.</p>
          <p style="margin-top:12px">I gravitate to problems with no error message: money that drifts, funnels that leak, workflows where nobody can say where the week went.</p>
          <h2>How I work</h2>
          <div class="princ">${NJ.habits.map(([a, b]) => `<div><b>${esc(a)}</b><span>${esc(b)}</span></div>`).join("")}</div>
          <h2>Toolkit</h2>
          <div class="stack">${PM.toolkit.map((t) => `<span>${esc(t)}</span>`).join("")}</div>
          <h2>Education</h2>
          <div class="edu">${edu.map((o) => `<div><img src="${o.logo}" alt=""><span><b>${esc(o.org)}</b><small>${esc(o.title)} · ${esc(o.when)}</small></span></div>`).join("")}</div>
          <h2>Certifications</h2>
          <div class="edu">${NJ.certs.map(([a, b]) => `<div><span class="mk" style="width:34px;height:34px;border-radius:8px">✓</span><span><b>${esc(a)}</b><small>${esc(b)}</small></span></div>`).join("")}</div>
          <h2>Leadership & awards</h2>
          <div class="awards">${NJ.offclock.map(([a, b]) => `<div><b>${esc(a)}</b><span>${esc(b)}</span></div>`).join("")}</div>
          <h2>FAQ</h2>
          <div class="faq">${PM.faq.map(([q, a], i) => `<details ${i === 0 ? "open" : ""}><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("")}</div>
        </article>
        <aside class="side-card">
          <div class="tile profile side rv" style="grid-column:auto"><div class="pf-img"><img src="assets/portrait.jpg" alt="Navya Juneja"><i class="pf-scan"></i><span class="pf-badge"><i class="dot live"></i>Open to PM roles</span></div>
            <div class="pf-body"><div><div class="pf-name">Navya Juneja</div><div class="pf-role">${esc(P.location)}</div></div>
            <a class="btn primary" href="${resume}" download style="justify-content:center">${ic("dl")}<span>Download résumé</span></a>
            <a class="btn" href="${P.linkedin}" target="_blank" rel="noopener" style="justify-content:center">${ic("in")}<span>LinkedIn</span></a></div></div>
        </aside>
      </div>`;
  }

  /* ---------- Contact ---------- */
  function pageContact() {
    return `
      <div class="page-head"><div><div class="eyebrow">${ic("mail")}Contact sales</div>
        <h1 class="h1">Simple, <span class="serif">transparent</span> pricing</h1>
        <p class="lede">Every plan is free. Pick how you'd like to start, and the email writes itself.</p></div></div>
      <div class="plans">${PM.plans.map((p, i) => `
        <div class="tile plan rv ${p.hot ? "hot" : ""}" style="--i:${i}">
          ${p.hot ? `<span class="badge">Most picked</span>` : ""}
          <h3>${esc(p.name)}</h3>
          <div class="price">${esc(p.price)}<small>/ ${esc(p.per)}</small></div>
          <p>${esc(p.desc)}</p>
          <ul>${p.feats.map((f) => `<li>${ic("check")}${esc(f)}</li>`).join("")}</ul>
          <a class="btn ${p.hot ? "grad" : "primary"} mag" href="${p.href}"><span>${esc(p.cta)}</span>${ic("arrow")}</a>
        </div>`).join("")}
      </div>
      <div class="contact-grid">
        <button class="tile cbox rv lift" data-copy="${P.email}"><small>Email</small><b>${esc(P.email)}</b><span>Click to copy</span></button>
        <a class="tile cbox rv lift" href="${P.phoneHref}" style="--i:1"><small>Phone</small><b>${esc(P.phone)}</b><span>Tap to call</span></a>
        <a class="tile cbox rv lift" href="${P.linkedin}" target="_blank" rel="noopener" style="--i:2"><small>LinkedIn</small><b>${esc(P.linkedinShort)}</b><span>Open profile ↗</span></a>
        <a class="tile cbox rv lift" href="${resume}" download style="--i:3"><small>Résumé</small><b>Navya_Juneja_Resume.pdf</b><span>Download PDF</span></a>
      </div>`;
  }

  function pageNotFound() {
    return `<div class="page-head"><div><div class="eyebrow">404</div><h1 class="h1">This feature is <span class="serif">not shipped</span> yet.</h1><p class="lede">The page you're after doesn't exist. Try the roadmap, or press ⌘K.</p><div style="margin-top:20px"><a class="btn primary" href="#/roadmap"><span>Open roadmap</span>${ic("arrow")}</a></div></div></div>`;
  }

  /* =========================================================
     ROUTER
     ========================================================= */
  const ROUTES = {
    "": [pageOverview, "Overview"], roadmap: [pageRoadmap, "Roadmap"], changelog: [pageChangelog, "Changelog"],
    flags: [pageFlags, "Feature flags"], readme: [pageReadme, "README"], contact: [pageContact, "Contact sales"]
  };
  let current = null, first = true, cleanup = [];
  function parse() {
    const h = location.hash.replace(/^#\/?/, "");
    const [a, b] = h.split("/");
    return { page: a || "", id: b };
  }
  function crumbHTML(r) {
    if (r.page === "prd") { const c = byId[r.id]; return `<a href="#/">navya</a>/<a href="#/roadmap">Roadmap</a>/<b>${esc(c ? c.code : "404")}</b>`; }
    const t = ROUTES[r.page] ? ROUTES[r.page][1] : "Not found";
    return `<a href="#/">navya</a>/<b>${t}</b>`;
  }
  function render() {
    const r = parse();
    cleanup.forEach((f) => f()); cleanup = [];
    let html, title;
    if (r.page === "prd") { html = pagePRD(r.id); title = byId[r.id] ? byId[r.id].short + " · PRD" : "Not found"; }
    else if (ROUTES[r.page]) { html = ROUTES[r.page][0](); title = ROUTES[r.page][1]; }
    else { html = pageNotFound(); title = "Not found"; }
    $("#view").innerHTML = html;
    document.title = (r.page === "" ? "navya v3.0 · Product Manager" : title + " · navya");
    $("#crumb").innerHTML = crumbHTML(r);
    $$("#nav a, #tabbar a").forEach((a) => a.classList.toggle("on", a.dataset.r === (r.page === "prd" ? "roadmap" : r.page)));
    current = r;
    hydrate(r);
  }
  function navigate(morphEl) {
    const go = () => { render(); window.scrollTo({ top: 0, behavior: "instant" }); };
    if (first || reduce || !document.startViewTransition) { first = false; go(); return; }
    if (morphEl) morphEl.style.viewTransitionName = "prd-title";
    const t = document.startViewTransition(() => { if (morphEl) morphEl.style.viewTransitionName = ""; go(); });
    t.ready.catch(() => {}); t.finished.catch(() => {});
  }
  let pendingMorph = null;
  window.addEventListener("hashchange", () => {
    const h = location.hash;
    if (/^#[a-z]/i.test(h) && !h.startsWith("#/")) return; // in-page anchors
    const m = pendingMorph; pendingMorph = null; navigate(m);
  });
  document.addEventListener("click", (e) => {
    const a = e.target.closest("[data-prd]");
    if (a && a.tagName === "A") pendingMorph = a.querySelector("h4, b");
    const t = e.target.closest("a[data-toc]");
    if (t) { e.preventDefault(); const el = document.getElementById(t.dataset.toc); if (el) el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" }); }
  });

  /* =========================================================
     HYDRATE · motion & per-page behaviour
     ========================================================= */
  let io;
  function hydrate(r) {
    // reveal + count-ups
    if (io) io.disconnect();
    io = new IntersectionObserver((ents) => ents.forEach((en) => {
      if (!en.isIntersecting) return;
      en.target.classList.add("in");
      $$("[data-count]", en.target).forEach(countUp);
      if (en.target.matches("[data-count]")) countUp(en.target);
      io.unobserve(en.target);
    }), { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    $$(".rv", $("#view")).forEach((el) => io.observe(el));
    $$("[data-count]", $("#view")).forEach((el) => { if (!el.closest(".rv")) io.observe(el); });

    // magnetic buttons
    $$(".mag", $("#view")).forEach(magnet);

    if (r.page === "") hydrateOverview();
    if (r.page === "roadmap") hydrateRoadmap();
    if (r.page === "prd") hydratePRD();
    if (r.page === "flags") hydrateFlags();
    if (r.page === "contact") $$(".plan").forEach(tilt);
    $$(".radar .lbl", $("#view")).forEach((t) => t.addEventListener("click", () => { state.flags = new Set([t.dataset.flag]); saveFlags(); location.hash = "#/flags"; }));
    onScroll();
  }

  function countUp(el) {
    if (el.dataset.done) return; el.dataset.done = 1;
    const to = parseFloat(el.dataset.count), dec = +el.dataset.dec || 0, comma = !!el.dataset.comma, pre = el.dataset.pre || "", suf = el.dataset.suf || "";
    if (reduce) { el.textContent = pre + fmt(to, dec, comma) + suf; return; }
    const dur = 1500, t0 = performance.now();
    const step = (t) => {
      const k = Math.min(1, (t - t0) / dur), e = k === 1 ? 1 : 1 - Math.pow(2, -10 * k);
      el.textContent = pre + fmt(to * e, dec, comma) + suf;
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  function magnet(el) {
    if (reduce || matchMedia("(hover: none)").matches) return;
    el.addEventListener("pointermove", (e) => {
      const b = el.getBoundingClientRect(), x = e.clientX - b.left - b.width / 2, y = e.clientY - b.top - b.height / 2;
      el.style.transform = `translate(${x * 0.22}px, ${y * 0.35}px)`;
    });
    el.addEventListener("pointerleave", () => { el.style.transform = ""; });
  }

  function hydrateOverview() {
    // typed roles
    const tEl = $("#typed");
    let ri = 0, ci = 0, del = false, timer;
    const tick = () => {
      const word = PM.roles[ri];
      if (!del) { ci++; if (ci > word.length) { del = true; timer = setTimeout(tick, 1600); tEl.textContent = word; return; } }
      else { ci--; if (ci === 0) { del = false; ri = (ri + 1) % PM.roles.length; } }
      tEl.textContent = word.slice(0, ci);
      timer = setTimeout(tick, del ? 38 : 75);
    };
    if (reduce) tEl.textContent = PM.roles[0]; else timer = setTimeout(tick, 900);
    cleanup.push(() => clearTimeout(timer));

    // principles carousel
    const q = $("#pq"), p = $("#pp"), dots = $$("#pdots button");
    let pi = 0, pt;
    const show = (i, anim) => {
      pi = i; dots.forEach((d, k) => d.classList.toggle("on", k === i));
      const set = () => { q.textContent = "“" + NJ.habits[i][0] + ".”"; p.textContent = NJ.habits[i][1]; q.classList.remove("out"); p.classList.remove("out"); };
      if (anim && !reduce) { q.classList.add("out"); p.classList.add("out"); setTimeout(set, 380); } else set();
    };
    const auto = () => { pt = setInterval(() => show((pi + 1) % NJ.habits.length, true), 5200); };
    dots.forEach((d, k) => d.addEventListener("click", () => { clearInterval(pt); show(k, true); auto(); }));
    show(0, false); if (!reduce) auto();
    cleanup.push(() => clearInterval(pt));

    const cv = $("#leakCv"); if (cv) cleanup.push(leakSim(cv, $("#leakState"), $("#leakStat")));
    $$(".kpi").forEach(tilt);
  }

  /* ---------- leak detector: funnel particle sim ---------- */
  function leakSim(cv, stEl, statEl) {
    const ctx = cv.getContext("2d");
    let W = 0, H = 0, dpr = Math.min(2, devicePixelRatio || 1), raf = 0, visible = false, t0 = performance.now(), frame = 0;
    const labels = ["VISIT", "SIGN-UP", "CHECKOUT", "PAID"], fr = [1, 0.74, 0.5, 0.3], churn = [0, 0.16, 0.14, 0.1];
    let ps = [], col = {}, phase = -1, rate = [0.12, 0.3], out = (b, paid) => { rate[b] = rate[b] * 0.96 + (paid ? 0.04 : 0); };
    const css = () => { const g = getComputedStyle(document.documentElement); ["--acc", "--acc2", "--live", "--pink", "--tx3", "--line2", "--card2", "--tx2"].forEach((k) => (col[k] = g.getPropertyValue(k).trim())); };
    const size = () => { W = cv.clientWidth; H = cv.clientHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
    const geo = () => {
      const bh = 22, top = 14, gap = (H - top - 6 - bh * 4) / 3, cx = W * 0.47, mw = W * 0.88;
      return fr.map((f, i) => ({ y: top + i * (bh + gap), h: bh, w: mw * f, cx }));
    };
    const halfAt = (g, y) => {
      for (let i = 0; i < g.length - 1; i++) if (y < g[i + 1].y) { const k = Math.max(0, (y - g[i].y) / (g[i + 1].y - g[i].y)); return (g[i].w + (g[i + 1].w - g[i].w) * k) / 2; }
      return g[g.length - 1].w / 2;
    };
    const rr = (x, y, w, h, r) => { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); };
    function step(now) {
      raf = requestAnimationFrame(step);
      if (!visible) return;
      frame++; if (frame % 90 === 1) css();
      const g = geo(), el = (now - t0) / 1000, ph = Math.floor(el / 5) % 2, leaking = ph === 0;
      if (ph !== phase) {
        phase = ph;
        stEl.className = "leak-state " + (leaking ? "bad" : "good");
        stEl.innerHTML = leaking ? '<i class="dot"></i>Leak detected at checkout' : '<i class="dot"></i>Fix shipped · leak closed';
      }
      if (Math.random() < 0.55) { const hw = g[0].w / 2; ps.push({ x: g[0].cx + (Math.random() * 2 - 1) * hw * 0.9, y: g[0].y - 6, vy: 0.9 + Math.random() * 0.7, vx: 0, st: 0, leak: 0, fade: 0, a: 1, b: leaking ? 0 : 1 }); }
      ctx.clearRect(0, 0, W, H);
      // funnel bars
      g.forEach((b, i) => {
        rr(b.cx - b.w / 2, b.y, b.w, b.h, 6); ctx.fillStyle = col["--card2"]; ctx.fill(); ctx.strokeStyle = col["--line2"]; ctx.lineWidth = 1; ctx.stroke();
        ctx.fillStyle = col["--tx3"]; ctx.font = "500 9px Geist Mono, monospace"; ctx.textBaseline = "middle"; ctx.textAlign = "left";
        ctx.fillText(labels[i], b.cx - b.w / 2 + 8, b.y + b.h / 2 + 0.5);
      });
      // crack / patch on checkout
      const c = g[2], cxr = c.cx + c.w / 2;
      if (leaking) { ctx.fillStyle = col["--pink"]; ctx.shadowColor = col["--pink"]; ctx.shadowBlur = 12; rr(cxr - 3, c.y + 3, 6, c.h - 6, 3); ctx.fill(); ctx.shadowBlur = 0; }
      else { ctx.fillStyle = col["--live"]; rr(cxr - 5, c.y + 2, 10, c.h - 4, 3); ctx.fill(); ctx.fillStyle = "#07070A"; ctx.font = "700 9px Geist, sans-serif"; ctx.textAlign = "center"; ctx.fillText("✓", cxr, c.y + c.h / 2 + 1); }
      // particles
      for (const p of ps) {
        if (p.leak) { p.vy += 0.09; p.x += p.vx; p.y += p.vy; p.a -= 0.006; }
        else if (p.fade) { p.y += p.vy * 0.4; p.a -= 0.03; }
        else {
          p.y += p.vy;
          const hw = halfAt(g, p.y) - 4; if (Math.abs(p.x - g[0].cx) > hw) p.x += (g[0].cx + Math.sign(p.x - g[0].cx) * hw - p.x) * 0.12;
          const nx = p.st + 1;
          if (nx < g.length && p.y >= g[nx].y) {
            p.st = nx;
            if (nx === 2 && leaking && Math.random() < 0.42) { p.leak = 1; out(p.b, 0); p.x = cxr - 2; p.vx = 1.2 + Math.random() * 1.6; p.vy = -0.6 + Math.random(); }
            else if (Math.random() < churn[nx]) { p.fade = 1; out(p.b, 0); }
          }
          if (p.y > g[3].y + g[3].h + 2) { p.done = 1; out(p.b, 1); }
        }
        ctx.globalAlpha = Math.max(0, p.a);
        ctx.fillStyle = p.leak ? col["--pink"] : p.fade ? col["--tx3"] : p.st >= 3 ? col["--live"] : p.st >= 1 ? col["--acc2"] : col["--acc"];
        ctx.beginPath(); ctx.arc(p.x, p.y, p.leak ? 2.2 : 1.9, 0, 6.283); ctx.fill();
      }
      ctx.globalAlpha = 1;
      if (frame % 20 === 0) statEl.innerHTML = `paid · <span class="bad">${Math.round(rate[0] * 100)}% leaking</span> <span class="arr">→</span> <b>${Math.round(rate[1] * 100)}% fixed</b>`;
      ps = ps.filter((p) => !p.done && p.a > 0 && p.y < H + 10 && p.x < W + 10);
    }
    size(); css();
    const ro = new ResizeObserver(size); ro.observe(cv);
    const vo = new IntersectionObserver((e) => { visible = e[0].isIntersecting; }); vo.observe(cv);
    if (reduce) { visible = true; step(performance.now()); cancelAnimationFrame(raf); } else raf = requestAnimationFrame(step);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); vo.disconnect(); };
  }

  function tilt(el) {
    if (reduce || matchMedia("(hover: none)").matches) return;
    el.addEventListener("pointermove", (e) => {
      const b = el.getBoundingClientRect(), x = (e.clientX - b.left) / b.width - 0.5, y = (e.clientY - b.top) / b.height - 0.5;
      el.style.transform = `perspective(700px) rotateX(${(-y * 6).toFixed(2)}deg) rotateY(${(x * 8).toFixed(2)}deg) translateY(-3px)`;
    });
    el.addEventListener("pointerleave", () => { el.style.transform = ""; });
  }

  function hydrateRoadmap() {
    applyFilter();
    $("#filters").addEventListener("click", (e) => {
      const b = e.target.closest(".fchip"); if (!b) return;
      if (b.dataset.fall != null) state.flags.clear();
      else state.flags.has(b.dataset.f) ? state.flags.delete(b.dataset.f) : state.flags.add(b.dataset.f);
      saveFlags(); applyFilter();
    });
    const seg = $("#seg"), ind = $(".ind", seg);
    const place = () => { const on = $("button.on", seg); ind.style.left = on.offsetLeft + "px"; ind.style.width = on.offsetWidth + "px"; };
    place();
    seg.addEventListener("click", (e) => {
      const b = e.target.closest("button"); if (!b || b.dataset.v === state.view) return;
      state.view = b.dataset.v; store.set("nv-view", state.view);
      $$("button", seg).forEach((x) => x.classList.toggle("on", x === b)); place();
      const swap = () => { $("#rmBody").outerHTML = `<div id="rmBody">${new DOMParser().parseFromString(pageRoadmap(), "text/html").querySelector("#rmBody").innerHTML}</div>`; hydrateLite(); applyFilter(); };
      if (document.startViewTransition && !reduce) { const vt = document.startViewTransition(swap); vt.ready.catch(() => {}); vt.finished.catch(() => {}); } else swap();
    });
  }
  function hydrateLite() { $$("#rmBody .rv").forEach((el) => io.observe(el)); }

  function hydratePRD() {
    const links = $$("#toc a[data-toc]");
    if (links.length) {
      const spy = new IntersectionObserver((ents) => ents.forEach((en) => {
        if (en.isIntersecting) links.forEach((l) => l.classList.toggle("on", l.dataset.toc === en.target.id));
      }), { rootMargin: "-30% 0px -60% 0px" });
      links.forEach((l) => { const s = document.getElementById(l.dataset.toc); if (s) spy.observe(s); });
      cleanup.push(() => spy.disconnect());
    }
    const c = byId[current.id];
    $$("[data-lb]").forEach((b) => b.addEventListener("click", () => openLightbox(c.media[+b.dataset.lb])));
  }

  function hydrateFlags() {
    applyFilter();
    const sync = () => {
      $$(".flag").forEach((f) => { const on = state.flags.has(f.dataset.flag); f.classList.toggle("on", on); f.setAttribute("aria-checked", on); });
      $("#flagCode").innerHTML = flagsCode();
      applyFilter(); saveFlags();
    };
    const toggle = (id) => { state.flags.has(id) ? state.flags.delete(id) : state.flags.add(id); sync(); };
    $$(".flag").forEach((f) => {
      f.addEventListener("click", () => toggle(f.dataset.flag));
      f.addEventListener("keydown", (e) => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); toggle(f.dataset.flag); } });
    });
    $("#flagsReset").addEventListener("click", () => { state.flags.clear(); sync(); toast("Flags reset to defaults"); });
    const key = (e) => {
      if (e.target.closest("input,textarea") || e.metaKey || e.ctrlKey || e.altKey) return;
      const n = parseInt(e.key, 10);
      if (n >= 1 && n <= PM.flags.length) toggle(PM.flags[n - 1].id);
    };
    document.addEventListener("keydown", key);
    cleanup.push(() => document.removeEventListener("keydown", key));
  }

  /* =========================================================
     GLOBAL UI
     ========================================================= */
  // spotlight + ambient glow
  let raf = 0, lastEv;
  document.addEventListener("pointermove", (e) => {
    lastEv = e;
    if (raf) return;
    raf = requestAnimationFrame(() => {
      raf = 0;
      const t = lastEv.target.closest && lastEv.target.closest(".tile");
      if (t) { const b = t.getBoundingClientRect(); t.style.setProperty("--mx", lastEv.clientX - b.left + "px"); t.style.setProperty("--my", lastEv.clientY - b.top + "px"); }
      const g = $(".glow"); g.style.setProperty("--gx", lastEv.clientX + "px"); g.style.setProperty("--gy", lastEv.clientY + "px");
    });
  }, { passive: true });

  // scroll: header + progress
  function onScroll() {
    const y = window.scrollY, h = document.documentElement.scrollHeight - innerHeight;
    $(".top").classList.toggle("scrolled", y > 4);
    $("#progress").style.transform = `scaleX(${h > 0 ? Math.min(1, y / h) : 0})`;
  }
  window.addEventListener("scroll", onScroll, { passive: true });

  // copy
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-copy]"); if (!b) return;
    const v = b.dataset.copy;
    (navigator.clipboard ? navigator.clipboard.writeText(v) : Promise.reject()).then(() => toast("Email copied to clipboard")).catch(() => { location.href = "mailto:" + v; });
  });

  // toasts
  function toast(msg) {
    const t = document.createElement("div"); t.className = "toast"; t.innerHTML = `<i>✓</i>${esc(msg)}`;
    $("#toasts").appendChild(t); setTimeout(() => t.remove(), 2700);
  }

  // clock + status
  function clock() {
    const now = new Date();
    const s = now.toLocaleTimeString("en-GB", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", second: "2-digit" });
    const c = $("#clock"); if (c) c.textContent = s.slice(0, 5) + " IST";
    const st = $("#stClock"); if (st) st.textContent = s;
  }
  $("#status").innerHTML = `<span><i class="dot live"></i><b>2 live builds</b> operational</span><span>IST <b id="stClock">--:--:--</b></span><span>build <b>2026.12</b> · ${cases.length} cases</span><span class="r"><kbd>⌘K</kbd> command menu</span><span><kbd>G</kbd><kbd>R</kbd> roadmap</span><span><kbd>T</kbd> theme</span>`;
  clock(); setInterval(clock, 1000);

  // theme with circular reveal
  function setTheme(next, x, y) {
    const apply = () => { document.documentElement.dataset.theme = next; store.set("nv-theme", next); try { localStorage.setItem("nv-theme", next); } catch (e) {} $('meta[name="theme-color"]').content = next === "dark" ? "#07070A" : "#F5F4F0"; };
    if (!document.startViewTransition || reduce) { apply(); return; }
    document.documentElement.classList.add("theme-vt");
    const t = document.startViewTransition(apply);
    const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    t.ready.then(() => {
      document.documentElement.animate({ clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] }, { duration: 650, easing: "cubic-bezier(.22,1,.36,1)", pseudoElement: "::view-transition-new(root)" });
    }).catch(() => {});
    t.finished.finally(() => document.documentElement.classList.remove("theme-vt"));
  }
  const toggleTheme = (x, y) => setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark", x, y);
  $("#themeBtn").addEventListener("click", (e) => { const b = e.currentTarget.getBoundingClientRect(); toggleTheme(b.left + b.width / 2, b.top + b.height / 2); });

  /* ---------------- confetti ---------------- */
  function confetti() {
    if (reduce) { toast("v3.0 is live"); return; }
    const cv = $("#confetti"), ctx = cv.getContext("2d"), dpr = Math.min(2, devicePixelRatio || 1);
    cv.width = innerWidth * dpr; cv.height = innerHeight * dpr; ctx.scale(dpr, dpr);
    const cols = ["#8F80FF", "#2FE3D3", "#B6FF5C", "#FF73B0", "#FFB547", "#ffffff"];
    const ps = Array.from({ length: 160 }, () => ({
      x: innerWidth / 2 + (Math.random() - .5) * 200, y: innerHeight * .35, vx: (Math.random() - .5) * 16, vy: -Math.random() * 15 - 4,
      s: Math.random() * 7 + 4, r: Math.random() * 6, vr: (Math.random() - .5) * .3, c: cols[(Math.random() * cols.length) | 0], life: 0
    }));
    let f = 0;
    const loop = () => {
      ctx.clearRect(0, 0, innerWidth, innerHeight); f++;
      ps.forEach((p) => { p.vy += .38; p.vx *= .985; p.x += p.vx; p.y += p.vy; p.r += p.vr;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = p.c; ctx.globalAlpha = Math.max(0, 1 - f / 150); ctx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); ctx.restore(); });
      if (f < 150) requestAnimationFrame(loop); else ctx.clearRect(0, 0, innerWidth, innerHeight);
    };
    loop(); toast("v3.0 release party 🎉");
  }
  $("#verBadge").addEventListener("click", (e) => { e.preventDefault(); e.stopPropagation(); confetti(); });

  /* ---------------- lightbox ---------------- */
  function openLightbox(m) {
    const lb = $("#lightbox");
    $("#lbStage").innerHTML = m.type === "video" ? `<video src="${m.src}" poster="${m.poster}" controls autoplay playsinline></video>` : `<img src="${m.src}" alt="${esc(m.alt)}">`;
    lb.hidden = false;
  }
  function closeLightbox() { const lb = $("#lightbox"); if (lb.hidden) return; lb.hidden = true; $("#lbStage").innerHTML = ""; }
  $("#lightbox").addEventListener("click", (e) => { if (e.target.closest("[data-close]") || e.target === e.currentTarget) closeLightbox(); });

  /* =========================================================
     COMMAND PALETTE
     ========================================================= */
  const pal = $("#palette"), palIn = $("#palInput"), palList = $("#palList");
  const cmds = [];
  NAV.filter((n) => !n.sec).forEach((n) => cmds.push({ g: "Pages", t: n.t, i: n.i, k: "G " + n.key.toUpperCase(), run: () => (location.hash = "#/" + n.r) }));
  cases.forEach((c) => cmds.push({ g: "Cases", t: c.short + " — " + c.outcome, i: "doc", k: c.code, kw: c.name + " " + c.flags.join(" ") + " " + c.org.name, run: () => (location.hash = "#/prd/" + c.id) }));
  PM.builds.forEach((b) => cmds.push({ g: "Live builds", t: "Open " + b.name, i: "ext", k: b.host, run: () => window.open(b.url, "_blank", "noopener") }));
  PM.flags.forEach((f) => cmds.push({ g: "Skills", t: "Show proof of " + f.name, i: "flag", k: flagCount[f.id] + " cases", run: () => { state.flags = new Set([f.id]); saveFlags(); location.hash = "#/flags"; if (current && current.page === "flags") render(); } }));
  [
    { t: "Copy email address", i: "copy", k: P.email, run: () => navigator.clipboard && navigator.clipboard.writeText(P.email).then(() => toast("Email copied to clipboard")) },
    { t: "Download résumé (PDF)", i: "dl", k: "PDF", run: () => { const a = document.createElement("a"); a.href = resume; a.download = ""; a.click(); } },
    { t: "Open LinkedIn", i: "in", k: P.linkedinShort, run: () => window.open(P.linkedin, "_blank", "noopener") },
    { t: "Email Navya", i: "mail", k: "mailto", run: () => (location.href = PM.plans[0].href) },
    { t: "Toggle light / dark theme", i: "sun", k: "T", run: () => toggleTheme(innerWidth - 60, 30) },
    { t: "Ship it (release party)", i: "spark", k: "🎉", run: confetti }
  ].forEach((c) => cmds.push(Object.assign({ g: "Actions" }, c)));

  function score(q, s) {
    if (!q) return 1;
    s = s.toLowerCase(); q = q.toLowerCase();
    const i = s.indexOf(q); if (i >= 0) return 100 - i;
    let j = 0, sc = 0, last = -1;
    for (let k = 0; k < s.length && j < q.length; k++) if (s[k] === q[j]) { sc += last === k - 1 ? 3 : 1; last = k; j++; }
    return j === q.length ? sc : 0;
  }
  function hl(t, q) {
    if (!q) return esc(t);
    const i = t.toLowerCase().indexOf(q.toLowerCase());
    return i < 0 ? esc(t) : esc(t.slice(0, i)) + "<mark>" + esc(t.slice(i, i + q.length)) + "</mark>" + esc(t.slice(i + q.length));
  }
  let palItems = [], palSel = 0;
  function palRender() {
    const q = palIn.value.trim();
    palItems = cmds.map((c) => ({ c, s: Math.max(score(q, c.t), score(q, c.kw || "") * 0.6) })).filter((x) => x.s > 0);
    if (q) palItems.sort((a, b) => b.s - a.s);
    palSel = Math.min(palSel, Math.max(0, palItems.length - 1));
    if (!palItems.length) { palList.innerHTML = `<div class="pal-none">No results for “${esc(q)}”. Try “pricing”, “routing” or “résumé”.</div>`; return; }
    let g = "", h = "";
    palItems.forEach((x, i) => {
      if (!q && x.c.g !== g) { g = x.c.g; h += `<div class="pal-g">${g}</div>`; }
      h += `<div class="pal-i ${i === palSel ? "on" : ""}" data-i="${i}"><span class="ic">${ic(x.c.i)}</span><span>${hl(x.c.t, q)}</span><small>${esc(x.c.k || "")}</small></div>`;
    });
    palList.innerHTML = h;
    const on = $(".pal-i.on", palList); if (on) on.scrollIntoView({ block: "nearest" });
  }
  function palOpen() { pal.hidden = false; palIn.value = ""; palSel = 0; palRender(); setTimeout(() => palIn.focus(), 10); }
  function palClose() { pal.hidden = true; }
  function palRun(i) { const x = palItems[i]; if (!x) return; palClose(); x.c.run(); }
  palIn.addEventListener("input", () => { palSel = 0; palRender(); });
  palIn.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") { e.preventDefault(); palSel = (palSel + 1) % palItems.length; palRender(); }
    else if (e.key === "ArrowUp") { e.preventDefault(); palSel = (palSel - 1 + palItems.length) % palItems.length; palRender(); }
    else if (e.key === "Enter") { e.preventDefault(); palRun(palSel); }
  });
  palList.addEventListener("click", (e) => { const it = e.target.closest(".pal-i"); if (it) palRun(+it.dataset.i); });
  palList.addEventListener("pointermove", (e) => { const it = e.target.closest(".pal-i"); if (it && +it.dataset.i !== palSel) { palSel = +it.dataset.i; $$(".pal-i", palList).forEach((x) => x.classList.toggle("on", x === it)); } });
  pal.addEventListener("click", (e) => { if (e.target.closest("[data-close]")) palClose(); });
  $("#cmdkBtn").addEventListener("click", palOpen);

  /* ---------------- keyboard ---------------- */
  let gPending = 0;
  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); pal.hidden ? palOpen() : palClose(); return; }
    if (e.key === "Escape") { palClose(); closeLightbox(); return; }
    if (e.target.closest("input, textarea, [contenteditable]") || e.metaKey || e.ctrlKey || e.altKey || !pal.hidden) return;
    const k = e.key.toLowerCase();
    if (k === "/" ) { e.preventDefault(); palOpen(); return; }
    if (gPending && Date.now() - gPending < 1200) {
      gPending = 0;
      const n = NAV.find((x) => x.key === k); if (n) { location.hash = "#/" + n.r; return; }
    }
    if (k === "g") { gPending = Date.now(); return; }
    if (k === "t") toggleTheme(innerWidth - 60, 30);
  });

  /* ---------------- boot ---------------- */
  function boot() {
    const el = $("#boot");
    let seen = false; try { seen = sessionStorage.getItem("nv-boot"); } catch (e) {}
    if (seen || reduce) { el.remove(); return; }
    try { sessionStorage.setItem("nv-boot", 1); } catch (e) {}
    const lines = ["$ navya deploy --prod", `<b>✓</b> loaded ${cases.length} cases`, "<b>✓</b> 2 live builds healthy", "<b>✓</b> shipping v3.0"];
    lines.forEach((l, i) => setTimeout(() => { const d = document.createElement("div"); d.innerHTML = l; $("#bootLines").appendChild(d); }, 120 + i * 230));
    let gone = false;
    const done = () => { if (gone) return; gone = true; el.classList.add("done"); setTimeout(() => el.remove(), 600); window.removeEventListener("keydown", done); };
    setTimeout(done, 1350);
    window.addEventListener("keydown", done); el.addEventListener("click", done);
  }

  boot();
  navigate();
})();
