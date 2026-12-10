/* Navya Juneja · portfolio for Technical Product Manager – Wallet & Payments at Delhivery · content
   p (provenance): res = Result, bld = Built, tgt = Target, mod = Modelled, src = Sourced
   Figures are as stated on Navya's résumé. Delhivery, RBI and NPCI facts are linked to public sources. */
window.NJ = {
  person: { email: "navyajuneja1000@gmail.com", linkedin: "https://www.linkedin.com/in/junejanavya/", resume: "Navya_Juneja_Resume.pdf" },

  alerts: ["Payment success ~78% → ~82% via SQL-led failure analysis", "₹15 Cr excess processing charges recovered through reconciliation", "5 financial partner integrations, requirements to launch", "95%+ card traffic migrated in ~5 months", "₹8 Cr projected annual savings from routing", "Onboarding time cut 53% (Cards) and 40% (NetBanking)", "ReconOS: 15+ leakage checks across 6 gateways and 9 couriers, live"],

  /* hero shipment tracker: career as scan events (newest first) */
  scans: [
    { s: "Out for delivery", where: "Delhivery · Wallet & Payments", when: "Next", note: "Ready to own the ledger, the rails and the partners.", on: true },
    { s: "In transit", where: "Independent builds · Gurugram", when: "Sep 2026 – now", note: "ReconOS (live) and MID Procurement (live prototype)." },
    { s: "Hub scan", where: "Masters’ Union · PGP TBM", when: "2026 – 2027", note: "2 revenue-generating ventures, a live AI product. GA4 certified." },
    { s: "Dispatched", where: "Cogent Infotech · H2H", when: "Aug 2025 – Jun 2026", note: "0→1 product: sign-ups 4.6×, drop-off 72% → 45%." },
    { s: "Processed", where: "PhonePe · Product & Payments", when: "Jun 2023 – Jun 2025", note: "Routing, integrations, reconciliation, onboarding." },
    { s: "Picked up", where: "Christ University · BBA (Hons) Finance", when: "2020 – 2023", note: "GPA 9.07. Dissertation on UPI adoption (211 users)." }
  ],

  /* wallet architecture explorer */
  layers: [
    { k: "ch", t: "Channels", nodes: [["axle", "AXLE app", "Fleet owners, transporters, brokers"], ["delfin", "DelFin app", "FASTag, recharge, KYC"], ["dash", "Fleet dashboard", "Multi-vehicle view"], ["papi", "Partner APIs", "B2B integrations"]] },
    { k: "core", t: "Wallet core", nodes: [["kyc", "KYC & issuance", "Small → full-KYC, lifecycle"], ["rules", "Limits & rules", "PPI limits, velocity, risk"], ["orch", "Payments orchestrator", "Routes each request to a rail"], ["ledger", "Double-entry ledger", "Source of truth for balances"], ["hooks", "Webhooks & idempotency", "Exactly-once effects"], ["recon", "Recon & exceptions", "3-way match, disputes"]] },
    { k: "rail", t: "Rails", nodes: [["upi", "UPI", "Load, interoperability, AutoPay"], ["netc", "NETC FASTag", "Toll payments"], ["fuel", "Fuel partners", "Merchant payments at pumps"], ["bbps", "BBPS (Bharat Connect)", "Bill payments"], ["va", "Virtual accounts", "Identify who paid in"], ["bank", "IMPS / NEFT / RTGS", "Withdrawals, payouts"], ["pg", "Payment gateway", "Cards, netbanking"]] },
    { k: "pt", t: "Partners", nodes: [["issuer", "PPI issuer", "Bank or licensed non-bank"], ["escrow", "Escrow bank", "Holds wallet balances"], ["npci", "NPCI", "UPI, NETC, BBPS frameworks"], ["fasti", "FASTag issuer banks", "Tag issuance, recharge"], ["omc", "Fuel / OMC partners", "Acceptance and settlement"], ["gps", "GPS & VAS partners", "Paid from the wallet"]] }
  ],
  nodes: {
    axle: { c: "#FF3131", d: "Where fleet owners already get loads and on-time payments. The natural place to land trip advances and balances straight into the wallet.", q: ["Do trip payouts land in the wallet by default, or in the bank?", "Which wallet actions belong inside the load-booking flow?"], ev: null, link: ["orch", "ledger"] },
    delfin: { c: "#ED1B36", d: "DelFin issues FASTags as an authorised distributor; users complete KYC and recharge via UPI, net banking or debit card.", q: ["Can FASTag KYC (PAN, RC, Aadhaar) be reused for wallet KYC with consent?", "One balance or one balance per tag?"], ev: null, link: ["kyc", "netc", "fasti"] },
    dash: { c: "#101218", d: "A multi-truck view: balances, spend by vehicle and category, alerts before a tag runs dry.", q: ["Sub-wallets per vehicle, or tags on one ledger?", "Who on the fleet owner’s team can spend, and how much?"], ev: "h2h", link: ["ledger", "rules"] },
    papi: { c: "#6C4DF6", d: "APIs for partners and large fleets: create loads, query status, receive webhooks.", q: ["What does the idempotency contract look like for partners?", "Signed webhooks with retries and a replay endpoint?"], ev: "mid", link: ["hooks", "orch"] },
    kyc: { c: "#12B886", d: "Onboarding, KYC, wallet issuance and lifecycle: small PPI first, upgrade to full-KYC, dormancy, closure.", q: ["Which KYC path gets most fleet owners to full-KYC fastest?", "What happens to a small PPI that isn’t upgraded in time?"], ev: "onboard", link: ["issuer", "rules"], reg: "Small PPIs must be converted to full-KYC within 24 months of issue, or no further credit is allowed." },
    rules: { c: "#F59F00", d: "Every request is checked against PPI limits, KYC level, velocity and risk rules before money moves.", q: ["Which limits are regulatory, which are ours, and who can change each?", "How do we explain a block to a driver at a toll plaza?"], ev: "mid", link: ["kyc", "ledger"], reg: "Full-KYC PPIs: balance up to ₹2,00,000. Small PPIs: balance and monthly loads up to ₹10,000; no funds transfer or cash withdrawal." },
    orch: { c: "#6C4DF6", d: "Turns a request into calls to the right rail and partner, and owns retries, timeouts and status checks.", q: ["Route loads by success rate, cost or both?", "What is the retry policy per rail, and where is it written down?"], ev: "checkout", link: ["upi", "pg", "bank", "netc", "fuel", "bbps"] },
    ledger: { c: "#101218", d: "Double-entry, append-only. Balances are derived from entries, never edited. Every rupee has a debit and a credit.", q: ["Which accounts exist (wallet, holds, payables, escrow, suspense)?", "How do refunds and chargebacks post without editing history?"], ev: "recon", link: ["recon", "escrow"] },
    hooks: { c: "#00B8D9", d: "Partners call back asynchronously. Webhooks are verified, de-duplicated by event id and processed exactly once.", q: ["What if a webhook arrives before the API response?", "What if it never arrives?"], ev: "mid", link: ["orch", "ledger"] },
    recon: { c: "#E64980", d: "Matches the ledger against bank/escrow statements and partner files, auto-fixes what is provable and queues the rest.", q: ["What is auto-resolved, and what needs a human?", "Which exceptions breach a turnaround time first?"], ev: "reconos", link: ["ledger", "escrow", "fasti", "omc"] },
    upi: { c: "#6C4DF6", d: "Loads by UPI, recurring loads by UPI AutoPay, and wallet interoperability.", q: ["Collect, intent or QR for loads in a trucker’s context?", "How do we handle UPI pending states at scale?"], ev: "checkout", link: ["npci", "issuer"], reg: "Where PPIs are wallets, interoperability across PPIs is enabled through UPI." },
    netc: { c: "#F59F00", d: "FASTag toll payments under NPCI’s NETC program: interoperable across toll plazas, with clearing, settlement and disputes.", q: ["Auto top-up the tag from the wallet below a threshold?", "How are toll disputes and wrong deductions raised?"], ev: null, link: ["fasti", "npci"] },
    fuel: { c: "#FF7A1A", d: "Merchant payments at fuel pumps, with partner settlement and reconciliation.", q: ["Card, QR or closed-loop acceptance at partner pumps?", "How is a partial fill or reversal reconciled?"], ev: "recon", link: ["omc", "ledger"] },
    bbps: { c: "#1E88E5", d: "Bill payments through Bharat Connect (BBPS), operated by NPCI Bharat BillPay.", q: ["Which bills matter to fleet owners (insurance, EMIs, utilities)?", "Pay from wallet, bank or both?"], ev: null, link: ["npci"] },
    va: { c: "#12B886", d: "A unique account number per customer or fleet, so every NEFT/RTGS/IMPS inflow is identified automatically.", q: ["One virtual account per fleet or per vehicle?", "What happens to an inflow that matches nobody?"], ev: "recon", link: ["escrow", "recon"] },
    bank: { c: "#0CA678", d: "Withdrawals and payouts to the holder’s own verified bank account via IMPS, NEFT or RTGS.", q: ["Which rail by amount and time of day?", "Penny-drop before the first withdrawal?"], ev: "partners", link: ["escrow"], reg: "Full-KYC PPI funds can go back to source or to the holder’s own bank account, verified by the issuer." },
    pg: { c: "#E64980", d: "Cards and net banking for loads, through one or more gateways.", q: ["Is a second gateway worth the integration cost?", "Who absorbs MDR on wallet loads?"], ev: "checkout", link: ["issuer"] },
    issuer: { c: "#101218", d: "The licensed PPI issuer, a bank or an RBI-authorised non-bank, that the wallet is issued under.", q: ["Which issuer, and what do they own versus us?", "How do their limits, KYC and dispute processes plug in?"], ev: "partners", link: ["escrow", "kyc"] },
    escrow: { c: "#0CA678", d: "Non-bank PPI issuers keep outstanding balances in an escrow account with a scheduled commercial bank.", q: ["Daily: does the escrow balance equal the sum of wallet balances?", "Who signs off a mismatch?"], ev: "recon", link: ["ledger", "recon"], reg: "Non-bank PPI issuers must keep the outstanding balance in an escrow account with a scheduled commercial bank." },
    npci: { c: "#1E88E5", d: "Runs UPI, NETC and, through NPCI Bharat BillPay, Bharat Connect. Sets the technical specs PPIs integrate to.", q: ["Which NPCI certifications sit on the launch critical path?"], ev: null, link: ["upi", "netc", "bbps"] },
    fasti: { c: "#F59F00", d: "Banks that issue FASTags. DelFin distributes their tags and recharges.", q: ["One issuer or several, and how do we reconcile each?"], ev: "partners", link: ["netc", "recon"] },
    omc: { c: "#FF7A1A", d: "Fuel retailers and card partners that accept payments at pumps and settle to us.", q: ["What is the settlement cycle and file format per partner?"], ev: "recon", link: ["fuel", "recon"] },
    gps: { c: "#00B8D9", d: "GPS, insurance and other value-added services paid from the same wallet.", q: ["Subscriptions via recurring debits from the wallet?"], ev: null, link: ["rules", "ledger"] }
  },
  traces: [
    ["FASTag recharge", ["delfin", "rules", "orch", "ledger", "netc", "fasti", "recon"]],
    ["Load via UPI", ["axle", "rules", "orch", "upi", "hooks", "ledger", "escrow"]],
    ["Fuel payment", ["axle", "rules", "orch", "fuel", "omc", "ledger", "recon"]],
    ["Withdraw to bank", ["dash", "kyc", "rules", "ledger", "bank", "escrow", "recon"]]
  ],

  /* lifecycle simulator */
  flows: {
    load: { t: "Load wallet via UPI", c: "#6C4DF6", api: "POST /v1/wallets/{id}/loads", partner: "UPI PSP", call: "UPI collect sent to the fleet owner’s app", hold: false, credit: true, payable: "UPI collections receivable" },
    fastag: { t: "Recharge FASTag", c: "#F59F00", api: "POST /v1/wallets/{id}/fastag-recharges", partner: "FASTag issuer", call: "Recharge request sent to the tag’s issuer bank", hold: true, payable: "FASTag issuer payable" },
    fuel: { t: "Pay at a fuel pump", c: "#FF7A1A", api: "POST /v1/wallets/{id}/merchant-payments", partner: "Fuel partner", call: "Authorisation sent to the fuel partner", hold: true, payable: "Fuel partner payable" },
    withdraw: { t: "Withdraw to own bank", c: "#0CA678", api: "POST /v1/wallets/{id}/withdrawals", partner: "Payout bank", call: "IMPS payout sent to the verified own bank account", hold: true, payable: "Payouts in transit", fullOnly: true }
  },
  fails: [
    ["none", "Happy path"], ["timeout", "Partner timeout"], ["dupe", "Duplicate webhook"], ["lost", "Confirmation lost"], ["declined", "Declined"]
  ],
  takeaways: {
    none: "Write the happy path last. Every state below exists because one of the other four tabs happens daily at scale.",
    timeout: "A timeout is not a failure. Query status, never re-send the payment, and make the client’s retry safe with an idempotency key.",
    dupe: "Partners retry webhooks. De-duplicate on event id and make the handler idempotent, so the ledger posts exactly once.",
    lost: "Real-time is a promise; reconciliation is the guarantee. The T+1 match against partner and bank files closes what callbacks missed.",
    declined: "Fail fast, release holds immediately, tell the user why in plain words, and offer another rail."
  },

  code: {
    "API request": "POST /v1/wallets/wlt_7Q2/fastag-recharges\nIdempotency-Key: 2f6c1e0a-recharge-MH12AB1234-0412\nContent-Type: application/json\n\n{\n  \"vehicle_number\": \"MH12AB1234\",\n  \"amount\": { \"value\": 200000, \"currency\": \"INR\" },  // paise\n  \"source\": \"wallet\",\n  \"client_ref\": \"axle-trip-88123\"\n}\n\n// 202 Accepted: async, result arrives by webhook\n{\n  \"id\": \"txn_01HZX9\",\n  \"status\": \"PENDING\",\n  \"hold_id\": \"hold_5KQ\"\n}\n// same key + same body  -> same txn_01HZX9, no second debit\n// same key + other body -> 422, never a silent overwrite",
    "Webhook": "POST https://partner.example/webhooks/wallet\nX-Signature: t=1765351200,v1=9f2c...   // HMAC over t + body\n\n{\n  \"event_id\": \"evt_3MN8\",          // de-duplicate on this\n  \"type\": \"fastag_recharge.succeeded\",\n  \"txn_id\": \"txn_01HZX9\",\n  \"issuer_ref\": \"NETC-77120394\",\n  \"amount\": { \"value\": 200000, \"currency\": \"INR\" },\n  \"occurred_at\": \"2026-12-10T10:00:02+05:30\"\n}\n// verify signature and timestamp window first\n// already seen evt_3MN8? return 200, do nothing\n// ack fast (2xx), process from a queue",
    "State machine": "INITIATED ──limits ok──▶ PENDING ──partner ok──▶ SUCCESS\n    │                    │  ▲                    │\n    │ limits fail        │  │ status = pending   │ refund / chargeback\n    ▼                    │  └── status check ◀───┤\n REJECTED                │      (timeout)        ▼\n                         ├──partner fail──▶ FAILED (hold released)\n                         │\n                         └──no answer──▶ PENDING_RECON ──T+1 match──▶ SUCCESS\n                                                         └─no match──▶ REVERSED\n// one rule: states only move forward; a correction is a new entry",
    "Recon SQL": "-- T+1: ledger vs FASTag issuer settlement file\nSELECT\n  COALESCE(l.issuer_ref, f.issuer_ref)     AS issuer_ref,\n  l.amount_paise                           AS ledger_amt,\n  f.amount_paise                           AS file_amt,\n  CASE\n    WHEN l.issuer_ref IS NULL THEN 'IN_FILE_NOT_LEDGER'   -- lost callback\n    WHEN f.issuer_ref IS NULL THEN 'IN_LEDGER_NOT_FILE'   -- reverse hold\n    WHEN l.amount_paise <> f.amount_paise THEN 'AMOUNT_MISMATCH'\n    ELSE 'MATCHED'\n  END                                      AS outcome\nFROM ledger_postings l\nFULL OUTER JOIN issuer_file f\n  ON f.issuer_ref = l.issuer_ref\nWHERE l.business_date = CURRENT_DATE - 1\n   OR f.settlement_date = CURRENT_DATE - 1;"
  },

  fit: [
    { req: "2–6 years in technical product management, fintech, payments or banking technology", st: "yes", ev: "~3 years: 2 at PhonePe in product and payments (routing, integrations, reconciliation), then a 0→1 product at Cogent and two payments builds of my own.", c: "checkout" },
    { req: "Deep understanding of transaction lifecycles, financial ledgers, settlements and reconciliation", st: "yes", ev: "Recovered ₹15 Cr of excess processing charges through historical reconciliation; built ReconOS, a live reconciliation product with 15+ configurable leakage checks.", c: "recon" },
    { req: "Experience integrating with banks, PPI issuers and payment service providers", st: "adj", ev: "Drove 5 financial partner integrations across Cards and NetBanking, from requirements and UAT to launch, and migrated 95%+ of card traffic to dedicated infrastructure. Not with a PPI issuer yet.", c: "partners" },
    { req: "Strong understanding of APIs, webhooks, asynchronous processing, idempotency and failure handling", st: "adj", ev: "Designed configurable workflows, state management and exception handling in MID Procurement; SQL-led failure analysis across issuers, methods and decline codes at PhonePe. The lifecycle lab above is how I reason about it.", c: "mid", link: "#lifecycle" },
    { req: "Hands-on experience with PPI wallets and payment infrastructure", st: "ramp", ev: "Payment infrastructure: yes (routing, MIDs, acquirers). PPI wallets: not hands-on yet. I’ve read the RBI PPI Master Direction closely; the rules on this page are cited from it.", c: "checkout" },
    { req: "Strong understanding of PPI regulations, wallet interoperability, KYC and NPCI frameworks", st: "adj", ev: "Worked inside UPI payments at PhonePe and studied UPI adoption (211 users). PPI limits, KYC types and UPI interoperability are mapped in the architecture explorer, with sources.", c: "upi", link: "#architecture" },
    { req: "Ability to evaluate system architecture and technical implementation approaches", st: "adj", ev: "Built two live products with rules engines, states and audit trails; wrote the RouteIQ PRD with guardrails and non-goals. I evaluate trade-offs; I don’t write production code.", c: "routeiq" },
    { req: "Engineering background; familiarity with FASTag and BBPS (preferred)", st: "ramp", ev: "BBA (Hons) Finance, not engineering. FASTag and BBPS: researched for this application (NETC, Bharat Connect), not yet worked on.", c: null, link: "#architecture" }
  ],

  cats: [["all", "All"], ["rails", "Rails & routing"], ["recon", "Ledger & recon"], ["int", "Integrations"], ["onb", "Onboarding & KYC"], ["build", "Builds & PRDs"]],

  cases: [
    { id: "checkout", icon: "card", c: "#6C4DF6", cats: ["rails"], org: "PhonePe", when: "Jul 2024 – Jun 2025",
      name: "Payment success & routing", title: "Payment success from 78% to 82%, found in SQL and fixed with routing tests",
      big: "+4 pp", unit: "payment success (78% → 82%)", p: "res",
      hook: "Every failed transaction has a reason code. Most teams never group them.",
      problem: "High-intent travel payments were failing at the last step, and allocation across processors cost more than it needed to.",
      did: ["Ran SQL-led failure analysis across issuers, payment methods and decline codes", "Shipped product fixes and A/B tested payment routes on split traffic, weighing success against processing cost", "Identified ₹8 Cr in projected annual savings by optimising routing and partner processing costs", "Supported 13–15% annual travel TPV growth through faster go-lives and optimised routing"],
      metrics: [["78% → 82%", "travel payment success", "res"], ["₹8 Cr", "projected annual savings identified", "res"], ["13–15%", "annual travel TPV growth supported", "res"]],
      fit: "Wallet loads by UPI, card and net banking fail in issuer-specific ways. Routing loads by success and cost, and reading failures by decline code weekly, is the same job." },
    { id: "recon", icon: "search", c: "#E64980", cats: ["recon"], org: "PhonePe", when: "Jul 2024 – Jun 2025",
      name: "Reconciliation", title: "₹15 Cr of excess processing charges recovered",
      big: "₹15 Cr", unit: "recovered", p: "res",
      hook: "The expensive failures don’t throw errors. They drift.",
      problem: "Charges above the agreed rate don’t raise an alarm. They sit in the books until someone reconciles them against the contract.",
      did: ["Ran a historical cost analysis against agreed pricing", "Negotiated the recovery with partners"],
      metrics: [["₹15 Cr", "excess processing charges recovered", "res"]],
      fit: "A wallet adds partners on every side: issuer, escrow bank, FASTag issuers, fuel partners, gateways. Each settles on its own file and cycle; reconciliation is where trust and margin are kept." },
    { id: "partners", icon: "link", c: "#0CA678", cats: ["int"], org: "PhonePe", when: "Jun 2023 – Jun 2025",
      name: "Partner integrations", title: "5 financial partner integrations, and 95%+ of card traffic migrated",
      big: "5", unit: "partner integrations, requirements to launch", p: "res",
      hook: "Requirements, UAT and go-live with partners who each run their own systems and risk teams.",
      problem: "Each bank and acquirer has its own specs, onboarding steps and escalation paths, and every integration waits on someone else’s team.",
      did: ["Drove 5 financial partner integrations across Cards and NetBanking, from requirements and UAT to launch", "Designed bank-specific onboarding playbooks, standardising requirements and escalation", "Migrated 95%+ of card traffic in ~5 months to dedicated payment infrastructure, aligning cross-functional teams"],
      metrics: [["5", "financial partner integrations", "res"], ["95%+", "card traffic migrated in ~5 months", "res"]],
      fit: "The wallet goes live only when the PPI issuer, escrow bank, NPCI rails, FASTag issuers and fuel partners all pass UAT. A playbook per partner is how that stays on schedule." },
    { id: "onboard", icon: "users", c: "#12B886", cats: ["onb"], org: "PhonePe", when: "Jun 2023 – Jun 2024",
      name: "Onboarding at scale", title: "Payment onboarding 53% faster, and 360 merchants configured in one run",
      big: "53%", unit: "faster onboarding (Cards)", p: "res",
      hook: "Many teams, slow hand-offs, one record at a time.",
      problem: "Onboarding ran across many teams with slow hand-offs and one-at-a-time setups.",
      did: ["Reduced payment onboarding time by 53% (Cards) and 40% (NetBanking) via a 10-stage Salesforce workflow", "Scaled merchant configuration to 360 merchants in a single run, taking bulk automation from prototype to rollout"],
      metrics: [["53% / 40%", "faster onboarding, Cards / NetBanking", "res"], ["360", "merchants configured in one run", "res"]],
      fit: "Wallet onboarding is the same shape: KYC, issuance and activation across teams, with a bulk path for large fleets that bring hundreds of vehicles at once." },
    { id: "h2h", icon: "rocket", c: "#FF3131", cats: ["onb", "build"], org: "Cogent Infotech", when: "Aug 2025 – Jun 2026",
      name: "0→1 B2C product", title: "H2H: a 0→1 product, with an onboarding funnel fixed by hand",
      big: "4.6×", unit: "monthly sign-ups", p: "res",
      hook: "A sceptical user and a form that lost most people.",
      problem: "The first version leaked at the sign-up form, and buyers saw no reason to risk paying first.",
      did: ["Owned the launch roadmap, pricing and packages: ~$95K gross bookings in 2 months", "Optimised onboarding, cutting drop-off from 72% to 45%", "Launched a free first step and a purchase flow: ~8% paid conversion (120 of 1,580)", "Drove MVP priorities from 60+ user interviews and 15+ competitor reviews"],
      metrics: [["4.6×", "monthly sign-ups, 65 → 300", "res"], ["72% → 45%", "onboarding drop-off", "res"], ["~8%", "paid conversion", "res"]],
      fit: "A trucker completing KYC on a phone at a dhaba is the hardest onboarding funnel there is. Each step and document has to earn its place." },
    { id: "mid", icon: "flow", c: "#00B8D9", cats: ["build", "int"], org: "Independent build", when: "Sep 2026 – present",
      name: "Partner onboarding workflows", title: "MID Procurement: configurable onboarding workflows across 6 acquirers",
      big: "99%", unit: "automation, 100% precision", p: "bld",
      hook: "States, events and exceptions, built before the dashboard.",
      problem: "Onboarding with acquiring banks ran on spreadsheets and inboxes: requests bounced for missing data, and nobody could say whose turn it was.",
      did: ["Prototyped onboarding workflows across 6 acquirers, automating intake checks, bank files and status updates", "Designed configurable workflows and SLA dashboards for partner onboarding visibility", "Achieved 99% automation at 100% precision in synthetic testing on 1,250 records from 626 bank emails"],
      metrics: [["99%", "automation, synthetic testing", "bld"], ["100%", "precision on 1,250 records", "bld"], ["6", "acquirers configured", "bld"]],
      media: [{ img: "assets/work/mid-scorecard.png", alt: "Partner scorecard from the MID Procurement build" }, { img: "assets/work/mid-timeline.png", alt: "Per-request timeline with each party's clock" }],
      links: [["Open the live build", "https://workflowmidprocurement.vercel.app/"], ["Read the PRD", "https://github.com/navyajuneja1000-droid/MID-Procurement-Workflow/blob/HEAD/PRD.md"]],
      fit: "A wallet transaction is a state machine with partners on the other end. The same building blocks: validated intake, explicit states, an event log and an exceptions queue." },
    { id: "reconos", icon: "shield", c: "#E64980", cats: ["recon", "build"], org: "Independent build", when: "Oct 2026 – present",
      name: "Recon product, live", title: "ReconOS: revenue assurance across 6 gateways and 9 couriers",
      big: "15+", unit: "leakage checks, live", p: "bld",
      hook: "Says which money is provably owed, and which needs a human look.",
      problem: "A D2C brand pays a gateway and a courier on every order. Both deduct their own fees, and nobody checks either against the rate card.",
      did: ["Built a live 0→1 product automating 15+ leakage checks across 6 payment gateways and 9 couriers", "Defined user onboarding, activation metrics and freemium monetisation", "Split findings into what the files prove and what needs a human, so nothing is over-claimed"],
      metrics: [["15+", "leakage checks", "bld"], ["6 + 9", "gateways and couriers", "bld"]],
      media: [{ video: "assets/work/reconos-teaser.mp4", poster: "assets/work/reconos-teaser-poster.jpg", alt: "ReconOS 30-second product teaser" }],
      links: [["Open reconos.in", "https://www.reconos.in"]],
      fit: "Toll and fuel disputes need the same split: auto-resolve when the files prove it, route to a person when they don’t." },
    { id: "routeiq", icon: "route", c: "#6C4DF6", cats: ["rails", "build"], org: "Independent build", when: "PRD & prototype",
      name: "Routing PRD", title: "RouteIQ: a dynamic payment routing engine, PRD and prototype",
      big: "≥ 2 pp", unit: "success-rate target", p: "tgt",
      hook: "A success metric, four guardrails and six non-goals, written before any code.",
      problem: "A payment path that was right this morning can be wrong this afternoon. Static rules keep sending volume into a degraded path.",
      did: ["Wrote a PRD for an MVP engine: success metric, guardrails on cost, latency, complaints and wrong decisions, and six non-goals", "Built a working prototype"],
      metrics: [["≥ 2 pp", "success-rate improvement", "tgt"], ["≥ 30%", "fewer manual interventions", "tgt"]],
      links: [["Open the prototype", "https://route-wise-ai-51.lovable.app"]],
      fit: "Choosing a rail for each load and payout is routing. Guardrails and non-goals matter more than the algorithm." },
    { id: "upi", icon: "chat", c: "#1E88E5", cats: ["rails", "onb"], org: "Christ University", when: "Mar 2023",
      name: "UPI trust research", title: "Why people trust (or don’t) a new way to move money",
      big: "211", unit: "users surveyed", p: "res",
      hook: "Sole-researcher dissertation on UPI adoption.",
      problem: "Why do some people adopt a new digital payment method for everything and others not at all?",
      did: ["Surveyed 211 UPI users across 7 behavioural constructs", "Analysed the results in SPSS"],
      metrics: [["211", "users surveyed", "res"], ["2", "key drivers: trust and usability", "res"]],
      fit: "Fleet owners run on cash and fuel cards today. Moving their money into a wallet is a trust decision first; usability decides whether it sticks." }
  ],

  facts: [
    { v: "DelFin", l: "Delhivery Fintech Distribution Pvt Ltd is an authorised FASTag distributor for leading issuing banks; KYC uses PAN, vehicle RC and Aadhaar; recharges via UPI, net banking or debit card", src: "delhiveryfintech.com", u: "https://www.delhiveryfintech.com/" },
    { v: "₹12 Cr", l: "initial investment approved for Delhivery Financial Services, to offer credit, payments, FASTag aggregation, fuel cards and insurance to partners, truckers and MSMEs", src: "MediaNama, Nov 2025", u: "https://www.medianama.com/2025/11/223-delhivery-launches-fintech-arm-to-offer-credit-and-insurance/" },
    { v: "16,000+", l: "fleet owner partners and 600,000+ trips on AXLE; advances on loading and balances within 2 days of proof of delivery", src: "delhivery.com, as of May 2026", u: "https://www.delhivery.com/partner/fleet-owner" },
    { v: "₹2 lakh", l: "maximum balance in a full-KYC PPI; small PPIs are capped at ₹10,000 and can’t transfer or withdraw", src: "RBI Master Direction on PPIs", u: "https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=12156" },
    { v: "NETC", l: "NPCI’s interoperable FASTag toll system, with clearing-house services for settlement and dispute management", src: "npci.org.in", u: "https://www.npci.org.in/product/netc/about-netc" }
  ],

  hyps: [
    { t: "Pay trip money straight into the wallet", w: "AXLE already pays advances on loading and balances after delivery. Landing them in the wallet, spendable on FASTag and fuel at once, saves a withdraw-and-reload cycle for the fleet owner. Measure share of payouts kept in-wallet for 7 days.", c: ["partners", "checkout"] },
    { t: "Auto top-up FASTag before the toll, not after", w: "Let owners set a floor per vehicle; when a tag drops below it, recharge from the wallet, or load the wallet by UPI AutoPay. Measure low-balance toll failures per 1,000 trips, with a guardrail on unwanted top-ups.", c: ["routeiq", "h2h"] },
    { t: "One wallet, one ledger, budgets per truck", w: "Fleet owners think in vehicles. Tag every posting with a vehicle and category (toll, fuel, GPS) on one double-entry ledger, rather than many balances, and give the dashboard per-truck spend and limits.", c: ["recon", "mid"] },
    { t: "Reconcile three ways from day one", w: "Ledger vs escrow bank statement vs each partner’s settlement file (FASTag issuers, fuel partners, gateways), daily, with auto-fixes for what the files prove and a queue with a clock for the rest.", c: ["reconos", "recon"] },
    { t: "Make full-KYC the default path, not an upgrade", w: "Small PPIs can’t transfer or withdraw and must convert within 24 months. If FASTag KYC already collects PAN, RC and Aadhaar, design consented reuse so most owners start at full-KYC. Measure days from sign-up to full-KYC.", c: ["onboard", "h2h"] }
  ],

  plan: [
    ["Days 1–30", "Map the money", "Draw every flow end to end: loads, FASTag, fuel, payouts, refunds. List each partner’s APIs, files and settlement cycles. Sit with ops on disputes and read 200 tickets."],
    ["Days 31–60", "Specify the core", "PRDs for the ledger accounts, transaction states, idempotency and webhook contracts, and the recon rules, reviewed with Engineering, Finance and Compliance."],
    ["Days 61–90", "Ship and measure", "Launch the first rail with a pilot fleet, with dashboards for success rate, pending age, recon match rate and cost per rupee loaded, and a weekly review."]
  ],

  faq: [
    ["Why Delhivery’s wallet?", "Because the hard parts are the ones I’ve worked on: partners on every side, money that settles on someone else’s cycle, and reconciliation that decides whether people trust the product. And because fleet owners are an underserved user with a real daily problem."],
    ["Have you worked on a PPI wallet?", "Not hands-on, and I’d rather say so. My payments work at PhonePe was routing, integrations, onboarding and reconciliation. I’ve read the RBI PPI Master Direction for this application; the rules on this page are cited from it."],
    ["Do you have an engineering background?", "No, my degree is in finance. I work in SQL, write PRDs with states, APIs and failure cases, and I’ve built two live products with rules engines and audit trails. I evaluate architecture options and their trade-offs; engineers own the implementation."],
    ["Are the simulators Delhivery’s systems?", "No. The architecture and lifecycle lab are illustrative, built from public rules and general payments practice to show how I reason. Nothing here describes Delhivery’s actual systems."],
    ["Where are you based?", "Gurugram."]
  ]
};
