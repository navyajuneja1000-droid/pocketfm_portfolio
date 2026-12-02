/* =========================================================
   Airtel Payments Bank layer on top of data.js (shared case content,
   reconciled to the CV). APB facts come from public sources only and
   are labelled Sourced.
   ========================================================= */
(function () {
  var D = window.NJ;
  D.person.location = "Gurgaon";

  /* Claim order: most relevant to an insurance PM first */
  D.claimOrder = ["pp-routing", "h2h", "pp-recon", "mid", "pp-launches", "pp-golive", "wowworld", "prolectro", "reconos", "pp-migration", "perfora", "routeiq", "foundit"];

  D.vcats = [
    { id: "all",      name: "All claims" },
    { id: "pay",      name: "Payments & renewals" },
    { id: "partner",  name: "Partners & ecosystem" },
    { id: "research", name: "User research" },
    { id: "pricing",  name: "Pricing & packaging" },
    { id: "data",     name: "Data & experiments" },
    { id: "build",    name: "Concept to launch" }
  ];
  D.vmap = {
    "pp-routing":   ["pay", "data"],
    h2h:            ["pricing", "research", "build", "data"],
    "pp-recon":     ["pay", "partner"],
    mid:            ["partner", "build"],
    "pp-launches":  ["partner", "build"],
    "pp-golive":    ["partner", "build"],
    wowworld:       ["pricing", "research"],
    prolectro:      ["research", "pricing"],
    reconos:        ["pay", "build", "partner"],
    "pp-migration": ["pay", "partner"],
    perfora:        ["data", "pay"],
    routeiq:        ["pay", "build"],
    foundit:        ["pricing"]
  };

  /* Why each case matters for APB's insurance vertical */
  var A = {
    "pp-routing": "Suraksha renews once a year by auto-debit from the savings balance, with a retry window if it fails (Sourced). That makes renewal a payment-success problem. I lifted travel payment success from ~78% to ~82% by cutting failures by bank, instrument and error code in SQL, then A/B tested routes before scaling. A renewal debit can be worked on the same way: by reason code, timing and retry.",
    h2h: "Taking H2H from pay-after-placement to upfront pricing meant asking customers to pay for something they had expected to get differently. That is close to the move from a free ₹2L accident cover, discontinued from 1 March 2026, to a paid ₹249 Suraksha plan (Sourced). 60+ interviews, a payback analysis, packages named for where the buyer is stuck, and ~8% paid conversion off a free first step.",
    "pp-recon": "As a corporate agent, APB collects premium and remits it to insurers like ICICI Lombard and Bajaj General (Sourced). Every policy is a premium, a remittance, a commission and a status that must agree across two systems. I recovered ₹15 Cr of payment-processing leakage at PhonePe through reconciliation analysis and bank-partner negotiation.",
    mid: "Six acquiring banks, each with their own file formats, replies and SLAs, turned into one workflow with intake checks and request-level TAT. A multi-insurer shelf (health, accident, cyber, life) has the same shape: one partner layer, different rules per insurer, and a clock on every hand-off.",
    "pp-launches": "Partner requirements, UAT and go-live coordination across 5+ banks and PSPs. The JD asks for someone who can co-build with ecosystem players and work with risk and compliance. This is the work I did day to day.",
    "pp-golive": "I cut onboarding TAT by 53% for Cards by digitising a 10-stage workflow on Salesforce, with automated SLA-breach tracking. With 5 lakh+ banking points selling insurance (Sourced), the retailer journey from pitch to consent to policy works best as a designed workflow, not a script.",
    wowworld: "A ladder from a ₹10 sachet to try, to an ₹89 carton to keep. Micro-insurance is sold the same way: a small, instant first cover at the banking point, and a better-value annual plan once the customer trusts it. I owned pricing, unit economics and SOM, and placed 3rd of 60+ teams.",
    prolectro: "41 of 74 people who had tried protein powder had quit, so we designed for the reason they quit. The insurance version is the lapsed policyholder: why didn't a Suraksha customer renew? Was it balance, understanding, or value? That's the first research I'd want to run.",
    reconos: "A live product I built that checks two partners' charges against what was agreed, then drafts the claim. The same instinct, checking what a partner says against what actually happened, applies to premium remittance and commission statements from insurers.",
    "pp-migration": "Moving 95%+ of card traffic to dedicated MIDs in ~5 months, in phases, with live monitoring. Moving millions of customers from a discontinued free cover to an opt-in plan needs the same discipline: cohorts, guardrails and no surprises.",
    perfora: "A gated roadmap with an owner, leading KPIs and a decision before each phase, plus two randomised tests with kill criteria. That's how I'd write a quarterly insurance roadmap: what we test, what would make us stop, and what we scale.",
    routeiq: "A PRD with success metrics, four guardrails and six deliberate non-goals. For a regulated product, the non-goals and guardrails (cost, complaints, mis-selling) matter as much as the headline metric.",
    foundit: "A co-founded D2C venture: ₹6.94 L in three months, ~₹4 L of it B2B through corporate acquisition. It taught me to sell face to face and to watch the P&L every week."
  };
  D.products.forEach(function (p) {
    p.apb = A[p.id] || "";
    p.media = (p.media || []).map(function (m) { return m.type === "video" ? { type: "img", src: m.poster, alt: m.alt } : m; });
  });

  /* Coverage schedule: the JD, line by line */
  D.fit = {
    want: [
      { req: "2–5 years of product management", fit: "yes",
        ev: "~3 years: two at PhonePe on payment conversion, internal platforms (Salesforce onboarding, bulk configuration) and partner integrations; ten months taking H2H from discovery to paid launch at Cogent; plus ReconOS (live MVP) and MID Procurement (live prototype) as founder and product lead.", drops: ["pp-routing", "h2h", "reconos"] },
      { req: "MBA from a top school (IIMs, ISB, FMS, MDI, etc.)", fit: "part",
        ev: "Partly. I'm doing the PGP in Technology & Business Management at Masters' Union (2026–27), which isn't on that list. Before that, a BBA (Hons) in Finance from Christ University with a 9.07 GPA.", drops: [] },
      { req: "Technical background preferred", fit: "part",
        ev: "Not by degree, which was in finance. In practice: I built and shipped ReconOS and the MID Procurement prototype, built SQL dashboards, and wrote Salesforce requirements and led UAT.", drops: ["reconos", "mid"] },
      { req: "Proficiency in JIRA, Excel, SQL", fit: "yes",
        ev: "SQL dashboards tracking success by bank, instrument, MCC and error code, used for routing decisions. Advanced Excel driver trees and unit economics. Jira.", drops: ["pp-routing", "perfora"] },
      { req: "Passion for customer needs; has built digital products", fit: "yes",
        ev: "60+ user interviews (H2H), a 101-person survey (Prolectro), a 211-user UPI adoption study, and shipped work: a free résumé audit and purchase flow, ReconOS, and the MID prototype.", drops: ["h2h", "prolectro", "reconos"] },
      { req: "Strategic, and comfortable in the details of execution", fit: "yes",
        ev: "A gated six-month roadmap pitched to Perfora's CEO, and day-to-day detail: a 2pm bank cut-off rule, working-day clocks, and per-acquirer intake checks.", drops: ["perfora", "mid"] },
      { req: "Insurance domain (the vertical, though not listed)", fit: "wait",
        ev: "Waiting period: I haven't shipped an insurance product. The parts of the job I have done are subscription pricing, renewal debits as a payment-success problem, partner integrations, and reconciliation with partners.", drops: ["pp-routing", "h2h", "pp-recon"] }
    ],
    doo: [
      { req: "User-centric mindset: secondary insights, qualitative and quantitative", ev: "Dissertation: 211 UPI users across 7 behavioural constructs in SPSS; trust and usability came out as the drivers of adoption. SQL failure analysis on the quantitative side.", drops: ["pp-routing", "prolectro"] },
      { req: "Product vision, long-term strategy and a quarterly roadmap; test and iterate", ev: "Perfora's gated six-month roadmap; A/B tested payment routes on split traffic before scaling.", drops: ["perfora", "pp-routing"] },
      { req: "The product development life cycle, from concept to launch and beyond", ev: "H2H from discovery to paid launch; bulk configuration from prototype to rollout (25–30 minute setups replaced by 360-merchant batches).", drops: ["h2h", "pp-golive"] },
      { req: "Ecosystem collaboration: co-build with partners; engineering, design, marketing, risk, compliance", ev: "5+ bank and PSP integrations; 6-acquirer procurement workflows; ₹15 Cr recovered through bank-partner negotiation; cross-team sign-off on Salesforce requirements.", drops: ["pp-launches", "mid", "pp-recon"] },
      { req: "Market research: user needs, industry trends, India's payments regulation", ev: "The UPI adoption study; two years inside acquiring, MIDs and bank onboarding at PhonePe; market sizing from TAM to SOM for WOW! World.", drops: ["pp-golive", "wowworld"] },
      { req: "Agile / Scrum engineering practice", ev: "Jira, UAT ownership, and the Google Project Management certificate (Agile delivery). Shipped my own builds in short iterations.", drops: ["reconos"] },
      { req: "Data-driven decisions", ev: "Travel payment success from ~78% to ~82%; sign-up drop-off from 72% to 45%; MID automation measured at 99% with 100% precision on synthetic data.", drops: ["pp-routing", "h2h", "mid"] }
    ]
  };

  D.apbFacts = [
    { v: "₹3,207 Cr", l: "FY26 revenue, up 18.4%", p: "sourced" },
    { v: "₹109 Cr", l: "FY26 net profit; margin 3.4%", p: "sourced" },
    { v: "28.8M", l: "savings-account monthly transacting users", p: "sourced" },
    { v: "₹4,612 Cr", l: "customer balances, up 26%", p: "sourced" },
    { v: "5 lakh+", l: "banking points across 18,000+ PIN codes", p: "sourced" },
    { v: "₹249", l: "a year for Suraksha: ₹10,000 Hospicash plus accident cover", p: "sourced" }
  ];

  D.pilot = [
    { n: "01", t: "Free to paid, without losing trust",
      s: "The complimentary ₹2 lakh group accident cover on savings accounts was discontinued from 1 March 2026. Suraksha costs ₹249 a year for ₹10,000 Hospicash, plus group accident cover with a nominee (₹3 lakh, rising to ₹5 lakh from 1 March 2026).",
      w: "Removing a free benefit is also the best moment to explain a paid one. Tell affected customers plainly what changed, then offer Suraksha at a moment that makes sense: after a deposit at a banking point, or in the app after a transaction. Roll it out by cohort and watch complaints alongside conversion.",
      m: ["Opt-in rate among affected customers", "Complaints per 10,000 notified", "Suraksha conversion by channel"],
      ev: ["h2h", "pp-migration"] },
    { n: "02", t: "Renewal is a payment-success problem",
      s: "Suraksha renews annually by debiting the savings account, which needs a sufficient balance. A retry period follows if the debit fails.",
      w: "Most non-renewals may be failed debits, not decisions. Break failures down by reason code, time the first attempt to when balances are highest (salary and credit days), nudge low balances before renewal, and retry when money comes in, not on a fixed schedule.",
      m: ["First-attempt renewal success", "Retry recovery rate", "13-month persistency"],
      ev: ["pp-routing", "routeiq"] },
    { n: "03", t: "No nominee, no clean claim",
      s: "Accident cover under Suraksha is tied to declaring a nominee, and the earlier complimentary cover also required one. Claims are paid straight into the bank account.",
      w: "Treat nominee capture as part of the policy, not paperwork. Ask for it at the moment of consent at the banking point, prompt for it in the app, and check for gaps before a claim exposes them, the way MID intake checks caught missing data before it cost a bank cycle.",
      m: ["Active policies with a nominee", "Claim TAT", "Claims returned for missing documents"],
      ev: ["mid", "pp-golive"] },
    { n: "04", t: "An assisted sale the customer actually understands",
      s: "Suraksha consent is given by biometric at an Airtel Payments Bank banking point, and the insurer does not send a certificate of insurance for this sponsored cover. There are 5 lakh+ banking points.",
      w: "After the fingerprint, send a three-line confirmation in the customer's language on SMS or WhatsApp: what you're covered for, how to claim, and who your nominee is. Pay retailers on renewals as well as new sales, so the incentive rewards customers who stay covered.",
      m: ["Policyholders who can recall their cover", "Renewal rate by banking point", "Complaints per 1,000 policies"],
      ev: ["prolectro", "wowworld"] },
    { n: "05", t: "One partner layer for many insurers",
      s: "APB distributes as a corporate agent: Group Health Shield 360 and Hospicash with ICICI Lombard, CyberSafe with Bajaj General. Claims are adjudicated by the insurer.",
      w: "Standardise how insurers plug in: policy issuance, status sync, premium remittance and commission reconciliation, all on one integration pattern. And show claim status in the app even though the insurer decides it, because customers will ask the bank first.",
      m: ["Premium-to-policy match rate", "Time to launch a new insurer product", "Claim-status calls to bank care"],
      ev: ["pp-recon", "mid", "pp-launches"] }
  ];

  D.sources = [
    ["Airtel Payments Bank: FY26 results (19 May 2026)", "https://www.airtelpayments.bank.in/social/news/airtel-payments-bank-posts-robust-growth-in-fy26-revenue-at-3207-crore"],
    ["Airtel Payments Bank: Savings Account & Suraksha terms (complimentary cover change, Hospicash, renewal, corporate agent)", "https://www.airtelpayments.bank.in/static/terms-conditions/savings-account"],
    ["Airtel Payments Bank: Plans (Suraksha, Traveller's Plan)", "https://www.airtelpayments.bank.in/products/plans"],
    ["Airtel Payments Bank: Group Health Shield 360 (ICICI Lombard)", "https://www.airtelpayments.bank.in/products/group-health-shield-360"],
    ["Airtel Payments Bank: homepage (banking points, PIN codes, users)", "https://www.airtelpayments.bank.in/"]
  ];

  D.faq = [
    ["Why Airtel Payments Bank, and why insurance?",
     "Because insurance at APB is a payments and distribution problem as much as an insurance one. Policies are sold at 5 lakh+ banking points, consented by fingerprint, paid from a savings balance and renewed by auto-debit. Those are the things I've worked on: payment success at PhonePe (~78% to ~82%), partner integrations with banks and PSPs, reconciliation (₹15 Cr recovered), and a pricing pivot from free-later to paid-upfront. My dissertation was on why Indians adopt UPI (trust and usability), which is the same question for a first-time insurance buyer."],
    ["You don't have an MBA from the listed schools. Why apply?",
     "I'm doing the PGP in Technology & Business Management at Masters' Union, which isn't on the list, and the coverage schedule says so. What I'd ask you to weigh is ~3 years of payments product work with measurable results, and two products I built myself."],
    ["You haven't worked in insurance.",
     "True, and it's marked as a waiting period. But the hard parts of this role (assisted distribution, consent, renewals by auto-debit, partner integrations, premium reconciliation) are things I've done in payments. What I'd need to learn fast is IRDAI's corporate-agent rules and claims operations, and I'd start in week one."],
    ["Are you based near the office?",
     "Yes. I'm in Gurgaon, and Airtel Payments Bank's head office is at Airtel Centre in Udyog Vihar, Gurugram."],
    ["What do the Result / Built / Modelled / Target / Sourced labels mean?",
     "Every number says where it came from. Result: achieved. Built: a working product you can open. Modelled: my own assumption, stated. Target: a success criterion. Sourced: external, public or survey data. Every Result matches my CV."],
    ["Is any Airtel Payments Bank data used here?",
     "No internal data. APB facts come from its website, published terms and FY26 results, and are labelled Sourced with links. Everything I say I'd do is a hypothesis to test with the team."]
  ];
})();
