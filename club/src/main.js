import '@fontsource-variable/cormorant-garamond/wght.css';
import '@fontsource-variable/cormorant-garamond/wght-italic.css';
import '@fontsource-variable/manrope/wght.css';
import './style.css';
import {
  profile, statusLabel, rooms, navOrder, ledger, roleFilters, cases, needStates,
  venture, recon, midFlow, timeline, skills, letter,
} from './content.js';

/* ───────────────────────── helpers ───────────────────────── */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const roomById = Object.fromEntries(rooms.map((r) => [r.id, r]));
const caseById = Object.fromEntries(cases.map((c) => [c.id, c]));
const roleName = Object.fromEntries(roleFilters.map((r) => [r.id, r.label]));
const stamp = (st) => `<span class="stamp s-${st}">${statusLabel[st]}</span>`;
const ext = (href, label, cls = 'btn ghost') =>
  `<a class="${cls}" href="${esc(href)}" target="_blank" rel="noopener noreferrer">${esc(label)} <span aria-hidden="true">↗</span><span class="sr"> (opens in a new tab)</span></a>`;
const sceneEl = (id) => (id === 'lobby' ? $('#lobby') : id === 'quick' ? $('#quick') : id === 'entrance' ? $('#entrance') : $(`#room-${id}`));
const isMobile = () => matchMedia('(max-width: 820px)').matches;
const raf2 = (fn) => requestAnimationFrame(() => requestAnimationFrame(fn));
const C = profile.contact;

/* ───────────────────────── motion preference ───────────────────────── */
// Motion is always on (owner's decision); the plain Quick view is the low-motion path.
const motion = true;

/* ───────────────────────── animation bookkeeping ─────────────────────────
   Every running animation is registered so a newer navigation can finish it
   instantly. The newest intent always wins. */
