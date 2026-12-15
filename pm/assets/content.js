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
      outcome: "15+ leakage checks, live",
      lens: "Narrowing the buyer is what made it buildable. The first scope had a real problem and the wrong customer. And 'Claim vs Check' is a product decision: finding less and being right about it is the product."
    },
    mid: {
      stage: "live", flags: ["zero", "execution", "payments", "data"],
      outcome: "99% automated in synthetic tests",
      lens: "Getting the unit of work right (merchant + MCC + acquirer) made every downstream metric honest. I chose a per-request timeline over a pie chart, because the pie chart would have been arithmetically wrong."
    },
    h2h: {
      stage: "shipped", flags: ["pricing", "experiment", "discovery", "gtm", "execution"],
      outcome: "~$95K gross bookings in 2 months",
      lens: "Growth came from fixing the funnel: drop-off from 72% to 45%, then a free first step and a cleaner checkout. And tiers named for where the buyer is stuck make the recommendation a diagnosis instead of an upsell."
    },
    "pp-routing": {
      stage: "shipped", flags: ["payments", "experiment", "data"],
      outcome: "₹8 Cr/yr projected savings",
      lens: "Payment economics has two levers: what each transaction costs and whether it succeeds. Model the first, trace the second across every failure dimension, and A/B test a route change on split traffic before it scales."
    },
    "pp-recon": {
      stage: "shipped", flags: ["payments", "data", "execution"],
      outcome: "₹15 Cr excess charges recovered",
      lens: "The expensive failures are quiet: a rate that doesn't match the agreement, charged month after month. Two years of MDR data is where it shows up. This is the problem that later became ReconOS."
    },
    "pp-migration": {
      stage: "shipped", flags: ["execution", "payments"],
      outcome: "95%+ card traffic in ~5 months",
      lens: "Routing can only be as smart as the plumbing underneath it. Moving card traffic onto MCC-based MIDs is what made merchant-level routing possible."
    },
    "pp-golive": {
      stage: "shipped", flags: ["execution", "discovery", "payments"],
      outcome: "53% faster onboarding",
      lens: "A 10-stage workflow with SLA tracking showed where the days went. Faster onboarding is a growth lever, not an ops metric."
    },
    "pp-launches": {
      stage: "shipped", flags: ["execution", "payments"],
      outcome: "5 bank & PSP integrations",
      lens: "Settlement files, refund TATs and response codes are the product, as far as a partner is concerned. Owning requirements, UAT and launch with banks and PSPs is most of what a payment integration takes."
    },
    foundit: {
      stage: "shipped", flags: ["gtm", "execution", "data"],
      outcome: "₹6.94 L sales · 10.1% EBT",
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
      outcome: "₹5.2 Cr SOM · 3rd of 60+",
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
      v: "3.0", tag: "latest", date: "2026 – 2027", org: "Masters' Union", logo: "assets/logos/masters-union.svg",
      title: "PGP in Technology & Business Management, plus live builds",
      body: "Moved into building: two revenue-generating ventures (₹7.3 L combined), two products I built end to end and put live, and strategy pitched to CEOs.",
      changes: [
        ["new", "ReconOS, a revenue-assurance product for D2C brands, is a live MVP: 15+ leakage checks across 9 couriers and 6 gateways, 57 engine tests", "reconos"],
        ["new", "MID Procurement Automation, a live prototype for 6 acquirers: 99% automation at 100% precision in synthetic tests (1,250 records, 626 bank emails)", "mid"],
        ["new", "Found It: ₹6.94 L in sales in 3 months, owning ~₹4 L of B2B revenue across 3 product categories", "foundit"],
        ["new", "WOW! World category strategy placed 3rd of 60+ teams, pitched to WOW! Momo's CEO", "wowworld"],
        ["improved", "Perfora: a 2x revenue growth strategy to ₹6 Cr a month through checkout, RTO and retention, pitched to the CEO", "perfora"],
        ["new", "RouteIQ PRD and prototype for dynamic payment routing", "routeiq"]
      ]
    },
    {
      v: "2.5", date: "Aug 2025 – Jun 2026", org: "Cogent Infotech", logo: "assets/logos/cogent.svg",
      title: "Assistant Project Manager, Product Development",
      body: "Took H2H, a US career-prep product, through discovery, MVP, pricing, launch and growth, moving it from pay-after-placement to fixed upfront pricing.",
      changes: [
        ["new", "Launched H2H: ~$95K in gross bookings in 2 months, from a launch roadmap, pricing and packages I defined", "h2h"],
        ["improved", "Monthly sign-ups 4.6× (65 → 300), with funnel drop-off cut from 72% to 45%", "h2h"],
        ["improved", "~8% paid conversion (120 of 1,580) from a free résumé audit and checkout fixes", "h2h"],
        ["new", "Pivot from ISA to fixed upfront pricing, validated by 60+ user interviews and 15+ competitor reviews", "h2h"],
        ["new", "MVP success metrics, 20 US states prioritised, journeys for 2 personas, 4 teams aligned", "h2h"]
      ]
    },
    {
      v: "2.0", date: "Jul 2024 – Jun 2025", org: "PhonePe", logo: "assets/logos/phonepe.svg",
      title: "Senior Operations Analyst, Product & Payments",
      body: "Promoted. Merchant payment platform scalability, transaction reliability and payment economics.",
      changes: [
        ["fixed", "₹15 Cr in excess charges recovered by reconciling 2 years of MDR data and resolving rate and MCC gaps", "pp-recon"],
        ["new", "₹8 Cr in projected annual savings identified by modelling merchant MDR differences and expected volumes", "pp-routing"],
        ["new", "95%+ of card traffic migrated in ~5 months to dedicated MCC-based MIDs, enabling merchant-level routing", "pp-migration"],
        ["improved", "Travel payment success 78% → 82%, from offer-mapping gaps found via SQL and validated fixes", "pp-routing"],
        ["improved", "Acquiring routes A/B tested on split traffic; failures analysed across 5 dimensions", "pp-routing"]
      ]
    },
    {
      v: "1.0", date: "Jun 2023 – Jun 2024", org: "PhonePe", logo: "assets/logos/phonepe.svg",
      title: "Operations Analyst, Payments",
      body: "First production release. Merchant onboarding workflows and payment platform integrations.",
      changes: [
        ["fixed", "Onboarding TAT cut 53% (Cards) and 40% (NetBanking) via a 10-stage Salesforce workflow with SLA tracking", "pp-golive"],
        ["new", "360 merchant setups in one run, by defining bulk configuration needs and validating routing", "pp-golive"],
        ["new", "5 bank and PSP integrations across Cards and NetBanking, from requirements to UAT and launch", "pp-launches"]
      ]
    },
    {
      v: "0.9", tag: "beta", date: "2020 – 2023", org: "Christ University", logo: "assets/logos/christ.svg",
      title: "BBA (Hons), Finance · GPA 9.07/10",
      body: "Dissertation on UPI adoption in India (sole researcher): 211 users across 7 constructs in SPSS. Trust and usability came out as the drivers. Head of Live Illusion Productions, the theatre club.",
      changes: []
    },
    {
      v: "0.1", tag: "alpha", date: "2020", org: "Saint Kabir Public School", logo: "assets/logos/school.svg",
      title: "CBSE Class XII (Commerce) · 94.8%",
      body: "Ranked in the top 5% of the batch. Outclass Team President.",
      changes: []
    },
    {
      v: "0.0", tag: "init", date: "2018", org: "The Gurukul School", logo: "assets/logos/school.svg",
      title: "CBSE Class X · 93.4%",
      body: "Initial commit. Senior School Prefect.",
      changes: []
    }
  ];

  const builds = [
    { id: "reconos", name: "ReconOS", url: "https://www.reconos.in", host: "reconos.in", status: "Live", note: "15+ checks · 6 gateways · 9 couriers" },
    { id: "mid", name: "MID Procurement", url: "https://workflowmidprocurement.vercel.app/", host: "workflowmidprocurement.vercel.app", status: "Live prototype", note: "6 acquirers · 99% automated in synthetic tests" },
    { id: "routeiq", name: "RouteIQ", url: "https://route-wise-ai-51.lovable.app", host: "route-wise-ai-51.lovable.app", status: "Prototype", note: "Dynamic routing PRD" },
    { id: "prolectro", name: "Prolectro", url: "https://partner-project-glow.lovable.app", host: "partner-project-glow.lovable.app", status: "Waitlist", note: "GTM waitlist page" }
  ];

  const kpis = [
    { v: 15, pre: "₹", suf: " Cr", label: "excess charges recovered (2 yrs of MDR data)", prov: "result", id: "pp-recon", spark: [3, 5, 8, 7, 12, 14, 16, 19] },
    { v: 8, pre: "₹", suf: " Cr/yr", label: "projected savings identified", prov: "result", id: "pp-routing", spark: [4, 6, 5, 9, 11, 10, 15, 18] },
    { v: 95, pre: "~$", suf: "K", label: "gross bookings in 2 months, 0→1 launch", prov: "result", id: "h2h", spark: [1, 2, 4, 7, 11, 14, 17, 20] },
    { v: 4.6, pre: "", suf: "×", label: "monthly sign-ups (65 → 300)", prov: "result", id: "h2h", dec: 1, spark: [2, 2, 3, 5, 9, 12, 15, 19] }
  ];

  const roles = ["Product Manager", "0→1 builder", "payments PM", "pricing nerd", "growth PM"];

  const toolkit = ["SQL dashboards", "A/B testing", "PRDs & specs", "Driver trees", "Unit economics", "Financial modelling", "Survey design", "SPSS", "Prototyping", "Workflow mapping"];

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
