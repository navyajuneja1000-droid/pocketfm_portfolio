/* Signal · Navya Juneja
   01 particle numbers  →  02 constellation map  →  record · trajectory · contact
   Case pages open over the sky at #/case/<id>. No build step. */
(() => {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const touch = matchMedia("(hover: none)").matches;
  const P = NJ.person;
  const byId = Object.fromEntries(NJ.products.map((p) => [p.id, p]));
  const CASES = SIG.cases.filter((c) => byId[c.id]);
  const caseById = Object.fromEntries(CASES.map((c) => [c.id, c]));
  const skillById = Object.fromEntries(SIG.skills.map((s) => [s.id, s]));
  const caseNo = (id) => CASES.findIndex((c) => c.id === id) + 1;
  const prov = (p) => (p && NJ.prov[p] ? `<span class="prov ${p}" title="${esc(NJ.prov[p].tip)}">${esc(NJ.prov[p].label)}</span>` : "");
  const ico = {
    arrow: '<svg viewBox="0 0 24 24"><path d="M5 12h14m0 0-6-6m6 6-6 6"/></svg>',
    back: '<svg viewBox="0 0 24 24"><path d="M19 12H5m0 0 6-6m-6 6 6 6"/></svg>',
    ext: '<svg viewBox="0 0 24 24"><path d="M7 17 17 7m0 0H8m9 0v9"/></svg>',
    dl: '<svg viewBox="0 0 24 24"><path d="M12 4v12m0 0-5-5m5 5 5-5M5 20h14"/></svg>',
    copy: '<svg viewBox="0 0 24 24"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/></svg>',
    phone: '<svg viewBox="0 0 24 24"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>',
    cal: '<svg viewBox="0 0 24 24"><rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4m6-4v4"/></svg>'
  };
  const mail = (subj) => `mailto:${P.email}?subject=${encodeURIComponent(subj)}`;
  let toastT;
  function toast(t) { const el = $("#toast"); el.textContent = t; el.classList.add("on"); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove("on"), 2200); }
  async function copy(t, msg) { try { await navigator.clipboard.writeText(t); toast(msg || "Copied"); } catch (e) { toast(t); } }

  /* ================= static content ================= */
  const legendHTML = Object.keys(NJ.prov).map(prov).join("");
  $("#legend").innerHTML = legendHTML; $("#legend2").innerHTML = legendHTML;

  // signal captions + rail
  $("#caps").innerHTML = SIG.stages.map((s, i) => i === 0
    ? `<div class="cap" data-i="0"><div class="k">${esc(s.k)}</div><h1>${esc(s.t)}</h1><p>${esc(s.b)}</p></div>`
    : `<div class="cap" data-i="${i}"><div class="k">${String(i).padStart(2, "0")} / 04 · ${esc(s.org)}</div><h2>${esc(s.t)}</h2><p>${esc(s.b)}</p><a class="go" href="#/case/${s.c}" data-case="${s.c}">Open the case ${ico.arrow.replace("<svg", '<svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8"')}</a></div>`).join("");
  $("#caps").insertAdjacentHTML("beforeend", `<div class="cap end" data-i="${SIG.stages.length}"><div class="k">Up next · 02</div><h2>Every number is a star on the map.</h2><p>Pick a skill and follow the lines to the work and the result behind it.</p></div>`);
  $("#rail").innerHTML = SIG.stages.map((s, i) => `<li data-i="${i}">${i === 0 ? "Hello" : esc(s.text)}</li>`).join("");
  $("#srNums").textContent = SIG.stages.slice(1).map((s) => `${s.text}: ${s.t}`).join(" · ");

  // chips
  $("#chips").innerHTML = SIG.skills.map((s) => `<button class="chip" role="tab" data-skill="${s.id}">${esc(s.t)}</button>`).join("");

  // record
  $("#rec").innerHTML = CASES.map((c, i) => {
    const p = byId[c.id];
    return `<button class="rr rv" style="--i:${i % 6}" data-case="${c.id}" data-sk="${c.sk.join(" ")}">
      <span class="i">${String(i + 1).padStart(2, "0")}</span>
      <span class="t"><b>${esc(p.short)}</b><small>${esc(p.kind)}</small></span>
      <span class="o">${esc(c.org)}<small>${esc(c.y)}</small></span>
      <span class="m"><b>${esc(c.v)}</b><small>${esc(c.u)}</small></span>
      <span class="pv">${prov(c.p)}</span></button>`;
  }).join("");

  // trajectory
  $("#orbit").innerHTML = SIG.path.map((s, i) => `<div class="stop glass rv ${s.now ? "now" : ""}" style="--i:${i}">
      <div class="w">${esc(s.when)}${s.now ? " · now" : ""}</div>
      <div class="org"><img src="${s.logo}" alt="">${esc(s.org)}</div>
      <div class="tt">${esc(s.t)}</div>
      <div class="hh">${s.h.map(([a, b]) => `<div><b>${esc(a)}</b><span>${esc(b)}</span></div>`).join("")}</div></div>`).join("");
  const edu = NJ.orders.filter((o) => o.type === "edu");
  $("#facts3").innerHTML = `
    <div class="rv"><h4>Education</h4>${edu.map((o) => `<div class="li"><img src="${o.logo}" alt=""><b>${esc(o.org)}</b><span>${esc(o.title)} · ${esc(o.when)}</span></div>`).join("")}</div>
    <div class="rv" style="--i:1"><h4>Certifications</h4>${NJ.certs.map(([a, b]) => `<div class="li"><b style="grid-column:1/-1">${esc(a)}</b><span style="grid-column:1/-1">${esc(b)}</span></div>`).join("")}</div>
    <div class="rv" style="--i:2"><h4>Leadership &amp; awards</h4>${NJ.offclock.map(([a, b]) => `<div class="li"><span class="n">${esc(a)}</span><span style="color:var(--ink2)">${esc(b)}</span></div>`).join("")}</div>`;

  // contact
  $("#ch").innerHTML = `
    <button class="chn glass rv" data-copy="${esc(P.email)}"><span><small>Email · click to copy</small><b>${esc(P.email)}</b></span>${ico.copy}</button>
    <a class="chn glass rv" style="--i:1" href="${P.phoneHref}"><span><small>Phone</small><b>${esc(P.phone)}</b></span>${ico.phone}</a>
    <a class="chn glass rv" style="--i:2" href="${P.linkedin}" target="_blank" rel="noopener"><span><small>LinkedIn</small><b>${esc(P.linkedinShort)}</b></span>${ico.ext}</a>
    <a class="chn glass rv" style="--i:3" href="${P.resume}" target="_blank" rel="noopener"><span><small>Résumé · PDF</small><b>Navya_Juneja_Resume.pdf</b></span>${ico.dl}</a>
    <a class="chn glass call rv" style="--i:4" href="${mail("Intro call with Navya Juneja")}"><span><small>Fastest path</small><b>Schedule a 20-minute intro call</b></span>${ico.cal}</a>`;

  /* ================= 01 · particle sky ================= */
  const Sky = (() => {
    const cv = $("#sky"), ctx = cv.getContext("2d");
    const sig = $("#signal");
    const STG = SIG.stages.length; // text stages; index STG = stars
    let W = 0, H = 0, D = 1, N = 0, T = [], S, DL, SW, PH, DP, GR = [[], [], []], ready = false;
    let sCur = 0, mx = -9999, my = -9999, lastW = 0, lastH = 0;
    let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const COL = ["#e9f0ff", "#7cf2c9", "#b9a4ff"];

    function textTarget(str, i) {
      const o = document.createElement("canvas"); o.width = W; o.height = H;
      const c = o.getContext("2d", { willReadFrequently: true });
      const mob = W < 700;
      const lines = i === 0 && mob ? str.split(" ") : [str];
      let fs = Math.min(H * (i === 0 ? (mob ? 0.2 : 0.27) : 0.36), 420);
      c.font = `400 ${fs}px "Instrument Serif"`;
      const maxW = W * (mob ? 0.82 : i === 0 ? 0.84 : 0.72);
      const wm = Math.max(...lines.map((l) => c.measureText(l).width));
      if (wm > maxW) fs *= maxW / wm;
      c.font = `400 ${fs}px "Instrument Serif"`;
      c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = "#fff";
      const cy = H * (mob ? 0.38 : 0.45), lh = fs * 0.92;
      lines.forEach((l, k) => c.fillText(l, W / 2, cy + (k - (lines.length - 1) / 2) * lh));
      const d = c.getImageData(0, 0, W, H).data;
      let cnt = 0;
      for (let y = 0; y < H; y += 2) for (let x = 0; x < W; x += 2) if (d[(y * W + x) * 4 + 3] > 128) cnt++;
      const step = Math.max(2.2, Math.sqrt((cnt * 4) / (N * 0.9)));
      const pts = [];
      for (let y = step / 2; y < H; y += step) for (let x = step / 2; x < W; x += step) if (d[((y | 0) * W + (x | 0)) * 4 + 3] > 128) pts.push(x, y);
      const n = pts.length / 2, idx = [...Array(n).keys()];
      for (let j = n - 1; j > 0; j--) { const r = (rnd() * (j + 1)) | 0; [idx[j], idx[r]] = [idx[r], idx[j]]; }
      const tx = new Float32Array(N), ty = new Float32Array(N), ta = new Float32Array(N);
      for (let j = 0; j < N; j++) {
        if (j < n) { const q = idx[j]; tx[j] = pts[q * 2] + (rnd() - 0.5) * step * 0.25; ty[j] = pts[q * 2 + 1] + (rnd() - 0.5) * step * 0.25; ta[j] = 0.72 + rnd() * 0.28; }
        else { tx[j] = rnd() * W; ty[j] = rnd() * H; ta[j] = 0.05 + rnd() * 0.12; }
      }
      return { x: tx, y: ty, a: ta };
    }
    function starTarget() {
      const tx = new Float32Array(N), ty = new Float32Array(N), ta = new Float32Array(N);
      for (let j = 0; j < N; j++) { tx[j] = rnd() * W; ty[j] = rnd() * H; ta[j] = 0.12 + Math.pow(rnd(), 2) * 0.75; }
      return { x: tx, y: ty, a: ta };
    }
    function build() {
      W = innerWidth; H = innerHeight; lastW = W; lastH = H;
      D = Math.min(devicePixelRatio || 1, 2);
      cv.width = W * D; cv.height = H * D;
      N = W < 700 ? 1700 : W < 1100 ? 2500 : 3300;
      seed = 11;
      S = new Float32Array(N); DL = new Float32Array(N); SW = new Float32Array(N); PH = new Float32Array(N); DP = new Float32Array(N);
      GR = [[], [], []];
      for (let i = 0; i < N; i++) {
        S[i] = (W < 700 ? 1.4 : 1.7) + rnd() * 1.2; DL[i] = rnd(); SW[i] = rnd() * 6.283; PH[i] = rnd() * 6.283; DP[i] = 0.02 + rnd() * 0.12;
        const r = rnd(); GR[r < 0.82 ? 0 : r < 0.93 ? 1 : 2].push(i);
      }
      T = SIG.stages.map((s, i) => textTarget(s.text, i));
      T.push(starTarget());
      ready = true;
    }
    let rT;
    addEventListener("resize", () => {
      clearTimeout(rT);
      rT = setTimeout(() => { if (innerWidth !== lastW || Math.abs(innerHeight - lastH) > 140) build(); }, 180);
    });
    addEventListener("pointermove", (e) => { if (e.pointerType === "mouse") { mx = e.clientX; my = e.clientY; } }, { passive: true });
    document.addEventListener("pointerleave", () => { mx = my = -9999; });

    const caps = $$("#caps .cap"), rail = $$("#rail li"), tag = $("#sTag"), cue = $("#cue");
    let lastCi = -1;
    function ui(s) {
      const ci = s > STG - 0.45 ? STG : clamp(Math.floor(s + 0.42), 0, STG - 1);
      if (ci === lastCi) return; lastCi = ci;
      caps.forEach((c, i) => c.classList.toggle("on", i === ci));
      rail.forEach((c, i) => c.classList.toggle("on", i === ci));
      const st = SIG.stages[ci];
      if (st && st.p) { tag.innerHTML = `● ${esc(NJ.prov[st.p].label)} · ${esc(st.org)}`; tag.classList.remove("off"); } else tag.classList.add("off");
    }
    function progress() {
      const r = sig.getBoundingClientRect(), span = r.height - innerHeight;
      return { s: clamp(-r.top / span, 0, 1) * STG, after: Math.max(0, -r.bottom) };
    }
    function frame(t) {
      requestAnimationFrame(frame);
      if (!ready) return;
      const { s, after } = progress();
      sCur += reduce ? s - sCur : (s - sCur) * 0.085;
      if (Math.abs(s - sCur) < 0.0005) sCur = s;
      ui(sCur);
      cue.classList.toggle("off", sCur > 0.25);
      let k = Math.floor(sCur), f = sCur - k;
      if (k >= STG) { k = STG - 1; f = 1; }
      const A = T[k], B = T[k + 1], toStars = k + 1 === STG;
      const amp = reduce ? 0 : W < 700 ? 40 : 70, R = 90, RR = R * R;
      ctx.setTransform(D, 0, 0, D, 0, 0);
      ctx.clearRect(0, 0, W, H);
      for (let g = 0; g < 3; g++) {
        ctx.fillStyle = COL[g];
        const L = GR[g];
        for (let q = 0; q < L.length; q++) {
          const i = L[q];
          let l = (f - 0.26 - DL[i] * 0.2) / 0.42; l = l < 0 ? 0 : l > 1 ? 1 : l;
          const e = reduce ? (l > 0.5 ? 1 : 0) : l < 0.5 ? 4 * l * l * l : 1 - Math.pow(-2 * l + 2, 3) / 2;
          let by = B.y[i];
          if (toStars && after > 0) by = (((by - after * DP[i]) % H) + H) % H;
          let x = A.x[i] + (B.x[i] - A.x[i]) * e, y = A.y[i] + (by - A.y[i]) * e;
          if (!reduce) {
            const sw = Math.sin(Math.PI * e) * amp;
            x += Math.cos(SW[i]) * sw + Math.sin(t * 0.0007 + PH[i]) * 0.7;
            y += Math.sin(SW[i]) * sw + Math.cos(t * 0.0006 + PH[i] * 1.3) * 0.7;
            const dx = x - mx, dy = y - my, d2 = dx * dx + dy * dy;
            if (d2 < RR) { const d = Math.sqrt(d2) || 1, pu = (1 - d / R) * 28; x += (dx / d) * pu; y += (dy / d) * pu; }
          }
          let a = A.a[i] + (B.a[i] - A.a[i]) * e;
          if (!reduce) a *= 0.8 + 0.2 * Math.sin(t * 0.002 + PH[i] * 3);
          ctx.globalAlpha = a;
          ctx.fillRect(x, y, S[i], S[i]);
        }
      }
      ctx.globalAlpha = 1;
    }
    const go = () => { build(); requestAnimationFrame(frame); };
    const fontP = document.fonts && document.fonts.load ? document.fonts.load('400 120px "Instrument Serif"') : Promise.resolve();
    Promise.race([fontP, new Promise((r) => setTimeout(r, 2500))]).then(go, go);
    return {
      toStage(i) {
        const r = sig.getBoundingClientRect(), span = r.height - innerHeight, top = scrollY + r.top + (i + 0.05) / STG * span;
        scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
      }
    };
  })();
  $$("#rail li").forEach((li) => li.addEventListener("click", () => Sky.toStage(+li.dataset.i)));

  /* ================= 02 · constellation ================= */
  const MapC = (() => {
    const svg = $("#sky2"), NS = "http://www.w3.org/2000/svg";
    const el = (n, a = {}, p) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; };
    const SK = SIG.skills, CS = CASES;
    const TILT = 0.64;
    let w = 0, h = 0, cx = 0, cy = 0, R = 0, th = 0.4, vel = 0, inView = false, lastT = 0;
    let sel = { t: "skill", id: SK[0].id }, hov = null, tour = !reduce, tourI = 0, tourAt = 0, dragging = false, dragFrom = null, moved = false;

    const defs = el("defs", {}, svg);
    const f = el("filter", { id: "fBlur", x: "-50%", y: "-50%", width: "200%", height: "200%" }, defs); el("feGaussianBlur", { stdDeviation: 3 }, f);
    const cp = el("clipPath", { id: "cpMe" }, defs); el("circle", { cx: 0, cy: 0, r: 25 }, cp);
    const gR = el("g", {}, svg), gE = el("g", {}, svg), gN = el("g", {}, svg);
    const rings = [0.34, 0.68, 1].map(() => el("ellipse", { class: "ring" }, gR));
    const edges = [];
    CS.forEach((c) => {
      c.sk.forEach((s) => {
        const glow = el("path", { class: "e glow" }, gE), line = el("path", { class: "e" }, gE);
        edges.push({ a: "s:" + s, b: "c:" + c.id, line, glow, kind: "sc" });
      });
      const glow = el("path", { class: "e glow" }, gE), line = el("path", { class: "e" }, gE);
      edges.push({ a: "c:" + c.id, b: "r:" + c.id, line, glow, kind: "cr" });
    });
    const nodes = {};
    const mkNode = (key, cls, label, rC, rH) => {
      const g = el("g", { class: "n " + cls, tabindex: "0", role: "button", "aria-label": label }, gN);
      el("circle", { class: "h", r: rH }, g); el("circle", { class: "c", r: rC }, g);
      const tx = el("text", { "text-anchor": "middle", y: cls === "rs" ? -12 : -11 }, g); tx.textContent = label;
      nodes[key] = { g, x: 0, y: 0, d: 0 };
      return g;
    };
    SK.forEach((s) => mkNode("s:" + s.id, "sk", s.s, 5, 15));
    CS.forEach((c) => { mkNode("c:" + c.id, "pj", c.n || byId[c.id].short, 4, 12); mkNode("r:" + c.id, "rs", c.v, 4, 12); });
    const core = el("g", { class: "core" }, gN);
    el("circle", { class: "halo", r: 28 }, core); el("circle", { r: 28 }, core);
    el("image", { href: "assets/portrait.jpg", x: -25, y: -25, width: 50, height: 50, "clip-path": "url(#cpMe)", preserveAspectRatio: "xMidYMin slice" }, core);

    function size() {
      const b = svg.getBoundingClientRect(); w = b.width; h = b.height;
      svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
      cx = w / 2; cy = h / 2;
      const mob = w < 520;
      R = Math.min(w / 2 - (mob ? 22 : 40), (h / 2 - (mob ? 26 : 40)) / TILT);
      [0.34, 0.68, 1].forEach((k, i) => { rings[i].setAttribute("cx", cx); rings[i].setAttribute("cy", cy); rings[i].setAttribute("rx", R * k); rings[i].setAttribute("ry", R * k * TILT); });
    }
    function place() {
      const put = (key, r, a) => {
        const n = nodes[key], d = Math.sin(a);
        n.x = cx + Math.cos(a) * r; n.y = cy + d * r * TILT; n.d = d;
        const sc = 0.78 + 0.32 * (d + 1) / 2;
        n.g.setAttribute("transform", `translate(${n.x.toFixed(1)},${n.y.toFixed(1)}) scale(${sc.toFixed(3)})`);
        n.g.setAttribute("opacity", (0.5 + 0.5 * (d + 1) / 2).toFixed(2));
      };
      SK.forEach((s, i) => put("s:" + s.id, R * 0.34, (i / SK.length) * 6.283 - th * 0.6 + 0.3));
      CS.forEach((c, j) => { const a = (j / CS.length) * 6.283 + th; put("c:" + c.id, R * 0.68, a); put("r:" + c.id, R, a); });
      edges.forEach((e) => {
        const A = nodes[e.a], B = nodes[e.b];
        let d;
        if (e.kind === "sc") { const mx = (A.x + B.x) / 2, my = (A.y + B.y) / 2; d = `M${A.x.toFixed(1)} ${A.y.toFixed(1)}Q${(mx * 0.78 + cx * 0.22).toFixed(1)} ${(my * 0.78 + cy * 0.22).toFixed(1)} ${B.x.toFixed(1)} ${B.y.toFixed(1)}`; }
        else d = `M${A.x.toFixed(1)} ${A.y.toFixed(1)}L${B.x.toFixed(1)} ${B.y.toFixed(1)}`;
        e.line.setAttribute("d", d); if (e.glow.classList.contains("on")) e.glow.setAttribute("d", d);
      });
      core.setAttribute("transform", `translate(${cx},${cy}) scale(${w < 520 ? 0.72 : 1})`);
    }

    /* highlight + card */
    let lastKey = "", lastCardKey = "";
    function activeSet(a) {
      const on = new Set();
      if (!a) return on;
      if (a.t === "skill") { on.add("s:" + a.id); CS.forEach((c) => { if (c.sk.includes(a.id)) { on.add("c:" + c.id); on.add("r:" + c.id); } }); }
      else { const c = caseById[a.id]; on.add("c:" + a.id); on.add("r:" + a.id); c.sk.forEach((s) => on.add("s:" + s)); }
      return on;
    }
    function apply() {
      const a = hov || sel, key = (a ? a.t + a.id : "") + "|" + (sel ? sel.t + sel.id : "");
      if (key === lastKey) return; lastKey = key;
      const on = activeSet(a);
      svg.classList.toggle("lit", !!a);
      Object.entries(nodes).forEach(([k, n]) => n.g.classList.toggle("on", on.has(k)));
      edges.forEach((e) => {
        const lit = on.has(e.a) && on.has(e.b) && (a.t === "case" ? (e.b === "c:" + a.id || e.a === "c:" + a.id) : (e.a === "s:" + a.id || e.kind === "cr"));
        e.line.classList.toggle("on", lit); e.glow.classList.toggle("on", lit && !touch);
        e.line.style.stroke = lit ? (e.kind === "cr" ? "var(--mint)" : "var(--lav)") : "";
        if (lit) e.glow.setAttribute("d", e.line.getAttribute("d"));
        if (lit) e.glow.style.stroke = e.kind === "cr" ? "var(--mint)" : "var(--lav)";
      });
      $$("#chips .chip").forEach((c) => c.classList.toggle("on", a && a.t === "skill" && c.dataset.skill === a.id));
      $$("#rec .rr").forEach((r) => r.classList.toggle("dim", !!(sel && sel.t === "skill") && !r.dataset.sk.split(" ").includes(sel.id)));
      card(a);
    }
    function card(a) {
      const key = a ? a.t + a.id : "none";
      if (key === lastCardKey) return; lastCardKey = key;
      const box = $("#card");
      if (a.t === "skill") {
        const s = skillById[a.id], list = CS.filter((c) => c.sk.includes(a.id));
        box.innerHTML = `<div class="card-in"><div class="k">Skill · ${list.length} cases</div><h3>${esc(s.t)}</h3><p class="d">${esc(s.d)}</p>
          <div class="rows">${list.map((c) => `<button class="row" data-case="${c.id}"><b>${esc(byId[c.id].short)}</b><small>${esc(c.org)} · ${esc(c.y)}</small><span class="v">${esc(c.v)}${prov(c.p)}</span></button>`).join("")}</div></div>`;
      } else {
        const c = caseById[a.id], p = byId[a.id];
        box.innerHTML = `<div class="card-in"><div class="k">${esc(c.org)} · ${esc(c.y)}</div><h3>${esc(p.short)}</h3>
          <div class="big">${esc(c.v)}</div><div class="u">${esc(c.u)} &nbsp;${prov(c.p)}</div>
          <p class="d">${esc(p.hook)}</p>
          <div class="tags">${c.sk.map((s) => `<span>${esc(skillById[s].t)}</span>`).join("")}</div>
          <a class="cta" href="#/case/${c.id}" data-case="${c.id}">Open the case ${ico.arrow}</a></div>`;
      }
    }
    function stopTour() {
      if (!tour) return; tour = false;
      $("#hint").classList.add("off"); $("#hintT").textContent = touch ? "Tap a case twice to open it" : "Click any case to open it";
    }
    function select(a) { sel = a; apply(); }

    // interactions
    $$("#chips .chip").forEach((c) => {
      c.addEventListener("click", () => { stopTour(); select({ t: "skill", id: c.dataset.skill }); });
      c.addEventListener("mouseenter", () => { if (!touch) { stopTour(); hov = { t: "skill", id: c.dataset.skill }; apply(); } });
      c.addEventListener("mouseleave", () => { hov = null; apply(); });
    });
    Object.entries(nodes).forEach(([k, n]) => {
      const [t, id] = k.split(":"), a = t === "s" ? { t: "skill", id } : { t: "case", id };
      n.g.addEventListener("mouseenter", () => { if (touch || dragging) return; stopTour(); hov = a; apply(); });
      n.g.addEventListener("mouseleave", () => { hov = null; apply(); });
      const act = (ev) => {
        if (moved) return;
        stopTour();
        if (a.t === "case" && ((hov && hov.id === id && !touch) || (sel.t === "case" && sel.id === id))) { openCase(id, ev); return; }
        hov = null; select(a);
      };
      n.g.addEventListener("click", act);
      n.g.addEventListener("keydown", (ev) => { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); a.t === "case" ? openCase(id) : (stopTour(), select(a)); } });
    });
    svg.addEventListener("pointerdown", (e) => { dragFrom = { x: e.clientX, th }; moved = false; });
    addEventListener("pointermove", (e) => {
      if (!dragFrom) return;
      const dx = e.clientX - dragFrom.x;
      if (!moved && Math.abs(dx) > 5) { moved = true; dragging = true; svg.classList.add("drag"); stopTour(); }
      if (dragging) { const nt = dragFrom.th + dx * 0.006; vel = (nt - th) * 0.6; th = nt; }
    }, { passive: true });
    addEventListener("pointerup", () => { dragFrom = null; if (dragging) { dragging = false; svg.classList.remove("drag"); setTimeout(() => (moved = false), 0); } });

    new IntersectionObserver((es) => es.forEach((e) => (inView = e.isIntersecting)), { threshold: 0.15 }).observe(svg);
    addEventListener("resize", () => { size(); place(); });

    function loop(t) {
      requestAnimationFrame(loop);
      const dt = Math.min(50, t - (lastT || t)); lastT = t;
      if (!inView) return;
      if (!dragging) { th += vel; vel *= 0.94; if (!reduce && !hov) th += dt * 0.00006; }
      place();
      if (tour && t - tourAt > 3600) { tourAt = t; tourI = (tourI + 1) % SK.length; sel = { t: "skill", id: SK[tourI].id }; apply(); }
    }
    size(); place(); apply();
    requestAnimationFrame((t) => { tourAt = t; loop(t); });
    return { select: (a) => { stopTour(); select(a); } };
  })();

  /* ================= case overlay ================= */
  const caseEl = $("#case"), caseSc = $("#caseSc");
  let px = innerWidth / 2, py = innerHeight / 2;
  addEventListener("pointerdown", (e) => { px = e.clientX; py = e.clientY; }, { passive: true, capture: true });
  function openCase(id, ev) {
    if (ev && ev.clientX) { px = ev.clientX; py = ev.clientY; }
    if (location.hash === "#/case/" + id) route(); else location.hash = "#/case/" + id;
  }
  let hideT, prevFocus = null;
  function showCase(id) {
    const p = byId[id], c = caseById[id];
    if (!p || !c) return hideCase();
    clearTimeout(hideT);
    const n = caseNo(id), prev = CASES[(n - 2 + CASES.length) % CASES.length].id, next = CASES[n % CASES.length].id;
    const seller = NJ.sellers[p.seller];
    const facts = [["Organisation", seller ? seller.name : c.org], ["When", p.date || c.y], ...(p.details || [])].slice(0, 6);
    const secs = (p.sections || []).map((s) => `<section class="c-sec"><h3>${esc(s.h)}</h3>
        ${s.p ? `<p>${esc(s.p)}</p>` : ""}
        ${s.list ? `<ul class="bul">${s.list.map((l) => `<li>${esc(l)}</li>`).join("")}</ul>` : ""}
        ${s.steps ? `<div class="steps">${s.steps.map(([a, b]) => `<div><span><b>${esc(a)}</b><p>${esc(b)}</p></span></div>`).join("")}</div>` : ""}
        ${s.compare ? `<div class="cmp">${s.compare.map(([a, b]) => `<div><b>${esc(a)}</b><p>${esc(b)}</p></div>`).join("")}</div>` : ""}
        ${s.tiers ? `<div class="tiers">${s.tiers.map(([a, b, d]) => `<div><small>${esc(a)}</small><b>${esc(b)}</b><span>${esc(d)}</span></div>`).join("")}</div>` : ""}
      </section>`).join("");
    const links = [...(p.links || []).map((l) => `<a class="ghost" href="${l.u}" target="_blank" rel="noopener">${esc(l.t)} ${ico.ext}</a>`),
      p.deck ? `<a class="ghost" href="${p.deck.u}" target="_blank" rel="noopener">${esc(p.deck.t)} · ${p.deck.pages} pp ${ico.dl}</a>` : ""].join("");
    caseSc.innerHTML = `
      <div class="c-top"><button class="c-x" id="cX">${ico.back.replace("<svg", '<svg width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8"')} BACK TO THE MAP <kbd>ESC</kbd></button>
        <div class="c-nav"><a href="#/case/${prev}" aria-label="Previous case">${ico.back}</a><a href="#/case/${next}" aria-label="Next case">${ico.arrow}</a></div></div>
      <div class="c-in">
        <header class="c-h"><div class="eyebrow"><b>Case ${String(n).padStart(2, "0")} / ${CASES.length}</b>${esc(c.org)} · ${esc(p.kind)}</div>
          <h1>${esc(p.name)}</h1><p class="hook">${esc(p.hook)}</p></header>
        <div class="c-hero"><div class="c-num glass"><div>${prov(c.p)}</div><div><b>${esc(c.v)}</b><br><span>${esc(c.u)}</span></div></div>
          <div class="facts glass">${facts.map(([a, b]) => `<div><small>${esc(a)}</small><b>${esc(b)}</b></div>`).join("")}</div></div>
        <div class="tldr">${[["Problem", p.summary.problem], ["What I did", p.summary.did], ["Outcome", p.summary.landed]].map(([a, b]) => `<div class="glass"><small>${a}</small><p>${esc(b)}</p></div>`).join("")}</div>
        ${p.metrics && p.metrics.length ? `<section class="c-sec"><h3>Key figures</h3><div class="mx">${p.metrics.map((x) => `<div class="glass"><b>${esc(x.v)}</b><span>${esc(x.l)}</span>${prov(x.p)}</div>`).join("")}</div></section>` : ""}
        ${p.media && p.media.length ? `<section class="c-sec"><h3>Artifacts</h3><div class="gal">${p.media.map((m) => m.type === "video" ? `<button data-lb="video" data-src="${m.src}" aria-label="${esc(m.alt)}"><video src="${m.src}" poster="${m.poster}" muted loop playsinline preload="metadata"></video></button>` : `<button data-lb="img" data-src="${m.src}" aria-label="${esc(m.alt)}"><img src="${m.src}" alt="${esc(m.alt)}" loading="lazy"></button>`).join("")}</div></section>` : ""}
        ${secs}
        ${links ? `<div class="c-acts">${links}</div>` : ""}
        <div class="c-pager"><a class="glass" href="#/case/${prev}"><small>← Case ${String(caseNo(prev)).padStart(2, "0")}</small><b>${esc(byId[prev].short)}</b></a><a class="glass" href="#/case/${next}"><small>Case ${String(caseNo(next)).padStart(2, "0")} →</small><b>${esc(byId[next].short)}</b></a></div>
      </div>`;
    const wasOpen = !caseEl.hidden && caseEl.classList.contains("open");
    if (!wasOpen) prevFocus = document.activeElement;
    caseEl.style.setProperty("--cx", px + "px"); caseEl.style.setProperty("--cy", py + "px");
    caseEl.hidden = false; caseSc.scrollTop = 0;
    document.documentElement.style.overflow = "hidden";
    requestAnimationFrame(() => requestAnimationFrame(() => caseEl.classList.add("open")));
    $("#cX").addEventListener("click", closeCase);
    $$(".gal video", caseSc).forEach((v) => { if (!touch) { v.parentElement.addEventListener("mouseenter", () => v.play().catch(() => {})); v.parentElement.addEventListener("mouseleave", () => v.pause()); } });
    document.title = `${p.short} · Navya Juneja`;
  }
  function hideCase() {
    if (caseEl.hidden) return;
    caseEl.classList.remove("open");
    document.documentElement.style.overflow = "";
    document.title = "Navya Juneja · Signal";
    hideT = setTimeout(() => { caseEl.hidden = true; caseSc.innerHTML = ""; }, reduce ? 0 : 760);
    if (prevFocus && prevFocus.focus) prevFocus.focus({ preventScroll: true });
  }
  function closeCase() { history.replaceState(null, "", location.pathname + location.search); hideCase(); }
  function route() {
    const m = location.hash.match(/^#\/case\/([\w-]+)/);
    if (m) showCase(m[1]); else hideCase();
  }
  addEventListener("hashchange", route);

  /* ================= global clicks ================= */
  document.addEventListener("click", (e) => {
    const cs = e.target.closest("[data-case]");
    if (cs && !e.metaKey && !e.ctrlKey) { e.preventDefault(); openCase(cs.dataset.case, e); return; }
    const to = e.target.closest("[data-to]");
    if (to) { e.preventDefault(); sheet(false); goTo(to.dataset.to); return; }
    const cp = e.target.closest("[data-copy]");
    if (cp) { copy(cp.dataset.copy, "Email copied"); return; }
    const lb = e.target.closest("[data-lb]");
    if (lb) { openLb(lb.dataset.lb, lb.dataset.src); return; }
    if (e.target.closest("#lb [data-close]") || e.target.id === "lb") closeLb();
  });
  function goTo(id) {
    if (!caseEl.hidden) closeCase();
    const t = id === "top" || id === "signal" ? 0 : (document.getElementById(id) || {}).offsetTop;
    if (t == null) return;
    scrollTo({ top: t, behavior: reduce ? "auto" : "smooth" });
  }

  /* lightbox */
  function openLb(type, src) {
    $("#lbIn").innerHTML = type === "video" ? `<video src="${src}" controls autoplay playsinline></video>` : `<img src="${src}" alt="">`;
    $("#lb").hidden = false;
  }
  function closeLb() { $("#lb").hidden = true; $("#lbIn").innerHTML = ""; }

  /* ================= nav ================= */
  const nav = $("#nav"), secIds = ["signal", "map", "record", "path", "contact"];
  function spy() {
    const sigEnd = $("#signal").offsetTop + $("#signal").offsetHeight - innerHeight;
    nav.classList.toggle("solid", scrollY > sigEnd - 40);
    let cur = "signal";
    secIds.forEach((id) => { const s = document.getElementById(id); if (s.getBoundingClientRect().top < innerHeight * 0.45) cur = id; });
    $$(".links a").forEach((a) => a.classList.toggle("on", a.dataset.to === cur));
  }
  addEventListener("scroll", spy, { passive: true }); spy();
  const menuBtn = $("#menuBtn"), sh = $("#sheet");
  function sheet(open) { sh.classList.toggle("open", open); menuBtn.setAttribute("aria-expanded", open); sh.setAttribute("aria-hidden", !open); }
  menuBtn.addEventListener("click", () => sheet(!sh.classList.contains("open")));

  /* ================= palette ================= */
  const pal = $("#pal"), palQ = $("#palQ"), palL = $("#palL");
  const ITEMS = [
    ...[["signal", "Signal", "Four numbers"], ["map", "The map", "Skills → cases → results"], ["record", "The record", "All 13 cases"], ["path", "Trajectory", "Roles, education, awards"], ["contact", "Contact", "Email, phone, résumé"]].map(([id, t, s]) => ({ g: "Sections", t, s, run: () => goTo(id) })),
    ...CASES.map((c) => ({ g: "Cases", t: byId[c.id].short, s: `${c.v} · ${c.org}`, run: () => openCase(c.id) })),
    ...SIG.skills.map((s) => ({ g: "Skills", t: s.t, s: "Light it up on the map", run: () => { goTo("map"); MapC.select({ t: "skill", id: s.id }); } })),
    { g: "Actions", t: "Copy email", s: P.email, run: () => copy(P.email, "Email copied") },
    { g: "Actions", t: "Download résumé", s: "PDF", run: () => open(P.resume, "_blank") },
    { g: "Actions", t: "Open LinkedIn", s: P.linkedinShort, run: () => open(P.linkedin, "_blank") }
  ];
  let palSel = 0, palRes = [];
  function palRender() {
    const q = palQ.value.trim().toLowerCase();
    palRes = ITEMS.filter((i) => !q || (i.t + " " + i.s + " " + i.g).toLowerCase().includes(q));
    palSel = clamp(palSel, 0, Math.max(0, palRes.length - 1));
    let g = "", html = "";
    palRes.forEach((it, i) => { if (it.g !== g) { g = it.g; html += `<div class="g">${esc(g)}</div>`; } html += `<button data-i="${i}" class="${i === palSel ? "on" : ""}" role="option"><span>${esc(it.t)}</span><small>${esc(it.s)}</small></button>`; });
    palL.innerHTML = html || `<div class="g">No match</div>`;
  }
  function palOpen() { pal.hidden = false; palQ.value = ""; palSel = 0; palRender(); setTimeout(() => palQ.focus(), 10); }
  function palClose() { pal.hidden = true; }
  $("#kbtn").addEventListener("click", palOpen);
  palQ.addEventListener("input", () => { palSel = 0; palRender(); });
  palL.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) { palClose(); palRes[+b.dataset.i].run(); } });
  pal.addEventListener("click", (e) => { if (e.target.dataset.close != null) palClose(); });
  palQ.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") { e.preventDefault(); palSel = Math.min(palRes.length - 1, palSel + 1); palRender(); }
    if (e.key === "ArrowUp") { e.preventDefault(); palSel = Math.max(0, palSel - 1); palRender(); }
    if (e.key === "Enter" && palRes[palSel]) { palClose(); palRes[palSel].run(); }
  });
  addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); pal.hidden ? palOpen() : palClose(); return; }
    if (e.key === "Escape") { if (!$("#lb").hidden) closeLb(); else if (!pal.hidden) palClose(); else if (!caseEl.hidden) closeCase(); else sheet(false); return; }
    if (e.key === "/" && pal.hidden && !/input|textarea/i.test(document.activeElement.tagName)) { e.preventDefault(); palOpen(); }
  });

  /* ================= cursor + reveal ================= */
  if (!touch && !reduce) {
    const cur = $("#cursor"); let cx = 0, cy = 0, tx = 0, ty = 0;
    addEventListener("pointermove", (e) => { tx = e.clientX; ty = e.clientY; cur.classList.add("on"); cur.classList.toggle("big", !!e.target.closest("a,button,.n,[data-case]")); }, { passive: true });
    document.addEventListener("mouseleave", () => cur.classList.remove("on"));
    (function mv() { cx += (tx - cx) * 0.25; cy += (ty - cy) * 0.25; cur.style.transform = `translate(${cx}px,${cy}px)`; requestAnimationFrame(mv); })();
  }
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.12 });
  $$(".rv").forEach((el) => io.observe(el));

  route();
})();
