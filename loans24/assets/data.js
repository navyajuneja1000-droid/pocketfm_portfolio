/* =========================================================
   Navya Juneja · lending console portfolio · content
   Every figure carries a provenance label, written as a loan status:
     result   = achieved                       (status: Disbursed)
     built    = working product you can open   (status: Sanctioned)
     target   = success criterion               (status: In-principle)
     modelled = my own assumption, stated       (status: Under review)
     sourced  = external, cited with a URL      (status: Verified)
   PhonePe figures are as stated on my CV. No PhonePe internal data.
   ========================================================= */
window.NJ = {
  person: {
    name: "Navya Juneja",
    role: "Product Manager · Lending",
    location: "Gurgaon, India",
    email: "navyajuneja1000@gmail.com",
    phone: "+91 85568 17288",
    phoneHref: "tel:+918556817288",
    linkedin: "https://www.linkedin.com/in/junejanavya/",
    linkedinShort: "linkedin.com/in/junejanavya",
    resume: "Navya_Juneja_Loans24_PM.pdf",
    portfolio: "https://personalportfolio-lilac-tau.vercel.app/"
  },

  prov: {
    result:   { label: "Result",   status: "Disbursed",    tip: "Achieved. The number happened." },
    built:    { label: "Built",    status: "Sanctioned",   tip: "A working product you can open." },
    target:   { label: "Target",   status: "In-principle", tip: "A success criterion I set, not an outcome." },
    modelled: { label: "Modelled", status: "Under review", tip: "My own assumption, stated so you can argue with it." },
    sourced:  { label: "Sourced",  status: "Verified",     tip: "External fact, with the source linked." }
  },

  /* ---------- headline KPIs (overview tiles) ---------- */
  kpis: [
    { v: "5+", l: "lending partners integrated at PhonePe, incl. Aditya Birla Capital and Piramal", p: "result", c: "pp-launches", spark: [1,1,2,2,3,4,4,5] },
    { v: "₹15 Cr", l: "excess processing charges recovered via MDR reconciliation and acquirer negotiations", p: "result", c: "pp-recon", spark: [1,3,4,6,8,10,13,15] },
    { v: "₹8 Cr", l: "projected annual savings identified via acquirer MDR analysis and routing", p: "result", c: "pp-routing", spark: [3,4,4,5,6,6,7,8] },
    { v: "53% / 40%", l: "faster MID onboarding (Cards / NetBanking) by digitising a 10-stage workflow", p: "result", c: "pp-golive", spark: [9,8,8,7,6,5,5,4] },
    { v: "99%", l: "automation at 100% precision on partner replies, in synthetic testing of my LOS-like build", p: "built", c: "mid", spark: [40,55,68,80,88,94,97,99] },
    { v: "4.6×", l: "monthly sign-ups (65 → 300) in a 0→1 launch, by fixing the journey", p: "result", c: "h2h", spark: [1,1,2,2,3,4,5,6] }
  ],

  /* ---------- the car-loan lifecycle ---------- */
  stages: [
    { id: "intent", n: "01", name: "Intent & application",
      what: "A buyer picks a car and is offered finance inside the buying journey. Most of the loss happens here, before a lender ever sees the file: a long form, a doubt about eligibility, a question nobody answers.",
      mine: "At Cogent I grew a 0→1 product's monthly sign-ups 4.6× (65 → 300) by optimising the journey: form drop-off cut from 72% to 45%, and a free résumé audit plus purchase flow that reached ~8% paid conversion. ~$95K gross bookings in 2 months. Perfora was the same diagnosis on a D2C checkout.",
      terms: ["dl", "dla"], cases: ["h2h", "perfora"] },
    { id: "kyc", n: "02", name: "KYC, documents & consent",
      what: "Identity, income and the car's papers are collected and checked. A missing or wrong document found late costs a whole lender cycle and, often, the customer.",
      mine: "MID Procurement checks intake data before it costs a bank cycle, because 30–40% of requests in the process it models bounce for missing data. ReconOS reads rate cards from PDFs, screenshots, sheets or pasted email, so a person never retypes a document.",
      terms: ["lsp"], cases: ["mid", "reconos"] },
    { id: "decide", n: "03", name: "Underwriting & decisioning",
      what: "Bureau, income, the car's value and policy rules turn into approve, decline or refer, with a reason. The decision has to be explainable later, to the customer, the lender and an auditor.",
      mine: "RouteIQ is a decision-engine PRD: rules that can't see a partner degrade, replaced by a dynamic engine with four guardrails and six non-goals. ReconOS splits every finding into Claim (provable) and Check (needs a human), which is how I think about confidence in any AI decision.",
      terms: ["credit", "apr"], cases: ["routeiq", "reconos", "pp-routing"] },
    { id: "allocate", n: "04", name: "Lender allocation & partner APIs",
      what: "A marketplace NBFC sends each file to its own book, a partner bank or a co-lender. Which lender gets which file decides approval, the customer's rate, the platform's economics and the time to disbursal.",
      mine: "At PhonePe I enabled payment integrations for 5+ lending partners, including Aditya Birla Capital and Piramal, via MIDs and routing, and delivered 5 bank/PSP integrations end to end. Acquirer MDR analysis and routing identified ₹8 Cr in projected annual savings; 95%+ of card traffic moved to dedicated MIDs in ~5 months.",
      terms: ["colend", "lsp"], cases: ["pp-routing", "pp-migration", "pp-launches"] },
    { id: "sanction", n: "05", name: "Sanction, KFS & disbursal",
      what: "The offer is fixed, the Key Fact Statement shown, the agreement signed, the car hypothecated and the money paid out. Each handoff between ops, credit, the lender and the dealer is a place for days to disappear.",
      mine: "I digitised PhonePe's 10-stage Salesforce onboarding workflow and cut onboarding TAT by 53% (Cards) and 40% (NetBanking). Bulk configuration with maker-checker validation replaced 25–30 minute setups with 360-merchant batches, and ~1,000 requests ran on eligibility rules, SLAs and exception management. MID Procurement times every party separately, so a delay always has an owner.",
      terms: ["kfs", "cooling"], cases: ["pp-golive", "mid"] },
    { id: "repay", n: "06", name: "Repayment & reconciliation",
      what: "EMIs come in, partner and co-lender shares are split, and the books must agree with the bank. Mismatches don't throw errors. They drift.",
      mine: "₹15 Cr of excess processing charges recovered at PhonePe through historical MDR reconciliation and acquirer negotiations. ReconOS automates the same expected-vs-actual check for D2C brands across 6 gateways and 9 couriers.",
      terms: ["flows"], cases: ["pp-recon", "reconos"] },
    { id: "collect", n: "07", name: "Collections & recovery",
      what: "Overdue accounts are prioritised, contacted, visited and resolved, within RBI's conduct rules. The hard parts are deciding who to call first and getting a reliable outcome back from the field.",
      mine: "ReconOS ranks what is provable and drafts the claim per partner; a human approves anything that goes out. MID Procurement chases only what is actually late, by party. The collections queue on this site shows why 'worst first' is not the best order.",
      terms: ["recovery"], cases: ["reconos", "mid", "pp-recon"] }
  ],

  /* ---------- glossary, each definition checked against the source ---------- */
  glossary: {
    dl: { t: "Digital lending",
      d: "RBI defines it as a remote and automated lending process, largely using digital technology for customer acquisition, credit assessment, loan approval, disbursement, recovery and customer service. The whole lifecycle on this page.",
      src: "RBI, Guidelines on Digital Lending (Sep 2022), para 2.3", u: "https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=12382",
      u2: "https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=12848" },
    dla: { t: "DLA (Digital Lending App/Platform)",
      d: "Mobile and web applications with a user interface that facilitate digital lending, whether run by the lender itself or by a lending service provider it engages.",
      src: "RBI, Guidelines on Digital Lending (Sep 2022), para 2.4", u: "https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=12382" },
    lsp: { t: "LSP (Lending Service Provider)",
      d: "An agent of a regulated lender who carries out part of the lender's work (customer acquisition, underwriting or pricing support, servicing, monitoring or recovery) under RBI's outsourcing rules. Outsourcing to an LSP does not reduce the lender's own obligations.",
      src: "RBI, Guidelines on Digital Lending (Sep 2022), para 2.5", u: "https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=12382" },
    credit: { t: "Auditable creditworthiness",
      d: "Before lending, the lender must capture the borrower's economic profile (age, occupation, income and so on) and assess creditworthiness in an auditable way. No automatic credit-limit increase without explicit consent each time.",
      src: "RBI, Guidelines on Digital Lending (Sep 2022), para 7", u: "https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=12382" },
    apr: { t: "APR (Annual Percentage Rate)",
      d: "The effective annualised all-inclusive cost of a digital loan to the borrower: cost of funds, credit and operating cost, processing and verification fees. It excludes contingent charges such as penal or late-payment charges.",
      src: "RBI, Guidelines on Digital Lending (Sep 2022), para 2.1", u: "https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=12382" },
    kfs: { t: "KFS (Key Fact Statement)",
      d: "A standard-format summary the lender gives the borrower before the contract is signed, including the APR, the recovery mechanism and the cooling-off period. A fee not in the KFS cannot be charged at any point in the loan.",
      src: "RBI, Guidelines on Digital Lending (Sep 2022), para 5.2", u: "https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=12382" },
    cooling: { t: "Cooling-off period",
      d: "A window, set by the lender's Board, in which the borrower can exit a digital loan by paying the principal and the proportionate APR, without penalty.",
      src: "RBI, Guidelines on Digital Lending (Sep 2022), paras 2.2 and 8", u: "https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=12382" },
    flows: { t: "Disbursal and repayment flows",
      d: "Loan servicing and repayment are executed by the borrower directly in the lender's bank account, without a pass-through or pool account of a third party such as an LSP.",
      src: "RBI, Guidelines on Digital Lending (Sep 2022), para 3", u: "https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=12382" },
    recovery: { t: "Recovery agent disclosure",
      d: "At sanction, and whenever recovery moves to an LSP or changes hands, the lender must tell the borrower which LSP is acting as recovery agent and is authorised to approach them.",
      src: "RBI, Guidelines on Digital Lending (Sep 2022), para 5.6", u: "https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=12382",
      u2: "https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=12378" },
    colend: { t: "Co-lending",
      d: "Banks and NBFCs lending together on agreed terms, with the bank keeping at least a 20% share of each loan in the 2020 model. The NBFC is the customer's interface; the bank brings lower-cost funds.",
      src: "RBI, Co-Lending by Banks and NBFCs to Priority Sector (Nov 2020)", u: "https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=11991" }
  },

  sellers: {
    phonepe: { name: "PhonePe", sub: "Product & Payments · Jun 2023 – Jun 2025", logo: "assets/logos/phonepe.svg" },
    navya:   { name: "Independent build", sub: "Designed and built by me", logo: "assets/logos/navya.svg" },
    christ:  { name: "Christ University", sub: "BBA (Hons) Finance", logo: "assets/logos/christ.svg" },
    cogent:  { name: "Cogent Infotech", sub: "Product Development · Aug 2025 – Jun 2026", logo: "assets/logos/cogent.svg" },
    mu:      { name: "Masters' Union", sub: "PGP-TBM · team projects", logo: "assets/logos/masters-union.svg" }
  },

  /* ---------- CASES ("loan files") ----------
     l24 = why it matters for lending at Loans24 (a hypothesis, not a finding) */
  cases: [
    /* ---- PhonePe ---- */
    { id: "pp-launches", ref: "PP-01", seller: "phonepe", group: "phonepe", stages: ["allocate", "kyc"],
      name: "Lending-partner and bank integrations: MIDs, routing and go-live",
      short: "Lending-partner integrations", when: "Jun 2023 – Jun 2025",
      amt: { v: "5+", u: "lending partners integrated", p: "result" }, sub: "incl. Aditya Birla Capital and Piramal · 5 bank/PSP integrations",
      hook: "Requirements, configuration, UAT and go-live with partners who each have their own systems, risk teams and calendar.",
      l24: "Onboarding a bank or NBFC partner is an integration program: API contracts, eligibility rules, UAT, exception handling and a go-live date several organisations must hit together. I've run that for lenders, from the payments side.",
      summary: {
        problem: "Lending and fintech partners need payment rails that work on day one: the right MIDs, the right routing, and banks whose risk and compliance teams will approve them.",
        did: "Enabled payment integrations for 5+ lending partners, including Aditya Birla Capital and Piramal, via MIDs and routing. Delivered 5 bank/PSP integrations, owning requirements, configuration, UAT and go-live coordination. Secured multi-MID coverage for CheQ after 2 acquirer rejections by working through bank risk and compliance reviews.",
        landed: "5+ lending partners and 5 bank/PSP integrations live; CheQ covered across multiple MIDs after two rejections."
      },
      metrics: [
        { v: "5+", l: "lending partners integrated, incl. Aditya Birla Capital and Piramal", p: "result" },
        { v: "5", l: "bank/PSP integrations: requirements, configuration, UAT, go-live", p: "result" },
        { v: "2 → 0", l: "acquirer rejections turned into multi-MID coverage for CheQ via risk and compliance reviews", p: "result" },
        { v: "4", l: "card-network launches coordinated: CVV-less, PAR API, Visa Direct, MoneySend", p: "result" }
      ],
      details: [["Roles", "Operations Analyst → Senior Operations Analyst – Product & Payments"], ["Where", "PhonePe · Bengaluru"], ["Data", "As stated on my CV. No internal data shown."]] },

    { id: "pp-routing", ref: "PP-02", seller: "phonepe", group: "phonepe", stages: ["allocate", "decide"],
      name: "Acquirer allocation, MDR analysis and routing",
      short: "Partner allocation", when: "Jul 2024 – Jun 2025",
      amt: { v: "₹8 Cr", u: "projected annual savings identified", p: "result" }, sub: "travel success ~78% → ~82%",
      hook: "Which partner gets which transaction decides both whether it goes through and what it costs. Lender allocation is the same problem.",
      l24: "A file sent to the wrong lender is a decline, a worse rate or a slow disbursal. I'd read lender allocation the way I read routing: approval, customer rate, platform economics and turnaround on one screen, root-caused in SQL, tested, reviewed weekly.",
      summary: {
        problem: "Across lending, fintech and enterprise merchants, a poor allocation across acquiring banks costs fees on every payment and conversions on every failure.",
        did: "Analysed acquirer MDR and optimised merchant-level routing. For travel, ran SQL-led root-cause analysis on failures, fixed offer mapping and tested routes.",
        landed: "₹8 Cr in projected annual savings identified, and travel payment success lifted from ~78% to ~82%."
      },
      metrics: [
        { v: "₹8 Cr", l: "projected annual savings identified via acquirer MDR analysis and merchant-level routing", p: "result" },
        { v: "~78% → ~82%", l: "travel payment success, via SQL-led RCA, offer-mapping fixes and routing tests", p: "result" }
      ],
      details: [["Role", "Senior Operations Analyst – Product & Payments"], ["Where", "PhonePe · Bengaluru"], ["Data", "As stated on my CV. No internal data shown."]] },

    { id: "pp-recon", ref: "PP-03", seller: "phonepe", group: "phonepe", stages: ["repay", "collect"],
      name: "Historical MDR reconciliation and recovery",
      short: "Recon recovery", when: "Jul 2024 – Jun 2025",
      amt: { v: "₹15 Cr", u: "recovered", p: "result" }, sub: "excess processing charges",
      hook: "The expensive failures don't throw errors. They drift.",
      l24: "A lending book has the same drift: EMIs received vs posted, co-lender shares, partner payouts, dealer disbursals. Recovering money starts with knowing, per account, what should have happened, and then negotiating from evidence.",
      summary: {
        problem: "Processing charges above the agreed rate don't raise an alarm. They sit in the books until someone reconciles them against the contract.",
        did: "Ran a historical MDR reconciliation to find excess processing charges, then negotiated the recovery with the acquirers.",
        landed: "₹15 Cr recovered. It is also the reason ReconOS exists."
      },
      metrics: [{ v: "₹15 Cr", l: "excess processing charges recovered through MDR reconciliation and acquirer negotiations", p: "result" }],
      details: [["Where", "PhonePe · Bengaluru"], ["Data", "As stated on my CV."]] },

    { id: "pp-migration", ref: "PP-04", seller: "phonepe", group: "phonepe", stages: ["allocate"],
      name: "Card traffic migration to dedicated MIDs",
      short: "MID migration", when: "Jul 2024 – Jun 2025",
      amt: { v: "95%+", u: "of card traffic in ~5 months", p: "result" }, sub: "to dedicated MIDs",
      hook: "A migration is won by phasing and monitoring, not by a launch date.",
      l24: "Moving a lender's share of files, onboarding a new co-lender or cutting over to a new LOS carries the same risk. Tranches, a guardrail metric per tranche, and a rollback rule.",
      summary: {
        problem: "Moving card traffic onto dedicated MIDs puts merchant success rates at risk at every step, and needs acquirers and internal teams moving together.",
        did: "Migrated traffic in phases, coordinating acquirers and internal teams and watching success rates as each tranche moved.",
        landed: "95%+ of card traffic moved to dedicated MIDs in about five months."
      },
      metrics: [{ v: "95%+", l: "of card traffic migrated to dedicated MIDs", p: "result" }, { v: "~5 months", l: "end to end", p: "result" }],
      details: [["Where", "PhonePe · Bengaluru"], ["Data", "As stated on my CV."]] },

    { id: "pp-golive", ref: "PP-05", seller: "phonepe", group: "phonepe", stages: ["sanction", "kyc"],
      name: "Digitised 10-stage onboarding workflow, bulk configuration and SLA governance",
      short: "Onboarding workflow", when: "Jun 2023 – Jun 2024",
      amt: { v: "53%", u: "faster Cards onboarding", p: "result" }, sub: "40% NetBanking · 360-merchant batches",
      hook: "Many teams, slow handoffs, one record at a time. Sound like loan ops?",
      l24: "Application-to-disbursal is the same shape: eligibility rules, maker-checker, SLAs and exceptions across ops, credit, the lender and the dealer. Digitising it stage by stage, with who holds the file at each step, is where the days come back.",
      summary: {
        problem: "MID onboarding ran across many teams with slow handoffs, one merchant at a time, with 25–30 minute manual setups and no shared view of SLAs.",
        did: "Digitised the 10-stage Salesforce onboarding workflow, drove its requirements and UAT, and got cross-team sign-off for SLA tracking. Replaced manual setups with bulk configuration and maker-checker validations. Managed ~1,000 onboarding requests through bank eligibility rules, SLA governance and exception management.",
        landed: "Onboarding TAT cut by 53% (Cards) and 40% (NetBanking); 25–30 minute setups replaced by 360-merchant batches."
      },
      metrics: [
        { v: "53%", l: "cut in Cards MID onboarding TAT", p: "result" },
        { v: "40%", l: "cut in NetBanking MID onboarding TAT", p: "result" },
        { v: "360", l: "merchants per batch, replacing 25–30 min setups, with maker-checker validation", p: "result" },
        { v: "~1,000", l: "onboarding requests run on eligibility rules, SLAs and exception management", p: "result" }
      ],
      details: [["Role", "Operations Analyst – Payments"], ["Where", "PhonePe · Bengaluru"], ["Tools", "Salesforce, SQL"], ["Data", "As stated on my CV."]] },

    /* ---- own builds ---- */
    { id: "mid", ref: "BLD-01", seller: "navya", group: "builds", stages: ["sanction", "kyc", "collect"],
      name: "MID Procurement: an event-sourced, multi-partner workflow platform",
      short: "MID Procurement", when: "Sep 2026 – present",
      amt: { v: "99%", u: "automation, 100% precision", p: "built" }, sub: "283 tests · synthetic data",
      hook: "Four teams, six bank partners, and nobody could say where the weeks went. The closest thing I've built to an LOS.",
      l24: "Configurable states, intake rules, partner-specific files, parsed partner replies, SLA clocks per party and a full event log: that is most of what a loan origination system needs, at smaller scale. The same design answers 'where is this file, whose time is it, and what happened before'.",
      media: [
        { type: "img", src: "assets/work/mid-scorecard.png", alt: "Partner scorecard from the MID procurement dashboard" },
        { type: "img", src: "assets/work/mid-timeline.png", alt: "Per-request timeline with overlapping party clocks" }
      ],
      links: [
        { t: "Open the live build", u: "https://workflowmidprocurement.vercel.app/" },
        { t: "Read the PRD", u: "https://github.com/navyajuneja1000-droid/MID-Procurement-Workflow/blob/HEAD/PRD.md" }
      ],
      summary: {
        problem: "A merchant can't go live until an acquiring bank issues a MID. Four parties (BD, onboarding, ops, the bank) touch every request across six or seven banks, and the tracker could show that a request was late but not whose time it was.",
        did: "An event-sourced web app that times each party separately, checks intake data before it costs a bank cycle, builds each bank's file, reads bank replies out of the inbox, and chases only what is actually late.",
        landed: "99.0% of bank replies applied without a person, measured at 100% precision in synthetic testing on 1,250 records from 626 bank emails, not live traffic. No real MID has been procured through it."
      },
      metrics: [
        { v: "99% / 100%", l: "automation / precision on partner replies, synthetic testing (1,250 records, 626 emails)", p: "built" },
        { v: "283", l: "tests, each a rule from the PRD", p: "built" },
        { v: "6", l: "bank partners on the synthetic panel, names invented", p: "built" },
        { v: "30–40%", l: "of requests that bounce for missing data in the process it models", p: "modelled" }
      ],
      sections: [
        { h: "Event-sourced, so the audit trail is free", p: "Every change is an event: received, checked, sent, replied, chased. The current state is computed from the log, so 'what happened to this file and who did it' is always answerable. For a lender, that is the audit trail regulators and partners ask for." },
        { h: "Get the unit of work right", p: "The unit is merchant + MCC + bank, not merchant + bank. One merchant can need several MIDs for several lines of business, so replies are matched on legal name plus MCC. In lending the equivalent is application × product × lender." },
        { h: "Turnaround rules", list: ["Working days only, per partner holiday calendar", "A 2 pm cut-off: after it, the partner's clock starts the next working day", "Ops time measured per pickup; the pickup count is the rework measure", "Hands-on vs waiting split, so ops efficiency excludes the partner's queue"] },
        { h: "Judging the partner fairly", compare: [["Rejected", "SLA on total time. It bills the partner for days the request sat with us collecting a document."], ["Chosen", "SLA on the slowest single response round, which is the partner's own time."]] },
        { h: "Why there is no share-of-delay pie chart", p: "Clocks overlap: ops runs alongside the bank, onboarding alongside BD. Per-party days add up to more than elapsed time, so a pie would be arithmetically wrong. The honest view is a timeline per request." }
      ],
      details: [["Context", "Generalised from two years running this at PhonePe. Banks, merchants and templates are invented."], ["Status", "Built and tested end to end on synthetic data."]] },

    { id: "reconos", ref: "BLD-02", seller: "navya", group: "builds", stages: ["repay", "collect", "decide", "kyc"],
      name: "ReconOS: an AI-assisted recovery engine for D2C brands",
      short: "ReconOS", when: "Oct 2026 – present",
      amt: { v: "15+", u: "configurable leakage checks", p: "built" }, sub: "57 engine tests · live",
      hook: "Traces every order from sale to bank, says which money is provably owed, and writes the claim.",
      l24: "Collections and recovery need the same two things: a ranked queue of what to act on, and an honest confidence level on each item. Claim vs Check is that split, and 'AI drafts, a human approves anything that reaches the customer' is how I'd keep an AI collections assistant compliant.",
      media: [{ type: "video", src: "assets/work/reconos-teaser.mp4", poster: "assets/work/reconos-teaser-poster.jpg", alt: "ReconOS, 30-second product teaser" }],
      links: [{ t: "Open reconos.in", u: "https://www.reconos.in" }, { t: "Repository", u: "https://github.com/navyajuneja1000-droid/ReconOs" }],
      summary: {
        problem: "A D2C brand pays a payment gateway and a courier on every order. Both deduct their own fees, and nobody checks either against the agreed rate card. ₹14 over on one shipment is invisible; over a month it is a salary.",
        did: "A browser-based audit. Drop in last month's exports and the rate cards, and every order is traced from sale to partner to bank, with a claim email per partner.",
        landed: "Live at reconos.in in early access. No customers or recovered amounts yet, and the site says so. Plan: one free audit, then ₹999 a month."
      },
      metrics: [
        { v: "15+", l: "leakage checks on configurable rules", p: "built" },
        { v: "57", l: "engine tests: one fails if a planted leak is missed or a clean order is flagged", p: "built" },
        { v: "6 + 9", l: "gateways and couriers read by name (beta until real exports are added)", p: "built" }
      ],
      sections: [
        { h: "Claim vs Check: confidence as a product feature", p: "A tool that tells someone to chase money is only useful if it is right. Claim means the brand's own files prove the money is owed. Check means something doesn't add up but can't be proven from the files alone. When a file is ambiguous, the fee is checked against the highest rate it could have been, so nothing is over-claimed." },
        { h: "AI where it removes typing, rules where money moves", p: "Rate cards are read from a PDF, a screenshot, a sheet or pasted email text, and pre-filled from what the brand was charged most often. The checks themselves are deterministic and tested. Files never leave the browser." },
        { h: "Where the money goes missing", list: ["Fee above the rate card, priced per method", "Wrong GST on the fee", "Paid but never settled", "Refund mismatches", "COD never remitted, or remitted short", "Shipping above the rate card, by zone and weight", "Return charges on delivered orders", "Disputes past their deadline"] },
        { h: "Why the scope moved", compare: [["Before", "Mid-market merchants, gateway reconciliation only, a finance team as the buyer."], ["Now", "Shopify D2C brands, courier and gateway, the founder as the buyer, a free first audit."]] }
      ],
      details: [["My role", "Problem, scope, the checks, pricing and the build"], ["Partners read", "6 gateways, 9 couriers"], ["Status", "Live MVP, early access"]] },

    { id: "routeiq", ref: "BLD-03", seller: "navya", group: "builds", stages: ["decide", "allocate"],
      name: "RouteIQ: a dynamic decision engine, PRD and prototype",
      short: "RouteIQ", when: "PRD & prototype",
      amt: { v: "≥ 2 pp", u: "success-rate target", p: "target" }, sub: "4 guardrails · 6 non-goals",
      hook: "Static rules can't see a partner degrade. This is the general fix, with the limits written down.",
      l24: "Swap 'gateway' for 'lender' and the PRD reads as a lender-allocation engine: decide per file on live approval and turnaround, with guardrails on customer rate, latency, complaints and wrong-allocation incidents.",
      links: [{ t: "Open the prototype", u: "https://route-wise-ai-51.lovable.app" }],
      summary: {
        problem: "A partner that was right this morning can be wrong this afternoon. Static rules keep sending volume into a degraded path until a person notices, and by then the customers are lost.",
        did: "A PRD for an MVP decision engine: success and guardrail metrics, six deliberate non-goals, edge cases, and a working prototype.",
        landed: "A specification and prototype, not a shipped product. It generalises the allocation work behind the ₹8 Cr of projected annual savings identified at PhonePe."
      },
      metrics: [
        { v: "≥ 2 pp", l: "success rate improvement", p: "target" },
        { v: "≥ 10%", l: "fall in allocation-related failures", p: "target" },
        { v: "≥ 50%", l: "of eligible volume decided by the engine within 3 months", p: "target" },
        { v: "≥ 30%", l: "fewer manual interventions", p: "target" }
      ],
      sections: [
        { h: "Product principle", p: "Optimise for the business outcome, not the success rate alone. A route that wins a little success at a much higher cost can still lose money. In lending: an approval at a rate the customer won't accept is not a disbursal." },
        { h: "Four guardrails", list: ["Average cost per transaction", "Latency: a late decision is a lost customer", "Complaints, the signal before the metrics move", "Incorrect decision incidents"] },
        { h: "Six non-goals", list: ["Onboard new partners automatically", "Negotiate partner pricing", "Build the underlying rail", "Optimise fraud detection", "Change business rules automatically", "Support every method at launch"] },
        { h: "Why the PRD names no algorithm", p: "A product manager should say what and why, and let engineering and data science decide how." }
      ],
      details: [["Users", "Enterprise merchants on several partners; ops and finance"], ["Status", "PRD and prototype. Not launched."]] },

    { id: "h2h", ref: "BLD-04", seller: "cogent", group: "builds", stages: ["intent"],
      name: "H2H: a 0→1 product launch, fixed at the funnel",
      short: "H2H at Cogent", when: "Aug 2025 – Jun 2026",
      amt: { v: "~$95K", u: "gross bookings in 2 months", p: "result" }, sub: "monthly sign-ups 4.6× (65 → 300)",
      hook: "A pricing pivot and a launch, grown by removing blockers in the journey rather than adding budget.",
      l24: "A car-loan journey loses people the same way: a long form, a step that feels risky, nobody following up. Find the blocker per stuck cohort, remove it, and win back the ones who left. That is the AI-native journeys brief.",
      summary: {
        problem: "US job seekers bought CV writers, LinkedIn optimisers and coaching separately and still got no callbacks. Pay after placement (an ISA) left revenue waiting on each customer's job search.",
        did: "Owned H2H from discovery to launch and iteration: the launch roadmap, pricing and packages, a pricing pivot and MVP priorities from 60+ user interviews and 15+ competitor reviews, MVP requirements and customer journeys for 2 personas, and a free résumé audit and purchase flow shipped with Engineering. Built a 0–100 rule-based scoring framework for LinkedIn audits.",
        landed: "~$95K gross bookings in 2 months. Monthly sign-ups grew 4.6× (65 → 300) with form drop-off cut from 72% to 45%, ~8% paid conversion (120 of 1,580), and 90% on-time delivery across 130+ orders."
      },
      metrics: [
        { v: "~$95K", l: "gross bookings in 2 months", p: "result" },
        { v: "4.6×", l: "monthly sign-ups, 65 → 300", p: "result" },
        { v: "72% → 45%", l: "form drop-off", p: "result" },
                { v: "~8%", l: "paid conversion (120 of 1,580) via a free résumé audit and purchase flow", p: "result" },
        { v: "90%", l: "on-time delivery across 130+ orders", p: "result" },
        { v: "60+", l: "customer interviews behind the pivot", p: "result" }
      ],
      sections: [
        { h: "Blockers, not budget", list: ["The form: cut drop-off from 72% to 45%", "The risk: a free résumé audit as the first step, so trying cost nothing", "The price: three tiers named for where the buyer was stuck"] },
        { h: "Rules and SLAs, not heroics", p: "A 0–100 rule-based score (search fit, demand, executive appeal) made each LinkedIn audit consistent. SLAs, SOPs and hand-offs across 3 teams held on-time delivery at 90% across 130+ orders, with 4 cross-functional teams aligned on the MVP." }
      ],
      details: [["Role", "Assistant Project Manager – Product Development"], ["Where", "Cogent Infotech · Remote"]] },

    { id: "upi", ref: "RES-01", seller: "christ", group: "builds", stages: ["intent"],
      name: "UPI adoption in India: what makes people trust a financial product",
      short: "UPI dissertation", when: "Mar 2023",
      amt: { v: "211", u: "UPI users surveyed", p: "result" }, sub: "7 constructs · regression in SPSS",
      hook: "Sole-researcher dissertation on why people do or don't adopt a digital financial product.",
      l24: "Trust and usability drove adoption. For a first-time car-loan borrower, a clear offer, a KFS they understand and no surprises are conversion features, not compliance chores.",
      summary: {
        problem: "Why do some people pay by UPI for everything and others not at all? The drivers decide what a financial product should fix first.",
        did: "Primary research with 211 UPI users: a 24-item survey across seven behavioural constructs, analysed in SPSS with reliability, correlation and regression tests.",
        landed: "Trust, usability and perceived usefulness came out as the adoption drivers."
      },
      metrics: [
        { v: "211", l: "UPI users surveyed", p: "result" },
        { v: "24", l: "survey items across 7 behavioural constructs", p: "result" },
        { v: "3", l: "drivers: trust, usability, perceived usefulness", p: "result" }
      ],
      details: [["Role", "Sole researcher"], ["Where", "Christ University, BBA (Hons) Finance"], ["Method", "Survey, reliability, correlation, regression (SPSS)"]] },

    /* ---- range ---- */
    { id: "perfora", ref: "RNG-01", seller: "mu", group: "beyond", stages: ["intent"],
      name: "Perfora: a plan to double website revenue, pitched to the CEO",
      short: "Perfora growth plan", when: "2026",
      amt: { v: "₹6 Cr", u: "a month target, from ₹3 Cr", p: "target" }, sub: "70% from fixing leaks",
      hook: "Checkout, COD and repeat buying, before more ad spend.",
      l24: "Funnel diagnosis with randomised tests before scale: the same method I'd use on application-to-disbursal.",
      media: [
        { type: "img", src: "assets/work/perfora-slide-1.jpg", alt: "Slide 1: funnel diagnosis and root causes" },
        { type: "img", src: "assets/work/perfora-slide-2.jpg", alt: "Slide 2: growth bridge from ₹3 Cr to ₹6 Cr" },
        { type: "img", src: "assets/work/perfora-slide-3.jpg", alt: "Slide 3: six-month roadmap and beta tests" }
      ],
      deck: { u: "assets/decks/Perfora-Growth-Plan-Navya-Juneja.pdf", t: "Perfora growth plan (PDF, 3 pages)" },
      summary: {
        problem: "Ad spend nearly doubled while website revenue stayed near ₹3 Cr a month; 60% of checkouts were abandoned and RTO climbed.",
        did: "A driver-tree bridge from ₹3 Cr to ₹6 Cr, two randomised beta tests (COD confirmation, past-buyer holdout) and a gated six-month roadmap. Pitched to Perfora's CEO.",
        landed: "A plan, not an implementation: ₹2.1 Cr of the extra ₹3 Cr from fixing delivery, checkout, basket and repeat, with ad spend up 15%."
      },
      metrics: [{ v: "60%", l: "of checkouts abandoned (case workbook)", p: "sourced" }, { v: "₹2.1 Cr", l: "of the extra ₹3 Cr from fixing leaks", p: "modelled" }],
      details: [["Context", "Masters' Union × Perfora challenge"]] },

    { id: "wowworld", ref: "RNG-02", seller: "mu", group: "beyond", stages: [],
      name: "WOW! World: WOW! Momo's next FMCG category, priced and sized",
      short: "WOW! World", when: "2026",
      amt: { v: "3rd", u: "of 60+ teams, pitched to the CEO", p: "result" }, sub: "I owned pricing, unit economics, SOM",
      hook: "A ₹10 sachet to try, an ₹89 carton to keep cooking.",
      media: [
        { type: "img", src: "assets/work/wow-pricing.jpg", alt: "Pricing slide: price ladder against the shelf" },
        { type: "img", src: "assets/work/wow-unit-economics.jpg", alt: "Unit economics slide: contribution by SKU" }
      ],
      deck: { u: "assets/decks/WOW-World-Pitch-Deck.pdf", t: "WOW! World pitch deck (PDF)" },
      summary: {
        problem: "Find WOW! Momo's next packaged-food category and prove gap, fit, size, SKUs, pricing and viability.",
        did: "With a five-person team: customer interviews and a Reddit test found the gap. I owned the price ladder, contribution per SKU and a pilot-first SOM.",
        landed: "Three masalas across six SKUs from ₹10 to ₹99 and a gated pilot. Placed 3rd."
      },
      metrics: [{ v: "₹5.2 Cr", l: "SOM a year in 3 pilot cities", p: "modelled" }, { v: "42%", l: "contribution on the ₹99 shaker", p: "modelled" }],
      details: [["Team", "Five, Masters' Union"]] },

    { id: "foundit", ref: "RNG-03", seller: "mu", group: "beyond", stages: [],
      name: "Found It: a retail venture run on a weekly P&L",
      short: "Found It", when: "Jul – Sep 2026",
      amt: { v: "₹6.94 L", u: "revenue in 3 months", p: "result" }, sub: "10.1% EBT",
      hook: "Jaipur sourcing, Gurugram stalls, and a B2B channel nobody planned.",
      summary: {
        problem: "Build an ethnic and lifestyle retail venture from nothing with a Masters' Union team, and make it pay inside three months.",
        did: "Led sourcing, sales and people; ran it on a weekly P&L tracking landed costs; opened corporate gifting through cold outreach and catalogues.",
        landed: "₹6.94 L revenue from real customers at 13.1% gross margin and 10.1% EBT. B2B corporate sales brought ~₹4 L."
      },
      metrics: [{ v: "62%", l: "of revenue from B2B gifting", p: "result" }, { v: "13.1%", l: "gross margin", p: "result" }],
      details: [["Team", "Masters' Union venture"]] },

    { id: "prolectro", ref: "RNG-04", seller: "mu", group: "beyond", stages: [],
      name: "Prolectro: clear protein sachet, research to GTM",
      short: "Prolectro", when: "Sep 2026",
      amt: { v: "101", u: "people surveyed", p: "result" }, sub: "proposed, not launched",
      hook: "Built for the people who bought protein once and quit.",
      media: [{ type: "img", src: "assets/work/prolectro-pack.jpg", alt: "Prolectro Refresh sachet pack concept" }],
      summary: {
        problem: "41 of 74 surveyed people who had tried protein powder had stopped. Could a product win them back?",
        did: "Created the brand and owned positioning, product definition and pricing; ran the 101-person survey the plan argues from.",
        landed: "A go-to-market plan with launch gates. Proposed, never launched."
      },
      metrics: [{ v: "41 of 74", l: "who tried protein powder had stopped", p: "sourced" }, { v: "₹129", l: "per sachet", p: "target" }],
      details: [["Status", "Proposed, not launched"]] }
  ],

  /* ---------- FIT (facts Sourced, ideas = hypotheses) ---------- */
  fits: {
    generic: {
      name: "Any lending team", short: "General",
      line: "Two years in the rails between a platform and many bank partners, then a 0→1 launch and two live builds that run multi-party financial workflows on rules, events and AI.",
      facts: [],
      map: [
        ["Customer journeys and conversion", ["h2h", "perfora"]],
        ["Workflow platforms, state and audit", ["mid", "pp-golive"]],
        ["Partner allocation and integrations", ["pp-routing", "pp-launches", "pp-migration"]],
        ["Recovery and reconciliation", ["pp-recon", "reconos"]]
      ],
      hyp: [
        { h: "Read approval, rate and time on one screen", w: "Lender allocation reviews often look at approval first. The RouteIQ principle (optimise the outcome, not one rate) is a reporting change before it is an engine change." },
        { h: "Give every delay an owner", w: "MID Procurement times each party separately. The same per-party clock on application-to-disbursal shows which handoff to fix first." },
        { h: "Confidence before automation", w: "Claim vs Check: let AI act alone only where the evidence is complete, and route the rest to a person with the reason attached." }
      ],
      plan: []
    },
    loans24: {
      name: "Loans24 by CARS24", short: "Loans24",
      line: "Loans24 is building car-loan journeys, a loan origination platform, lending partnerships and NBFC collections. At PhonePe I integrated 5+ lending partners, including Aditya Birla Capital and Piramal, whose lending arms are on Loans24's own partner list. I've spent my career in the rails between a customer, a platform and many partners, which is where all four areas live.",
      facts: [
        { t: "Cars24 Financial Services Pvt Ltd (CFSPL), a wholly owned subsidiary of Cars24 Services, is registered with the RBI as a Middle Layer, non-deposit-taking NBFC.", u: "https://www.loans24.co.in/about-us/" },
        { t: "Products: used car loans, loan against car, top-up loans, personal loans and credit cards; inventory finance is also listed.", u: "https://www.loans24.co.in/" },
        { t: "Used car loans from 10.99% p.a. with up to ₹0 down payment and a loan offer in minutes; loan against car up to 200% of the car's value; top-up up to 250%.", u: "https://www.loans24.co.in/" },
        { t: "Partners shown include SBI, HDFC, Axis, AU, IDFC, Poonawalla, Piramal, HDB, Kogta, Mahindra Finance and Aditya Birla Finance, with Bajaj Finserv named as co-lending partner.", u: "https://www.loans24.co.in/about-us/" },
        { t: "The site publishes Co-lending Arrangements and Digital Lending Arrangements disclosures, and describes its processes as all-digital with next-to-zero paperwork.", u: "https://www.loans24.co.in/" }
      ],
      map: [
        ["AI-native customer journeys", ["h2h", "reconos", "perfora"]],
        ["Core lending platform / LOS", ["mid", "pp-golive"]],
        ["Lending partnerships & partner APIs", ["pp-launches", "pp-routing", "pp-migration", "mid"]],
        ["NBFC collections", ["reconos", "pp-recon"]],
        ["Intelligent decisioning", ["routeiq", "pp-routing"]]
      ],
      hyp: [
        { h: "AI journeys: a reason code for every stuck application", w: "Treat each application as a state with a reason it is stuck (document missing, thin bureau file, income proof unclear, car valuation pending) and attach a next-best action to each. Run KYC, bureau and valuation checks in parallel, not one after another. At H2H, optimising the journey took form drop-off from 72% to 45% and grew monthly sign-ups 4.6×." },
        { h: "LOS: events, per-party clocks and rules as config", w: "The design of MID Procurement carries over: the unit of work is application × product × lender, every change is an event (so the audit trail is free), each party's time is measured separately, and partner-specific rules live in configuration, not code. Then 'where is this file and whose time is it' always has an answer." },
        { h: "Partnerships: allocate on the outcome, judge partners fairly", w: "Allocate each file on approval odds, the customer's rate, platform economics and turnaround together, and cascade declines to the next-best lender. Score each partner on its own response time (the slowest round), not total elapsed time, and validate intake before a file costs a lender cycle." },
        { h: "Collections: rank by what a contact changes", w: "Prioritise accounts by the cure a contact adds, not by how overdue or how large they are (the collections queue tool shows why). Capture field outcomes as structured codes, not free text. AI can draft and summarise the repayment context; a person approves anything that reaches the customer, and the borrower always knows who is authorised to contact them." }
      ],
      plan: [
        ["Days 1–30 · Learn the file", "Sit with ops, credit, collections and two partner managers. Map application-to-disbursal (or the collections flow) state by state, with who holds the file and how long. Pull the funnel and the top reasons files get stuck or roll forward."],
        ["Days 31–60 · Ship one fix", "Pick the single stage that loses the most, write the PRD with guardrails and non-goals, and A/B test the fix. Instrument the per-party clocks if they don't exist yet."],
        ["Days 61–90 · Make it a system", "Turn the fix into configuration others can reuse, agree the metric and guardrails with credit and risk, and set a weekly review on them, the way routing was reviewed at PhonePe."]
      ]
    }
  },
  fitOrder: ["loans24", "generic"],
  defaultFit: "loans24",

  /* ---------- experience ledger ---------- */
  ledger: [
    { id: "mu", type: "Education", org: "Masters' Union", logo: "assets/logos/masters-union.svg",
      title: "PGP in Technology & Business Management", when: "2026 – 2027", where: "Gurgaon", status: "Open",
      body: "Co-launched 2 revenue-generating ventures (₹7.3 L combined) and a live AI product.", cases: ["foundit", "wowworld", "perfora", "prolectro"] },
    { id: "cogent", type: "Work", org: "Cogent Infotech", logo: "assets/logos/cogent.svg",
      title: "Assistant Project Manager – Product Development", when: "Aug 2025 – Jun 2026", where: "Remote", status: "Closed",
      body: "Owned H2H, a 0→1 US career-prep product, from discovery to launch and iteration.",
      lines: [["~$95K", "gross bookings in 2 months, owning the launch roadmap, pricing and packages"], ["4.6×", "monthly sign-ups (65 → 300); form drop-off cut from 72% to 45%"], ["~8%", "paid conversion (120 of 1,580) from a free résumé audit and purchase flow"], ["90%", "on-time delivery across 130+ orders via SLAs, SOPs and hand-offs across 3 teams"], ["60+ / 15+", "user interviews / competitor reviews behind the pricing pivot and MVP priorities"]],
      cases: ["h2h"] },
    { id: "phonepe-sr", type: "Work", org: "PhonePe", logo: "assets/logos/phonepe.svg",
      title: "Senior Operations Analyst – Product & Payments", when: "Jul 2024 – Jun 2025", where: "Bengaluru", status: "Closed",
      body: "Owned payment infrastructure, partner implementations and routing across lending, fintech and enterprise merchants. Mentored and trained analysts on payment workflows, routing and bank-partner onboarding.",
      lines: [["5+", "lending partners integrated, incl. Aditya Birla Capital and Piramal, via MIDs and routing"], ["₹15 Cr", "excess processing charges recovered via MDR reconciliation and acquirer negotiations"], ["₹8 Cr", "projected annual savings identified via acquirer MDR analysis and routing"], ["95%+", "of card traffic migrated to dedicated MIDs in ~5 months"], ["~78% → ~82%", "travel payment success via SQL-led RCA, offer-mapping fixes and routing tests"], ["CheQ", "multi-MID coverage secured after 2 acquirer rejections via risk and compliance reviews"]],
      cases: ["pp-launches", "pp-routing", "pp-recon", "pp-migration"] },
    { id: "phonepe", type: "Work", org: "PhonePe", logo: "assets/logos/phonepe.svg",
      title: "Operations Analyst – Payments", when: "Jun 2023 – Jun 2024", where: "Bengaluru", status: "Closed",
      body: "Workflow automation, platform execution, partner integrations and SLA governance.",
      lines: [["53% / 40%", "cut in MID onboarding TAT (Cards / NetBanking) by digitising the 10-stage Salesforce workflow"], ["360", "merchants per batch via bulk configuration and maker-checker, replacing 25–30 min setups"], ["5", "bank/PSP integrations: requirements, configuration, UAT, go-live"], ["~1,000", "onboarding requests via eligibility rules, SLA governance and exception management"]],
      cases: ["pp-golive", "pp-launches"] },
    { id: "christ", type: "Education", org: "Christ University", logo: "assets/logos/christ.svg",
      title: "BBA (Hons), Finance · GPA 9.07/10", when: "2020 – 2023", where: "Bengaluru", status: "Closed",
      body: "Dissertation on UPI adoption (211 users). Head, Live Illusion Productions (theatre club); Student Council, Cultural Society and HR Club.", cases: ["upi"] },
    { id: "school", type: "Education", org: "Saint Kabir Public School", logo: "assets/logos/school.svg",
      title: "CBSE Class XII (Commerce) · 94.8%", when: "2020", where: "Chandigarh", status: "Closed",
      body: "Ranked in the top 5% of the batch. Outclass Team President." },
    { id: "gurukul", type: "Education", org: "The Gurukul School", logo: "assets/logos/school.svg",
      title: "CBSE Class X · 93.4%", when: "2018", where: "Panchkula", status: "Closed",
      body: "Senior School Prefect." }
  ],

  certs: [
    ["Financial Modelling & Valuation", "Udemy · three-statement models, DCF, unit economics"],
    ["Project Management", "Google · scoping, stakeholder alignment, risk planning, Agile delivery"]
  ],

  skills: [
    ["Product", "0→1 builds, PRDs, roadmaps, funnel and conversion, A/B testing, north-star and guardrail metrics, user research, workflow design"],
    ["Data", "SQL-led RCA and experimentation, A/B testing, Excel, cohort analysis"],
    ["AI & build", "Claude Code, LLM and agent workflows, event-sourced apps, test suites that encode the PRD"],
    ["Delivery", "Requirements, UAT and go-live with banks and lending partners; Salesforce; Jira; stakeholder management"]
  ],

  habits: [
    ["Every delay has an owner", "If a file is late, the system should say whose time it is. Per-party clocks, not one elapsed number."],
    ["Confidence before automation", "Let AI act alone where the evidence is complete; send the rest to a person, with the reason. Claim vs Check."],
    ["Say what not to build", "Non-goals and guardrails are part of the spec, not a footnote."],
    ["Phase it, watch it", "95%+ of card traffic moved to dedicated MIDs in ~5 months by moving it in tranches and watching a guardrail at each step."]
  ],

  roles: ["Product Manager – AI-native customer journeys", "Product Manager – Core lending platform / LOS", "Product Manager – Lending partnerships", "Product Manager – NBFC collections"],

  faq: [
    ["Have you worked inside a lender?", "Not yet, and I'd rather say so. My two years at PhonePe were on the payments side of lending: I enabled payment integrations for 5+ lending partners (including Aditya Birla Capital and Piramal), plus bank allocation, onboarding workflows and reconciliation. Those are the rails a lending platform runs on, and this site shows where each one maps."],
    ["Is any PhonePe data shown here?", "No. PhonePe figures are as stated on my CV. Transaction data and internal documents belong to PhonePe and are not reproduced."],
    ["What do Disbursed, Sanctioned, In-principle, Under review and Verified mean?", "They are the provenance of each number, written as loan statuses. Disbursed = Result (it happened). Sanctioned = Built (a working product). In-principle = Target (a success criterion). Under review = Modelled (my assumption). Verified = Sourced (external, linked)."],
    ["Where do the Loans24 facts come from?", "Loans24's own public pages (loans24.co.in and its About page), read in December 2026 and linked next to each fact. What I would do there is written as a hypothesis, not a finding, and uses no internal information."],
    ["Where are you based?", "Gurgaon, the same city as Loans24's corporate office."]
  ]
};
