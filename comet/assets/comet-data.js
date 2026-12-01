/* =========================================================
   Comet-specific layer on top of data.js (the shared case content).
   Comet facts come from public sources only and are labelled Sourced.
   ========================================================= */
(function () {
  var D = window.NJ;

  D.person.location = "Gurgaon · open to relocating to Bengaluru";

  /* Drop numbers: the order cases appear in The Vault */
  D.dropOrder = ["h2h", "perfora", "reconos", "pp-routing", "wowworld", "mid", "foundit", "prolectro", "routeiq", "pp-golive", "pp-recon", "pp-migration", "pp-launches"];

  /* Vault filters, framed around the JD */
  D.vcats = [
    { id: "all",     name: "All drops" },
    { id: "ecom",    name: "E-commerce & D2C" },
    { id: "exp",     name: "Metrics & experiments" },
    { id: "research",name: "User research" },
    { id: "pricing", name: "Pricing & packaging" },
    { id: "checkout",name: "Payments & checkout" },
    { id: "build",   name: "0→1 builds" },
    { id: "phonepe", name: "PhonePe" }
  ];
  D.vmap = {
    h2h:        ["exp", "research", "pricing", "build"],
    perfora:    ["ecom", "exp", "checkout"],
    reconos:    ["ecom", "build", "checkout"],
    "pp-routing": ["exp", "checkout", "phonepe"],
    wowworld:   ["ecom", "pricing", "research"],
    mid:        ["build"],
    foundit:    ["ecom"],
    prolectro:  ["research", "pricing", "ecom"],
    routeiq:    ["checkout", "build"],
    "pp-golive":  ["phonepe", "build"],
    "pp-recon":   ["phonepe", "checkout"],
    "pp-migration": ["phonepe", "checkout"],
    "pp-launches":  ["phonepe", "build"]
  };

  /* Why each case matters at Comet */
  var C = {
    h2h: "My most recent launch, end to end: 60+ interviews, a pricing pivot, packaging, launch and the funnel experiments after it. Monthly sign-ups grew 4.6× (65→300) organically, and a free résumé audit took paid conversion to ~8%. Comet's notify-me forms, the Find-your-model quiz and a women's-first launch are funnels of the same kind: measure every step, then fix the leakiest one first.",
    perfora: "Comet's ad spend rose 2.3× to ₹21.5 Cr in FY26, about 29% of revenue, and it spent roughly ₹1.15 for every rupee of revenue (Sourced). Perfora had the same shape: more spend, and profit that didn't follow. The plan I pitched fixes conversion, delivery and repeat buying before buying more traffic, and releases new budget only to channels that pay back.",
    reconos: "Comet ships free both ways in India, offers COD and free size exchanges, and paid ₹7 Cr for warehousing and fulfilment in FY26 (Sourced). Every exchange is two more courier legs, each billed against a rate card. ReconOS audits exactly those bills (weight disputes, return charges on delivered orders, COD fees on prepaid ones) for Shopify D2C brands, the stack Comet's own store runs on.",
    "pp-routing": "Travel payment success from ~78% to ~82%, found through SQL failure analysis by bank, instrument, MCC and error code, then A/B tested routes on split traffic. Drop-day checkout is the same problem squeezed into ten minutes: which payment method, which gateway, and what each failed attempt costs.",
    wowworld: "I owned pricing and SKU-level unit economics: a ladder from a ₹10 trial to a ₹99 habit, contribution for every SKU, and a pilot with gates. Comet is going from 4 silhouettes to 8, including a women's-first model (Sourced). Each new silhouette needs the same calls: where it sits against the ₹4,299 core range and the limited drops, and what contribution it must earn before it scales.",
    mid: "Comet plans to go from about 12 retail touchpoints to 20 stores by the end of FY27, and from 4 models to 8 (Sourced). Every store opening and every new model touches design, tooling, sourcing, retail ops, marketing and tech. A tracker that can say a launch is late, but not whose time it was, is how a store or a drop slips by a month. This system answers that.",
    foundit: "A D2C brand with real stock, real cash and a weekly P&L. Two lessons carry straight to Comet. First, restock by what sells: across 100+ colourways you need a product-level P&L, not a brand-level one. Second, look for the second channel. ~₹4 L of our ₹6.94 L came from corporate gifting, which Comet also sells (Sourced: its bulk-orders desk).",
    prolectro: "Research I ran myself: 101 respondents, segmented to find the people who had bought once and quit. For a ₹4,299 sneaker, the second pair is where D2C economics turn. The first research I'd want to run at Comet: who bought once and didn't come back, and what stopped them (fit, colourway, price, or a drop they missed).",
    routeiq: "Comet's drops sell out in minutes (Sourced: founder interview). In a sell-out, a failed payment costs no revenue, because the next buyer takes the pair. It costs trust: the buyer who paid and failed blames the brand. On the core range, the same failure is lost revenue. This PRD weighs success rate against cost and latency, and drop day needs both views.",
    "pp-golive": "Onboarding TAT cut by 53% (Cards) by digitising a 10-stage workflow on Salesforce, and 25–30 minute setups replaced by 360-merchant batches. Opening stores 13 to 20 is the same kind of multi-team checklist with a date attached.",
    "pp-recon": "Money that drifts rather than disappears: COD remittances, refunds on returns, gateway settlements, international duties paid on the customer's behalf. At Comet's scale, small drift per order becomes a line item.",
    "pp-migration": "Phased rollouts with live guardrails. It's how I'd move Comet to a new checkout, warehouse or courier without customers feeling a dip.",
    "pp-launches": "Partner requirements, UAT and go-live coordination with 5+ banks and PSPs. Comet's integrations (gateways, couriers, DHL for international) and its collaborations (UNO, Monopoly, Marvel) are partner launches of the same kind (Sourced: The Vault, FAQ)."
  };
  D.products.forEach(function (p) { p.comet = C[p.id] || p.pfm; });

  /* Fit check: the JD, line by line */
  D.fit = {
    want: [
      { req: "2+ years of product management (analytics, consulting or entrepreneurship considered if strongly product-oriented)",
        fit: "true", ev: "~3 years: two at PhonePe on payment conversion, internal platforms (Salesforce onboarding, bulk configuration) and partner integrations; ten months taking H2H from discovery to launch at Cogent; plus ReconOS (live MVP) and MID Procurement (live prototype) as founder and product lead. The titles say Analyst and APM. The work was product.", drops: ["pp-routing", "h2h", "reconos"] },
      { req: "A track record of shipping products or features and moving key metrics",
        fit: "true", ev: "Travel payment success from ~78% to ~82% (PhonePe). ~$95K gross bookings in 2 months and monthly sign-ups up 4.6× (H2H). Onboarding TAT cut 53% for Cards. All labelled Result.", drops: ["pp-routing", "h2h", "pp-golive"] },
      { req: "Strong product thinking and prioritisation; trade-offs under ambiguity",
        fit: "true", ev: "Narrowed ReconOS from mid-market finance teams to Shopify founders. Pivoted H2H from pay-after-placement to upfront pricing. Wrote six deliberate non-goals into RouteIQ. Every one is a written trade-off.", drops: ["reconos", "h2h", "routeiq"] },
      { req: "Strong analytics: SQL or analytics tools; rigorous about validating hypotheses",
        fit: "true", ev: "SQL dashboards tracking success by bank, instrument, MCC and error code, which guided routing decisions. A driver tree that bridges ₹3 Cr to ₹6 Cr, with two randomised tests and kill criteria. A 211-user regression for my dissertation.", drops: ["pp-routing", "perfora"] },
      { req: "Direct engagement with users to understand their needs",
        fit: "true", ev: "60+ user interviews (H2H). A 101-person survey I designed and segmented (Prolectro). On-camera shopper interviews (WOW! World). Weekends behind a stall selling to real customers (Found It).", drops: ["h2h", "prolectro", "foundit"] },
      { req: "Stakeholder management across engineering, design, marketing and operations",
        fit: "true", ev: "Growth, Engineering, Success and Testing at PhonePe, plus cross-team sign-off on Salesforce requirements and 5+ bank and PSP partners. SLAs, SOPs and hand-offs across 3 teams on H2H. Pitched plans to two CEOs (Perfora, WOW! Momo).", drops: ["pp-launches", "h2h", "perfora"] },
      { req: "Experience in e-commerce (a strong plus)",
        fit: "true", ev: "A D2C growth plan for a ₹3 Cr/month website (RTO, checkout, AOV, repeat). Ran a D2C brand on Shiprocket with a weekly P&L. Built a revenue-recovery product for Shopify D2C brands. Travel checkout success at PhonePe.", drops: ["perfora", "foundit", "reconos"] },
      { req: "Mentor junior PMs or APMs and raise the bar for product quality",
        fit: "stretch", ev: "Close, but not PMs yet. I mentored and trained analysts at PhonePe on payment workflows, routing and bank-partner onboarding (2024–25), led 30+ members as Operations Head of the HR club and Mime Head of the theatre club, and defined the SLAs and SOPs three teams worked to at Cogent. I raise the bar through written PRDs, tests and labelled numbers.", drops: ["pp-routing", "h2h"] }
    ],
    doo: [
      { req: "Own the product roadmap for your area, with priorities tied to business and user outcomes",
        ev: "Perfora's six-month roadmap: three phases, each with an owner, leading KPIs and a gate before more money is spent.", drops: ["perfora"] },
      { req: "Turn ambiguous problems into well-defined bets and drive them from discovery to launch",
        ev: "H2H went from an ISA idea to a paid launch with upfront pricing and packages, and ReconOS from a vague reconciliation pain to a live audit.", drops: ["h2h", "reconos"] },
      { req: "Define success metrics, run experiments, make data-backed decisions",
        ev: "A/B tested payment routes on split traffic, scaling what showed measured uplift. Sign-up flow on H2H (drop-off from 72% to 45%). RouteIQ's success metrics plus four guardrails.", drops: ["pp-routing", "h2h", "routeiq"] },
      { req: "Lead user research and use insights to shape strategy",
        ev: "Prolectro's whole strategy came from one survey finding: 41 of 74 people had quit protein powder, so we built for the quitters.", drops: ["prolectro", "h2h"] },
      { req: "Align engineering, design, marketing and operations; manage stakeholders up to founders",
        ev: "A 10-stage onboarding workflow digitised on Salesforce with cross-team sign-off; 5+ bank and PSP integrations; two CEO pitches.", drops: ["pp-golive", "pp-launches", "wowworld"] },
      { req: "Mentor junior PMs or APMs",
        ev: "Mentored and trained analysts at PhonePe; not PMs yet. See the Fit check above.", drops: ["pp-routing"] }
    ]
  };

  /* Comet, from public sources */
  D.cometFacts = [
    { v: "₹74 Cr", l: "FY26 revenue, 2.6× FY25's ₹29 Cr", p: "sourced" },
    { v: "₹9 Cr", l: "FY26 loss before tax; ~₹1.15 spent per ₹1 of revenue", p: "sourced" },
    { v: "₹21.5 Cr", l: "FY26 advertising, ~29% of revenue", p: "sourced" },
    { v: "₹100 Cr", l: "Series B, Sept 2026, led by Verlinvest", p: "sourced" },
    { v: "4 → 8", l: "silhouettes planned, including a women's-first model", p: "sourced" },
    { v: "~12 → 20", l: "retail touchpoints today → stores targeted by end of FY27", p: "sourced" }
  ];

  /* First 90 days: hypotheses from public info only */
  D.pilot = [
    { n: "01", t: "Treat drop day as a product, not a campaign",
      s: "A new Vault drop every one to two months, in very limited quantities. Drops sell out within minutes and are never restocked. A notify-me form collects name, size, phone, email and city.",
      w: "The notify-me list is a demand forecast by size, so it can tell you how many pairs of each size the next drop and the core range need. The ten-minute window needs a checkout built for the rush: payment success under load, a short inventory hold at checkout, and bot checks. In a sell-out a failed payment costs trust, not revenue, so measure it as a fairness metric.",
      m: ["Payment success in the drop window", "Notify-me → checkout reach", "Unmet demand by size"],
      ev: ["pp-routing", "routeiq"] },
    { n: "02", t: "Get the fit right before the box ships",
      s: "Free returns and exchanges in India, a 7-day trial, sizing built for broad Indian feet, a Find-your-model quiz and size guides for each silhouette. ₹7 Cr went on warehousing and fulfilment in FY26.",
      w: "Every size exchange costs two courier legs and keeps a happy customer waiting a week. Recommend a size from the shopper's last Comet pair and the silhouette's own fit notes, then track exchange rate by silhouette × size to find which size guides are wrong.",
      m: ["Exchange rate by silhouette × size", "Quiz → purchase conversion", "Days from order to a pair that fits"],
      ev: ["perfora", "reconos"] },
    { n: "03", t: "Make the second pair the growth engine",
      s: "Advertising rose 2.3× to ₹21.5 Cr (~29% of revenue). Loss before tax doubled to ₹9 Cr. Starting price is ₹4,299.",
      w: "Repeat buyers and referrals cost far less than new paid traffic, and drops are a natural reason to come back. Test an early-access window for past buyers before a drop goes public, and release new ad budget only to channels whose payback clears the bar.",
      m: ["90-day repeat rate", "Share of revenue from repeat buyers", "Blended CAC payback (orders)"],
      ev: ["perfora", "prolectro", "h2h"] },
    { n: "04", t: "One customer across the store and the site",
      s: "About 12 retail touchpoints now, 20 stores targeted by FY27. Returns and exchanges go back only through the channel you bought from. Accounts can already be merged by phone number.",
      w: "Use the store as a fitting room for the website: try a silhouette on, save your size, and order any colourway online. Then let online orders be exchanged in store. It cuts exchanges, and it tells you what each new store does for online sales in its city.",
      m: ["Online buyers who visited a store", "Cross-channel exchanges", "Online revenue lift in store cities"],
      ev: ["mid", "pp-golive"] },
    { n: "05", t: "Gate the 4 → 8 silhouette expansion",
      s: "Four models today with plans for eight, a women's-first model with its own sole tooling, and proprietary moulds funded by the Series B.",
      w: "Tooling is a one-time bet, so commit the gates before the first pair ships: sell-through at 30 and 60 days by size, return and exchange rate, and contribution per pair against the core range. Then scale on what sells, as the WOW! World pilot did.",
      m: ["Sell-through at 30 / 60 days", "Contribution per pair", "Size-curve accuracy"],
      ev: ["wowworld", "foundit"] }
  ];

  D.sources = [
    ["D2C Insider Pulse: Comet revenue grows 2.6× to ₹74 Cr in FY26 (18 Nov 2026)", "https://pulse.d2cinsider.com/comet-revenue-grows-2-6x-to-%E2%82%B974-crore-in-fy26-as-sneaker-brand-expands-retail-presence/"],
    ["Apparel Resources: Comet FY26 revenue and losses (17 Nov 2026)", "https://apparelresources.com/business-news/retail/sneaker-brand-comet-revenue-jumps-2-6x-rs-74-crore-fy-26-losses-double/"],
    ["Entrackr: Comet raising ₹99 Cr led by Verlinvest (2 Sep 2026)", "https://entrackr.com/exclusive/exclusive-sneaker-brand-comet-raising-rs-99-cr-at-over-3x-valuation-premium-12482900"],
    ["wearcomet.com: FAQ (drops, sizing, returns, COD, international)", "https://www.wearcomet.com/pages/faq"],
    ["wearcomet.com: The Vault (24 numbered drops)", "https://www.wearcomet.com/pages/vault"]
  ];

  D.faq = [
    ["Why Comet?",
     "Comet is a product company that happens to sell sneakers. Drops that sell out in minutes, a 7-day trial with free exchanges, a size quiz, stores that have to work with the website, and a catalogue doubling from 4 silhouettes to 8 all come down to funnels, checkout, fit and unit economics. I've worked on each of those: payment success at PhonePe, a D2C growth plan built around RTO, checkout and repeat buying, and a launch that grew monthly sign-ups 4.6× organically. And the business is at the point the JD describes: ₹74 Cr of revenue growing 2.6×, a fresh ₹100 Cr, and a ₹9 Cr loss that better product decisions can close."],
    ["Your titles say Analyst and Assistant Project Manager. Why a PM role?",
     "Because the work was product work. At PhonePe I lifted travel payment success from ~78% to ~82%, A/B tested payment routes, took bulk configuration from prototype to rollout, and defined requirements and led UAT on Salesforce workflows. At Cogent I took H2H from discovery to a paid launch (~$95K gross bookings in 2 months). I've also built ReconOS (a live MVP) and MID Procurement (a live prototype) as founder and product lead. That adds up to about three years, and the JD explicitly considers adjacent backgrounds that are strongly product-oriented."],
    ["The JD asks for mentoring junior PMs. Have you?",
     "Not PMs yet, and the Fit check says so. I mentored and trained analysts at PhonePe on payment workflows, routing and bank-partner onboarding, led 30+ members across two college clubs, and defined the SLAs and SOPs three teams worked to at Cogent. What I'd bring from day one is a high bar on writing things down: PRDs with non-goals, tests with kill criteria, and numbers labelled by where they came from."],
    ["Bengaluru, in-office?",
     "Yes. I lived and worked in Bengaluru for five years (Christ University, then PhonePe in Bengaluru) and I'm open to relocating back for this role."],
    ["What e-commerce experience do you have?",
     "A D2C growth plan for a brand doing ₹3 Cr a month on its website (RTO, COD, checkout, AOV and repeat), pitched to the CEO. Co-founding a D2C brand that did ₹6.94 L in three months on a weekly P&L, ~₹4 L of it B2B. ReconOS, a live product for Shopify D2C brands that audits courier and gateway charges. Before that, travel checkout success at PhonePe (~78% to ~82%)."],
    ["What do the Result / Built / Modelled / Target / Sourced labels mean?",
     "Every number says where it came from. Result: achieved. Built: a working product you can open. Modelled: my own assumption, stated. Target: a success criterion. Sourced: external, public or survey data. If something didn't launch, the page says so."],
    ["Is any Comet data used here?",
     "No internal data. Comet facts come from public filings as reported in the press, and from wearcomet.com, and they're labelled Sourced with links at the bottom of the First 90 days section. Everything I say I'd do is a hypothesis to test, not a finding."]
  ];
})();