const running = new Set();
function anim(el, frames, opts) {
  if (!motion) return Promise.resolve();
  const a = el.animate(frames, { fill: 'both', ...opts });
  running.add(a);
  return a.finished.catch(() => {}).finally(() => running.delete(a));
}
const ease = {
  out: (t) => 1 - Math.pow(1 - t, 3),
  inOut: (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
  in: (t) => t * t * t,
  heavy: (t) => (t < 0.5 ? 16 * t ** 5 : 1 - Math.pow(-2 * t + 2, 5) / 2),
};
const tweens = new Set();
function tween(dur, fn, e = ease.inOut, delay = 0) {
  if (!motion) { fn(1); return Promise.resolve(); }
  return new Promise((res) => {
    const tw = { done: false, finish() { if (!tw.done) { tw.done = true; fn(1); tweens.delete(tw); res(); } } };
    tweens.add(tw);
    const t0 = performance.now() + delay;
    const step = (now) => {
      if (tw.done) return;
      const k = Math.min(1, Math.max(0, (now - t0) / dur));
      fn(e(k));
      if (k < 1) requestAnimationFrame(step); else tw.finish();
    };
    requestAnimationFrame(step);
  });
}
function finishAll() {
  tweens.forEach((t) => t.finish());
  running.forEach((a) => { try { a.finish(); } catch { a.cancel(); } });
}
// Watchdog: if the browser stops producing frames mid-move (seen in headless Chrome when a 3D
// layer crosses the camera plane), finish everything after a ceiling so navigation never hangs.
function all(ps, cap = 1900) {
  let t;
  const guard = new Promise((r) => { t = setTimeout(() => { finishAll(); r(); }, cap); });
  return Promise.race([Promise.all(ps), guard]).then(() => clearTimeout(t));
}
function clearAnims(el) { el.getAnimations({ subtree: true }).forEach((a) => a.cancel()); }

/* ───────────────────────── markup ───────────────────────── */
function renderNav() {
  const links = navOrder.map((id) => `<a href="#/${id}" data-room="${id}">${roomById[id].label}</a>`);
  if (C.email || C.phone || C.linkedin) links.push(`<a href="#/contact" data-room="contact">Contact</a>`);
  $('#links').innerHTML = links.join('');
}

function renderEntrance() {
  $('#entrance').innerHTML = `
  <div class="ent-scene" id="entScene">
    <div class="ent-wall" aria-hidden="true"><div class="ent-wains"></div></div>
    <div class="ent-sconce l" aria-hidden="true"><i></i></div><div class="ent-sconce r" aria-hidden="true"><i></i></div>
    <div class="ent-way">
      <div class="ent-leak" aria-hidden="true"></div>
      <div class="ent-door" id="entDoor">
        <div class="ent-door-face">
          <div class="ent-plate">
            <span class="ent-mark" aria-hidden="true">NJ</span>
            <small>${esc(profile.club)} · Members' entrance</small>
            <h1>${esc(profile.name)}</h1>
            <p class="ent-pos">${esc(profile.positioning)}</p>
            <p class="ent-intro">${esc(profile.intro)}</p>
            <p class="ent-roles">${profile.roles.map(esc).join('<i aria-hidden="true"> · </i>')}</p>
          </div>
          <span class="ent-knob" aria-hidden="true"></span>
        </div>
        <div class="ent-door-edge" aria-hidden="true"></div>
      </div>
    </div>
    <div class="ent-floor" aria-hidden="true"></div>
  </div>
  <div class="ent-actions">
    <button class="btn brass" id="enterBtn">Enter the club</button>
    <a class="btn ghost" href="#/cases">Skip to case studies</a>
    <a class="txt" href="#/quick">Recruiter view: everything on one page</a>
  </div>`;
}

/* Lobby: a rotunda of five doors, drawn with CSS 3D. */
const R = 1700, P = 1000;
function renderLobby() {
  const segs = [];
  for (let a = -62; a <= 62; a += 4) segs.push(`<div class="seg" style="--a:${a}deg"></div>`);
  const sconces = [-37.5, -22.5, -7.5, 7.5, 22.5, 37.5].map((a) => `<div class="sconce" style="--a:${a}deg"><i></i></div>`).join('');
  const doors = rooms.map((r) => `
    <button class="door" data-room="${r.id}" style="--a:${r.angle}deg" aria-label="Enter ${esc(r.name)}: ${esc(r.label)}">
      <span class="d-glow d-${r.id}"></span>
      <span class="leaf l"><i></i></span><span class="leaf r"><i></i></span>
      <span class="d-arch"></span>
      <span class="d-plaque"><i>${r.no}</i><b>${esc(r.name)}</b><em>${esc(r.label)}</em></span>
      <span class="d-pool"></span>
    </button>`).join('');
  $('#lobby').innerHTML = `
  <div class="lob-desk">
    <div class="stage" id="stage">
      <div class="cam"><div class="world" id="world">
        ${segs.join('')}
        <div class="floor"></div>
        ${sconces}
        ${doors}
      </div></div>
      <div class="chand" aria-hidden="true"><i></i></div>
      <div class="lob-head">
        <small>${esc(profile.club)}</small>
        <h1 id="lobbyTitle" tabindex="-1">${esc(profile.name)}</h1>
        <p class="lob-pos">${esc(profile.headline)} <span>${esc(profile.positioning)}</span></p>
        <p class="lob-roles">For ${profile.roles.map(esc).join(' · ')}</p>
      </div>
      <div class="door-tip" id="doorTip" aria-hidden="true"></div>
      <div class="lob-foot">
        <a class="btn brass" href="#/cases">View case studies</a>
        <span class="lob-hint">Choose a door, or use the directory above. <a class="txt" href="#/entrance">Replay entrance</a></span>
      </div>
    </div>
    <canvas class="dust" id="dust" aria-hidden="true"></canvas>
    <div class="pillar l" aria-hidden="true"></div><div class="pillar r" aria-hidden="true"></div>
  </div>
  <div class="lob-mob">
    <small>${esc(profile.club)}</small>
    <h1>${esc(profile.name)}</h1>
    <p class="lob-pos">${esc(profile.headline)} ${esc(profile.positioning)}</p>
    <p class="lob-intro">${esc(profile.intro)}</p>
    <nav class="directory" aria-label="Room directory">
      <p class="dir-h">Directory</p>
      ${rooms.slice().sort((a, b) => navOrder.indexOf(a.id) - navOrder.indexOf(b.id)).map((r) => `
        <a class="dir-row" href="#/${r.id}" data-room="${r.id}">
          <span class="dir-no">${r.no}</span>
          <span class="dir-t"><b>${esc(r.label)}</b><small>${esc(r.name)} · ${esc(r.hint)}</small></span>
          <span class="dir-arrow" aria-hidden="true">→</span>
        </a>`).join('')}
    </nav>
    <a class="txt" href="#/entrance">Replay entrance</a>
  </div>`;
}

const roomHead = (id, title, sub) => {
  const r = roomById[id];
  return `<header class="room-head">
    <a class="back" href="#/lobby"><span aria-hidden="true">←</span> Lobby</a>
    <div class="room-plaque"><i>${r.no}</i><b>${esc(r.name)}</b></div>
    <p class="eyebrow">${esc(r.label)}</p>
    <h2 class="room-title" tabindex="-1">${title}</h2>
    ${sub ? `<p class="room-sub">${sub}</p>` : ''}
  </header>`;
};

function renderImpact() {
  const rows = ledger.map((l, i) => {
    const proj = l.status === 'projected';
    return `<li><button class="lg-row" data-i="${i}" aria-pressed="false" style="--i:${i}">
      <span class="lg-entry"><small>${esc(l.org)}</small><span>${esc(l.label)}</span></span>
      <span class="lg-val r">${proj ? '<span class="lg-dash" aria-hidden="true">—</span>' : `<b>${esc(l.value)}</b><em>${statusLabel[l.status]}</em>`}</span>
      <span class="lg-val p">${proj ? `<b>${esc(l.value)}</b><em>Projected</em>` : '<span class="lg-dash" aria-hidden="true">—</span>'}</span>
    </button></li>`;
  }).join('');
  $('#room-impact').innerHTML = `
    <div class="set" aria-hidden="true"><div class="br-wall"></div><div class="br-spot" id="brSpot"></div><div class="br-table"></div></div>
    <div class="room-in">
      ${roomHead('impact', 'What moved, and by how much.', 'Realised outcomes and projections sit in separate columns. Choose a line to see it drawn to scale.')}
      <div class="br-grid">
        <div class="ledger">
          <div class="lg-head" aria-hidden="true"><span>Entry</span><span>Realised</span><span>Projected</span></div>
          <ol class="lg-rows">${rows}</ol>
          <p class="lg-note">PhonePe figures are project outcomes from team efforts; my contribution is described in each case. Found It revenue is actual pilot revenue.</p>
        </div>
        <figure class="easel">
          <div class="easel-frame"><div class="easel-board" id="easel"></div></div>
          <figcaption id="easelCap"></figcaption>
        </figure>
      </div>
    </div>`;
}

function folderHTML(c, i) {
  return `<li class="f-li" data-id="${c.id}">
    <button class="folder k-${c.kind.toLowerCase()}" data-case="${c.id}" style="--tilt:${((i * 37) % 5 - 2) * 0.45}deg">
      <span class="f-tab">No. ${c.no} · ${esc(c.kind)}</span>
      <span class="f-paper" aria-hidden="true"></span>
      <span class="f-cover">
        <span class="f-org">${esc(c.org)} · ${esc(c.context)}</span>
        <span class="f-title">${esc(c.title)}</span>
        <span class="f-metric"><b>${esc(c.metric.value)}</b><small>${esc(c.metric.label)}</small></span>
        <span class="f-foot">${stamp(c.metric.status)}<span class="f-roles">${c.roles.map((r) => roleName[r]).join(' · ')}</span></span>
      </span>
    </button></li>`;
}
function renderCases() {
  $('#room-cases').innerHTML = `
    <div class="set" aria-hidden="true"><div class="ar-drawers"></div><div class="ar-lamp"></div></div>
    <div class="room-in">
      ${roomHead('cases', 'Nine files. Outcome first, reasoning inside.', 'Filter by the role you are hiring for. Each file opens to the problem, the evidence, what was done and what it taught.')}
      <div class="ar-bar">
        <div class="ar-filters" role="group" aria-label="Filter files by role">
          ${roleFilters.map((f, i) => `<button class="tabf" data-f="${f.id}" aria-pressed="${i === 0}">${esc(f.label)}</button>`).join('')}
        </div>
        <p class="ar-count" id="arCount" aria-live="polite">9 files</p>
      </div>
      <ul class="folders" id="folders">${cases.map(folderHTML).join('')}</ul>
      <p class="ar-alt">Prefer a plain list? <a class="txt" href="#/quick">Open the quick view</a>.</p>
    </div>`;
}

function renderVentures() {
  const f = venture.foundit, k = venture.chokho;
  const b2bPct = (f.b2b / f.revenue) * 100;
  $('#room-ventures').innerHTML = `
    <div class="set" aria-hidden="true"><div class="lo-wall"></div><div class="lo-lamp"></div></div>
    <div class="room-in">
      ${roomHead('ventures', 'One pilot that sold. One plan that has to.', 'The left page is what happened. The right page is a plan, and every number on it is a target.')}
      <div class="book" id="book">
        <article class="page left">
          <header class="pg-h"><p class="pg-k">Found It · three months · three people</p>${stamp('actual')}</header>
          <h3>Found It sold <em>₹6.94 lakh</em> in three months.</h3>
          <div class="rev" aria-label="Revenue ₹6.94 lakh, of which about ₹4 lakh B2B">
            <div class="rev-bar"><span class="rev-b2b" style="--w:${b2bPct}%"><b>~₹4 L</b> B2B, which I led</span><span class="rev-rest"><b>~₹2.94 L</b> other channels</span></div>
            <div class="rev-axis"><span>₹0</span><span>₹6.94 L actual revenue</span></div>
          </div>
          <div class="ebt">
            <div class="ebt-bar"><span class="ebt-sl"></span></div>
            <p><b>0.1%</b> final EBT margin. The sliver above is drawn wider than scale so you can see it. Demand was validated; profitable scale was not.</p>
          </div>
          <div class="pg-cols">
            <div><p class="pg-k">Channels tested</p><ul class="ticks">${f.channels.map((c) => `<li><b>${esc(c.k)}</b><span>${esc(c.d)}</span></li>`).join('')}</ul></div>
            <div><p class="pg-k">Categories</p><ul class="ticks">${f.categories.map((c) => `<li><b>${esc(c)}</b></li>`).join('')}</ul>
              <p class="pg-k" style="margin-top:14px">What leaked</p><ul class="ticks">${f.problems.map((c) => `<li><b>${esc(c)}</b></li>`).join('')}</ul></div>
          </div>
          <p class="thread">Those leaks became the brief for <a href="#/products">ReconOS in the Workshop →</a></p>
          <button class="btn ghost sm" data-case-open="foundit">Read the full case</button>
        </article>
        <article class="page right" id="pageR">
          <header class="pg-h"><p class="pg-k">${esc(k.name)} · proposed D2C brand</p>${stamp('target')}</header>
          <h3>The plan has to close a <em>₹240</em> gap per order.</h3>
          <p class="pg-p">${esc(k.what)}</p>
          <div class="ue">
            <div class="ue-in"><span>Target basket</span><b>₹${k.basket.toLocaleString('en-IN')}</b></div>
            <div class="ue-in"><span>Target CAC</span><b>₹${k.cac}</b></div>
            <div class="ue-in"><span>Target contribution</span><b>₹${k.target}<small>/order</small></b></div>
          </div>
          <div class="gap" id="gap" aria-label="Initial scenario about minus ₹70 per order; target plus ₹170 per order">
            <div class="gap-line"><span class="gap-zero" aria-hidden="true"></span>
              <span class="gap-pt start" style="--x:${((k.start + 100) / 300) * 100}%"><b>−₹70</b><small>initial scenario: delivery, returns and acquisition costs</small></span>
              <span class="gap-pt end" style="--x:${((k.target + 100) / 300) * 100}%"><b>+₹170</b><small>target contribution</small></span>
              <span class="gap-arc" style="--x1:${((k.start + 100) / 300) * 100}%;--x2:${((k.target + 100) / 300) * 100}%"></span>
            </div>
            <div class="gap-axis"><span>−₹100</span><span>+₹200 per order</span></div>
          </div>
          <p class="pg-p small">Planning assumptions only. No cost breakdown, customer data or results are claimed, and nothing here is a forecast.</p>
        </article>
        <div class="spine" aria-hidden="true"></div>
      </div>
    </div>`;
}

function renderProducts() {
  const rc = caseById.reconos, md = caseById.mid;
  $('#room-products').innerHTML = `
    <div class="set" aria-hidden="true"><div class="ws-wall"></div><div class="ws-lamp"></div></div>
    <div class="room-in">
      ${roomHead('products', 'Two tools built from problems I saw up close.', 'Both are live and clickable. Neither is a mature product, and the demos below use synthetic data.')}
      <section class="bench" aria-labelledby="b1">
        <div class="bench-copy">
          <p class="eyebrow">Bench 1 · ${stamp('built')}</p>
          <h3 id="b1">ReconOS</h3>
          <p>${esc(rc.problem)}</p>
          <p class="muted">${esc(rc.outcome)}</p>
          <div class="row-btns">${ext('https://reconos.in', 'Open ReconOS', 'btn brass')}<button class="btn ghost" data-case-open="reconos">Read the case</button></div>
          <p class="later"><b>Not built yet:</b> claim outcome tracking, unknown file formats, more dispute workflows, a Shopify connection.</p>
        </div>
        <div class="bench-demo" id="reconDemo">
          <div class="demo-k">Synthetic example · how one leak moves through ReconOS <button class="replay" data-replay="recon">Replay</button></div>
          <div class="rd">
            <div class="rd-files"><span>Orders</span><span>Courier invoice</span><span>Settlement</span></div>
            <div class="rd-engine"><p>Checks run in the browser</p><ul>${recon.checks.map((c) => `<li>${esc(c)}</li>`).join('')}<li class="more">+ more, 15 in all</li></ul></div>
            <div class="rd-out">
              <div class="rd-card"><small>AWB ··41 · synthetic</small><p>Billed in the 1.0–1.5 kg slab. Declared weight 0.48 kg.</p><span class="rd-state"><i class="a">Flagged</i><i class="b">Claim drafted</i></span></div>
              <p class="rd-steps"><span>Detect</span><span>Review</span><span>Claim</span></p>
            </div>
          </div>
        </div>
      </section>
      <section class="bench" aria-labelledby="b2">
        <div class="bench-copy">
          <p class="eyebrow">Bench 2 · ${stamp('synthetic')}</p>
          <h3 id="b2">MID procurement automation</h3>
          <p>${esc(md.problem)} Built on the workflow behind the terminal migration.</p>
          <p class="muted">${esc(md.outcome)}</p>
          <div class="row-btns">${ext('https://workflowmidprocurement.vercel.app', 'Open the prototype', 'btn brass')}<button class="btn ghost" data-case-open="mid">Read the case</button></div>
          <p class="later"><b>Next, not built:</b> real rules, redacted inbox data, a shadow run, mailbox and CRM integration, secure credentials, an operator interface.</p>
        </div>
        <div class="bench-demo" id="midDemo">
          <div class="demo-k">Synthetic test · requests flowing through the prototype <button class="replay" data-replay="mid">Replay</button></div>
          <div class="md">
            <div class="md-track"><span class="md-line"></span>
              ${midFlow.map((n, i) => `<div class="md-node" style="--i:${i}"><i>${i + 1}</i><b>${esc(n.k)}</b><small>${esc(n.d)}</small></div>`).join('')}
              <div class="md-tokens" id="mdTokens"></div>
            </div>
            <div class="md-split"><div><b>~99%</b><span>processed automatically</span></div><div class="rv"><b>~1%</b><span>routed to review</span></div></div>
            <p class="md-note">Logic tests on synthetic data. Not validated on real data; bank templates are placeholders.</p>
          </div>
        </div>
      </section>
    </div>`;
}

function contactHTML() {
  const rows = [];
  if (C.email) rows.push(`<li><span>Email</span><a href="mailto:${esc(C.email)}">${esc(C.email)}</a><button class="copy" data-copy="${esc(C.email)}">Copy</button></li>`);
  if (C.phone) rows.push(`<li><span>Phone</span><a href="${esc(C.phoneHref)}">${esc(C.phone)}</a></li>`);
  if (C.linkedin) rows.push(`<li><span>LinkedIn</span><a href="${esc(C.linkedin)}" target="_blank" rel="noopener noreferrer">${esc(C.linkedinLabel)} <span aria-hidden="true">↗</span></a></li>`);
  if (profile.resume) rows.push(`<li><span>CV</span><a href="${esc(profile.resume)}" download>Download PDF</a></li>`);
  return rows.join('');
}
function renderAbout() {
  $('#room-about').innerHTML = `
    <div class="set" aria-hidden="true"><div class="st-wall"></div><div class="st-lamp"></div><div class="st-desk"></div></div>
    <div class="room-in">
      ${roomHead('about', 'A short letter, and where to find me.', '')}
      <div class="st-grid">
        <article class="letter" id="letter">
          ${letter.map((p, i) => `<p style="--i:${i}">${esc(p)}</p>`).join('')}
          <p class="sig" style="--i:${letter.length}">Navya Juneja</p>
        </article>
        <div class="st-side">
          <div class="card-call" id="contact" tabindex="-1">
            ${profile.portrait ? `<img class="por" src="${esc(profile.portrait)}" alt="Portrait of Navya Juneja" width="120" height="150" loading="lazy" />` : ''}
            <div><p class="eyebrow">Contact</p><h3>Navya Juneja</h3><p class="muted">Available for full-time roles.</p></div>
            <ul class="c-list">${contactHTML()}</ul>
          </div>
          <div class="tl"><p class="eyebrow">Timeline</p>
            <ol>${timeline.map((t) => `<li class="${t.now ? 'now' : ''}"><span class="tl-when">${esc(t.when)}</span><b>${esc(t.org)}</b><span>${esc(t.what)}</span></li>`).join('')}</ol>
          </div>
          <div class="st-two">
            <div><p class="eyebrow">Looking for</p><ul class="chips">${profile.roles.map((r) => `<li>${esc(r)}</li>`).join('')}</ul></div>
            <div><p class="eyebrow">Tools and skills</p><ul class="chips dim">${skills.map((r) => `<li>${esc(r)}</li>`).join('')}</ul></div>
          </div>
        </div>
      </div>
    </div>`;
}

function caseBody(c, quick = false) {
  const list = (a) => `<ul>${a.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`;
  return `
    ${c.note ? `<p class="dz-note">${esc(c.note)}</p>` : ''}
    <div class="dz-sec"><h4>Problem</h4><p>${esc(c.problem)}</p></div>
    <div class="dz-sec"><h4>Reasoning and evidence</h4>${list(c.reasoning)}</div>
    ${c.viz === 'needstates' && !quick ? `<div class="dz-sec"><h4>The four need-states compared</h4><div id="nsViz"></div></div>` : ''}
    ${c.viz === 'needstates' && quick ? `<div class="dz-sec"><h4>Assignment data</h4>${nsTable()}</div>` : ''}
    <div class="dz-sec"><h4>Action</h4>${list(c.action)}</div>
    <div class="dz-sec"><h4>Outcome</h4><p>${esc(c.outcome)}</p></div>
    <div class="dz-sec"><h4>Lesson</h4><p>${esc(c.lessons)}</p></div>
    ${c.more ? (quick ? `<div class="dz-sec"><h4>More detail</h4>${list(c.more)}</div>` : `<details class="dz-more"><summary>More detail</summary>${list(c.more)}</details>`) : ''}
    ${c.links ? `<div class="row-btns">${c.links.map((l) => ext(l.href, l.label, 'btn brass')).join('')}</div>` : ''}`;
}
function nsTable() {
  return `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Need-state</th><th>6-mo sales (₹ L)</th><th>QoQ</th><th>Same-listing</th><th>YoY search</th><th>Sponsored share</th></tr></thead><tbody>${needStates.map((n) => `<tr class="${n.pick ? 'pick' : ''}"><td>${n.k}</td><td>${n.sales}</td><td>${n.qoq > 0 ? '+' : ''}${n.qoq}%</td><td>${n.same > 0 ? '+' : ''}${n.same}%</td><td>${n.search}</td><td>${n.sponsored}%</td></tr>`).join('')}</tbody></table></div>`;
}

function renderQuick() {
  const L = Object.fromEntries(ledger.map((l) => [l.id, l]));
  const fi = venture.foundit, ch = venture.chokho;
  const hatch = (id, c) => `<pattern id="${id}" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="7" height="7" fill="${c}" opacity=".18"/><line x1="0" y1="0" x2="0" y2="7" stroke="${c}" stroke-width="3"/></pattern>`;
  const card = (cls, eyebrow, title, body, foot, caseId) => `
    <figure class="qc ${cls}">
      <p class="qc-k">${eyebrow}</p>
      <h3 class="qc-t">${title}</h3>
      <div class="qc-viz">${body}</div>
      <figcaption>${foot}${caseId ? ` <a class="txt" href="#/cases/${caseId}">Read the case →</a>` : ''}</figcaption>
    </figure>`;

  // 1 · Money: realised one-off vs projected annual, one axis (size only)
  const money = `<svg viewBox="0 0 420 150" role="img" aria-label="₹15 crore recovered, realised; ₹8 crore a year in savings, projected">
    <defs>${hatch('qh1', '#a87a26')}</defs>
    ${[0, 5, 10, 15].map((v) => `<line class="g" x1="${20 + v * 24}" x2="${20 + v * 24}" y1="18" y2="128"/><text class="ax" x="${20 + v * 24}" y="146">₹${v} Cr</text>`).join('')}
    <g class="qgrow"><rect x="20" y="26" width="${15 * 24}" height="34" rx="4" fill="#a87a26"><title>₹15 Cr recovered · realised</title></rect>
    <rect x="20" y="82" width="${8 * 24}" height="34" rx="4" fill="url(#qh1)" stroke="#a87a26" stroke-width="1.5"><title>₹8 Cr a year · projected</title></rect></g>
    <text class="lab in" x="30" y="48">₹15 Cr recovered</text>
    <text class="lab" x="${20 + 8 * 24 + 10}" y="104">₹8 Cr / year</text>
  </svg>
  <p class="qc-legend"><span class="sw solid"></span>Realised, one-off <span class="sw hat"></span>Projected, annual</p>`;

  // 2 · Migration ring
  const C2 = 2 * Math.PI * 52;
  const ring = `<div class="ring-wrap"><svg viewBox="0 0 140 140" class="ring" role="img" aria-label="More than 95% of traffic migrated in about five months">
    <circle cx="70" cy="70" r="52" class="trk"/>
    <circle cx="70" cy="70" r="52" class="arc" stroke-dasharray="${C2}" style="--off:${C2 * 0.05}" stroke-dashoffset="${C2}" transform="rotate(-90 70 70)"><title>95%+ migrated</title></circle>
    <text x="70" y="74" class="ring-n">95%+</text><text x="70" y="94" class="ring-s">migrated</text></svg>
    <dl class="facts"><div><dt>~5</dt><dd>months, start to 95%+</dd></div><div><dt>~360</dt><dd>merchants per checked batch</dd></div></dl></div>`;

  // 3 · Success rate, axis from zero
  const sr = `<svg viewBox="0 0 420 150" role="img" aria-label="Payment success rate rose from 78% to 82%">
    ${[0, 25, 50, 75, 100].map((v) => `<line class="g" x1="${20 + v * 3.6}" x2="${20 + v * 3.6}" y1="14" y2="118"/><text class="ax" x="${20 + v * 3.6}" y="138">${v}%</text>`).join('')}
    <g class="qgrow"><rect x="20" y="22" width="${78 * 3.6}" height="30" rx="4" fill="#d8c79f"><title>Before: 78%</title></rect>
    <rect x="20" y="70" width="${78 * 3.6}" height="30" rx="4" fill="#a87a26"/><rect x="${20 + 78 * 3.6 + 2}" y="70" width="${4 * 3.6 - 2}" height="30" rx="2" fill="#00819e"><title>Gain: +4 percentage points</title></rect></g>
    <text class="lab in dk" x="30" y="42">Before · 78%</text><text class="lab in" x="30" y="90">After · 82%</text>
    <text class="lab tl" x="${20 + 82 * 3.6 + 8}" y="90">+4 pp</text>
  </svg>`;

  // 4 · Turnaround dumbbells (ranges stay ranges)
  const x = (d) => 104 + d * 15.5;
  const tatRow = (y, name, a0, a1, b0, b1) => `
    <text class="ax l" x="102" y="${y + 4}">${name}</text>
    <line class="db" x1="${x(b1)}" x2="${x(a0)}" y1="${y}" y2="${y}"/>
    <rect class="rng old" x="${x(a0) - 6}" y="${y - 7}" width="${x(a1) - x(a0) + 12}" height="14" rx="7"><title>${name} before: ${a0 === a1 ? a0 : `${a0}–${a1}`} days</title></rect>
    <rect class="rng new" x="${x(b0) - 7}" y="${y - 7}" width="${x(b1) - x(b0) + 14}" height="14" rx="7"><title>${name} after: ${b0 === b1 ? b0 : `${b0}–${b1}`} days</title></rect>
    <text class="lab sm" x="${x(a1) + 12}" y="${y + 4}">${a0 === a1 ? a0 : `${a0}–${a1}`} d</text>
    <text class="lab sm e" x="${x(b0) - 12}" y="${y + 4}">${b0 === b1 ? b0 : `${b0}–${b1}`} d</text>`;
  const tat = `<svg viewBox="0 0 440 150" role="img" aria-label="Cards onboarding fell from 12 days to 5 to 6 days; netbanking from 15 to 16 days to 8 days">
    ${[0, 4, 8, 12, 16].map((v) => `<line class="g" x1="${x(v)}" x2="${x(v)}" y1="18" y2="118"/><text class="ax" x="${x(v)}" y="138">${v} d</text>`).join('')}
    <g class="slide">${tatRow(46, 'Cards', 12, 12, 5, 6)}${tatRow(92, 'Netbanking', 15, 16, 8, 8)}</g>
  </svg>
  <p class="qc-legend"><span class="sw dot old"></span>Before <span class="sw dot new"></span>After</p>`;

  // 5 · Found It revenue split + margin
  const fw = 380, b2bW = (fi.b2b / fi.revenue) * fw;
  const found = `<svg viewBox="0 0 420 96" role="img" aria-label="Found It revenue ₹6.94 lakh: about ₹4 lakh B2B, about ₹2.94 lakh other channels">
    <g class="qgrow"><rect x="20" y="16" width="${b2bW - 1}" height="40" rx="4" fill="#a87a26"><title>~₹4 L B2B corporate gifting</title></rect>
    <rect x="${20 + b2bW + 1}" y="16" width="${fw - b2bW - 1}" height="40" rx="4" fill="#00819e"><title>~₹2.94 L WhatsApp and stalls</title></rect></g>
    <text class="lab in" x="30" y="41">~₹4 L B2B (led by me)</text>
    <text class="lab in" x="${30 + b2bW}" y="41">~₹2.94 L other</text>
    <text class="ax s" x="20" y="80">₹0</text><text class="ax e" x="400" y="80">₹6.94 L actual revenue</text>
  </svg>
  <div class="coin"><div class="coins">${Array.from({ length: 10 }, (_, i) => `<i class="${i === 0 ? 'kept' : ''}"></i>`).join('')}</div>
  <p><b>0.1%</b> final EBT margin: of every ₹1,000 sold, about ₹1 was left. Demand was proven; profitable scale was not.</p></div>`;

  // 6 · Chokho unit economics (targets)
  const cx = (v) => 30 + (v + 100) * 1.3;
  const chokho = `<div class="chk-tiles"><div><b>₹${ch.basket.toLocaleString('en-IN')}</b><span>target basket</span></div><div><b>₹${ch.cac}</b><span>target CAC</span></div><div><b>₹${ch.target}</b><span>target contribution / order</span></div></div>
  <svg viewBox="0 0 420 110" role="img" aria-label="Contribution per order: the initial scenario is minus ₹70, the target is plus ₹170, a gap of ₹240">
    <defs>${hatch('qh2', '#a87a26')}</defs>
    <line class="g z" x1="${cx(0)}" x2="${cx(0)}" y1="14" y2="74"/><text class="ax" x="${cx(0)}" y="94">₹0</text>
    <g class="qgrow"><rect x="${cx(-70)}" y="30" width="${cx(0) - cx(-70) - 1}" height="28" rx="4" fill="#d8c79f"><title>Initial scenario: −₹70 per order</title></rect>
    <rect x="${cx(0) + 1}" y="30" width="${cx(170) - cx(0)}" height="28" rx="4" fill="url(#qh2)" stroke="#a87a26" stroke-width="1.5"><title>Target: +₹170 per order</title></rect></g>
    <text class="lab sm e" x="${cx(-70) - 6}" y="49">−₹70 now</text><text class="lab sm" x="${cx(170) + 6}" y="49">+₹170</text>
    <text class="ax" x="${(cx(-70) + cx(170)) / 2}" y="20">₹240 to close per order</text>
  </svg>`;

  // 7 · MID waffle (synthetic)
  const waffle = `<div class="waffle" role="img" aria-label="In synthetic tests about 99 of 100 requests were processed automatically and about 1 went to review">${Array.from({ length: 100 }, (_, i) => `<i class="${i === 99 ? 'rv' : ''}" style="--i:${i}"></i>`).join('')}</div>
  <p class="qc-legend"><span class="sw solid"></span>~99 auto-processed <span class="sw teal"></span>~1 to human review</p>`;

  // 8 · ReconOS checks
  const checks = `<ul class="chk-grid">${recon.checks.map((c, i) => `<li style="--i:${i}"><span aria-hidden="true">✓</span>${esc(c)}</li>`).join('')}<li class="more" style="--i:${recon.checks.length}">+ more · 15+ in all</li></ul>`;

  // timeline as a strip
  const yrs = [2020, 2021, 2022, 2023, 2024, 2025, 2026, 2027];
  const spans = [
    { a: 2020, b: 2023, t: timeline[3] }, { a: 2023, b: 2025, t: timeline[2] }, { a: 2025, b: 2026, t: timeline[1] }, { a: 2026, b: 2027, t: timeline[0], open: true },
  ];
  const tl = `<div class="strip">
    <div class="strip-yrs">${yrs.map((y) => `<span>${y}</span>`).join('')}</div>
    ${spans.map((s, i) => `<div class="strip-bar ${s.open ? 'open' : ''}" style="--a:${s.a - 2020};--b:${s.b - 2020};--i:${i}"><b>${esc(s.t.org)} <i>${esc(s.t.when)}</i></b><span>${esc(s.t.what)}</span></div>`).join('')}
  </div><p class="qc-note">Years only; month-level dates are on the CV.</p>`;

  const tiles = [
    { v: '₹15 Cr', k: 'recovered from charge discrepancies', st: 'realised' },
    { v: '95%+', k: 'traffic migrated in ~5 months', st: 'realised' },
    { v: '+4 pp', k: 'payment success, 78% → 82%', st: 'realised' },
    { v: '½', k: 'cards onboarding time, 12 → 5–6 days', st: 'realised' },
    { v: '₹6.94 L', k: 'revenue in a 3-month retail pilot', st: 'actual' },
    { v: '2', k: 'live products built independently', st: 'built' },
  ];

  $('#quick').innerHTML = `
    <div class="q-in">
      <header class="q-head">
        <div>
          <p class="eyebrow">Quick view · the one-page brief</p>
          <h1 tabindex="-1" id="quickTitle">${esc(profile.name)}</h1>
          <p class="q-pos"><em>${esc(profile.headline)}</em> ${esc(profile.intro)}</p>
          <ul class="q-roles">${profile.roles.map((r) => `<li>${esc(r)}</li>`).join('')}</ul>
        </div>
        <div class="q-contact"><ul class="c-list">${contactHTML()}</ul><a class="txt" href="#/lobby">← Back to the club</a></div>
      </header>

      <section class="q-tiles" aria-label="At a glance">${tiles.map((t, i) => `<div class="qt" style="--i:${i}"><b>${t.v}</b><span>${esc(t.k)}</span>${stamp(t.st)}</div>`).join('')}</section>

      <section><h2><span>01</span> PhonePe, drawn to scale</h2>
        <div class="qc-grid">
          ${card('', 'Money · realised vs projected', 'Recovered once, saving every year', money, 'These are different kinds of money (a one-off recovery and a projected yearly saving); they share an axis only to compare size.', 'leakage')}
          ${card('', 'Migration · realised', '95%+ of traffic moved to dedicated MIDs', ring, 'Maker-checker safeguards on every configuration change. Savings of ~₹8 Cr a year are projected, not realised.', 'migration')}
          ${card('', 'Success rate · realised', 'Four points recovered on a travel use case', sr, 'The axis starts at zero so the gain is drawn at true size.', 'travel')}
          ${card('', 'Onboarding · realised', 'Turnaround roughly halved', tat, 'Ranges are drawn as ranges, not midpoints.', 'onboarding')}
        </div>
      </section>

      <section><h2><span>02</span> Ventures: what happened, and what is planned</h2>
        <div class="qc-grid">
          ${card('', `Found It · ${statusLabel.actual}`, 'Sold ₹6.94 lakh in three months', found, 'Three people, three months: WhatsApp, pop-up stalls in Gurugram and corporate gifting.', 'foundit')}
          ${card('', `Chokho Jaipur · ${statusLabel.target}`, 'A plan with a gap to close', chokho, 'Proposed, not launched. Every figure is a planning target, not a result.')}
        </div>
      </section>

      <section><h2><span>03</span> Products I built</h2>
        <div class="qc-grid">
          ${card('', `MID automation · ${statusLabel.synthetic}`, '~99 in 100 requests need no human', waffle, 'From synthetic tests of the prototype only. <a class="txt" href="https://workflowmidprocurement.vercel.app" target="_blank" rel="noopener">Open the prototype ↗</a>', 'mid')}
          ${card('', `ReconOS · ${statusLabel.built}`, '15+ leakage checks for D2C operators', checks, 'Live at reconos.in with early informal founder feedback. No customer or revenue claims. <a class="txt" href="https://reconos.in" target="_blank" rel="noopener">Open ReconOS ↗</a>', 'reconos')}
        </div>
      </section>

      <section><h2><span>04</span> All nine files</h2>
        <div class="q-files">${cases.map((c, i) => `<a class="qf" href="#/cases/${c.id}" style="--i:${i}">
          <span class="qf-k">No. ${c.no} · ${esc(c.org)}</span>
          <b class="qf-v">${esc(c.metric.value)}</b>
          <span class="qf-t">${esc(c.title)}</span>
          <span class="qf-f">${stamp(c.metric.status)}<em>${c.roles.map((r) => roleName[r]).join(' · ')}</em></span>
        </a>`).join('')}</div>
      </section>

      <section><h2><span>05</span> Path</h2>${tl}</section>
      <section><h2><span>06</span> Toolkit</h2><ul class="q-chips">${skills.map((k) => `<li>${esc(k)}</li>`).join('')}</ul></section>
    </div>`;
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.25 });
  $$('#quick .qt, #quick .qc, #quick .qf, #quick .strip').forEach((el) => io.observe(el));
}

