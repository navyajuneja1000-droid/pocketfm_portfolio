/* =========================================================
   Navya Inc. · annual report · app
   ========================================================= */
(function () {
  "use strict";
  const NJ = window.NJ, INC = window.INC, P = NJ.person;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const byId = Object.fromEntries(NJ.products.map((p) => [p.id, p]));
  const provTip = (p) => (NJ.prov[p] ? NJ.prov[p].tip : "");
  const prov = (p) => (p ? `<span class="prov ${p}" title="${esc(provTip(p))}">${esc(NJ.prov[p] ? NJ.prov[p].label : p)}</span>` : "");
  const arrow = `<svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`;
  const ext = `<svg viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9"/></svg>`;
  const dl = `<svg viewBox="0 0 24 24"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>`;

  /* notes: ordered like the report */
  const NOTE_ORDER = ["h2h", "perfora", "pp-routing", "wowworld", "prolectro", "foundit", "pp-migration", "pp-recon", "pp-golive", "pp-launches", "reconos", "mid", "routeiq"];
  const noteNo = (id) => NOTE_ORDER.indexOf(id) + 1;
  const noteSection = { h2h: "growth", perfora: "growth", "pp-routing": "growth", wowworld: "portfolio", prolectro: "portfolio", foundit: "portfolio",
    "pp-migration": "operations", "pp-recon": "operations", "pp-golive": "operations", "pp-launches": "operations", reconos: "ventures", mid: "ventures", routeiq: "ventures" };
  const noteLink = (id, label) => `<a class="lnk" href="#/note/${id}">${esc(label || "Read note " + noteNo(id))} ${arrow}</a>`;

  /* split headline into animated words; keeps <em> */
  function split(html) {
    let w = 0;
    return html.replace(/(<em>.*?<\/em>)|([^\s<]+)/g, (m) => `<span class="sw"><span style="--w:${w++}">${m}</span></span>`);
  }

  /* ---------------- shell: ticker, nav, sheet ---------------- */
  (function ticker() {
    const items = INC.ticker.map(([k, v, s]) => `<a href="#/"><span class="k">${esc(k)}</span><b>${esc(v)}</b><span class="u">▲</span><span class="s">${esc(s)}</span></a>`).join("");
    $("#tickIn").innerHTML = `<a href="#/"><b>$NAVYA</b><span class="u">▲ FY27</span></a>` + items + `<a href="#/"><b>$NAVYA</b><span class="u">▲ FY27</span></a>` + items;
  })();
  const NAV = INC.sections.map((s) => ({ r: s.r, n: s.n, t: s.short, full: s.name }));
  $("#nav").innerHTML = NAV.map((s) => `<a href="#/${s.r}" data-r="${s.r}"><span class="n">${s.n}</span>${s.t}</a>`).join("");
  $("#sheetIn").innerHTML = `<a href="#/" data-r=""><span class="n">00</span>Cover</a>` + NAV.map((s, i) => `<a href="#/${s.r}" data-r="${s.r}" style="transition-delay:${80 + i * 45}ms"><span class="n">${s.n}</span>${s.full}</a>`).join("") + `<a href="#/ir" data-r="ir" style="transition-delay:${80 + NAV.length * 45}ms"><span class="n">07</span>Investor relations</a>`;
  const sheet = $("#sheet"), menuBtn = $("#menuBtn");
  const setSheet = (on) => { sheet.classList.toggle("on", on); sheet.setAttribute("aria-hidden", !on); menuBtn.setAttribute("aria-expanded", on); document.body.style.overflow = on ? "hidden" : ""; };
  menuBtn.addEventListener("click", () => setSheet(!sheet.classList.contains("on")));
  sheet.addEventListener("click", (e) => { if (e.target.closest("a")) setSheet(false); });

  const foot = () => `
    <footer class="foot"><div class="wrap">
      <div class="foot-g">
        <div><a class="brand" href="#/">Navya <em>Inc.</em></a><div style="margin-top:8px;max-width:420px">Annual report of Navya Juneja · ${esc(P.location)}. Every figure is labelled by where it came from:</div>
          <div class="legend">${Object.keys(NJ.prov).map(prov).join("")}</div></div>
        <div class="foot-l">${NAV.map((s) => `<a href="#/${s.r}">${s.t}</a>`).join("")}<a href="#/ir">Investor relations</a><a href="${P.resume}" download>Résumé</a></div>
      </div>
    </div></footer>`;

  const band = (h = `Let's talk about <em>next quarter.</em>`, p = "A 20-minute intro call is the fastest way to see if there's a fit.") => `
    <section class="band rv">
      <svg class="band-ln" viewBox="0 0 520 220" preserveAspectRatio="none"><path d="M0 200 L60 190 L120 196 L180 160 L240 166 L300 120 L360 126 L420 70 L480 60 L520 20"/></svg>
      <div><h2>${h}</h2><p>${p}</p></div>
      <div class="acts"><a class="btn ink mag" href="${INC.plans.intro}"><span>Schedule an intro call</span>${arrow}</a><a class="btn mag" href="${P.resume}" download><span>Résumé</span>${dl}</a></div>
    </section>`;

  const pageHead = (sec, title, lede, meta) => `
    <header class="ph"><div class="wrap"><div class="ph-g">
      <div class="rv"><div class="eyebrow">Section ${sec.n} · p.${sec.page}</div><h1 class="h-xl">${split(title)}</h1><p class="lede">${lede}</p></div>
      <div class="ph-meta rv" style="--i:2">${meta.map(([a, b]) => `<div><small>${esc(a)}</small><b>${b}</b></div>`).join("")}</div>
    </div><div class="rule rv" style="margin-top:44px"></div></div></header>`;

  /* ================= COVER ================= */
  function pageCover() {
    const hl = INC.highlights.map((h, i) => `
      <a class="rv" style="--i:${i}" href="#/note/${h.note}">
        <span class="seg">${esc(h.seg)}</span>
        <span class="v" data-count="${h.v}" data-dec="${h.dec || 0}" data-pre="${esc(h.pre)}" data-suf="${esc(h.suf)}">${esc(h.pre)}0${esc(h.suf)}</span>
        <span class="l">${esc(h.label)}</span>
        <span class="f">${prov(h.prov)}<span class="ar">Note ${noteNo(h.note)} →</span></span>
      </a>`).join("");
    const toc = INC.sections.map((s, i) => `
      <a class="rv" style="--i:${i}" href="#/${s.r}"><span class="n">${s.n}</span><span class="t">${esc(s.name)}</span><span class="d">${esc(s.line)}</span><span class="fg">${esc(s.fig)}</span><span class="p">p.${s.page}</span></a>`).join("");
    return `
    <section class="cover"><div class="wrap"><div class="cover-g">
      <div class="in-wrap">
        <div class="eyebrow rv">Annual report · FY 2026–27</div>
        <h1 class="h-xl">${split("Built to operate like an <em>owner.</em>")}</h1>
        <p class="lede rv" style="--i:3">Two years in payments at <b>PhonePe</b>, a US product launch at <b>Cogent Infotech</b>, and two ventures and two live products at <b>Masters' Union</b>. Reported the way a company reports: by results, with the evidence attached.</p>
        <div class="sig rv" style="--i:4"><img src="assets/portrait.jpg" alt="Navya Juneja"><div><div class="nm">Navya Juneja</div><small>Founder &amp; CEO, Navya Inc. · Gurgaon</small></div></div>
        <div class="cta-row rv" style="--i:5"><a class="btn ink mag" href="#/letter"><span>Read the letter</span>${arrow}</a><a class="btn mag" href="${P.resume}" download><span>Download résumé</span>${dl}</a></div>
      </div>
      <div class="chart rv" style="--i:2" id="chart">
        <div class="ch-h">
          <div><div class="eyebrow mute">Career trajectory</div><div class="ch-big"><span id="chBig">Jun ’23 → today</span><small id="chSub">▲ 4 organisations · 13 notes</small></div></div>
          <div class="ch-seg" id="chSeg"><i></i><button data-z="all" class="on">ALL</button><button data-z="pp">PHONEPE</button><button data-z="cg">COGENT</button><button data-z="mu">MU</button></div>
        </div>
        <svg class="ch-svg" id="chSvg" viewBox="0 0 600 300" preserveAspectRatio="none"></svg>
        <div class="ch-card" id="chCard"></div>
        <div class="ch-foot"><span>Illustrative trajectory · drag or hover to read the record</span><span id="chDate"></span></div>
      </div>
    </div></div></section>

    <section class="sec" style="padding-top:30px"><div class="wrap">
      <div class="sec-h rv"><h2 class="h-l">Financial <em>highlights</em></h2><p class="sub">Four numbers from the record. Each links to the note behind it.</p></div>
      <div class="hl">${hl}</div>
    </div></section>

    <section class="sec" style="padding-top:20px"><div class="wrap">
      <div class="sec-h rv"><h2 class="h-l">In this <em>report</em></h2><p class="sub">Six sections. Start anywhere: each one stands on its own.</p></div>
      <div class="toc">${toc}</div>
      ${band()}
    </div></section>
    ${foot()}`;
  }

  /* career chart */
  function mkChart() {
    const svg = $("#chSvg"); if (!svg) return () => {};
    const card = $("#chCard"), chart = $("#chart"), dateEl = $("#chDate");
    const months = []; for (let y = 2023, m = 6; y < 2027; ) { months.push(`${y}-${String(m).padStart(2, "0")}`); if (++m > 12) { m = 1; y++; } }
    const jumps = { "2024-07": 16, "2025-08": 20, "2026-07": 14, "2026-10": 12 };
    let v = 100; const vals = months.map((d, i) => { v += 1.6 + Math.sin(i * 1.3) * 1.4 + (jumps[d] || 0); return v; });
    const eraOf = (d) => INC.eras.find((e) => d >= e.from && d <= e.to);
    const lbl = (d) => { const [y, m] = d.split("-"); return ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][+m - 1] + " ’" + y.slice(2); };
    const Z = { all: ["2023-06", "2026-12"], pp: ["2023-06", "2025-06"], cg: ["2025-06", "2026-06"], mu: ["2026-05", "2026-12"] };
    const W = 600, H = 300, T = 46, B = 28;
    let idx = [], X = () => 0, Y = () => 0;
    function draw(z) {
      const [a, b] = Z[z]; idx = months.map((d, i) => i).filter((i) => months[i] >= a && months[i] <= b);
      const vs = idx.map((i) => vals[i]), lo = Math.min(...vs), hi = Math.max(...vs);
      X = (k) => (k / (idx.length - 1)) * W; Y = (val) => H - B - ((val - lo) / (hi - lo || 1)) * (H - T - B);
      const pts = idx.map((i, k) => [X(k), Y(vals[i])]);
      const d = pts.map((p, k) => (k ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1)).join(" ");
      const years = idx.map((i, k) => [months[i], k]).filter(([m]) => m.endsWith("-01") || (z !== "all" && (m.endsWith("-07"))));
      const ms = INC.milestones.filter((m) => !m.zoom || m.zoom === z).map((m) => [m, idx.findIndex((i) => months[i] === m.d)]).filter(([, k]) => k >= 0);
      const eras = INC.eras.map((e) => { const ks = idx.map((i, k) => [months[i], k]).filter(([m]) => m >= e.from && m <= e.to).map(([, k]) => k); return ks.length ? `<g class="era" data-e="${e.from}"><rect x="${X(ks[0])}" y="0" width="${Math.max(2, X(ks[ks.length - 1]) - X(ks[0]))}" height="${H - B}"/></g>` : ""; }).join("");
      svg.innerHTML = `
        <defs><linearGradient id="chg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="var(--acc)" stop-opacity=".22"/><stop offset="1" stop-color="var(--acc)" stop-opacity="0"/></linearGradient></defs>
        ${eras}
        <g class="grid">${[0.25, 0.5, 0.75].map((f) => `<line x1="0" x2="${W}" y1="${T + (H - T - B) * f}" y2="${T + (H - T - B) * f}"/>`).join("")}<line x1="0" x2="${W}" y1="${H - B}" y2="${H - B}"/></g>
        <path class="area" d="${d} L${W} ${H - B} L0 ${H - B}Z" style="opacity:0;transition:opacity 1s .4s"/>
        <path class="ln" d="${d}"/>
        ${ms.map(([m, k], j) => { const x = X(k), y = Y(vals[idx[k]]), up = y - 34 - (j % 2) * 16, anchor = x > W - 120 ? "end" : x < 60 ? "start" : "middle"; return `<g class="ms" style="opacity:0;transition:opacity .5s ${0.6 + j * 0.12}s"><line x1="${x}" x2="${x}" y1="${up + 6}" y2="${y}"/><circle cx="${x}" cy="${y}" r="5"/><text x="${x}" y="${up - 8}" text-anchor="${anchor}">${esc(m.t)}</text><text class="s" x="${x}" y="${up + 3}" text-anchor="${anchor}">${esc(m.s.toUpperCase())}</text></g>`; }).join("")}
        ${years.map(([m, k]) => `<text class="xl" x="${Math.min(W - 20, Math.max(0, X(k)))}" y="${H - 8}">${z === "all" ? m.slice(0, 4) : lbl(m)}</text>`).join("")}
        <line class="hair" x1="0" x2="0" y1="${T - 20}" y2="${H - B}"/><circle class="dot" r="5"/>`;
      const ln = $(".ln", svg), len = ln.getTotalLength();
      if (!reduce) { ln.style.strokeDasharray = len; ln.style.strokeDashoffset = len; ln.getBoundingClientRect(); ln.style.transition = "stroke-dashoffset 1.6s cubic-bezier(.22,1,.36,1)"; ln.style.strokeDashoffset = 0; }
      requestAnimationFrame(() => { $(".area", svg).style.opacity = 1; $$(".ms", svg).forEach((g) => (g.style.opacity = 1)); });
      $("#chBig").textContent = `${lbl(months[idx[0]])} → ${b === "2026-12" ? "today" : lbl(b)}`;
      const sub = { all: "▲ 4 organisations · 13 notes", pp: "▲ ₹15 Cr recovered · 95%+ migrated", cg: "▲ ~$95K bookings · 4.6× sign-ups", mu: "▲ 2 ventures · 2 live builds" }[z];
      $("#chSub").textContent = sub;
    }
    function hover(clientX) {
      const r = svg.getBoundingClientRect(), x = ((clientX - r.left) / r.width) * W;
      const k = Math.max(0, Math.min(idx.length - 1, Math.round((x / W) * (idx.length - 1))));
      const i = idx[k], px = X(k), py = Y(vals[i]);
      svg.classList.add("hov");
      $(".hair", svg).setAttribute("x1", px); $(".hair", svg).setAttribute("x2", px);
      $(".dot", svg).setAttribute("cx", px); $(".dot", svg).setAttribute("cy", py);
      const e = eraOf(months[i]);
      $$(".era", svg).forEach((g) => g.classList.toggle("on", e && g.dataset.e === e.from));
      dateEl.textContent = lbl(months[i]);
      if (e) {
        card.innerHTML = `<div class="o">${esc(e.org)} · ${e.label || lbl(e.from) + " – " + lbl(e.to)}</div><b>${esc(e.role)}</b><ul>${e.lines.map((l) => `<li>${esc(l)}</li>`).join("")}</ul>`;
      } else card.innerHTML = `<div class="o">${lbl(months[i])}</div><b>Between roles</b><ul><li>Moving from PhonePe to Cogent</li></ul>`;
      const cr = chart.getBoundingClientRect(), sx = r.left - cr.left + (px / W) * r.width;
      const cw = card.offsetWidth; let left = sx + 16; if (left + cw > cr.width - 10) left = sx - cw - 16;
      card.style.left = Math.max(10, left) + "px"; card.style.top = (r.top - cr.top + 20) + "px";
      card.classList.add("on");
    }
    const leave = () => { svg.classList.remove("hov"); card.classList.remove("on"); dateEl.textContent = ""; $$(".era", svg).forEach((g) => g.classList.remove("on")); };
    svg.addEventListener("pointermove", (e) => hover(e.clientX));
    svg.addEventListener("pointerdown", (e) => hover(e.clientX));
    svg.addEventListener("pointerleave", leave);
    const seg = $("#chSeg"), pill = $("i", seg);
    const place = (b) => { pill.style.left = b.offsetLeft + "px"; pill.style.width = b.offsetWidth + "px"; };
    $$("button", seg).forEach((b) => b.addEventListener("click", () => { $$("button", seg).forEach((x) => x.classList.toggle("on", x === b)); place(b); leave(); draw(b.dataset.z); }));
    requestAnimationFrame(() => place($("button.on", seg)));
    draw("all");
    return () => {};
  }

  /* ================= LETTER ================= */
  function pageLetter() {
    const s = INC.sections[0];
    return `
    ${pageHead(s, "Letter to <em>shareholders</em>", "Dear reader, a short note on three years, four organisations, and how I like to work.", [["From", "Navya Juneja"], ["Based in", "Gurgaon, India"], ["Experience", "~3 years"], ["Reading time", "2 minutes"]])}
    <div class="wrap"><div class="letter">
      <div class="body rv">
        <p>This report covers three years and four organisations. At <b>PhonePe</b> I worked in payments operations, where the expensive problems were the quiet ones: a rate that didn't match the agreement, card traffic that couldn't be routed merchant by merchant, an onboarding queue where nobody could say where the days went. Fixing them meant reconciling <b>two years of MDR data to recover ₹15 Cr</b> in excess charges, moving <b>95%+ of card traffic</b> onto dedicated MIDs in about five months, and rebuilding onboarding as a 10-stage workflow that cut turnaround by <b>53% for Cards</b>.</p>
        <p>At <b>Cogent Infotech</b> I took a US career-prep product from discovery to launch: 60+ user interviews, a pivot from pay-after-placement to fixed pricing, 20 US states prioritised, four teams aligned on the MVP, and <b>~$95K in gross bookings in the first two months</b>. Monthly sign-ups grew 4.6× once we fixed the funnel.</p>
        <p>At <b>Masters' Union</b> I've been building. Two revenue-generating ventures (<b>₹7.3 L combined</b>), two products I built end to end and put live, and growth and category strategy pitched to the CEOs of Perfora and WOW! Momo. At WOW! Momo our team placed 3rd of 60+.</p>
        <p>What connects all of it is a way of working. Find the number that matters. Price the thing properly. Write down how it will run, with a clock on every step. Then own it until it lands, and report it honestly, including what didn't work.</p>
        <p>I want a seat close to the people who make the calls, on problems that cut across teams. The rest of this report is the evidence.</p>
        <div class="sign rv"><svg viewBox="0 0 200 70"><path d="M6 50 C 18 18, 26 14, 30 48 C 33 30, 44 22, 52 40 C 56 50, 60 30, 66 34 C 72 38, 70 50, 78 44 C 90 30, 96 20, 98 46 C 100 56, 108 34, 116 36 C 126 38, 122 52, 132 46 C 146 36, 150 30, 160 40 C 168 48, 176 34, 194 28"/></svg><div><div class="serif" style="font-size:26px;font-style:italic">Navya Juneja</div><small>Founder &amp; CEO, Navya Inc.</small></div></div>
      </div>
      <aside class="rv" style="--i:2">
        <div class="portrait"><img src="assets/portrait.jpg" alt="Navya Juneja"></div>
        <div class="cap">THE AUTHOR · GURGAON, 2026</div>
        <div class="princ">${NJ.habits.map(([a, b]) => `<div><b>${esc(a)}</b><span>${esc(b)}</span></div>`).join("")}</div>
      </aside>
    </div>
    ${band(`The evidence starts with <em>growth.</em>`, "Next section: funnels, payment success and a revenue model you can move yourself.")}
    </div>${foot()}`;
  }

  /* ================= GROWTH ================= */
  const LEVERS = [
    { k: "RTO & cancellations", from: "RTO 20% · cancel 3.5%", to: "RTO 12% · cancel 2.5%", f: 3.35 / 3, a: [20, 12], fm: (t) => `RTO ${(20 - 8 * t).toFixed(1)}%` },
    { k: "Checkout conversion", from: "CVR 2.0%", to: "CVR 2.4%", f: 4.02 / 3.35, a: [2, 2.4], fm: (t) => `CVR ${(2 + 0.4 * t).toFixed(2)}%` },
    { k: "Basket size", from: "AOV ₹900", to: "AOV ₹1,035", f: 4.63 / 4.02, fm: (t) => `AOV ₹${Math.round(900 + 135 * t).toLocaleString("en-IN")}` },
    { k: "Repeat buying", from: "1-mo retention 4.5%", to: "9%", f: 5.09 / 4.63, fm: (t) => `Retention ${(4.5 + 4.5 * t).toFixed(1)}%` },
    { k: "Qualified acquisition", from: "15 L sessions", to: "17.7 L", f: 6.0 / 5.09, fm: (t) => `${(15 + 2.7 * t).toFixed(1)} L sessions` }
  ];
  function pageGrowth() {
    const s = INC.sections[1];
    return `
    ${pageHead(s, "Growth <em>drivers</em>", "Growth here means moving a number someone pays for: sign-ups, paid conversion, payment success, monthly revenue. Three drivers, each with the note behind it.", [["Drivers", "3"], ["Biggest result", "4.6× sign-ups"], ["Model", "Live, below"], ["Notes", "1 · 2 · 3"]])}
    <div class="wrap">
      <section class="mod">
        <div class="mod-l rv"><div class="k">Driver 01 · H2H at Cogent</div><h2>Fix the funnel before buying traffic.</h2><p>A US career-prep product, launched to two personas. The growth came from the funnel: drop-off cut from 72% to 45%, a free résumé audit as the first step, and a cleaner checkout.</p>${noteLink("h2h", "Note 1 · H2H")}</div>
        <div class="rv" style="--i:1">
          <div class="card" id="funnel">
            <div class="toggle" id="funTog"><i></i><button data-s="b" class="on">Before</button><button data-s="a">After</button></div>
            <div class="fun">
              <div class="fun-r"><span class="fl">Monthly sign-ups</span><span class="tr"><i class="br" data-b="21.7" data-a="100" data-cb="" data-ca="good"></i></span><span class="vv" data-b="65" data-a="300">65</span></div>
              <div class="fun-r"><span class="fl">Funnel drop-off</span><span class="tr"><i class="br" data-b="72" data-a="45" data-cb="bad" data-ca="good"></i></span><span class="vv" data-b="72%" data-a="45%">72%</span></div>
            </div>
            <p class="fun-note">Toggle to compare. Figures are the recorded before and after. ${prov("result")}</p>
          </div>
          <div class="stats" style="margin-top:14px">
            <div><span class="v">~$95K</span><span class="l">gross bookings in 2 months</span>${prov("result")}</div>
            <div><span class="v">~8%</span><span class="l">paid conversion (120 of 1,580)</span>${prov("result")}</div>
            <div><span class="v">60+</span><span class="l">user interviews, 15+ competitor reviews</span>${prov("result")}</div>
            <div><span class="v">20</span><span class="l">US states prioritised</span>${prov("result")}</div>
          </div>
        </div>
      </section>

      <section class="mod">
        <div class="mod-l rv"><div class="k">Driver 02 · Perfora growth plan</div><h2>Model the bridge, then test it.</h2><p>Perfora's website revenue was stuck near ₹3 Cr a month while ad spend nearly doubled. The plan to reach ₹6 Cr came from fixing leaks first. Move the levers: each one runs from today's value to the plan's target.</p>${noteLink("perfora", "Note 2 · Perfora")}</div>
        <div class="card rv" style="--i:1">
          <div class="model">
            <div>
              ${LEVERS.map((l, i) => `<div class="lever"><div class="lever-h"><b>${esc(l.k)}</b><span id="lv${i}">${esc(l.fm(1))}</span></div><input type="range" min="0" max="100" value="100" data-l="${i}" aria-label="${esc(l.k)}: share of planned uplift"></div>`).join("")}
              <div class="presets" id="presets"><button data-p="0">Today</button><button data-p="50">50% of plan</button><button data-p="75">75%</button><button data-p="100" class="on">Full plan</button></div>
            </div>
            <div class="wf">
              <div class="wf-top"><div><div class="eyebrow mute">Monthly website revenue</div><div class="tot"><small>₹</small><span id="wfTot">6.00</span><small> Cr</small></div></div>${prov("modelled")}</div>
              <svg class="wf-svg" id="wfSvg" viewBox="0 0 360 260"></svg>
            </div>
          </div>
          <p class="fun-note">Baseline and lever values come from the case workbook (Sourced); the size of each uplift is the plan's assumption (Modelled). At 50% of every uplift the model gives ~₹4.3 Cr; at 75%, ~₹5.1 Cr, as in the pitch.</p>
        </div>
      </section>

      <section class="mod">
        <div class="mod-l rv"><div class="k">Driver 03 · PhonePe payments</div><h2>Treat payment success as a growth metric.</h2><p>A failed payment is a customer who decided to buy and couldn't. Failures were analysed across five dimensions in SQL; offer-mapping gaps were fixed and validated; acquiring routes were A/B tested on split traffic.</p>${noteLink("pp-routing", "Note 3 · Payment economics")}</div>
        <div class="card rv" style="--i:1">
          <div class="gauge-w">
            <svg class="gauge" id="gauge" viewBox="0 0 260 162"><path class="tr" d="M20 135 A110 110 0 0 1 240 135"/><path class="fl" id="gFl" d="M20 135 A110 110 0 0 1 240 135"/><text id="gTx" x="130" y="118">78%</text><text class="s" x="130" y="142">TRAVEL PAYMENT SUCCESS</text><text class="s" x="20" y="160" text-anchor="middle">70%</text><text class="s" x="240" y="160" text-anchor="middle">90%</text></svg>
            <div>
              <div class="h-m">78% → 82%</div>
              <p class="sub" style="font-size:14.5px;margin-top:6px">Travel payment success after offer-mapping gaps found via SQL were fixed. ${prov("result")}</p>
              <div class="chips"><span>Issuers</span><span>Acquirers</span><span>Networks</span><span>Card types</span><span>Decline codes</span></div>
            </div>
          </div>
          <div class="stats" style="margin-top:20px">
            <div><span class="v">₹8 Cr</span><span class="l">projected annual savings, from modelling merchant MDR differences and expected volumes</span>${prov("modelled")}</div>
            <div><span class="v">A/B</span><span class="l">acquiring routes tested on split traffic: authorisation success vs processing cost</span>${prov("result")}</div>
          </div>
        </div>
      </section>
      ${band(`Next: the <em>product portfolio.</em>`, "A new category priced on a shelf, a win-back brand and a venture sold from stock.")}
    </div>${foot()}`;
  }
  function hydrateGrowth(cleanup) {
    /* funnel toggle */
    const tog = $("#funTog");
    if (tog) {
      const pill = $("i", tog);
      const set = (s) => {
        $$("button", tog).forEach((b) => b.classList.toggle("on", b.dataset.s === s));
        const on = $(`button[data-s="${s}"]`, tog); pill.style.left = on.offsetLeft + "px"; pill.style.width = on.offsetWidth + "px";
        $$("#funnel .br").forEach((b) => { b.style.width = b.dataset[s] + "%"; b.className = "br " + (b.dataset["c" + s] || ""); });
        $$("#funnel .vv").forEach((v) => (v.textContent = v.dataset[s]));
      };
      $$("button", tog).forEach((b) => b.addEventListener("click", () => set(b.dataset.s)));
      requestAnimationFrame(() => set("b"));
      once($("#funnel"), () => setTimeout(() => set("a"), 900));
    }
    /* bridge model */
    const svg = $("#wfSvg");
    if (svg) {
      const W = Math.max(280, Math.round(svg.clientWidth || 360)), H = 260, T = 22, B = 30, max = 6.4; svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
      const Y = (v) => H - B - (v / max) * (H - T - B);
      const names = ["Today", "RTO", "CVR", "AOV", "Repeat", "Traffic", "Plan"];
      const bw = W / names.length * 0.62, gap = W / names.length;
      svg.innerHTML = `<line class="tgt" x1="0" x2="${W}" y1="${Y(6)}" y2="${Y(6)}"/><text x="0" y="${Y(6) - 6}" style="fill:var(--acc)">₹6 Cr target</text>
        ${names.map((n, i) => `<rect id="wb${i}" class="${i === 0 ? "b0" : i === 6 ? "bt" : "bl"}" x="${i * gap + (gap - bw) / 2}" width="${bw}" y="${Y(3)}" height="0" rx="3"/><text x="${i * gap + gap / 2}" y="${H - 10}" text-anchor="middle">${n}</text><text class="v" id="wv${i}" x="${i * gap + gap / 2}" y="${Y(3) - 6}" text-anchor="middle"></text>`).join("")}`;
      const inputs = $$("input[data-l]");
      const run = () => {
        let v = 3; const steps = [[0, 3]];
        inputs.forEach((inp, i) => { const t = inp.value / 100; inp.style.setProperty("--p", inp.value + "%"); $("#lv" + i).textContent = LEVERS[i].fm(t); const nv = v * (1 + (LEVERS[i].f - 1) * t); steps.push([v, nv]); v = nv; });
        steps.push([0, v]);
        steps.forEach(([a, b], i) => {
          const r = $("#wb" + i), lo = Math.min(a, b), hi = Math.max(a, b);
          r.setAttribute("y", Y(hi)); r.setAttribute("height", Math.max(1, Y(lo) - Y(hi)));
          const t = $("#wv" + i); t.setAttribute("y", Y(hi) - 6); t.textContent = i === 0 || i === 6 ? "₹" + b.toFixed(2) : "+" + (b - a).toFixed(2);
        });
        $("#wfTot").textContent = v.toFixed(2);
      };
      inputs.forEach((inp) => inp.addEventListener("input", () => { $$("#presets button").forEach((b) => b.classList.remove("on")); run(); }));
      $$("#presets button").forEach((b) => b.addEventListener("click", () => {
        $$("#presets button").forEach((x) => x.classList.toggle("on", x === b));
        const target = +b.dataset.p, start = inputs.map((i) => +i.value), t0 = performance.now();
        const step = (now) => { const k = Math.min(1, (now - t0) / 600), e = 1 - Math.pow(1 - k, 3); inputs.forEach((inp, i) => (inp.value = start[i] + (target - start[i]) * e)); run(); if (k < 1) requestAnimationFrame(step); };
        requestAnimationFrame(step);
      }));
      inputs.forEach((i) => (i.value = 0)); run();
      once(svg, () => $('#presets button[data-p="100"]').click());
    }
    /* gauge */
    const g = $("#gFl");
    if (g) {
      const len = g.getTotalLength(), frac = (v) => (v - 70) / 20;
      g.style.strokeDasharray = len; g.style.strokeDashoffset = len * (1 - frac(78));
      const tx = $("#gTx");
      once($("#gauge"), () => setTimeout(() => {
        g.style.strokeDashoffset = len * (1 - frac(82));
        const t0 = performance.now(); const st = (n) => { const k = Math.min(1, (n - t0) / 1400); tx.textContent = Math.round(78 + 4 * (1 - Math.pow(1 - k, 3))) + "%"; if (k < 1) requestAnimationFrame(st); }; requestAnimationFrame(st);
      }, 400));
    }
  }

  /* ================= PORTFOLIO ================= */
  function pagePortfolio() {
    const s = INC.sections[2];
    const ax = [5, 10, 15, 20, 25, 30], pos = (v) => ((v - 5) / 25) * 100;
    const packs = [
      { v: 10, n: "Indo-Chinese sachet", c: true, h: 70, w: 44, tip: "<b>Nearest rival · ~₹10 a meal</b>Indo-Chinese recipe sachets: the shelf barely goes past Schezwan." },
      { v: 17.8, n: "", h: 128, w: 70, bg: "#E31B23", label: "WOW!<br>WORLD<br>₹89", tip: "<b>₹89 carton · ₹17.8 a meal</b>11% cheaper per meal than the sachet. ₹61.9 net revenue → ₹15.3 contribution (24.8%)." },
      { v: 20, n: "", h: 84, w: 46, bg: "#F2B705", fg: "#3B1C00", label: "WOW!<br>₹20", tip: "<b>₹20 sachet · ₹20 a meal</b>The cheap way to try; never undercuts the carton." },
      { v: 27.5, n: "Premium mix", c: true, h: 96, w: 50, tip: "<b>Premium rival · ₹27.5 a meal</b>The nearest premium recipe mix, a step above the range." }
    ];
    return `
    ${pageHead(s, "Product portfolio <em>review</em>", "Three categories, three jobs: launch a new one on a crowded shelf, win back buyers who quit, and sell from stock with cash on the line.", [["Categories", "3"], ["Placed", "3rd of 60+"], ["Real sales", "₹6.94 L"], ["Notes", "4 · 5 · 6"]])}
    <div class="wrap">
      <section class="mod">
        <div class="mod-l rv"><div class="k">WOW! World · for WOW! Momo</div><h2>Price per meal, a ladder from impulse to habit.</h2><p>The next category for a packaged-foods brand: global-inspired masalas. I owned pricing, unit economics and SOM. Hover the shelf: the range sits between the cheap sachet and the premium mix.</p>${noteLink("wowworld", "Note 4 · WOW! World")}</div>
        <div class="rv" style="--i:1">
          <div class="card shelf-w" id="shelfCard">
            <div class="eyebrow mute">Price per meal on the shelf · ₹</div>
            <div class="shelf">
              <div class="band-z" style="left:${pos(17.8)}%;width:${pos(20) - pos(17.8)}%"><span>WOW! WORLD · ₹17.8–20</span></div>
              ${packs.map((p, i) => `<div class="pack ${p.c ? "comp" : ""}" tabindex="0" style="left:${pos(p.v)}%;--i:${i}"><div class="tip">${p.tip}</div><div class="bx" style="width:${p.w}px;height:${p.h}px;${p.bg ? `background:${p.bg};` : ""}${p.fg ? `color:${p.fg};` : ""}">${p.label || ""}</div><div class="pr">₹${p.v}</div>${p.n ? `<div class="nm">${esc(p.n)}</div>` : ""}</div>`).join("")}
              <div class="board"></div>
              <div class="axis">${ax.map((a) => `<span style="left:${pos(a)}%">₹${a}</span>`).join("")}</div>
            </div>
            <div class="ue"><span>₹89 carton:</span><b>₹89</b><i>MRP →</i><b>₹61.9</b><i>net revenue →</i><b>₹15.3</b><i>contribution (24.8%)</i> ${prov("modelled")}</div>
          </div>
          <div class="stats" style="margin-top:14px">
            <div><span class="v">3rd</span><span class="l">of 60+ teams, pitched to WOW! Momo's CEO</span>${prov("result")}</div>
            <div><span class="v">₹5.2 Cr</span><span class="l">SOM a year in 3 pilot cities, built up from the pilot</span>${prov("modelled")}</div>
            <div><span class="v">6 SKUs</span><span class="l">from ₹10 to ₹99, including a ₹99 shaker</span>${prov("target")}</div>
          </div>
        </div>
      </section>

      <section class="mod">
        <div class="mod-l rv"><div class="k">Prolectro · clear protein</div><h2>Design for the people who left.</h2><p>A 101-person survey found most people who'd tried protein powder had stopped, and why. So the brand is built around the reason they quit: a clear sachet, not a thick shake. Proposed, never launched, and labelled as such.</p>${noteLink("prolectro", "Note 5 · Prolectro")}</div>
        <div class="card rv" style="--i:1" id="dotsCard">
          <div class="duo">
            <div><div class="dots">${Array.from({ length: 74 }, (_, i) => `<i class="${i < 41 ? "q" : ""}" style="--i:${i}"></i>`).join("")}</div></div>
            <div><div class="h-m">41 of 74</div><p class="sub" style="font-size:14.5px;margin:6px 0 10px">people who had tried protein powder had stopped. ${prov("sourced")}</p>
              <div class="stats"><div><span class="v" style="font-size:32px">47%</span><span class="l">found shakes too thick or filling</span></div><div><span class="v" style="font-size:32px">₹129</span><span class="l">a sachet, vs ₹166–176 for the nearest combined product</span></div></div></div>
          </div>
        </div>
      </section>

      <section class="mod">
        <div class="mod-l rv"><div class="k">Found It · co-founder</div><h2>Sell from stock, with cash on the line.</h2><p>A D2C e-commerce venture across copper bottles, apparel and accessories, run on a weekly P&L. I owned ~₹4 L of B2B sales from outreach to fulfilment, with COD exposure, and fulfilled through Shiprocket.</p>${noteLink("foundit", "Note 6 · Found It")}</div>
        <div class="card rv" style="--i:1" id="splitCard">
          <div class="eyebrow mute">Revenue · Jul – Sep 2026</div>
          <div class="h-m" style="margin-top:8px">₹6,93,559</div>
          <div class="split"><div class="a" data-w="62.6">B2B · ₹4.34 L</div><div class="b" data-w="37.4">B2C · ₹2.60 L</div></div>
          <div class="split-l"><span>Corporate gifting, from cold emails and catalogues</span><span>Stalls</span></div>
          <div class="stats" style="margin-top:18px">
            <div><span class="v">13.1%</span><span class="l">gross margin</span>${prov("result")}</div>
            <div><span class="v">10.1%</span><span class="l">EBT</span>${prov("result")}</div>
            <div><span class="v">~₹800</span><span class="l">average order value</span>${prov("result")}</div>
          </div>
        </div>
      </section>
      ${band(`Next: the <em>operations report.</em>`, "Programmes across teams, banks and partners, each closed on a number.")}
    </div>${foot()}`;
  }
  function hydratePortfolio() {
    once($("#shelfCard"), (el) => el.classList.add("in"));
    once($("#dotsCard"), (el) => el.classList.add("in"));
    once($("#splitCard"), () => $$(".split div").forEach((d) => (d.style.width = d.dataset.w + "%")));
  }

  /* ================= OPERATIONS ================= */
  function pageOperations() {
    const s = INC.sections[3];
    const rows = INC.programmes.map((p, i) => `
      <div class="reg-r rv" style="--i:${i}">
        <div class="nm"><b>${esc(p.name)}</b><small>${esc(p.org.toUpperCase())} · ${esc(p.when)}</small></div>
        <div class="sc">${esc(p.scope)}</div>
        <div class="du"><span>${esc(p.dur)}${p.live ? " · in progress" : ""}</span><i class="${p.live ? "live" : ""}"></i></div>
        <div class="ou"><b>${esc(p.out)}</b><span>${esc(p.outl)}</span></div>
        <span class="st ${p.live ? "live" : ""}" title="${p.live ? "In progress" : "Delivered"}"></span>
        <a class="cov" href="#/note/${p.note}" aria-label="${esc(p.name)}: read the note"></a>
      </div>`).join("");
    return `
    ${pageHead(s, "Operations <em>report</em>", "Programmes that cut across teams, banks and partners: scoped, written down, timed against SLAs, and closed on a measured outcome.", [["Programmes", "6 delivered · 1 live"], ["Partners", "Banks · PSPs · acquirers"], ["Biggest", "95%+ migrated"], ["Notes", "7 · 8 · 9 · 10"]])}
    <div class="wrap">
      <section class="sec" style="padding-top:20px">
        <div class="sec-h rv"><h2 class="h-m">Programme register</h2>${prov("result")}</div>
        <div class="reg"><div class="reg-r reg-h"><span>Programme</span><span>Scope</span><span>Size</span><span>Outcome</span><span></span></div>${rows}</div>
      </section>

      <section class="mod">
        <div class="mod-l rv"><div class="k">Merchant onboarding · PhonePe</div><h2>Same ten stages, less waiting.</h2><p>Onboarding was mapped as a 10-stage Salesforce workflow with SLA tracking, and breach visibility was validated in UAT. Turnaround fell 53% for Cards and 40% for NetBanking.</p>${noteLink("pp-golive", "Note 9 · Onboarding")}</div>
        <div class="card pipe rv" style="--i:1">
          <div class="pipe-h"><div class="toggle" id="pipeTog" style="margin:0"><i></i><button data-s="b" class="on">Before</button><button data-s="a">After · −53%</button></div><span class="prov result" id="pipeStat">TAT 100%</span></div>
          <canvas class="pipe-c" id="pipe" aria-label="Animation of merchants moving through 10 onboarding stages"></canvas>
          <div class="pipe-l">${Array.from({ length: 10 }, (_, i) => `<span>S${i + 1}</span>`).join("")}</div>
          <p class="fun-note">The animation is illustrative. The 53% (Cards) and 40% (NetBanking) cuts are the measured results.</p>
        </div>
      </section>

      <section class="sec" style="padding-top:30px">
        <div class="sec-h rv"><h2 class="h-m">How I run a programme</h2><p class="sub">The same four moves, from a bank integration to a product launch.</p></div>
        <div class="play">${INC.playbook.map(([a, b], i) => `<div class="rv" style="--i:${i}"><span class="n">0${i + 1}</span><b>${esc(a)}</b><p>${esc(b)}</p></div>`).join("")}</div>
        <div class="stats rv" style="margin-top:26px">
          <div><span class="v">4</span><span class="l">teams aligned on the H2H MVP at Cogent</span>${prov("result")}</div>
          <div><span class="v">6</span><span class="l">acquirer workflows prototyped for MID procurement</span>${prov("built")}</div>
          <div><span class="v">30+</span><span class="l">members led in college clubs; analysts mentored and trained at PhonePe</span>${prov("result")}</div>
        </div>
      </section>
      ${band(`Next: <em>new ventures.</em>`, "Two products built end to end and live, and the venture work behind them.")}
    </div>${foot()}`;
  }
  function hydrateOperations(cleanup) {
    $$(".reg-r").forEach((r) => once(r, (el) => el.classList.add("in")));
    const cv = $("#pipe"); if (!cv) return;
    const ctx = cv.getContext("2d"); let W = 0, H = 0, raf = 0, vis = false, mode = "b";
    const dpr = Math.min(2, devicePixelRatio || 1);
    const size = () => { W = cv.clientWidth; H = cv.clientHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
    let ps = [], last = performance.now(), acc = 0;
    const col = () => getComputedStyle(document.documentElement);
    let cs = col();
    function frame(now) {
      raf = requestAnimationFrame(frame); if (!vis) { last = now; return; }
      const dt = Math.min(50, now - last); last = now; acc += dt;
      const speed = mode === "a" ? 1 / 0.47 : 1;
      if (acc > 420) { acc = 0; ps.push({ x: 0, lane: Math.floor(Math.random() * 3), wait: 0 }); }
      ctx.clearRect(0, 0, W, H);
      const ink = cs.getPropertyValue("--ink").trim(), line = cs.getPropertyValue("--line2").trim(), up = cs.getPropertyValue("--up").trim(), acc2 = cs.getPropertyValue("--acc").trim();
      const sx = (i) => (W / 10) * (i + 0.5), cy = H / 2;
      ctx.strokeStyle = line; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(sx(0), cy); ctx.lineTo(sx(9), cy); ctx.stroke();
      for (let i = 0; i < 10; i++) { ctx.fillStyle = cs.getPropertyValue("--paper").trim(); ctx.strokeStyle = ink; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(sx(i), cy, 9, 0, 7); ctx.fill(); ctx.stroke(); }
      for (const p of ps) {
        const stage = Math.floor(p.x);
        if (mode === "b" && (stage === 3 || stage === 6) && p.wait < 1) { p.wait += dt / 1000 * 0.9; }
        else p.x += (dt / 1000) * 0.85 * speed;
        const i0 = Math.min(9, Math.floor(p.x)), f = p.x - i0, x = sx(i0) + (W / 10) * Math.min(1, f) * (i0 < 9 ? 1 : 0);
        const y = cy + (p.lane - 1) * 22;
        ctx.fillStyle = p.x > 9 ? up : (mode === "b" && (stage === 3 || stage === 6) && p.wait < 1 ? acc2 : ink);
        ctx.beginPath(); ctx.arc(x, y, 4, 0, 7); ctx.fill();
      }
      ps = ps.filter((p) => p.x < 9.6);
    }
    size(); const ro = new ResizeObserver(size); ro.observe(cv);
    const io = new IntersectionObserver((e) => (vis = e[0].isIntersecting)); io.observe(cv);
    raf = requestAnimationFrame(frame);
    const tog = $("#pipeTog"), pill = $("i", tog);
    const set = (s) => { mode = s; ps = []; $$("button", tog).forEach((b) => b.classList.toggle("on", b.dataset.s === s)); const on = $(`button[data-s="${s}"]`, tog); pill.style.left = on.offsetLeft + "px"; pill.style.width = on.offsetWidth + "px"; $("#pipeStat").textContent = s === "a" ? "TAT −53% · CARDS" : "TAT 100% · BEFORE"; };
    $$("button", tog).forEach((b) => b.addEventListener("click", () => set(b.dataset.s)));
    requestAnimationFrame(() => set("b"));
    const th = () => (cs = col()); window.addEventListener("inc-theme", th);
    cleanup.push(() => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); window.removeEventListener("inc-theme", th); });
  }

  /* ================= VENTURES ================= */
  function pageVentures() {
    const s = INC.sections[4];
    const r = byId.reconos, m = byId.mid, q = byId.routeiq;
    return `
    ${pageHead(s, "New <em>ventures</em>", "Things I built end to end and put live, and the venture work around them. Honest about stage: what's live, what's a prototype, what's a pitch.", [["Live products", "2"], ["Ventures", "₹7.3 L combined"], ["Startup Weekend", "Won, 20+ teams"], ["Notes", "11 · 12 · 13"]])}
    <div class="wrap">
      <section class="vent">
        <div class="vent-m rv" data-lb="video" data-src="${r.media[0].src}"><video src="${r.media[0].src}" poster="${r.media[0].poster}" muted loop playsinline autoplay preload="metadata"></video><span class="live"><i></i>LIVE MVP · RECONOS.IN</span></div>
        <div class="rv" style="--i:1"><div class="eyebrow">Note 11 · Founder &amp; product lead · Oct 2026 –</div><h3>ReconOS</h3><p>${esc(r.summary.problem)} ReconOS traces every order from sale to bank, across courier and gateway, and writes the claim email. ${esc(r.summary.landed)}</p>
          <div class="kv"><div><b>15+</b><span>leakage checks</span></div><div><b>6 + 9</b><span>gateways + couriers</span></div><div><b>57</b><span>engine tests</span></div></div>
          <div class="acts"><a class="btn ink mag" href="https://www.reconos.in" target="_blank" rel="noopener"><span>Open reconos.in</span>${ext}</a><a class="btn mag" href="#/note/reconos"><span>Read note 11</span>${arrow}</a></div></div>
      </section>
      <section class="vent flip">
        <div class="vent-m rv" data-lb="img" data-src="${m.media[0].src}"><img src="${m.media[0].src}" alt="${esc(m.media[0].alt)}" loading="lazy"><span class="live"><i></i>LIVE PROTOTYPE</span></div>
        <div class="rv" style="--i:1"><div class="eyebrow">Note 12 · Founder &amp; product lead · Sep 2026 –</div><h3>MID Procurement Automation</h3><p>${esc(m.summary.problem)} ${esc(m.summary.landed)}</p>
          <div class="kv"><div><b>99%</b><span>automation, synthetic test</span></div><div><b>100%</b><span>precision</span></div><div><b>626</b><span>bank emails · 1,250 records</span></div></div>
          <div class="acts"><a class="btn ink mag" href="${m.links[0].u}" target="_blank" rel="noopener"><span>Open the prototype</span>${ext}</a><a class="btn mag" href="#/note/mid"><span>Read note 12</span>${arrow}</a></div></div>
      </section>
      <section class="vent">
        <div class="card rv" style="aspect-ratio:auto">
          <div class="eyebrow mute">RouteIQ · success criteria</div>
          <div class="mx">${q.metrics.map((x) => `<div><b>${esc(x.v)}</b><span>${esc(x.l)}</span><div>${prov(x.p)}</div></div>`).join("")}</div>
        </div>
        <div class="rv" style="--i:1"><div class="eyebrow">Note 13 · PRD &amp; prototype</div><h3>RouteIQ</h3><p>${esc(q.summary.problem)} ${esc(q.summary.landed)}</p>
          <div class="acts"><a class="btn mag" href="${q.links[0].u}" target="_blank" rel="noopener"><span>Open the prototype</span>${ext}</a><a class="btn mag" href="#/note/routeiq"><span>Read note 13</span>${arrow}</a></div></div>
      </section>
      <section class="sec" style="padding-top:20px">
        <div class="stats rv">
          <div><span class="v">₹7.3 L</span><span class="l">combined, from 2 revenue-generating ventures co-launched at Masters' Union</span>${prov("result")}</div>
          <div><span class="v">₹6.94 L</span><span class="l">Found It sales in 3 months (Note 6)</span>${prov("result")}</div>
          <div><span class="v">1st</span><span class="l">Masters' Union Startup Weekend, a D2C pet-care venture against 20+ teams</span>${prov("result")}</div>
        </div>
      </section>
      ${band(`Last section: <em>outlook.</em>`, "What's next, what I'm still learning, and where I learned the rest.")}
    </div>${foot()}`;
  }

  /* ================= OUTLOOK ================= */
  function pageOutlook() {
    const s = INC.sections[5];
    const edu = NJ.orders.filter((o) => o.type === "edu");
    return `
    ${pageHead(s, "Outlook &amp; <em>risk factors</em>", "Forward-looking statements, stated plainly. And the risks, because an annual report that lists none isn't worth reading.", [["Guidance", "An operator seat"], ["Availability", "Immediate"], ["Based in", "Gurgaon · open to relocate"], ["Contact", "Investor relations"]])}
    <div class="wrap">
      <section class="mod">
        <div class="mod-l rv"><div class="k">Guidance · FY27</div><h2>Close to the decisions, accountable for the number.</h2></div>
        <div class="rv" style="--i:1">
          <p class="lede" style="max-width:none">I'm looking for a role where the job is to find the number that matters, set up the plan to move it, run it across teams, and own the outcome. The common thread in everything here: I'm most useful where the problem is commercial, the data is messy, and several teams have to move together.</p>
          <div class="stats" style="margin-top:22px">
            <div><span class="v">~3 yrs</span><span class="l">full-time: PhonePe and Cogent Infotech</span></div>
            <div><span class="v">13</span><span class="l">notes in this report, each with its evidence</span></div>
            <div><span class="v">Now</span><span class="l">available, immediate joiner</span></div>
          </div>
        </div>
      </section>
      <section class="sec" style="padding-top:20px">
        <div class="sec-h rv"><h2 class="h-m">Risk factors</h2><p class="sub">Each with its mitigation.</p></div>
        <div class="risks">${INC.risks.map(([k, a, b], i) => `<div class="risk rv" style="--i:${i}"><span class="k">${esc(k)}</span><b>${esc(a)}</b><p>${esc(b)}</p></div>`).join("")}</div>
      </section>
      <section class="sec" style="padding-top:10px">
        <div class="sec-h rv"><h2 class="h-m">Corporate information</h2></div>
        <div class="cov-g">
          <div class="rv"><h4>Education</h4>${edu.map((o) => `<div class="li"><img src="${o.logo}" alt=""><div><b>${esc(o.org)}</b><small>${esc(o.title)} · ${esc(o.when)}</small></div></div>`).join("")}</div>
          <div class="rv" style="--i:1"><h4>Certifications</h4>${NJ.certs.map(([a, b]) => `<div class="li"><div><b>${esc(a)}</b><small>${esc(b)}</small></div></div>`).join("")}
            <h4 style="margin-top:24px">Employment</h4>${NJ.orders.filter((o) => o.type === "work").map((o) => `<div class="li"><img src="${o.logo}" alt=""><div><b>${esc(o.org)}</b><small>${esc(o.title)} · ${esc(o.when)}</small></div></div>`).join("")}</div>
          <div class="rv" style="--i:2"><h4>Leadership &amp; awards</h4>${NJ.offclock.map(([a, b]) => `<div class="li"><span class="big">${esc(a)}</span><small>${esc(b)}</small></div>`).join("")}</div>
        </div>
      </section>
      ${band()}
    </div>${foot()}`;
  }

  /* ================= IR / CONTACT ================= */
  function pageIR() {
    return `
    <header class="ph"><div class="wrap"><div class="ph-g">
      <div class="rv"><div class="eyebrow">Investor relations</div><h1 class="h-xl">${split("Let's talk about <em>next quarter.</em>")}</h1><p class="lede">The quickest route is an email or a 20-minute call. I reply within a day.</p></div>
      <div class="ph-meta rv" style="--i:2"><div><small>Based in</small><b>Gurgaon, India</b></div><div><small>Availability</small><b>Immediate joiner</b></div></div>
    </div><div class="rule rv" style="margin-top:44px"></div></div></header>
    <div class="wrap"><div class="ir">
      <div class="ir-list rv">
        <button data-copy="${esc(P.email)}"><span><small>Email · click to copy</small><b>${esc(P.email)}</b></span><svg viewBox="0 0 24 24"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/></svg></button>
        <a href="${P.phoneHref}"><span><small>Phone</small><b>${esc(P.phone)}</b></span>${arrow.replace("<svg", '<svg style="width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.6"')}</a>
        <a href="${P.linkedin}" target="_blank" rel="noopener"><span><small>LinkedIn</small><b>${esc(P.linkedinShort)}</b></span>${ext.replace("<svg", '<svg style="width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.6"')}</a>
        <a href="${P.resume}" download><span><small>Résumé · PDF</small><b>Navya_Juneja_Resume.pdf</b></span>${dl.replace("<svg", '<svg style="width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.6"')}</a>
      </div>
      <div class="rv" style="--i:1">
        <div class="card" style="padding:30px">
          <div class="eyebrow">Fastest path</div>
          <div class="h-m" style="margin:12px 0 10px">A 20-minute intro call.</div>
          <p class="sub" style="font-size:15px">Tell me the problem your team is trying to move. I'll bring the relevant notes from this report.</p>
          <div class="acts"><a class="btn ink mag" href="${INC.plans.intro}"><span>Schedule an intro call</span>${arrow}</a><a class="btn mag" href="${INC.plans.role}"><span>Share a role</span>${arrow}</a></div>
        </div>
        <div class="princ">${NJ.habits.slice(0, 2).map(([a, b]) => `<div><b>${esc(a)}</b><span>${esc(b)}</span></div>`).join("")}</div>
      </div>
    </div></div>${foot()}`;
  }

  /* ================= NOTE (case) ================= */
  function pageNote(id) {
    const p = byId[id]; if (!p) return pageNotFound();
    const n = noteNo(id), sec = INC.sections.find((s) => s.r === noteSection[id]);
    const prev = NOTE_ORDER[(n - 2 + NOTE_ORDER.length) % NOTE_ORDER.length], next = NOTE_ORDER[n % NOTE_ORDER.length];
    const seller = NJ.sellers[p.seller];
    const facts = [["Organisation", seller ? seller.name : ""], ["When", p.date || "—"], ...p.details].slice(0, 6);
    const secs = [];
    const toc = [["sum", "Summary"]];
    if (p.metrics && p.metrics.length) toc.push(["mx", "Key figures"]);
    if (p.media && p.media.length) toc.push(["art", "Artifacts"]);
    (p.sections || []).forEach((s, i) => { toc.push(["s" + i, s.h]); });
    const body = (p.sections || []).map((s, i) => `
      <section class="n-sec rv" id="s${i}"><h3>${esc(s.h)}</h3>
        ${s.p ? `<p>${esc(s.p)}</p>` : ""}
        ${s.list ? `<ul class="bul">${s.list.map((l) => `<li>${esc(l)}</li>`).join("")}</ul>` : ""}
        ${s.steps ? `<div class="steps">${s.steps.map(([a, b]) => `<div><span><b>${esc(a)}</b><p>${esc(b)}</p></span></div>`).join("")}</div>` : ""}
        ${s.compare ? `<div class="cmp">${s.compare.map(([a, b]) => `<div><b>${esc(a)}</b><p>${esc(b)}</p></div>`).join("")}</div>` : ""}
        ${s.tiers ? `<div class="tiers">${s.tiers.map(([a, b, c]) => `<div><small>${esc(a)}</small><b>${esc(b)}</b><span>${esc(c)}</span></div>`).join("")}</div>` : ""}
      </section>`).join("");
    const links = [...(p.links || []).map((l) => `<a class="btn mag" href="${l.u}" target="_blank" rel="noopener"><span>${esc(l.t)}</span>${ext}</a>`), p.deck ? `<a class="btn mag" href="${p.deck.u}" target="_blank" rel="noopener"><span>${esc(p.deck.t)} · ${p.deck.pages} pp</span>${dl}</a>` : ""].join("");
    return `
    <header class="note-h"><div class="wrap">
      <div class="eyebrow rv"><a href="#/${sec.r}">Section ${sec.n} · ${esc(sec.name)}</a> <span style="color:var(--ink3)">/ Note ${n}</span></div>
      <h1 class="h-xl">${split(esc(p.name))}</h1>
      <p class="hook rv" style="--i:2">${esc(p.hook)}</p>
    </div></header>
    <div class="wrap"><div class="note-g">
      <div>
        <div class="facts rv">${facts.map(([a, b]) => `<div><small>${esc(a)}</small><b>${esc(b)}</b></div>`).join("")}</div>
        <div class="tldr" id="sum">${[["Problem", p.summary.problem], ["What I did", p.summary.did], ["Outcome", p.summary.landed]].map(([a, b], i) => `<div class="rv" style="--i:${i}"><small>${a}</small><p>${esc(b)}</p></div>`).join("")}</div>
        ${p.metrics && p.metrics.length ? `<section class="n-sec rv" id="mx"><h3>Key figures</h3><div class="mx">${p.metrics.map((x) => `<div><b>${esc(x.v)}</b><span>${esc(x.l)}</span><div style="margin-top:6px">${prov(x.p)}</div></div>`).join("")}</div></section>` : ""}
        ${p.media && p.media.length ? `<section class="n-sec rv" id="art"><h3>Artifacts</h3><div class="gal">${p.media.map((m) => m.type === "video" ? `<button data-lb="video" data-src="${m.src}" aria-label="${esc(m.alt)}"><video src="${m.src}" poster="${m.poster}" muted loop playsinline preload="metadata"></video></button>` : `<button data-lb="img" data-src="${m.src}" aria-label="${esc(m.alt)}"><img src="${m.src}" alt="${esc(m.alt)}" loading="lazy"></button>`).join("")}</div></section>` : ""}
        ${body}
        ${links ? `<div class="acts rv" style="margin-top:28px">${links}</div>` : ""}
        <div class="pager"><a href="#/note/${prev}"><small>← Note ${noteNo(prev)}</small><b>${esc(byId[prev].short)}</b></a><a href="#/note/${next}"><small>Note ${noteNo(next)} →</small><b>${esc(byId[next].short)}</b></a></div>
      </div>
      <aside class="side"><div class="toc2">${toc.map(([a, b]) => `<a href="#/note/${id}" data-go="${a}">${esc(b)}</a>`).join("")}</div>
        <div class="card" style="padding:18px"><div class="eyebrow mute" style="margin-bottom:10px">Every figure is labelled</div><div style="display:grid;gap:8px">${Object.keys(NJ.prov).map((k) => `<div style="display:flex;justify-content:space-between;gap:8px;font-size:12.5px;color:var(--ink2)">${prov(k)}<span>${esc(provTip(k))}</span></div>`).join("")}</div></div>
      </aside>
    </div></div>${foot()}`;
  }

  function pageNotFound() {
    return `<header class="ph"><div class="wrap"><div class="eyebrow">Page not found</div><h1 class="h-xl">${split("This page was <em>restated.</em>")}</h1><p class="lede">It doesn't exist in this report. <a href="#/" style="border-bottom:1px solid">Back to the cover →</a></p></div></header>${foot()}`;
  }

  /* ---------------- helpers: reveal, count, once ---------------- */
  let io = null;
  function once(el, fn) {
    if (!el) return;
    if (reduce) { fn(el); return; }
    const o = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { o.disconnect(); fn(el); } }), { threshold: 0.3 });
    o.observe(el);
  }
  function count(el) {
    const to = +el.dataset.count, dec = +el.dataset.dec || 0, pre = el.dataset.pre || "", suf = el.dataset.suf || "";
    if (reduce) { el.textContent = pre + to.toFixed(dec) + suf; return; }
    const t0 = performance.now(), d = 1500;
    const st = (n) => { const k = Math.min(1, (n - t0) / d), e = k === 1 ? 1 : 1 - Math.pow(2, -10 * k); el.textContent = pre + (to * e).toFixed(dec) + suf; if (k < 1) requestAnimationFrame(st); };
    requestAnimationFrame(st);
  }
  function hydrate(r, cleanup) {
    if (io) io.disconnect();
    io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    $$(".rv, .sw", $("#view")).forEach((el) => io.observe(el));
    $$("h1.h-xl", $("#view")).forEach((h) => setTimeout(() => $$(".sw", h).forEach((s) => s.classList.add("in")), 60));
    $$("[data-count]").forEach((el) => once(el, count));
    $$(".sign").forEach((el) => once(el, (x) => x.classList.add("in")));
    if (r.page === "cover") cleanup.push(mkChart());
    if (r.page === "growth") hydrateGrowth(cleanup);
    if (r.page === "portfolio") hydratePortfolio();
    if (r.page === "operations") hydrateOperations(cleanup);
    if (r.page === "note") {
      $$(".toc2 a").forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); const t = document.getElementById(a.dataset.go); if (t) t.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" }); }));
      const secs = $$(".toc2 a").map((a) => [a, document.getElementById(a.dataset.go)]).filter(([, s]) => s);
      const spy = () => { let cur = secs[0]; secs.forEach((x) => { if (x[1].getBoundingClientRect().top < 200) cur = x; }); secs.forEach((x) => x[0].classList.toggle("on", x === cur)); };
      window.addEventListener("scroll", spy, { passive: true }); spy(); cleanup.push(() => window.removeEventListener("scroll", spy));
    }
    $$(".mag").forEach(magnet);
  }
  function magnet(el) {
    if (reduce || matchMedia("(hover: none)").matches) return;
    el.addEventListener("pointermove", (e) => { const b = el.getBoundingClientRect(); el.style.transform = `translate(${(e.clientX - b.left - b.width / 2) * 0.18}px,${(e.clientY - b.top - b.height / 2) * 0.28}px)`; });
    el.addEventListener("pointerleave", () => (el.style.transform = ""));
  }

  /* ---------------- router ---------------- */
  const PAGES = { "": ["cover", pageCover, "Cover"], letter: ["letter", pageLetter], growth: ["growth", pageGrowth], portfolio: ["portfolio", pagePortfolio], operations: ["operations", pageOperations], ventures: ["ventures", pageVentures], outlook: ["outlook", pageOutlook], ir: ["ir", pageIR, "Investor relations"] };
  function route() {
    const h = location.hash.replace(/^#\/?/, "");
    const [a, b] = h.split("/");
    if (a === "note") return { page: "note", r: "note", id: b, html: () => pageNote(b), title: byId[b] ? `Note ${noteNo(b)} · ${byId[b].short}` : "Not found", sec: noteSection[b] };
    const p = PAGES[a];
    if (!p) return { page: "404", r: a, html: pageNotFound, title: "Not found" };
    const sec = INC.sections.find((s) => s.r === a);
    return { page: p[0], r: a, html: p[1], title: p[2] || (sec ? sec.name : ""), sec: a };
  }
  let cleanup = [], first = true;
  function render() {
    cleanup.forEach((f) => { try { f(); } catch (e) {} }); cleanup = [];
    const r = route();
    $("#view").innerHTML = r.html();
    document.title = r.page === "cover" ? "Navya Inc. · Annual Report" : `${r.title} · Navya Inc.`;
    $$("#nav a, #sheetIn a").forEach((a) => a.classList.toggle("on", a.dataset.r === (r.sec != null ? r.sec : r.r)));
    window.scrollTo({ top: 0, behavior: "instant" });
    hydrate(r, cleanup);
  }
  function navigate() {
    if (first || reduce || !document.startViewTransition) { first = false; render(); return; }
    const t = document.startViewTransition(render); t.ready.catch(() => {}); t.finished.catch(() => {});
  }
  window.addEventListener("hashchange", () => { setSheet(false); navigate(); });

  /* ---------------- global UI ---------------- */
  const bar = $("#read");
  window.addEventListener("scroll", () => { const m = document.documentElement.scrollHeight - innerHeight; bar.style.transform = `scaleX(${m > 0 ? scrollY / m : 0})`; }, { passive: true });

  function toast(t) { const d = document.createElement("div"); d.className = "toast"; d.textContent = t; $("#toasts").appendChild(d); setTimeout(() => d.remove(), 2200); }
  document.addEventListener("click", (e) => {
    const c = e.target.closest("[data-copy]");
    if (c) { navigator.clipboard && navigator.clipboard.writeText(c.dataset.copy).then(() => toast("Email copied"), () => toast(c.dataset.copy)); return; }
    const l = e.target.closest("[data-lb]");
    if (l) {
      const src = l.dataset.src; $("#lbIn").innerHTML = l.dataset.lb === "video" ? `<video src="${src}" controls autoplay playsinline></video>` : `<img src="${src}" alt="">`;
      $("#lb").classList.add("on"); $("#lb").setAttribute("aria-hidden", "false");
    }
  });
  const lbClose = () => { $("#lb").classList.remove("on"); $("#lb").setAttribute("aria-hidden", "true"); setTimeout(() => ($("#lbIn").innerHTML = ""), 300); };
  $("#lbX").addEventListener("click", lbClose); $("#lb").addEventListener("click", (e) => { if (e.target.id === "lb") lbClose(); });

  /* theme with circular reveal */
  function setTheme(t, x, y) {
    const apply = () => { document.documentElement.dataset.theme = t; try { localStorage.setItem("inc-theme", t); } catch (e) {} $('meta[name="theme-color"]').setAttribute("content", t === "dark" ? "#11100E" : "#F4F1EA"); window.dispatchEvent(new Event("inc-theme")); };
    if (!document.startViewTransition || reduce) { apply(); return; }
    document.documentElement.classList.add("theme-vt");
    const vt = document.startViewTransition(apply), r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    vt.ready.then(() => document.documentElement.animate({ clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] }, { duration: 700, easing: "cubic-bezier(.22,1,.36,1)", pseudoElement: "::view-transition-new(root)" })).catch(() => {});
    vt.finished.finally(() => document.documentElement.classList.remove("theme-vt")).catch(() => {});
  }
  const toggleTheme = (x, y) => setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark", x, y);
  $("#theme").addEventListener("click", (e) => { const b = e.currentTarget.getBoundingClientRect(); toggleTheme(b.left + b.width / 2, b.top + b.height / 2); });

  /* cursor */
  const cur = $("#cursor");
  if (!reduce && matchMedia("(hover: hover)").matches) {
    let cx = 0, cy = 0, tx = 0, ty = 0;
    window.addEventListener("pointermove", (e) => { tx = e.clientX; ty = e.clientY; cur.classList.add("on"); cur.classList.toggle("big", !!e.target.closest("a,button,input,.pack,[data-lb]")); }, { passive: true });
    document.addEventListener("pointerleave", () => cur.classList.remove("on"));
    (function loop() { cx += (tx - cx) * 0.22; cy += (ty - cy) * 0.22; cur.style.transform = `translate(${cx}px,${cy}px) translate(-50%,-50%)`; requestAnimationFrame(loop); })();
  }

  /* command palette */
  const items = [
    ...[["", "Cover", "00"], ...INC.sections.map((s) => [s.r, s.name, s.n]), ["ir", "Investor relations", "07"]].map(([r, t, n]) => ({ g: "Sections", t, k: "§" + n, go: () => (location.hash = "#/" + r) })),
    ...NOTE_ORDER.map((id) => ({ g: "Notes", t: `${byId[id].name}`, k: "Note " + noteNo(id), s: [byId[id].hook, byId[id].price && byId[id].price.v].join(" "), go: () => (location.hash = "#/note/" + id) })),
    { g: "Actions", t: "Download résumé", k: "PDF", go: () => { const a = document.createElement("a"); a.href = P.resume; a.download = ""; a.click(); } },
    { g: "Actions", t: "Copy email", k: P.email, go: () => navigator.clipboard && navigator.clipboard.writeText(P.email).then(() => toast("Email copied")) },
    { g: "Actions", t: "Switch theme (after hours)", k: "T", go: () => toggleTheme(innerWidth - 80, 60) },
    { g: "Actions", t: "Schedule an intro call", k: "Email", go: () => (location.href = INC.plans.intro) }
  ];
  const pal = $("#pal"), q = $("#palQ"), list = $("#palList"); let sel = 0, shown = [];
  const hi = (t, s) => { if (!s) return esc(t); const i = t.toLowerCase().indexOf(s.toLowerCase()); return i < 0 ? esc(t) : esc(t.slice(0, i)) + "<mark>" + esc(t.slice(i, i + s.length)) + "</mark>" + esc(t.slice(i + s.length)); };
  function palRender() {
    const s = q.value.trim().toLowerCase();
    shown = items.filter((it) => !s || (it.t + " " + (it.s || "") + " " + it.k).toLowerCase().includes(s));
    sel = Math.min(sel, Math.max(0, shown.length - 1));
    let g = "";
    list.innerHTML = shown.map((it, i) => { const head = it.g !== g ? `<div class="g">${(g = it.g)}</div>` : ""; return head + `<a href="#" data-i="${i}" class="${i === sel ? "on" : ""}"><span>${hi(it.t, q.value.trim())}</span><small>${esc(it.k)}</small></a>`; }).join("") || `<div class="g">No results</div>`;
  }
  const palOpen = () => { pal.classList.add("on"); pal.setAttribute("aria-hidden", "false"); q.value = ""; sel = 0; palRender(); setTimeout(() => q.focus(), 30); };
  const palClose = () => { pal.classList.remove("on"); pal.setAttribute("aria-hidden", "true"); };
  $("#cmdk").addEventListener("click", palOpen);
  q.addEventListener("input", () => { sel = 0; palRender(); });
  list.addEventListener("click", (e) => { const a = e.target.closest("a"); if (!a) return; e.preventDefault(); palClose(); shown[+a.dataset.i].go(); });
  pal.addEventListener("click", (e) => { if (e.target === pal) palClose(); });
  q.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") { e.preventDefault(); sel = Math.min(shown.length - 1, sel + 1); palRender(); $("a.on", list) && $("a.on", list).scrollIntoView({ block: "nearest" }); }
    if (e.key === "ArrowUp") { e.preventDefault(); sel = Math.max(0, sel - 1); palRender(); $("a.on", list) && $("a.on", list).scrollIntoView({ block: "nearest" }); }
    if (e.key === "Enter" && shown[sel]) { e.preventDefault(); palClose(); shown[sel].go(); }
  });
  window.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); pal.classList.contains("on") ? palClose() : palOpen(); return; }
    if (e.key === "Escape") { palClose(); lbClose(); setSheet(false); return; }
    if (/input|textarea/i.test(document.activeElement.tagName)) return;
    if (e.key === "/") { e.preventDefault(); palOpen(); }
    if (e.key === "t") toggleTheme(innerWidth - 80, 60);
  });

  /* opening bell */
  (function open() {
    const el = $("#open"); let seen = false;
    try { seen = sessionStorage.getItem("inc-open"); sessionStorage.setItem("inc-open", 1); } catch (e) {}
    if (seen || reduce) { el.remove(); return; }
    const now = new Date(), ist = new Date(now.getTime() + (now.getTimezoneOffset() + 330) * 60000);
    $("#openTime").textContent = String(ist.getHours()).padStart(2, "0") + ":" + String(ist.getMinutes()).padStart(2, "0");
    let gone = false; const done = () => { if (gone) return; gone = true; el.classList.add("done"); setTimeout(() => el.remove(), 900); };
    setTimeout(done, 1500); el.addEventListener("click", done); window.addEventListener("keydown", done, { once: true });
  })();

  navigate();
})();
