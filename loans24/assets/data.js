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
    resume: "Navya_Juneja_Resume.pdf",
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
    { v: "₹8 Cr", l: "saved a year by allocating volume across bank partners on cost and success", p: "result", c: "pp-routing", spark: [3,4,4,5,6,6,7,8] },
    { v: "+4 pp", l: "travel payment success, from A/B tested routes across banks", p: "result", c: "pp-routing", spark: [2,2,3,3,4,5,5,6] },
    { v: "₹15+ Cr", l: "recovered by tracing reconciliation mismatches with Finance", p: "result", c: "pp-recon", spark: [1,3,4,6,8,10,13,15] },
    { v: "53% / 40%", l: "faster partner go-live (Cards / NetBanking) from a 10-stage workflow redesign", p: "result", c: "pp-golive", spark: [9,8,8,7,6,5,5,4] },
    { v: "99.0%", l: "of partner (bank) replies auto-applied by an event-sourced workflow I built", p: "built", c: "mid", spark: [40,55,68,80,88,94,97,99] },
    { v: "4.6×", l: "sign-ups in a 0→1 launch, by fixing the funnel rather than adding budget", p: "result", c: "h2h", spark: [1,1,2,2,3,4,5,6] }
  ],

  /* ---------- the car-loan lifecycle ---------- */
  stages: [
    { id: "intent", n: "01", name: "Intent & application",
      what: "A buyer picks a car and is offered finance inside the buying journey. Most of the loss happens here, before a lender ever sees the file: a long form, a doubt about eligibility, a question nobody answers.",
      mine: "At Cogent I took a 0→1 product from ~65 to ~300 sign-ups in two months by fixing the funnel: form drop-off from 72% to 45%, 18% of drop-offs won back by email, and a free first step that converted 8% to paid. Perfora was the same diagnosis on a D2C checkout.",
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
      mine: "At PhonePe I allocated travel merchants' volume across acquiring-bank partners on success and cost: ₹8 Cr a year saved, +4 pp success. I migrated 95% of traffic across bank partners in three months and owned requirements, UAT and go-live for 5+ bank and PSP integrations.",
      terms: ["colend", "lsp"], cases: ["pp-routing", "pp-migration", "pp-launches"] },
    { id: "sanction", n: "05", name: "Sanction, KFS & disbursal",
      what: "The offer is fixed, the Key Fact Statement shown, the agreement signed, the car hypothecated and the money paid out. Each handoff between ops, credit, the lender and the dealer is a place for days to disappear.",
      mine: "I mapped PhonePe's MID-to-live process as a 10-stage workflow with its handoffs, removed the friction points and cut go-live time by 53% (Cards) and 40% (NetBanking). A bulk configuration tool I specified put 360 merchants live in one upload. MID Procurement times every party separately, so a delay always has an owner.",
      terms: ["kfs", "cooling"], cases: ["pp-golive", "mid"] },
    { id: "repay", n: "06", name: "Repayment & reconciliation",
      what: "EMIs come in, partner and co-lender shares are split, and the books must agree with the bank. Mismatches don't throw errors. They drift.",
      mine: "₹15+ Cr recovered at PhonePe by tracing historical reconciliation mismatches and coordinating settlement fixes with Finance. ReconOS automates the same expected-vs-actual check for D2C brands across 6 gateways and 9 couriers.",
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
    { id: "pp-routing", ref: "PP-01", seller: "phonepe", group: "phonepe", stages: ["allocate", "decide"],
      name: "Partner allocation and routing across acquiring banks",
      short: "Bank-partner allocation", when: "Jul 2024 – Jun 2025",
      amt: { v: "₹8 Cr", u: "saved a year", p: "result" }, sub: "+4 pp travel payment success",
      hook: "Which partner gets which transaction decides both whether it goes through and what it costs. Lender allocation is the same problem.",
      l24: "A file sent to the wrong lender is a decline, a worse rate or a slow disbursal. I'd read lender allocation the way I read routing: approval, customer rate, platform economics and turnaround on one screen, A/B tested, reviewed weekly.",
      summary: {
        problem: "Travel merchants including ixigo and MakeMyTrip push ₹500+ Cr of TPV through card and netbanking rails. A poor allocation across bank partners costs fees on every payment and conversions on every failure.",
        did: "Optimised acquiring-bank allocation and routing across Cards and NetBanking. A/B tested routes with Growth, Engineering, Success and Testing, and made weekly allocation calls from SQL dashboards of success rates, bank traffic and error codes.",
        landed: "₹8 Cr saved a year, and a 4 pp lift in travel payment success."
      },
      metrics: [
        { v: "₹8 Cr", l: "saved annually", p: "result" },
        { v: "+4 pp", l: "travel payment success from A/B tested routes", p: "result" },
        { v: "₹500+ Cr", l: "TPV of the travel merchants I owned, incl. ixigo and MakeMyTrip", p: "result" },
        { v: "Weekly", l: "allocation decisions from SQL dashboards of success, traffic and error codes", p: "result" }
      ],
      details: [["Role", "Senior Operations Analyst – Product & Payments"], ["Where", "PhonePe · Bengaluru"], ["Partners", "Growth, Engineering, Success, Testing"], ["Data", "As stated on my CV. No internal data shown."]] },

    { id: "pp-recon", ref: "PP-02", seller: "phonepe", group: "phonepe", stages: ["repay", "collect"],
      name: "Historical reconciliation recovery",
      short: "Recon recovery", when: "Jul 2024 – Jun 2025",
      amt: { v: "₹15+ Cr", u: "recovered", p: "result" }, sub: "with Finance and Recon",
      hook: "The expensive failures don't throw errors. They drift.",
      l24: "A lending book has the same drift: EMIs received vs posted, co-lender shares, partner payouts, dealer disbursals. Recovering money starts with knowing, per account, what should have happened.",
      summary: {
        problem: "Mismatches between what was transacted and what settled don't raise an alarm. They sit in the books until someone traces them.",
        did: "Traced historical reconciliation mismatches and coordinated settlement fixes with the Finance and Recon teams.",
        landed: "₹15+ Cr recovered. It is also the reason ReconOS exists."
      },
      metrics: [{ v: "₹15+ Cr", l: "recovered", p: "result" }],
      details: [["Teams", "Finance, Recon"], ["Where", "PhonePe · Bengaluru"], ["Data", "As stated on my CV."]] },

    { id: "pp-migration", ref: "PP-03", seller: "phonepe", group: "phonepe", stages: ["allocate"],
      name: "Traffic migration across bank partners",
      short: "Partner migration", when: "Jul 2024 – Jun 2025",
      amt: { v: "95%", u: "of traffic in 3 months", p: "result" }, sub: "across acquiring-bank partners",
      hook: "A migration is won by phasing and monitoring, not by a launch date.",
      l24: "Moving a lender's share of files, onboarding a new co-lender or cutting over to a new LOS carries the same risk. Tranches, a guardrail metric per tranche, and a rollback rule.",
      summary: {
        problem: "Moving payment traffic between bank partners puts merchant success rates at risk at every step.",
        did: "Shifted traffic across acquiring-bank partners in phases, watching success rates as each tranche moved.",
        landed: "95% of payment traffic migrated in three months, which made routing scalable."
      },
      metrics: [{ v: "95%", l: "of payment traffic migrated", p: "result" }, { v: "3 months", l: "end to end", p: "result" }],
      details: [["Where", "PhonePe · Bengaluru"], ["Data", "As stated on my CV."]] },

    { id: "pp-golive", ref: "PP-04", seller: "phonepe", group: "phonepe", stages: ["sanction", "kyc"],
      name: "10-stage onboarding workflow and bulk configuration tool",
      short: "Go-live workflow", when: "Jun 2023 – Jun 2024",
      amt: { v: "53%", u: "faster Cards go-live", p: "result" }, sub: "40% NetBanking · 360 go-lives in one upload",
      hook: "Many teams, slow handoffs, one record at a time. Sound like loan ops?",
      l24: "Application-to-disbursal is the same shape: ops, credit, the lender, the dealer, each a handoff. Mapping it stage by stage, with who holds the file at each step, is usually where the days come back.",
      summary: {
        problem: "Getting a merchant from MID to live involved many teams and slow handoffs, one merchant at a time.",
        did: "Mapped MID-to-live onboarding as a 10-stage workflow with its handoffs across stakeholder teams, removed the friction points, and defined the requirements for a bulk configuration tool.",
        landed: "Go-live turnaround cut by 53% for Cards and 40% for NetBanking, and 360 merchant go-lives in one upload."
      },
      metrics: [
        { v: "53%", l: "cut in Cards go-live turnaround", p: "result" },
        { v: "40%", l: "cut in NetBanking go-live turnaround", p: "result" },
        { v: "10", l: "stages mapped, MID to live", p: "result" },
        { v: "360", l: "merchant go-lives in one upload", p: "result" }
      ],
      details: [["Role", "Operations Analyst – Payments"], ["Where", "PhonePe · Bengaluru"], ["Data", "As stated on my CV."]] },

    { id: "pp-launches", ref: "PP-05", seller: "phonepe", group: "phonepe", stages: ["allocate"],
      name: "Partner launches: card networks, banks and PSPs",
      short: "Partner launches", when: "Jun 2023 – Jun 2025",
      amt: { v: "5+", u: "bank & PSP integrations", p: "result" }, sub: "4 card-network launches",
      hook: "Requirements, UAT and go-live with partners who each have their own systems and calendar.",
      l24: "Onboarding a bank or NBFC partner is an integration program: API contracts, UAT, exception handling and a go-live date several organisations must hit together. I've run that, five times over.",
      summary: {
        problem: "New capabilities only work if the network, the banks and the PSPs go live together.",
        did: "Owned requirements, UAT and go-live for 5+ bank and PSP integrations, and coordinated go-live with the card networks for four launches: CVV-less payments, PAR API, Visa Direct and MoneySend.",
        landed: "5+ integrations live and four network launches shipped."
      },
      metrics: [{ v: "5+", l: "bank and PSP integrations, requirements to go-live", p: "result" }, { v: "4", l: "launches: CVV-less, PAR API, Visa Direct, MoneySend", p: "result" }],
      details: [["Where", "PhonePe · Bengaluru"], ["Data", "As stated on my CV."]] },

    /* ---- own builds ---- */
    { id: "mid", ref: "BLD-01", seller: "navya", group: "builds", stages: ["sanction", "kyc", "collect"],
      name: "MID Procurement: an event-sourced, multi-partner workflow platform",
      short: "MID Procurement", when: "Sep 2026 – present",
      amt: { v: "99.0%", u: "partner replies auto-applied", p: "built" }, sub: "283 tests · synthetic data",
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
        landed: "99.0% of bank replies applied without a person, measured on a seeded synthetic dataset (360 merchants, 1,376 requests, 626 bank emails), not live traffic. No real MID has been procured through it."
      },
      metrics: [
        { v: "99.0%", l: "of partner replies applied automatically, synthetic data", p: "built" },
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
      amt: { v: "17", u: "leakage checks", p: "built" }, sub: "57 engine tests · live",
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
        { v: "17", l: "leakage checks in five families", p: "built" },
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
        landed: "A specification and prototype, not a shipped product. It generalises the allocation work behind the ₹8 Cr a year at PhonePe."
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
      amt: { v: "4.6×", u: "sign-ups in 2 months", p: "result" }, sub: "~65 → ~300 · form drop-off 72% → 45%",
      hook: "A pricing pivot and a launch, grown by removing blockers in the journey rather than adding budget.",
      l24: "A car-loan journey loses people the same way: a long form, a step that feels risky, nobody following up. Find the blocker per stuck cohort, remove it, and win back the ones who left. That is the AI-native journeys brief.",
      summary: {
        problem: "US job seekers bought CV writers, LinkedIn optimisers and coaching separately and still got no callbacks. Pay after placement (an ISA) left revenue waiting on each customer's job search.",
        did: "Drove the pivot to upfront pricing after 60+ customer interviews and benchmarking 15+ competitors. Defined MVP scope, requirements and customer journeys across Marketing, Sales, Delivery and Tech; mapped website flows with Engineering, adding CTAs and a free résumé audit as a no-risk first step; built 3-tier pricing ($499 / $899 / $1,300) tied to SLAs.",
        landed: "Sign-ups grew from ~65 to ~300 in 2 months (4.6×): form drop-off cut from 72% to 45%, 18% of drop-offs recovered by email, 8% of 1,500+ sign-ups converted to paid. ~$110K in 2 months at 6x ROAS."
      },
      metrics: [
        { v: "4.6×", l: "sign-ups, ~65 to ~300 in 2 months", p: "result" },
        { v: "72% → 45%", l: "form drop-off", p: "result" },
        { v: "18%", l: "of drop-offs recovered by email", p: "result" },
        { v: "8%", l: "of 1,500+ sign-ups converted to paid via a free first step", p: "result" },
        { v: "60+", l: "customer interviews behind the pivot", p: "result" }
      ],
      sections: [
        { h: "Blockers, not budget", list: ["The form: cut drop-off from 72% to 45%", "The leavers: followed up by email, 18% came back", "The risk: a free résumé audit as the first step, so trying cost nothing", "The price: three tiers named for where the buyer was stuck"] },
        { h: "Aligning four teams", p: "Owned GTM planning, success metrics and funnel tracking across Marketing, Sales, Delivery and Tech, with SLAs written into the tiers so delivery could keep the promise sales made." }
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
      amt: { v: "3rd", u: "place, pitched to the CEO", p: "result" }, sub: "I owned pricing, unit economics, SOM",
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
        landed: "₹6.94 L revenue from real customers at 13.1% gross margin and 10.1% EBT. Gifting brought 62%."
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
      line: "Loans24 is building car-loan journeys, a loan origination platform, lending partnerships and NBFC collections. I've spent my career in the rails between a customer, a platform and many bank partners, which is where all four live.",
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
        { h: "AI journeys: a reason code for every stuck application", w: "Treat each application as a state with a reason it is stuck (document missing, thin bureau file, income proof unclear, car valuation pending) and attach a next-best action to each. Run KYC, bureau and valuation checks in parallel, not one after another. At H2H, fixing the form and following up the leavers took drop-off from 72% to 45% and won back 18%." },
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
      title: "PGP in Technology & Business Management", when: "2026 – present", where: "Gurgaon", status: "Open",
      body: "Co-launched 2 revenue-generating ventures (₹7.3 L combined) and a live AI product.", cases: ["foundit", "wowworld", "perfora", "prolectro"] },
    { id: "cogent", type: "Work", org: "Cogent Infotech", logo: "assets/logos/cogent.svg",
      title: "Assistant Project Manager – Product Development", when: "Aug 2025 – Jun 2026", where: "Remote", status: "Closed",
      body: "Drove the pivot from a long-cycle ISA product to H2H, an expert-led US career-prep program, and owned discovery, requirements, pricing and GTM.",
      lines: [["~65 → ~300", "sign-ups in 2 months through funnel-led CTAs and a free first step"], ["60+", "customer interviews; 15+ competitors benchmarked"], ["3 tiers", "$499 / $899 / $1,300, tied to SLAs"], ["4 teams", "aligned for launch: Marketing, Sales, Delivery, Tech"]],
      cases: ["h2h"] },
    { id: "phonepe-sr", type: "Work", org: "PhonePe", logo: "assets/logos/phonepe.svg",
      title: "Senior Operations Analyst – Product & Payments", when: "Jul 2024 – Jun 2025", where: "Bengaluru", status: "Closed",
      body: "Owned integrations, routing and onboarding for ₹500+ Cr TPV travel merchants, including ixigo and MakeMyTrip.",
      lines: [["₹8 Cr", "saved a year: acquiring-bank allocation and routing, Cards and NetBanking"], ["+4 pp", "travel payment success from A/B tested routes"], ["₹15+ Cr", "recovered through historical reconciliation"], ["95%", "of traffic migrated across bank partners in 3 months"], ["4", "launches: CVV-less, PAR API, Visa Direct, MoneySend"]],
      cases: ["pp-routing", "pp-recon", "pp-migration", "pp-launches"] },
    { id: "phonepe", type: "Work", org: "PhonePe", logo: "assets/logos/phonepe.svg",
      title: "Operations Analyst – Payments", when: "Jun 2023 – Jun 2024", where: "Bengaluru", status: "Closed",
      body: "Workflow design and process automation for merchant onboarding, bank integrations and go-live.",
      lines: [["53% / 40%", "faster go-live, Cards / NetBanking, from a 10-stage MID-to-live map"], ["360", "go-lives in one upload via a bulk configuration tool"], ["5+", "bank and PSP integrations: requirements, UAT, go-live"], ["Weekly", "routing decisions from SQL dashboards"]],
      cases: ["pp-golive", "pp-launches"] },
    { id: "christ", type: "Education", org: "Christ University", logo: "assets/logos/christ.svg",
      title: "BBA (Hons), Finance · GPA 9.07/10", when: "2020 – 2023", where: "Bengaluru", status: "Closed",
      body: "Dissertation on UPI adoption (211 users). Head of the theatre club; Student Council, Cultural Society and HR Club.", cases: ["upi"] },
    { id: "school", type: "Education", org: "Saint Kabir Public School", logo: "assets/logos/school.svg",
      title: "CBSE Class XII (Commerce) · 94.8%", when: "2018", where: "Chandigarh", status: "Closed",
      body: "Outclass Team President." }
  ],

  certs: [
    ["Financial Modelling & Valuation", "Udemy · three-statement models, DCF, unit economics"],
    ["Project Management", "Google · scoping, stakeholder alignment, risk planning, Agile delivery"]
  ],

  skills: [
    ["Product", "0→1 builds, PRDs, roadmaps, funnel and conversion, A/B testing, north-star and guardrail metrics, user research, workflow design"],
    ["Data", "SQL, Excel, cohort analysis, dashboards for weekly decisions"],
    ["AI & build", "Claude Code, LLM and agent workflows, event-sourced apps, test suites that encode the PRD"],
    ["Delivery", "Requirements, UAT and go-live with banks and partners; Jira; Figma"]
  ],

  habits: [
    ["Every delay has an owner", "If a file is late, the system should say whose time it is. Per-party clocks, not one elapsed number."],
    ["Confidence before automation", "Let AI act alone where the evidence is complete; send the rest to a person, with the reason. Claim vs Check."],
    ["Say what not to build", "Non-goals and guardrails are part of the spec, not a footnote."],
    ["Phase it, watch it", "95% of traffic moved in three months by moving it in tranches and watching a guardrail at each step."]
  ],

  roles: ["Product Manager – AI-native customer journeys", "Product Manager – Core lending platform / LOS", "Product Manager – Lending partnerships", "Product Manager – NBFC collections"],

  faq: [
    ["Have you worked inside a lender?", "Not yet, and I'd rather say so. My two years at PhonePe were in payments: allocation across bank partners, partner integrations and go-live, onboarding workflows and reconciliation. Those are the rails a lending platform runs on, and this site shows where each one maps."],
    ["Is any PhonePe data shown here?", "No. PhonePe figures are as stated on my CV. Transaction data and internal documents belong to PhonePe and are not reproduced."],
    ["What do Disbursed, Sanctioned, In-principle, Under review and Verified mean?", "They are the provenance of each number, written as loan statuses. Disbursed = Result (it happened). Sanctioned = Built (a working product). In-principle = Target (a success criterion). Under review = Modelled (my assumption). Verified = Sourced (external, linked)."],
    ["Where do the Loans24 facts come from?", "Loans24's own public pages (loans24.co.in and its About page), read in December 2026 and linked next to each fact. What I would do there is written as a hypothesis, not a finding, and uses no internal information."],
    ["Where are you based?", "Gurgaon, the same city as Loans24's corporate office."]
  ]
};