/* ───────────────────────── dossier ───────────────────────── */
function dossierHTML(c) {
  const i = cases.indexOf(c);
  const prev = cases[(i - 1 + cases.length) % cases.length], next = cases[(i + 1) % cases.length];
  return `<div class="dz-scrim" data-close></div>
  <div class="dz-panel" id="dzPanel">
    <div class="dz-top">
      <span class="dz-tab">No. ${c.no} · ${esc(c.kind)}</span>
      <div class="dz-nav">
        <a class="dz-pn" href="#/cases/${prev.id}" aria-label="Previous file: ${esc(prev.title)}">←</a>
        <a class="dz-pn" href="#/cases/${next.id}" aria-label="Next file: ${esc(next.title)}">→</a>
        <button class="dz-x" data-close aria-label="Close file">Close <span aria-hidden="true">×</span></button>
      </div>
    </div>
    <div class="dz-body">
      <aside class="dz-side">
        <p class="dz-org">${esc(c.org)} · ${esc(c.context)}</p>
        <h2 id="dz-title">${esc(c.title)}</h2>
        <div class="dz-metric"><b>${esc(c.metric.value)}</b><span>${esc(c.metric.label)}</span>${stamp(c.metric.status)}</div>
        ${c.metric2 ? `<div class="dz-metric two"><b>${esc(c.metric2.value)}</b><span>${esc(c.metric2.label)}</span>${stamp(c.metric2.status)}</div>` : ''}
        <dl class="dz-dl"><dt>My role</dt><dd>${esc(c.myRole)}</dd><dt>The decision</dt><dd>${esc(c.decision)}</dd><dt>Relevant to</dt><dd>${c.roles.map((r) => roleName[r]).join(', ')}</dd></dl>
        ${c.room ? `<a class="txt" href="#/${c.room}">See it in ${esc(roomById[c.room].name)} →</a>` : ''}
      </aside>
      <div class="dz-main">${caseBody(c)}</div>
    </div>
  </div>`;
}

