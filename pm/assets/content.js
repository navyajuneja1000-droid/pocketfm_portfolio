/* =========================================================
   navya — the product · PM portfolio content layer
   Case facts come from data.js (window.NJ). This file adds the
   product framing: stages, skill flags, the career changelog.
   ========================================================= */
(function () {
  const NJ = window.NJ;

  const flags = [
    { id: "discovery", name: "Discovery & research", desc: "Interviews, surveys, workflow mapping, finding the real problem" },
    { id: "pricing", name: "Pricing & monetisation", desc: "Tiers, price ladders, willingness to pay, unit economics" },
    { id: "experiment", name: "Experimentation", desc: "A/B tests, randomised betas, kill criteria, funnel fixes" },
    { id: "payments", name: "Payments & fintech", desc: "Routing, reconciliation, gateways, success rates" },
    { id: "data", name: "Data & modelling", desc: "SQL dashboards, driver trees, P&Ls, market sizing" },
    { id: "zero", name: "0→1 building", desc: "Shipping working products end to end, from spec to live" },
    { id: "execution", name: "Execution & delivery", desc: "Migrations, launches, SLAs, cross-team go-lives" },
    { id: "gtm", name: "Go-to-market", desc: "Positioning, personas, launch plans, channels" }
  ];

  /* stage: live = live & iterating · shipped = shipped with results · spec = spec'd / pitched */
  const layer = {
    reconos: {
      stage: "live", flags: ["zero", "payments", "discovery", "data"],
      outcome: "17 leakage checks, live",
      lens: "Narrowing the buyer is what made it buildable. The first scope had a real problem and the wrong customer. And 'Claim vs Check' is a product decision: finding less and being right about it is the product."
    },
    mid: {
      stage: "live", flags: ["zero", "execution", "payments", "data"],
      outcome: "99.0% bank replies auto-applied",
      lens: "Getting the unit of work right (merchant + MCC + acquirer) made every downstream metric honest. I chose a per-request timeline over a pie chart, because the pie chart would have been arithmetically wrong."
    },
    h2h: {
      stage: "shipped", flags: ["pricing", "experiment", "discovery", "gtm", "execution"],
      outcome: "~$110K in 2 months · 6x ROAS",
      lens: "Growth came from fixing the funnel, not from budget. Tiers named for where the buyer is stuck turned the upgrade into a diagnosis instead of an upsell."
    },
    "pp-routing": {
      stage: "shipped", flags: ["payments", "experiment", "data"],
      outcome: "₹8 Cr saved a year",
      lens: "Payment success rate is a growth metric, not ops hygiene. Weekly decisions from SQL dashboards, every route change A/B tested."
    },
    "pp-recon": {
      stage: "shipped", flags: ["payments", "data", "execution"],
      outcome: "₹15+ Cr recovered",
      lens: "The expensive failures are quiet: money that drifts rather than disappears. This is the problem that later became ReconOS."
    },
    "pp-migration": {
      stage: "shipped", flags: ["execution", "payments"],
      outcome: "95% traffic moved in 3 months",
      lens: "Big migrations are won by phasing and monitoring, not by a launch date. Shift in tranches, watch the guardrails, never let users feel a dip."
    },
    "pp-golive": {
      stage: "shipped", flags: ["execution", "discovery", "payments"],
      outcome: "53% faster go-live",
      lens: "Mapping the workflow before fixing it: 10 stages across teams showed where the days went. Faster go-live is a growth lever, not an ops metric."
    },
    "pp-launches": {
      stage: "shipped", flags: ["execution", "payments", "gtm"],
      outcome: "4 network launches",
      lens: "Owning requirements, UAT and go-live with external partners (banks, networks, PSPs) is most of what launching a payment capability takes."
    },
    foundit: {
      stage: "shipped", flags: ["gtm", "execution", "data"],
      outcome: "₹6.94 L revenue · 10.1% EBT",
      lens: "Real customers, real cash and a weekly P&L. 62% of revenue came from a channel nobody planned for, which is why I always look for the second channel."
    },
    routeiq: {
      stage: "spec", flags: ["payments", "discovery", "data"],
      outcome: "≥ 2 pp success-rate target",
      lens: "The PRD names no algorithm on purpose: a PM says what and why and lets engineering decide how. Six non-goals are scope discipline written down."
    },
    perfora: {
      stage: "spec", flags: ["experiment", "data", "gtm"],
      outcome: "₹3 → ₹6 Cr/month plan",
      lens: "More spend wasn't the answer. Customers leaked at checkout, at the doorstep and after the first order. Fix the leaks, then release budget only to channels whose payback clears the bar."
    },
    wowworld: {
      stage: "spec", flags: ["pricing", "discovery", "gtm", "data"],
      outcome: "₹5.2 Cr SOM · placed 3rd",
      lens: "A ₹10 sachet to an ₹89 carton is a ladder from impulse to habit. Market size was built up from the pilot, not taken as a share of India."
    },
    prolectro: {
      stage: "spec", flags: ["discovery", "pricing", "gtm"],
      outcome: "Built for the 23% who quit",
      lens: "Designed for the people who left, around the exact reason they left. And honest about the evidence: 101 respondents is directional, so the next step is a pilot."
    }
  };

  const stages = {
    live: { name: "Live & iterating", short: "Live", desc: "Products I built that you can open today" },
    shipped: { name: "Shipped", short: "Shipped", desc: "Launched, with results on the board" },
    spec: { name: "Spec'd & pitched", short: "Spec'd", desc: "PRDs, plans and pitches, with stated assumptions" }
  };

  /* Career as release notes, newest first */
  const releases = [
    {
      v: "3.0", tag: "latest", date: "2026 – present", org: "Masters' Union", logo: "assets/logos/masters-union.svg",
      title: "PGP in Technology & Business Management, plus live builds",
      body: "Moved into building: two products I built end to end and shipped, two revenue-earning ventures, and strategy pitched to CEOs.",
      changes: [
        ["new", "ReconOS, a revenue-recovery product for D2C brands, is live with 17 leakage checks and 57 engine tests", "reconos"],
        ["new", "MID Procurement, an event-sourced ops system with 283 tests, is a live build", "mid"],
        ["new", "Found It: ₹6.94 L revenue in 3 months at 10.1% EBT, run on a weekly P&L", "foundit"],
        ["new", "WOW! World category strategy placed 3rd, pitched to WOW! Momo's CEO", "wowworld"],
        ["improved", "Perfora growth plan, ₹3 Cr → ₹6 Cr a month, pitched to Perfora's CEO", "perfora"],
        ["new", "RouteIQ PRD and prototype for dynamic payment routing", "routeiq"]
      ]
    },
    {
      v: "2.5", date: "Aug 2025 – Jun 2026", org: "Cogent Infotech", logo: "assets/logos/cogent.svg",
      title: "Assistant Project Manager, Product Development",
      body: "Took H2H, an expert-led US career-prep program, from pay-after-placement to upfront pricing, then launched it and ran the growth experiments.",
      changes: [
        ["new", "Launched H2H to 2 personas across 5 US states: ~$110K in 2 months at 6x ROAS", "h2h"],
        ["improved", "Sign-ups 4.6×: form drop-off cut from 72% to 45%, 18% of drop-offs recovered by email", "h2h"],
        ["improved", "Pricing pivot from ISA to upfront tiers ($499 to $1,300); 22% of $499 buyers upgraded", "h2h"],
        ["new", "0–100 LinkedIn scoring model on 5 metrics that anchored all 3 tiers", "h2h"],
        ["fixed", "On-time delivery held at 90% across 150+ orders with SLAs and SOPs for 3 teams", "h2h"]
      ]
    },
    {
      v: "2.0", date: "Jul 2024 – Jun 2025", org: "PhonePe", logo: "assets/logos/phonepe.svg",
      title: "Senior Operations Analyst, Product & Payments",
      body: "Promoted. Owned integrations, routing and onboarding for ₹500+ Cr TPV travel merchants, including ixigo and MakeMyTrip.",
      changes: [
        ["improved", "₹8 Cr saved a year by optimising acquiring-bank allocation and routing", "pp-routing"],
        ["improved", "+4 pp travel payment success from A/B-tested routes", "pp-routing"],
        ["fixed", "₹15+ Cr recovered by tracing reconciliation mismatches with Finance and Recon", "pp-recon"],
        ["new", "95% of payment traffic migrated across acquiring banks in 3 months", "pp-migration"],
        ["new", "4 network launches: CVV-less, PAR API, Visa Direct, MoneySend", "pp-launches"]
      ]
    },
    {
      v: "1.0", date: "Jun 2023 – Jun 2024", org: "PhonePe", logo: "assets/logos/phonepe.svg",
      title: "Operations Analyst, Payments",
      body: "First production release. Merchant onboarding, bank integrations and the go-live process.",
      changes: [
        ["fixed", "Go-live turnaround cut 53% (Cards) and 40% (NetBanking) by mapping a 10-stage workflow", "pp-golive"],
        ["new", "360 merchant go-lives in one upload, from requirements for a bulk config tool", "pp-golive"],
        ["new", "5+ bank and PSP integrations: requirements, UAT and go-live", "pp-launches"]
      ]
    },
    {
      v: "0.9", tag: "beta", date: "2020 – 2023", org: "Christ University", logo: "assets/logos/christ.svg",
      title: "BBA (Hons), Finance · GPA 9.07/10",
      body: "Dissertation on UPI adoption in India: 211 users, 7 behavioural constructs, regression in SPSS. Trust, usability and perceived usefulness came out as the drivers. Head of the theatre club.",
      changes: []
    },
    {
      v: "0.1", tag: "alpha", date: "2018", org: "Saint Kabir Public School", logo: "assets/logos/school.svg",
      title: "CBSE Class XII (Commerce) · 94.8%",
      body: "Outclass Team President.",
      changes: []
    }
  ];

  const builds = [
    { id: "reconos", name: "ReconOS", url: "https://www.reconos.in", host: "reconos.in", status: "Live", note: "17 checks · 6 gateways · 9 couriers" },
    { id: "mid", name: "MID Procurement", url: "https://workflowmidprocurement.vercel.app/", host: "workflowmidprocurement.vercel.app", status: "Live build", note: "Event-sourced · 283 tests" },
    { id: "routeiq", name: "RouteIQ", url: "https://route-wise-ai-51.lovable.app", host: "route-wise-ai-51.lovable.app", status: "Prototype", note: "Dynamic routing PRD" },
    { id: "prolectro", name: "Prolectro", url: "https://partner-project-glow.lovable.app", host: "partner-project-glow.lovable.app", status: "Waitlist", note: "GTM waitlist page" }
  ];

  const kpis = [
    { v: 8, pre: "₹", suf: " Cr/yr", label: "saved by payment routing", prov: "result", id: "pp-routing", spark: [4, 6, 5, 9, 11, 10, 15, 18] },
    { v: 15, pre: "₹", suf: "+ Cr", label: "recovered in reconciliation", prov: "result", id: "pp-recon", spark: [3, 5, 8, 7, 12, 14, 16, 19] },
    { v: 110, pre: "~$", suf: "K", label: "0→1 launch revenue in 2 months", prov: "result", id: "h2h", spark: [1, 2, 4, 7, 11, 14, 17, 20] },
    { v: 4.6, pre: "", suf: "×", label: "sign-ups from funnel fixes", prov: "result", id: "h2h", dec: 1, spark: [2, 2, 3, 5, 9, 12, 15, 19] }
  ];

  const roles = ["Product Manager", "0→1 builder", "payments PM", "pricing nerd", "growth PM"];

  const toolkit = ["SQL dashboards", "A/B testing", "PRDs & specs", "Driver trees", "Unit economics", "Financial modelling", "Survey design", "SPSS regression", "Prototyping", "Workflow mapping"];

  const faq = [
    ["What roles am I looking for?", "Product Manager and APM roles, especially on 0→1 teams, payments and fintech, pricing and monetisation, or growth. I'm comfortable in both the spreadsheet and the spec."],
    ["What do Result / Built / Modelled mean?", "Every number on this site says where it came from. Result: achieved. Built: a working product you can open. Modelled: my own assumption, stated. Target: a success criterion. Sourced: external or survey data. If something didn't launch, it says so."],
    ["Is any employer data reproduced here?", "No. Figures are as stated on my CV. Underlying transaction data and internal documents belong to the companies and are not reproduced."],
    ["Where are you based?", "Gurgaon, India. Open to relocating."]
  ];

  const P = NJ.person;
  const mail = (subject, body) => `mailto:${P.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body || "")}`;

  const plans = [
    { name: "Coffee chat", price: "₹0", per: "15 min", desc: "A quick intro: what you're building, what I've shipped, and whether there's a fit.",
      feats: ["Video or phone", "Any time zone", "No prep needed"], cta: "Book a chat",
      href: mail("Coffee chat with Navya", "Hi Navya,\n\nI came across your product portfolio and would like a quick 15-minute chat.\n\n") },
    { name: "Case deep-dive", price: "₹0", per: "45 min", hot: true, desc: "Pick any PRD on the roadmap and I'll walk you through the trade-offs, the numbers and what I'd do differently.",
      feats: ["Live walk-through", "Models & decks shared", "Q&A on any decision"], cta: "Pick a case",
      href: mail("Case deep-dive with Navya", "Hi Navya,\n\nI'd like a walk-through of this case: \n\n") },
    { name: "Hire", price: "Let's talk", per: "full-time", desc: "A product manager who ships, measures and iterates, from discovery to launch.",
      feats: ["PM / APM roles", "Gurgaon · open to relocating", "Résumé one click away"], cta: "Contact sales",
      href: mail("PM role for Navya", "Hi Navya,\n\nWe're hiring for a product role and would like to talk.\n\nRole: \nTeam: \n") }
  ];

  window.PM = { flags, layer, stages, releases, builds, kpis, roles, toolkit, faq, plans, mail };
})();