function nsViz(host) {
  const metrics = [
    { k: 'sales', label: '6-month sales, ₹ lakh', fmt: (v) => `₹${v} L` },
    { k: 'qoq', label: 'QoQ growth', fmt: (v) => `${v > 0 ? '+' : ''}${v}%` },
    { k: 'same', label: 'Same-listing growth', fmt: (v) => `${v > 0 ? '+' : ''}${v}%` },
    { k: 'searchMid', label: 'YoY search growth', fmt: (v, n) => n.search },
    { k: 'sponsored', label: 'Sponsored share', fmt: (v) => `${v}%` },
  ];
  host.innerHTML = `<div class="ns-tabs" role="group" aria-label="Compare need-states by">${metrics.map((m, i) => `<button class="tabf sm" data-m="${i}" aria-pressed="${i === 2}">${m.label}</button>`).join('')}</div>
    <div class="ns-bars">${needStates.map((n) => `<div class="ns-row ${n.pick ? 'pick' : ''}"><span class="ns-k">${n.k}${n.pick ? ' <em>recommended</em>' : ''}</span><span class="ns-track"><span class="ns-zero"></span><span class="ns-bar"></span></span><span class="ns-v"></span></div>`).join('')}</div>
    <p class="ns-cap" id="nsCap"></p>`;
  const caps = [
    'Hairfall and anti-dandruff are the largest by sales.',
    'Headline quarter-on-quarter growth favours anti-frizz.',
    'Same-listing growth strips out new listings: damage repair and anti-frizz still grow; hairfall is flat.',
    'Search demand for damage repair grew 59–64% year on year (bars show range midpoints).',
    'Lower is better: damage repair has the least sponsored crowding (midpoints shown).',
  ];
  const set = (mi) => {
    const m = metrics[mi];
    const vals = needStates.map((n) => n[m.k]);
    const lo = Math.min(0, ...vals), hi = Math.max(...vals);
    const span = hi - lo || 1, zero = (-lo / span) * 100;
    $$('.ns-row', host).forEach((row, i) => {
      const v = vals[i];
      const w = (Math.abs(v) / span) * 100;
      row.querySelector('.ns-zero').style.left = `${zero}%`;
      const bar = row.querySelector('.ns-bar');
      bar.style.left = `${v < 0 ? zero - w : zero}%`;
      bar.style.width = `${Math.max(w, v === 0 ? 0.6 : 0)}%`;
      row.querySelector('.ns-v').textContent = m.fmt(v, needStates[i]);
    });
    $$('[data-m]', host).forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.m === mi)));
    $('#nsCap', host).textContent = `${caps[mi]} Assignment data, not current market facts.`;
  };
  host.addEventListener('click', (e) => { const b = e.target.closest('[data-m]'); if (b) set(+b.dataset.m); });
  set(2);
}

/* ───────────────────────── Boardroom charts ───────────────────────── */
function chartSVG(l) {
  const W = 560, H = 300;
  const axis = (ticks, x0, x1, y, fmt) => ticks.map((t, i) => {
    const x = x0 + ((x1 - x0) * i) / (ticks.length - 1);
    return `<line x1="${x}" x2="${x}" y1="40" y2="${y}" class="grid"/><text x="${x}" y="${y + 20}" class="ax" text-anchor="middle">${fmt(t)}</text>`;
  }).join('');
  if (l.viz === 'money') {
    const x0 = 40, x1 = 520, sc = (v) => ((x1 - x0) * v) / 16;
    const selR = l.id === 'recovered';
    return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="₹15 crore recovered, realised; ₹8 crore annual savings, projected. Same scale.">
      <defs><pattern id="hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="8" stroke="#B99A61" stroke-width="3"/></pattern></defs>
      ${axis([0, 4, 8, 12, 16], x0, x1, 250, (t) => `₹${t} Cr`)}
      <g class="${selR ? 'sel' : 'dim'}"><text x="${x0}" y="78" class="lab">Recovered · realised · one-off historical exercise</text>
      <rect x="${x0}" y="88" height="46" width="${sc(15)}" class="bar grow" rx="2"/><text x="${x0 + sc(15) - 10}" y="119" class="val" text-anchor="end">₹15 Cr</text></g>
      <g class="${selR ? 'dim' : 'sel'}"><text x="${x0}" y="168" class="lab">Annual savings · projected, not realised</text>
      <rect x="${x0}" y="178" height="46" width="${sc(8)}" class="bar proj grow" rx="2" fill="url(#hatch)"/><text x="${x0 + sc(8) + 10}" y="209" class="val">₹8 Cr</text></g>
    </svg>`;
  }
  if (l.viz === 'migrated') {
    const x0 = 40, x1 = 520, sc = (v) => ((x1 - x0) * v) / 100;
    return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="95 percent plus of traffic on dedicated merchant IDs after about five months">
      ${axis([0, 25, 50, 75, 100], x0, x1, 250, (t) => `${t}%`)}
      <text x="${x0}" y="110" class="lab">Share of traffic on dedicated MIDs, after ~5 months</text>
      <rect x="${x0}" y="122" height="56" width="${sc(100)}" class="track" rx="2"/>
      <rect x="${x0}" y="122" height="56" width="${sc(95)}" class="bar grow" rx="2"/>
      <text x="${x0 + sc(95) - 12}" y="158" class="val" text-anchor="end">95%+</text>
      <text x="${x0}" y="212" class="note">Moved in batches of ~360 merchants. Month-by-month progress not shown.</text>
    </svg>`;
  }
  if (l.viz === 'sr') {
    const y0 = 250, y1 = 50, sc = (v) => ((y0 - y1) * v) / 100;
    const grid = [0, 20, 40, 60, 80, 100].map((t) => `<line x1="60" x2="520" y1="${y0 - sc(t)}" y2="${y0 - sc(t)}" class="grid"/><text x="50" y="${y0 - sc(t) + 4}" class="ax" text-anchor="end">${t}%</text>`).join('');
    return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Success rate 78 percent before, 82 percent after: plus 4 percentage points. Axis starts at zero.">
      ${grid}
      <rect x="150" y="${y0 - sc(78)}" width="110" height="${sc(78)}" class="bar dimbar growy"/><text x="205" y="${y0 - sc(78) - 10}" class="val" text-anchor="middle">78%</text><text x="205" y="${y0 + 22}" class="ax" text-anchor="middle">Before</text>
      <rect x="320" y="${y0 - sc(82)}" width="110" height="${sc(82)}" class="bar growy"/><text x="375" y="${y0 - sc(82) - 10}" class="val" text-anchor="middle">82%</text><text x="375" y="${y0 + 22}" class="ax" text-anchor="middle">After the fix</text>
      <path d="M445 ${y0 - sc(78)} h18 V ${y0 - sc(82)} h-18" class="brk"/><text x="472" y="${y0 - sc(80) + 5}" class="val sm">+4 pp</text>
    </svg>`;
  }
  if (l.viz === 'tat') {
    const x0 = 150, x1 = 520, sc = (v) => x0 + ((x1 - x0) * v) / 16;
    const row = (y, name, b0, b1, a0, a1) => `
      <text x="20" y="${y + 5}" class="lab">${name}</text>
      <line x1="${sc(a0)}" x2="${sc(b1)}" y1="${y}" y2="${y}" class="conn grow-l"/>
      <rect x="${sc(b0) - 7}" y="${y - 7}" width="${sc(b1) - sc(b0) + 14}" height="14" rx="7" class="dot-b"/>
      <rect x="${sc(a0) - 7}" y="${y - 7}" width="${sc(a1) - sc(a0) + 14}" height="14" rx="7" class="dot-a slide" style="--from:${sc(b0) - sc(a0)}px"/>
      <text x="${sc(b1) + 14}" y="${y + 5}" class="ax">${b0 === b1 ? b0 : `${b0}–${b1}`} days</text>
      <text x="${sc(a0) - 14}" y="${y + 5}" class="val sm" text-anchor="end">${a0 === a1 ? a0 : `${a0}–${a1}`}</text>`;
    return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Cards onboarding 12 days to 5 to 6 days; netbanking 15 to 16 days to 8 days">
      ${axis([0, 4, 8, 12, 16], x0, x1, 250, (t) => `${t}d`)}
      ${row(110, 'Cards', 12, 12, 5, 6)}
      ${row(190, 'Netbanking', 15, 16, 8, 8)}
      <text x="20" y="60" class="note">Turnaround in days · grey = before · brass = after</text>
    </svg>`;
  }
  if (l.viz === 'foundit') {
    const x0 = 40, x1 = 520, sc = (v) => ((x1 - x0) * v) / 7;
    return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="₹6.94 lakh actual revenue, about ₹4 lakh B2B; 0.1 percent EBT margin">
      ${axis([0, 1, 2, 3, 4, 5, 6, 7], x0, x1, 250, (t) => `₹${t}L`)}
      <text x="${x0}" y="98" class="lab">Actual revenue in three months</text>
      <rect x="${x0}" y="108" height="52" width="${sc(4)}" class="bar grow"/>
      <rect x="${x0 + sc(4)}" y="108" height="52" width="${sc(2.94)}" class="bar dimbar grow d2"/>
      <text x="${x0 + 12}" y="140" class="val sm dark">~₹4 L B2B</text>
      <text x="${x0 + sc(4) + 12}" y="140" class="val sm dark">~₹2.94 L other</text>
      <text x="${x0 + sc(6.94) + 8}" y="140" class="val">₹6.94 L</text>
      <rect x="${x0}" y="186" height="14" width="2" class="bar"/><text x="${x0 + 10}" y="198" class="note">0.1% final EBT margin (drawn at 2px; true scale is thinner)</text>
    </svg>`;
  }
  return '';
}
const easelCaps = {
  money: 'One-off recovery and projected annual saving are different kinds of money, shown on one scale only to compare size.',
  migrated: 'Realised migration share. The ₹8 Cr saving it supports is a projection.',
  sr: 'Axis starts at zero, so the four-point gain is drawn at true size.',
  tat: 'Ranges are shown as ranges, not midpoints.',
  foundit: 'Actual pilot revenue. Split is approximate.',
};
function selectLedger(i, focus = false) {
  const l = ledger[i];
  $$('.lg-row').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.i === i)));
  const board = $('#easel');
  board.innerHTML = `<div class="easel-h"><p class="eyebrow">${esc(l.org)}</p>${stamp(l.status)}</div><p class="easel-t">${esc(l.label)}</p>${chartSVG(l)}`;
  $('#easelCap').innerHTML = `<span>${easelCaps[l.viz]}</span><a class="btn ghost sm" href="#/cases/${l.caseId}">Open the case →</a>`;
  raf2(() => board.classList.add('go'));
  board.classList.remove('go');
  const row = $(`.lg-row[data-i="${i}"]`);
  const spot = $('#brSpot');
  if (row && spot) {
    const r = row.getBoundingClientRect(), pr = $('#room-impact').getBoundingClientRect();
    spot.style.setProperty('--sy', `${r.top - pr.top + r.height / 2}px`);
  }
  if (focus) row?.focus();
}

/* ───────────────────────── room enter choreography ───────────────────────── */
const entered = {};
function enterRoom(id) {
  const el = sceneEl(id);
  el.classList.remove('on');
  raf2(() => el.classList.add('on'));
  if (id === 'impact') selectLedger(entered.impactSel ?? 0);
  if (id === 'products') { playRecon(); playMid(); }
  entered[id] = true;
}
function playRecon() {
  const d = $('#reconDemo'); if (!d) return;
  d.classList.remove('play'); void d.offsetWidth; d.classList.add('play');
}
let midTimer = 0;
function playMid() {
  const host = $('#mdTokens'); if (!host) return;
  clearTimeout(midTimer);
  host.innerHTML = '';
  const d = $('#midDemo'); d.classList.remove('play'); void d.offsetWidth; d.classList.add('play');
  if (!motion) return;
  let n = 0;
  const spawn = () => {
    if (!d.isConnected || $('#room-products').hidden) return;
    const t = document.createElement('i');
    t.className = 'tok' + (n === 7 ? ' review' : '');
    host.appendChild(t);
    t.addEventListener('animationend', () => t.remove());
    n++;
    if (n < 12) midTimer = setTimeout(spawn, 260);
  };
  spawn();
}

/* ───────────────────────── lobby camera ───────────────────────── */
const cam = { ry: 0, rx: 0, d: 0 };
const soft = { ry: 0, d: 0 };
const ptr = { x: 0, y: 0, sx: 0, sy: 0 };
let camLocked = false, lobbyLoop = 0, hoverRoom = null;
function applyCam() {
  const w = $('#world'); if (!w) return;
  $('#lobby').classList.toggle('locked', camLocked);
  w.style.transform = `translateZ(${P + cam.d}px) rotateX(${cam.rx + ptr.sy * -1.6}deg) rotateY(${cam.ry + ptr.sx * 3.2}deg)`;
  const fl = $('.floor'); if (fl) fl.style.opacity = String(Math.max(0, 1 - cam.d / 700));
  const pl = $$('.pillar');
  pl.forEach((p, i) => { p.style.transform = `translateX(${(i ? 1 : -1) * cam.d * 0.25 + ptr.sx * -26}px) scale(${1 + cam.d / 2400})`; });
  const ch = $('.chand'); if (ch) ch.style.transform = `translate(calc(-50% + ${ptr.sx * -10}px), ${-cam.d * 0.12}px)`;
}
// Adaptive quality: if the lobby is rendering slowly (old laptop, no GPU), drop the dust and the
// pointer parallax and let the camera settle in fewer frames. Door moves still play.
let lite = false, lastT = 0, slow = 0, seen = 0;
function sampleFrame(now) {
  if (lite || !lastT) { lastT = now; return; }
  const dt = now - lastT; lastT = now;
  if (dt > 250) return; // tab switch or first frame after idle
  seen++; if (dt > 42) slow++;
  if (seen >= 24) {
    if (slow / seen > 0.6) { lite = true; document.body.classList.add('lite'); stopDust(); ptr.x = ptr.y = 0; }
    seen = slow = 0;
  }
}
function loop(now) {
  lobbyLoop = 0;
  if ($('#lobby').hidden || isMobile()) { lastT = 0; return; }
  sampleFrame(now);
  const k = !motion ? 1 : lite ? 0.25 : 0.07;
  ptr.sx += (ptr.x - ptr.sx) * k; ptr.sy += (ptr.y - ptr.sy) * k;
  if (!camLocked) { cam.ry += (soft.ry - cam.ry) * k; cam.d += (soft.d - cam.d) * k; }
  const settled = !camLocked && Math.abs(ptr.x - ptr.sx) + Math.abs(ptr.y - ptr.sy) < 0.002 &&
    Math.abs(soft.ry - cam.ry) < 0.01 && Math.abs(soft.d - cam.d) < 0.3;
  if (settled) { ptr.sx = ptr.x; ptr.sy = ptr.y; cam.ry = soft.ry; cam.d = soft.d; applyCam(); lastT = 0; return; }
  applyCam();
  lobbyLoop = requestAnimationFrame(loop);
}
const startLoop = () => { if (!lobbyLoop) lobbyLoop = requestAnimationFrame(loop); };
function fitStage() {
  const st = $('#stage'); if (!st) return;
  const h = innerHeight - navH();
  const s = Math.min(innerWidth / 1380, h / 860);
  st.style.setProperty('--s', s.toFixed(4));
}
const navH = () => $('#nav').offsetHeight;
function focusDoor(id) {
  hoverRoom = id;
  const r = id && roomById[id];
  soft.ry = r ? r.angle * 0.32 : 0;
  soft.d = r ? 110 : 0;
  startLoop();
  $$('.door').forEach((d) => {
    d.classList.toggle('hot', d.dataset.room === id);
    d.classList.toggle('cold', !!id && d.dataset.room !== id);
  });
  const tip = $('#doorTip');
  if (r) {
    const door = $(`.door[data-room="${id}"]`).getBoundingClientRect(), st = $('#stage').getBoundingClientRect();
    const s = parseFloat(getComputedStyle($('#stage')).getPropertyValue('--s')) || 1;
    tip.innerHTML = `<b>${esc(r.label)}</b><span>${esc(r.hint)}</span>`;
    tip.style.left = `${Math.min(1440, Math.max(160, (door.left + door.width / 2 - st.left) / s))}px`;
    tip.style.top = `${(door.bottom - st.top) / s + 18}px`;
    tip.classList.add('on');
  } else tip.classList.remove('on');
}
function setLeaf(id, v) {
  const d = $(`.door[data-room="${id}"]`); if (!d) return;
  if (v === 0) d.style.removeProperty('--open'); else d.style.setProperty('--open', v);
}

/* ───────────────────────── dust ───────────────────────── */
let dustRAF = 0;
function startDust() {
  const cv = $('#dust'); if (!cv || !motion || lite || isMobile()) return;
  const ctx = cv.getContext('2d');
  const dpr = Math.min(devicePixelRatio || 1, 1.5);
  const fit = () => { cv.width = cv.clientWidth * dpr; cv.height = cv.clientHeight * dpr; };
  fit();
  const motes = Array.from({ length: 46 }, () => ({ x: Math.random(), y: Math.random(), r: Math.random() * 1.4 + 0.4, v: Math.random() * 0.00012 + 0.00004, p: Math.random() * 6 }));
  cancelAnimationFrame(dustRAF);
  const draw = (t) => {
    if ($('#lobby').hidden || !motion) { dustRAF = 0; ctx.clearRect(0, 0, cv.width, cv.height); return; }
    if (cv.width !== Math.round(cv.clientWidth * dpr)) fit();
    ctx.clearRect(0, 0, cv.width, cv.height);
    for (const m of motes) {
      m.y -= m.v * 16; m.x += Math.sin(t / 3000 + m.p) * 0.00008;
      if (m.y < -0.02) { m.y = 1.02; m.x = Math.random(); }
      const light = Math.max(0, 1 - Math.abs(m.x - 0.5) * 1.6) * (0.25 + 0.75 * (1 - m.y));
      ctx.fillStyle = `rgba(242,214,160,${0.08 + light * 0.32})`;
      ctx.beginPath(); ctx.arc(m.x * cv.width, m.y * cv.height, m.r * dpr, 0, 7); ctx.fill();
    }
    dustRAF = requestAnimationFrame(draw);
  };
  dustRAF = requestAnimationFrame(draw);
}
const stopDust = () => { cancelAnimationFrame(dustRAF); dustRAF = 0; };

/* ───────────────────────── views & routing ───────────────────────── */
const state = { shown: null, pending: null, under: 'cases', openCase: null, filter: 'all' };
const keyOf = (v) => (v.view === 'room' ? v.room : v.view);

function parse(hash) {
  const p = (hash || '').replace(/^#\/?/, '').split('/').filter(Boolean);
  if (!p.length || p[0] === 'lobby') return { view: 'lobby' };
  if (p[0] === 'entrance') return { view: 'entrance' };
  if (p[0] === 'quick') return { view: 'quick' };
  if (p[0] === 'contact') return { view: 'room', room: 'about', focus: 'contact' };
  if (p[0] === 'cases' && p[1] && caseById[p[1]]) return { view: 'room', room: null, caseId: p[1] };
  if (roomById[p[0]]) return { view: 'room', room: p[0] };
  return { view: 'lobby' };
}

function setVisible(key) {
  ['entrance', 'lobby', 'quick', ...rooms.map((r) => r.id)].forEach((k) => {
    const el = sceneEl(k);
    const on = k === key;
    el.hidden = !on;
    if (on) { el.style.opacity = ''; el.style.transform = ''; el.style.filter = ''; }
  });
  document.body.dataset.view = key;
  setNavActive(key);
  if (key === 'lobby') { fitStage(); startLoop(); startDust(); } else stopDust();
}
function setNavActive(key) {
  $$('#links a').forEach((a) => {
    const on = a.dataset.room === key;
    a.classList.toggle('on', on);
    if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  });
  $('#quickBtn').classList.toggle('on', key === 'quick');
}

function applyStatic(v) {
  const key = keyOf(v);
  clearAnims(document.body);
  $('#fly').className = 'fly'; $('#fly').innerHTML = '';
  $$('.bloom').forEach((b) => b.remove());
  camLocked = false;
  if (key === 'lobby') { cam.ry = 0; cam.d = 0; soft.ry = 0; soft.d = 0; rooms.forEach((r) => setLeaf(r.id, 0)); focusDoor(null); }
  setVisible(key);
  if (v.view === 'room') enterRoom(v.room);
  state.shown = { ...v };
}

function focusScene(v) {
  const key = keyOf(v);
  let t = null;
  if (key === 'lobby') t = isMobile() ? $('.lob-mob h1') : $('#lobbyTitle');
  else if (key === 'quick') t = $('#quickTitle');
  else if (key === 'entrance') t = $('#enterBtn');
  else t = v.focus === 'contact' ? $('#contact') : $('.room-title', sceneEl(key));
  if (t) { if (!t.hasAttribute('tabindex') && !/^(A|BUTTON)$/.test(t.tagName)) t.setAttribute('tabindex', '-1'); t.focus({ preventScroll: true }); }
  if (v.focus === 'contact') {
    const c = $('#contact');
    c?.scrollIntoView({ block: 'center', behavior: motion ? 'smooth' : 'auto' });
    c?.classList.remove('ping'); void c?.offsetWidth; c?.classList.add('ping');
  } else if (key !== 'lobby' && key !== 'entrance') sceneEl(key).scrollTop = 0;
  const label = key === 'lobby' ? 'Lobby' : key === 'quick' ? 'Quick view' : key === 'entrance' ? 'Entrance' : `${roomById[key].label}, ${roomById[key].name}`;
  document.title = key === 'lobby' || key === 'entrance' ? `${profile.name} · ${profile.club}` : `${label.split(',')[0]} · ${profile.name}`;
  $('#live').textContent = label;
}

let navTok = 0;
async function navigate(target) {
  const tok = ++navTok;
  if (state.pending) { finishAll(); applyStatic(state.pending); }
  finishAll();

  // A case URL opens a dossier over the room you are in (or the Archive).
  if (target.caseId) {
    const under = state.shown?.view === 'room' ? state.shown.room : 'cases';
    target = { view: 'room', room: under, caseId: target.caseId };
  }
  const from = state.shown;
  const fromKey = from ? keyOf(from) : null, toKey = keyOf(target);

  if (state.openCase && state.openCase !== target.caseId) await closeDossier(!target.caseId);
  if (tok !== navTok) return;

  if (fromKey !== toKey) {
    state.pending = target;
    setNavActive(toKey);
    if (!from || !motion) applyStatic(target);
    else await transition(fromKey, toKey, target, tok);
    if (tok !== navTok) return;
    state.pending = null;
    if (state.shown && keyOf(state.shown) !== toKey) applyStatic(target);
    state.shown = { ...target };
    if (!target.caseId) focusScene(target);
  } else {
    state.shown = { ...target };
    if (target.focus) focusScene(target);
  }
  if (target.caseId && state.openCase !== target.caseId) openDossier(target.caseId);
  if (toKey !== 'entrance') sessionStorage.setItem('nj-entered', '1');
}

async function transition(fromKey, toKey, target, tok) {
  const fromEl = sceneEl(fromKey), toEl = sceneEl(toKey);
  const isRoom = (k) => !!roomById[k];
  // 1. Entrance → lobby: the hidden door swings open and the camera walks through.
  if (fromKey === 'entrance' && toKey === 'lobby' && !isMobile()) return entranceToLobby(tok);
  // 2. Lobby → room through its door.
  if (fromKey === 'lobby' && isRoom(toKey)) return isMobile() ? mobileIn(toKey, tok) : lobbyToRoom(toKey, target, tok);
  // 3. Room → lobby: back out through the same door.
  if (isRoom(fromKey) && toKey === 'lobby' && !isMobile()) return roomToLobby(fromKey, tok);
  // 4. Room → room: walk around the rotunda, left or right.
  if (isRoom(fromKey) && isRoom(toKey)) return roomToRoom(fromKey, toKey, target, tok);
  // 5. Everything else: a short cross-fade.
  toEl.hidden = false; toEl.style.opacity = '0';
  if (isRoom(toKey)) enterRoom(toKey);
  if (toKey === 'lobby') { applyStatic({ view: 'lobby' }); return; }
  await all([
    anim(fromEl, [{ opacity: 1 }, { opacity: 0 }], { duration: 220, easing: 'ease-out' }),
    anim(toEl, [{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 320, delay: 80, easing: 'cubic-bezier(.2,.8,.2,1)' }),
  ]);
  if (tok !== navTok) return;
  applyStatic(target);
}

async function entranceToLobby(tok) {
  const ent = $('#entrance'), door = $('#entDoor'), scene = $('#entScene');
  const lob = $('#lobby');
  lob.hidden = false; fitStage();
  lob.style.opacity = '0';
  cam.d = 380; cam.ry = 0; soft.d = 0; soft.ry = 0; camLocked = true; applyCam(); startLoop();
  ent.classList.add('opening');
  await all([
    anim(door, [{ transform: 'rotateY(0deg)' }, { transform: 'rotateY(-104deg)' }], { duration: 1050, easing: 'cubic-bezier(.62,0,.18,1)' }),
    anim($('.ent-leak'), [{ opacity: 0, transform: 'scaleX(.05)' }, { opacity: 1, transform: 'scaleX(1)' }], { duration: 900, easing: 'cubic-bezier(.5,0,.2,1)' }),
    anim($('.ent-actions'), [{ opacity: 1 }, { opacity: 0 }], { duration: 300 }),
    anim(scene, [{ transform: 'scale(1)' }, { transform: 'scale(1)', offset: 0.42 }, { transform: 'scale(2.6)', opacity: 1, offset: 0.9 }, { transform: 'scale(2.9)', opacity: 0 }], { duration: 1500, easing: 'cubic-bezier(.55,0,.35,1)' }),
    anim(lob, [{ opacity: 0 }, { opacity: 0, offset: 0.55 }, { opacity: 1 }], { duration: 1500, easing: 'linear' }),
    tween(1100, (k) => { cam.d = 380 * (1 - k); applyCam(); }, ease.out, 650),
  ]);
  ent.classList.remove('opening');
  if (tok !== navTok) return;
  applyStatic({ view: 'lobby' });
}

function bloom(color, x, y, dur, delay = 0) {
  const b = document.createElement('div');
  b.className = 'bloom';
  b.style.setProperty('--c', color);
  b.style.setProperty('--x', `${x}px`); b.style.setProperty('--y', `${y}px`);
  document.body.appendChild(b);
  return anim(b, [{ opacity: 0, transform: 'scale(.4)' }, { opacity: 1, transform: 'scale(1.2)', offset: 0.55 }, { opacity: 0, transform: 'scale(1.6)' }], { duration: dur, delay, easing: 'cubic-bezier(.4,0,.2,1)' }).then(() => b.remove());
}
const roomLight = { impact: '#c98d6e', ventures: '#d7a960', cases: '#c9b57a', products: '#c4b494', about: '#e0b97e' };

function flyPlaque(fromRect, toEl, html, dur, delay = 0) {
  const fly = $('#fly');
  const to = toEl.getBoundingClientRect();
  fly.innerHTML = html; fly.className = 'fly on';
  Object.assign(fly.style, { left: `${to.left}px`, top: `${to.top}px`, width: `${to.width}px`, height: `${to.height}px` });
  const sx = fromRect.width / to.width, sy = fromRect.height / to.height;
  toEl.style.opacity = '0';
  return anim(fly, [
    { transform: `translate(${fromRect.left - to.left}px, ${fromRect.top - to.top}px) scale(${sx}, ${sy})`, opacity: 0.0 },
    { opacity: 1, offset: 0.12 },
    { transform: 'none', opacity: 1 },
  ], { duration: dur, delay, easing: 'cubic-bezier(.65,0,.2,1)' }).then(() => { toEl.style.opacity = ''; fly.className = 'fly'; });
}

async function lobbyToRoom(id, target, tok) {
  const r = roomById[id], door = $(`.door[data-room="${id}"]`), roomEl = sceneEl(id);
  // A focused 3D element that flies past the camera stalls Chrome's compositor; drop focus first.
  if (document.activeElement?.closest?.('#lobby')) document.activeElement.blur();
  camLocked = true;
  focusDoor(id);
  $('#doorTip').classList.remove('on');
  const ry0 = cam.ry, d0 = cam.d;
  await tween(520, (k) => { cam.ry = ry0 + (r.angle - ry0) * k; cam.d = d0 + (200 - d0) * k; setLeaf(id, k * 0.9); applyCam(); }, ease.inOut);
  if (tok !== navTok) return;
  const plRect = door.querySelector('.d-plaque').getBoundingClientRect();
  const dr = door.getBoundingClientRect();
  roomEl.hidden = false; roomEl.style.opacity = '0'; roomEl.scrollTop = 0;
  enterRoom(id);
  const head = $('.room-plaque', roomEl);
  const flyP = flyPlaque(plRect, head, head.innerHTML, 900, 60);
  const bl = bloom(roomLight[id], dr.left + dr.width / 2, dr.top + dr.height * 0.45, 900, 120);
  await all([
    tween(620, (k) => { cam.d = 200 + (R - 420 - 200) * k; setLeaf(id, 0.9 + 0.1 * k); applyCam(); }, ease.in),
    anim(roomEl, [{ opacity: 0, transform: 'scale(1.07)', filter: 'blur(8px) brightness(1.6)' }, { opacity: 1, transform: 'none', filter: 'none' }], { duration: 560, delay: 420, easing: 'cubic-bezier(.2,.8,.2,1)' }),
    anim($('#lobby'), [{ opacity: 1 }, { opacity: 0 }], { duration: 300, delay: 520 }),
    flyP, bl,
  ]);
  if (tok !== navTok) return;
  applyStatic(target);
}

async function roomToLobby(id, tok) {
  const r = roomById[id], roomEl = sceneEl(id), lob = $('#lobby');
  lob.hidden = false; lob.style.opacity = '1'; fitStage();
  camLocked = true; cam.ry = r.angle; cam.d = R - 420; setLeaf(id, 1); applyCam(); startLoop(); startDust();
  focusDoor(id); $('#doorTip').classList.remove('on');
  roomEl.style.zIndex = '3';
  await all([
    anim(roomEl, [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'scale(.94)', filter: 'blur(4px)' }], { duration: 380, easing: 'cubic-bezier(.4,0,.6,1)' }),
    tween(900, (k) => { cam.d = (R - 420) * (1 - k); cam.ry = r.angle * (1 - k); applyCam(); }, ease.out, 120),
    tween(520, (k) => setLeaf(id, 1 - k), ease.inOut, 520),
  ]);
  roomEl.style.zIndex = '';
  if (tok !== navTok) return;
  applyStatic({ view: 'lobby' });
}

async function mobileIn(id, tok) {
  const roomEl = sceneEl(id), row = $(`.dir-row[data-room="${id}"]`);
  roomEl.hidden = false; enterRoom(id);
  const rr = row?.getBoundingClientRect();
  const y = rr ? rr.top - navH() : 200;
  await all([
    anim(roomEl, [{ clipPath: `inset(${y}px 0 calc(100% - ${y + (rr?.height || 60)}px) 0)`, opacity: 0.6 }, { clipPath: 'inset(0 0 0 0)', opacity: 1 }], { duration: 520, easing: 'cubic-bezier(.65,0,.2,1)' }),
  ]);
  if (tok !== navTok) return;
  applyStatic({ view: 'room', room: id });
}

async function roomToRoom(a, b, target, tok) {
  const A = sceneEl(a), B = sceneEl(b);
  const dir = Math.sign(roomById[b].angle - roomById[a].angle) || 1;
  B.hidden = false; B.scrollTop = 0; enterRoom(b);
  const pl = $('.room-plaque', A).getBoundingClientRect();
  const flyP = isMobile() ? Promise.resolve() : flyPlaque(pl, $('.room-plaque', B), $('.room-plaque', B).innerHTML, 640);
  await all([
    anim(A, [{ transform: 'perspective(1400px)', opacity: 1 }, { transform: `perspective(1400px) translateX(${-dir * 16}%) rotateY(${dir * 14}deg) scale(.96)`, opacity: 0 }], { duration: 520, easing: 'cubic-bezier(.55,0,.4,1)' }),
    anim(B, [{ transform: `perspective(1400px) translateX(${dir * 18}%) rotateY(${-dir * 14}deg) scale(.96)`, opacity: 0 }, { transform: 'perspective(1400px)', opacity: 1 }], { duration: 640, delay: 110, easing: 'cubic-bezier(.2,.75,.2,1)' }),
    flyP,
  ]);
  if (tok !== navTok) return;
  applyStatic(target);
}

/* ───────────────────────── dossier open / close ───────────────────────── */
let lastFolderFocus = null;
async function openDossier(id) {
  const c = caseById[id]; const dz = $('#dossier');
  state.openCase = id;
  dz.innerHTML = dossierHTML(c);
  dz.hidden = false;
  document.body.classList.add('modal');
  if (c.viz === 'needstates') nsViz($('#nsViz'));
  const panel = $('#dzPanel');
  const folder = $(`.folder[data-case="${id}"]`);
  const src = folder && !sceneEl('cases').hidden ? folder : null;
  lastFolderFocus = document.activeElement;
  panel.scrollTop = 0;
  if (motion && src) {
    const a = src.getBoundingClientRect(), b = panel.getBoundingClientRect();
    const fly = $('#fly');
    fly.className = 'fly folder-fly on'; fly.innerHTML = `<span class="ff-k">No. ${c.no} · ${esc(c.kind)}</span><span class="ff-t">${esc(c.title)}</span>`;
    Object.assign(fly.style, { left: `${b.left}px`, top: `${b.top}px`, width: `${b.width}px`, height: `${b.height}px` });
    panel.style.opacity = '0';
    src.style.visibility = 'hidden';
    await all([
      anim(fly, [{ transform: `translate(${a.left - b.left}px, ${a.top - b.top}px) scale(${a.width / b.width}, ${a.height / b.height})` }, { transform: 'none' }], { duration: 520, easing: 'cubic-bezier(.65,0,.15,1)' }),
      anim($('.dz-scrim'), [{ opacity: 0 }, { opacity: 1 }], { duration: 420 }),
    ]);
    if (state.openCase !== id) return;
    fly.className = 'fly'; clearAnims(fly);
    panel.style.opacity = '';
    src.style.visibility = '';
    anim(panel, [{ opacity: 0.4 }, { opacity: 1 }], { duration: 180 });
    anim($('.dz-body'), [{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 320, easing: 'cubic-bezier(.2,.8,.2,1)' });
  } else if (motion) {
    anim($('.dz-scrim'), [{ opacity: 0 }, { opacity: 1 }], { duration: 260 });
    anim(panel, [{ opacity: 0, transform: 'translateY(24px) scale(.98)' }, { opacity: 1, transform: 'none' }], { duration: 380, easing: 'cubic-bezier(.2,.8,.2,1)' });
  }
  $('.dz-x').focus({ preventScroll: true });
  document.title = `${c.title} · ${profile.name}`;
}
async function closeDossier(animate = true) {
  const dz = $('#dossier'); if (dz.hidden) { state.openCase = null; return; }
  const id = state.openCase; state.openCase = null;
  const panel = $('#dzPanel');
  const folder = $(`.folder[data-case="${id}"]`);
  if (animate && motion && panel) {
    if (folder && !sceneEl('cases').hidden) {
      const a = folder.getBoundingClientRect(), b = panel.getBoundingClientRect();
      const fly = $('#fly');
      fly.className = 'fly folder-fly on';
      Object.assign(fly.style, { left: `${b.left}px`, top: `${b.top}px`, width: `${b.width}px`, height: `${b.height}px` });
      panel.style.opacity = '0';
      folder.style.visibility = 'hidden';
      await all([
        anim(fly, [{ transform: 'none' }, { transform: `translate(${a.left - b.left}px, ${a.top - b.top}px) scale(${a.width / b.width}, ${a.height / b.height})` }], { duration: 420, easing: 'cubic-bezier(.5,0,.2,1)' }),
        anim($('.dz-scrim'), [{ opacity: 1 }, { opacity: 0 }], { duration: 360 }),
      ]);
      folder.style.visibility = '';
      $('#fly').className = 'fly'; clearAnims($('#fly'));
    } else {
      await all([
        anim(panel, [{ opacity: 1 }, { opacity: 0, transform: 'translateY(16px)' }], { duration: 220 }),
        anim($('.dz-scrim'), [{ opacity: 1 }, { opacity: 0 }], { duration: 220 }),
      ]);
    }
  }
  if (state.openCase) return; // a newer dossier opened meanwhile
  dz.hidden = true; dz.innerHTML = '';
  document.body.classList.remove('modal');
  const back = folder || lastFolderFocus;
  back?.focus?.({ preventScroll: true });
}
function closeToRoom() {
  const room = state.shown?.room || 'cases';
  location.hash = `#/${room}`;
}

/* ───────────────────────── archive filter ───────────────────────── */
async function setFilter(f) {
  if (f === state.filter) return;
  state.filter = f;
  $$('.tabf[data-f]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.f === f)));
  const lis = $$('#folders .f-li');
  const first = new Map(lis.filter((l) => !l.hidden).map((l) => [l, l.getBoundingClientRect()]));
  const keep = (l) => f === 'all' || caseById[l.dataset.id].roles.includes(f);
  const leaving = lis.filter((l) => !l.hidden && !keep(l));
  await all(leaving.map((l) => anim(l, [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(26px) scale(.96)' }], { duration: 180, easing: 'ease-in' })));
  if (state.filter !== f) return;
  lis.forEach((l) => { clearAnims(l); l.hidden = !keep(l); });
  const n = lis.filter((l) => !l.hidden).length;
  $('#arCount').textContent = `${n} file${n === 1 ? '' : 's'}${f === 'all' ? '' : ` for ${roleName[f]}`}`;
  lis.filter((l) => !l.hidden).forEach((l, i) => {
    const a = first.get(l), b = l.getBoundingClientRect();
    if (a) anim(l, [{ transform: `translate(${a.left - b.left}px, ${a.top - b.top}px)` }, { transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.2,.8,.2,1)' });
    else anim(l, [{ opacity: 0, transform: 'translateY(-18px)' }, { opacity: 1, transform: 'none' }], { duration: 360, delay: i * 30, easing: 'cubic-bezier(.2,.8,.2,1)' });
  });
}

/* ───────────────────────── events ───────────────────────── */
function bind() {
  addEventListener('hashchange', () => navigate(parse(location.hash)));
  document.addEventListener('click', (e) => {
    const go = e.target.closest('[data-go]');
    if (go) { e.preventDefault(); location.hash = go.dataset.go; return; }
    const door = e.target.closest('.door');
    if (door) { location.hash = `#/${door.dataset.room}`; return; }
    const f = e.target.closest('.folder');
    if (f) { location.hash = `#/cases/${f.dataset.case}`; return; }
    const co = e.target.closest('[data-case-open]');
    if (co) { location.hash = `#/cases/${co.dataset.caseOpen}`; return; }
    const lg = e.target.closest('.lg-row');
    if (lg) { entered.impactSel = +lg.dataset.i; selectLedger(+lg.dataset.i); return; }
    const tf = e.target.closest('.tabf[data-f]');
    if (tf) { setFilter(tf.dataset.f); return; }
    if (e.target.closest('[data-close]')) { closeToRoom(); return; }
    const rp = e.target.closest('[data-replay]');
    if (rp) { rp.dataset.replay === 'recon' ? playRecon() : playMid(); return; }
    const cp = e.target.closest('[data-copy]');
    if (cp) { navigator.clipboard?.writeText(cp.dataset.copy).then(() => { cp.textContent = 'Copied'; setTimeout(() => (cp.textContent = 'Copy'), 1600); }); return; }
    if (e.target.closest('#links a')) closeMenu();
  });
  $('#enterBtn').addEventListener('click', () => { location.hash = '#/lobby'; });
  $('#menuBtn').addEventListener('click', () => {
    const open = !$('#links').classList.contains('open');
    $('#links').classList.toggle('open', open);
    $('#menuBtn').setAttribute('aria-expanded', String(open));
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (state.openCase) { e.preventDefault(); closeToRoom(); }
      else if ($('#links').classList.contains('open')) closeMenu();
    }
    if (e.key === 'Tab' && state.openCase) trapFocus(e);
    if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && e.target.classList?.contains('lg-row')) {
      e.preventDefault();
      const i = (+e.target.dataset.i + (e.key === 'ArrowDown' ? 1 : -1) + ledger.length) % ledger.length;
      entered.impactSel = i; selectLedger(i, true);
    }
    if ((e.key === 'ArrowLeft' || e.key === 'ArrowRight') && e.target.classList?.contains('door')) {
      const order = rooms.map((r) => r.id);
      const i = order.indexOf(e.target.dataset.room) + (e.key === 'ArrowRight' ? 1 : -1);
      const nx = $(`.door[data-room="${order[(i + order.length) % order.length]}"]`);
      nx?.focus();
    }
  });
  // Lobby hover/focus: the camera turns toward the door you consider.
  const lob = $('#lobby');
  lob.addEventListener('pointermove', (e) => {
    if (!lite) { ptr.x = (e.clientX / innerWidth - 0.5) * 2; ptr.y = (e.clientY / innerHeight - 0.5) * 2; startLoop(); }
    const d = e.target.closest('.door');
    if ((d?.dataset.room || null) !== hoverRoom && !camLocked) focusDoor(d?.dataset.room || null);
  });
  lob.addEventListener('pointerleave', () => { ptr.x = 0; ptr.y = 0; startLoop(); if (!camLocked) focusDoor(null); });
  lob.addEventListener('focusin', (e) => { const d = e.target.closest('.door'); if (d && !camLocked) focusDoor(d.dataset.room); });
  lob.addEventListener('focusout', (e) => { if (e.target.closest('.door') && !camLocked) focusDoor(null); });
  addEventListener('resize', () => { fitStage(); if (state.shown?.room === 'impact') selectLedger(entered.impactSel ?? 0); });
}
function closeMenu() { $('#links').classList.remove('open'); $('#menuBtn').setAttribute('aria-expanded', 'false'); }
function trapFocus(e) {
  const f = $$('#dzPanel a[href], #dzPanel button, #dzPanel summary, #dzPanel [tabindex]:not([tabindex="-1"])').filter((x) => x.offsetParent !== null);
  if (!f.length) return;
  const first = f[0], last = f[f.length - 1];
  if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
}
/* ───────────────────────── boot ───────────────────────── */
function boot() {
  renderNav(); renderEntrance(); renderLobby();
  renderImpact(); renderCases(); renderVentures(); renderProducts(); renderAbout(); renderQuick();
  bind();
  const h = location.hash;
  const first = !sessionStorage.getItem('nj-entered');
  let v = parse(h);
  if ((!h || h === '#' || h === '#/') && first) v = { view: 'entrance' };
  if (v.caseId) { applyStatic({ view: 'room', room: 'cases' }); openDossier(v.caseId); state.shown = { view: 'room', room: 'cases', caseId: v.caseId }; }
  else { applyStatic(v); focusScene(v); }
  if (v.view !== 'entrance') sessionStorage.setItem('nj-entered', '1');
  document.documentElement.classList.add('ready');
}
boot();
