/* Navya Juneja · portfolio for Product Manager (B2C) at Elevest · content
   p (provenance): res = Result, bld = Built, tgt = Target, mod = Modelled, src = Sourced
   Figures are as stated on Navya's résumé. Elevest facts are linked to public sources. */
window.NJ = {
  person: {
    email: "navyajuneja1000@gmail.com",
    linkedin: "https://www.linkedin.com/in/junejanavya/",
    resume: "Navya_Juneja_Elevest_PM.pdf"
  },

  returns: [["4.6×", "monthly sign-ups", "65 → 300"], ["−27 pp", "form drop-off", "72% → 45%"], ["+4 pp", "payment success", "~78% → ~82%"]],

  alloc: [["Payments & lending · PhonePe", 24, "#004A41"], ["0→1 B2C product · Cogent", 11, "#1E9C86"], ["Ventures & AI builds", 6, "#FDCA40"]],

  ticker: [["SIGNUPS", "4.6×", "up"], ["FORM-DROP", "72→45%", "down"], ["PAID-CONV", "~8%", "up"], ["PAY-SUCCESS", "+4pp", "up"], ["ONBOARD-TAT", "−53%", "down"], ["RECOVERED", "₹15 Cr", "up"], ["SAVINGS-ID", "₹8 Cr/yr", "up"], ["LENDING-PARTNERS", "5+", "up"], ["BANK/PSP-INTEG", "5", "up"], ["ON-TIME", "90%", "up"], ["USER-INTERVIEWS", "60+", "up"], ["AUTOMATION", "99%", "up"]],

  journeys: [
    { k: "onb", t: "Onboarding & KYC", jd: "Improve user onboarding, KYC, transactions and retention",
      pts: [["72% → 45%", "form drop-off on H2H’s sign-up journey, by cutting and re-ordering fields", "res"], ["4.6×", "monthly sign-ups (65 → 300) after the journey fixes", "res"], ["53% / 40%", "faster partner onboarding (Cards / NetBanking) by digitising a 10-stage workflow at PhonePe", "res"]],
      cases: ["h2h", "onboard", "upi"], lab: true },
    { k: "txn", t: "Transactions & payments", jd: "Improve … transactions",
      pts: [["~78% → ~82%", "payment success, via SQL-led root-cause analysis by bank, method and error code", "res"], ["5", "bank/PSP integrations: requirements, configuration, UAT and go-live", "res"], ["₹15 Cr", "excess processing charges recovered through reconciliation", "res"]],
      cases: ["checkout", "partners", "recon"] },
    { k: "ret", t: "Retention & growth", jd: "Lead … growth initiatives; improve retention",
      pts: [["~8%", "paid conversion (120 of 1,580) from a free first step and a purchase flow", "res"], ["~$95K", "gross bookings in 2 months from the launch roadmap, pricing and packages", "res"], ["2×", "revenue plan pitched to Perfora’s CEO: checkout, RTO and retention before more ad spend", "tgt"]],
      cases: ["h2h", "perfora", "pricing"] },
    { k: "ana", t: "Analytics & experiments", jd: "Lead product analytics, experiments and growth initiatives",
      pts: [["SQL", "root-cause analysis and routing tests behind the payment success lift", "res"], ["60+", "user interviews and 15+ competitor reviews behind H2H’s pricing pivot", "res"], ["211", "users surveyed across 7 constructs on why people trust a new digital payment method", "res"]],
      cases: ["checkout", "upi", "routeiq"], track: true },
    { k: "ship", t: "Roadmap & shipping", jd: "Own the B2C roadmap; partner with Design, Engineering, QA and Marketing",
      pts: [["4 teams", "aligned on MVP requirements and journeys for 2 personas", "res"], ["UAT", "owned requirements, UAT and go-live on 5 bank/PSP integrations", "res"], ["PRDs", "for RouteIQ and MID Procurement, with guardrails and non-goals", "bld"]],
      cases: ["h2h", "mid", "routeiq"] }
  ],

  fit: [
    { req: "2–5 years in Product Management, with B2C product experience (mandatory)", st: "yes", ev: "~3 years. Owned H2H, a 0→1 B2C product for US job seekers, from discovery to launch and iteration: sign-ups 4.6×, ~8% paid conversion.", c: "h2h" },
    { req: "At least 1–2 years on a B2C fintech app", st: "adj", ev: "2 years at PhonePe, on payments product and operations: payment success, routing and partner onboarding. That was the merchant and partner side, not the consumer app’s PM seat.", c: "checkout" },
    { req: "Experience in investing, broking or lending products", st: "adj", ev: "Lending: payment integrations for 5+ lending partners incl. Aditya Birla Capital and Piramal. Investing: BBA (Hons) Finance (GPA 9.07) and financial modelling; no investing product shipped yet.", c: "partners" },
    { req: "Strong grasp of mobile UX, onboarding funnels and growth metrics", st: "yes", ev: "Cut form drop-off 72% → 45% and grew sign-ups 4.6×; lifted payment success ~78% → ~82%; researched trust and usability as adoption drivers (211 users).", c: "h2h" },
    { req: "Hands-on experience with Mixpanel, CleverTap or GA4", st: "adj", ev: "Google Analytics (GA4) certified in 2026: user behaviour analysis, conversion tracking and reporting. Funnel analysis and A/B tests done in SQL in production. Not yet used Mixpanel or CleverTap; my tracking plan for all three is in the section above.", c: null, link: "#tracking" },
    { req: "Good understanding of APIs, integrations and PRD writing", st: "yes", ev: "5 bank/PSP integrations end to end (requirements, configuration, UAT, go-live); PRDs for RouteIQ and MID Procurement; built two live products with rules engines and audit trails.", c: "mid" }
  ],

  stages: [
    { k: "signup", l: "Sign-up (mobile OTP)", b: 0.20 },
    { k: "pan", l: "PAN entered", b: 0.80 },
    { k: "kyc", l: "KYC complete", b: 0.55 },
    { k: "bank", l: "Bank account linked", b: 0.85 },
    { k: "first", l: "First investment", b: 0.40 }
  ],
  levers: [
    { k: "kra", t: "Check KYC status from PAN first", d: "Investors already KYC-verified skip the documents step", fx: { kyc: 0.15 } },
    { k: "digi", t: "DigiLocker / Aadhaar eKYC", d: "Instead of uploading documents", fx: { kyc: 0.08 } },
    { k: "browse", t: "Browse and build a basket before KYC", d: "More sign-ups, slightly less committed ones", fx: { signup: 0.07, kyc: -0.03 } },
    { k: "penny", t: "Penny-drop bank check with IFSC lookup", d: "No cheque or statement upload", fx: { bank: 0.07 } },
    { k: "upi", t: "UPI AutoPay mandate for the first SIP", d: "Set up a SIP in about a minute", fx: { first: 0.08 } },
    { k: "nudge", t: "Drop-off nudges within 24 hours", d: "Push / WhatsApp, resume where they left", fx: { pan: 0.04, kyc: 0.04, first: 0.04 } }
  ],

  events: [
    ["signup_started", "source, platform"],
    ["otp_verified", "attempts, seconds_to_verify"],
    ["pan_submitted", "prefilled"],
    ["kyc_status_checked", "result: verified | not_found | on_hold"],
    ["kyc_completed", "method: existing | digilocker | upload"],
    ["bank_linked", "method: penny_drop | upi"],
    ["sip_mandate_created", "upi_app, amount, product"],
    ["first_investment_success", "product: mf | fd | bond, amount"]
  ],

  code: {
    "Mixpanel": "// once per session: properties sent with every event\nmixpanel.register({\n  platform: \"android\",          // web | android | ios\n  channel: \"b2c\",               // b2c | partner\n  app_version: \"3.4.0\"\n});\n\nmixpanel.track(\"kyc_completed\", {\n  method: \"digilocker\",        // existing | digilocker | upload\n  seconds_in_step: 142,\n  prefilled_pan: true\n});",
    "CleverTap": "// identify the user once they verify OTP\nclevertap.onUserLogin.push({\n  Site: { Identity: \"user_8f21\" }  // internal id, never PAN or phone\n});\n\nclevertap.event.push(\"kyc_completed\", {\n  platform: \"android\",\n  channel: \"b2c\",\n  method: \"digilocker\",\n  seconds_in_step: 142\n});\n// same event name powers the drop-off journey:\n// kyc_status_checked without kyc_completed in 24h -> nudge",
    "GA4": "// web: same names, snake_case, under 40 characters\ngtag(\"event\", \"kyc_completed\", {\n  platform: \"web\",\n  channel: \"b2c\",\n  method: \"digilocker\",\n  seconds_in_step: 142\n});\n// register platform, channel and method as\n// custom dimensions so the funnel can be split by them",
    "SQL": "-- step-to-step conversion by platform, last 28 days\nWITH s AS (\n  SELECT user_id, platform,\n    MAX(CASE WHEN event = 'signup_started' THEN 1 ELSE 0 END)           AS signup,\n    MAX(CASE WHEN event = 'pan_submitted' THEN 1 ELSE 0 END)            AS pan,\n    MAX(CASE WHEN event = 'kyc_completed' THEN 1 ELSE 0 END)            AS kyc,\n    MAX(CASE WHEN event = 'bank_linked' THEN 1 ELSE 0 END)              AS bank,\n    MAX(CASE WHEN event = 'first_investment_success' THEN 1 ELSE 0 END) AS first\n  FROM events\n  WHERE event_date >= CURRENT_DATE - 28\n  GROUP BY user_id, platform\n)\nSELECT platform,\n  1.0 * SUM(pan)   / NULLIF(SUM(signup), 0) AS signup_to_pan,\n  1.0 * SUM(kyc)   / NULLIF(SUM(pan), 0)    AS pan_to_kyc,\n  1.0 * SUM(bank)  / NULLIF(SUM(kyc), 0)    AS kyc_to_bank,\n  1.0 * SUM(first) / NULLIF(SUM(bank), 0)   AS bank_to_first\nFROM s\nGROUP BY platform;"
  },

  cats: [["all", "All"], ["onb", "Onboarding"], ["pay", "Payments"], ["growth", "Growth"], ["data", "Analytics"], ["build", "PRDs & builds"]],

  cases: [
    { id: "h2h", icon: "rocket", cats: ["onb", "growth", "data"], org: "Cogent Infotech", when: "Aug 2025 – Jun 2026",
      name: "0→1 B2C launch", title: "H2H: a B2C product from discovery to launch, and a funnel fixed by hand",
      big: "4.6×", unit: "monthly sign-ups", p: "res",
      hook: "A sceptical buyer, a new category, and a sign-up form that lost most people.",
      problem: "US job seekers bought CV writers, LinkedIn optimisers and coaching separately and still got no callbacks. The first version leaked at the form, and the pay-after-placement model left revenue waiting on each customer’s job search.",
      did: ["Drove the pricing pivot and MVP priorities from 60+ user interviews and 15+ competitor reviews", "Owned the launch roadmap, pricing and packages", "Optimised the sign-up journey, cutting form drop-off from 72% to 45%", "Shipped a free résumé audit and a purchase flow with Engineering as a no-risk first step", "Defined MVP requirements and journeys for 2 personas, aligning 4 cross-functional teams", "Set SLAs, SOPs and hand-offs across 3 teams for delivery"],
      metrics: [["4.6×", "monthly sign-ups, 65 → 300", "res"], ["72% → 45%", "form drop-off", "res"], ["~8%", "paid conversion (120 of 1,580)", "res"], ["~$95K", "gross bookings in 2 months", "res"], ["90%", "on-time delivery, 130+ orders", "res"]],
      fit: "Elevest’s B2C funnel has the same shape: a free, low-risk first step, then a form that has to ask for a lot (PAN, KYC, bank). Each field has to earn its place, and the first transaction has to feel safe." },

    { id: "checkout", icon: "card", cats: ["pay", "data"], org: "PhonePe", when: "Jul 2024 – Jun 2025",
      name: "Payment success", title: "Payment success from ~78% to ~82%, found in SQL",
      big: "+4 pp", unit: "payment success", p: "res",
      hook: "A failed payment at the last step is the most expensive drop-off in any funnel.",
      problem: "High-intent travel checkouts were failing at payment. Poor allocation across banks also cost fees on every success.",
      did: ["Ran SQL-led root-cause analysis on failures by bank, method and error code", "Fixed offer mapping and A/B tested payment routes on split traffic, weighing success rate against processing cost", "Analysed acquirer MDR and optimised merchant-level routing", "Migrated 95%+ of card traffic to dedicated MIDs in ~5 months, coordinating acquirers and internal teams"],
      metrics: [["~78% → ~82%", "travel payment success", "res"], ["13–15%", "annual travel TPV growth supported", "res"], ["₹8 Cr", "projected annual savings identified", "res"], ["95%+", "card traffic to dedicated MIDs in ~5 months", "res"]],
      fit: "Lumpsum investments, bond purchases and UPI AutoPay mandates all fail in bank-specific ways. A weekly read of success by bank, UPI app and error code is cheap and moves activation directly." },

    { id: "partners", icon: "link", cats: ["pay", "build"], org: "PhonePe", when: "Jun 2023 – Jun 2025",
      name: "Lending & bank integrations", title: "Integrations for 5+ lending partners and 5 banks/PSPs",
      big: "5+", unit: "lending partners integrated", p: "res",
      hook: "Requirements, configuration, UAT and go-live with partners who each run their own systems and risk teams.",
      problem: "Partners need rails that work on day one, and banks whose risk and compliance teams will approve them.",
      did: ["Enabled payment integrations for 5+ lending partners, incl. Aditya Birla Capital and Piramal, via MIDs and routing", "Delivered 5 bank/PSP integrations, owning requirements, configuration, UAT and go-live coordination", "Secured multi-MID coverage for CheQ after 2 acquirer rejections, through bank risk and compliance reviews"],
      metrics: [["5+", "lending partners integrated", "res"], ["5", "bank/PSP integrations, end to end", "res"], ["2", "acquirer rejections turned into multi-MID coverage", "res"]],
      fit: "Elevest’s B2C app sits on rails shared with the partner platform: AMCs, bond and FD issuers, a broker and lenders. Every new product is an integration with UAT and a compliance review in it." },

    { id: "onboard", icon: "users", cats: ["onb", "build"], org: "PhonePe", when: "Jun 2023 – Jun 2024",
      name: "Onboarding workflow", title: "Digitised a 10-stage onboarding workflow, with SLAs and exceptions",
      big: "53%", unit: "faster onboarding (Cards)", p: "res",
      hook: "Many teams, slow hand-offs, one record at a time.",
      problem: "Merchant onboarding ran across many teams with slow hand-offs and 25–30 minute manual setups, with no shared view of who owned a delay.",
      did: ["Digitised the 10-stage Salesforce workflow; drove requirements, UAT and cross-team sign-off for SLA tracking", "Replaced 25–30 minute setups with 360-merchant batches via bulk configuration and maker-checker validation", "Ran ~1,000 onboarding requests through eligibility rules, SLA governance and exception management"],
      metrics: [["53%", "cut in onboarding TAT, Cards", "res"], ["40%", "cut in onboarding TAT, NetBanking", "res"], ["~1,000", "requests on rules, SLAs and exceptions", "res"]],
      fit: "KYC is a workflow with exceptions: on-hold records, name mismatches between PAN and bank, rejected documents. Each needs an owner, a clock and a way back into the funnel." },

    { id: "recon", icon: "search", cats: ["pay", "data"], org: "PhonePe", when: "Jul 2024 – Jun 2025",
      name: "Reconciliation", title: "₹15 Cr of excess processing charges recovered",
      big: "₹15 Cr", unit: "recovered", p: "res",
      hook: "The expensive failures don’t throw errors. They drift.",
      problem: "Charges above the agreed rate don’t raise an alarm. They sit in the books until someone reconciles them against the contract.",
      did: ["Ran a historical MDR reconciliation to find excess processing charges", "Negotiated the recovery with acquirers"],
      metrics: [["₹15 Cr", "excess processing charges recovered", "res"]],
      fit: "Orders, allotments, units, payouts and partner commissions all need to reconcile. A user who sees money debited and no units allotted doesn’t invest twice." },

    { id: "mid", icon: "flow", cats: ["build", "onb"], org: "Independent build", when: "Sep 2026 – present",
      name: "AI workflow build", title: "MID Procurement: configurable onboarding workflows with AI reply parsing",
      big: "99%", unit: "automation, 100% precision", p: "bld",
      hook: "Four teams, six partners, and nobody could say where the weeks went. So I built the tool.",
      problem: "Onboarding with six acquiring banks ran on spreadsheets and inboxes: requests bounced for missing data, and a tracker could show something was late but not whose time it was.",
      did: ["Prototyped configurable workflows for 6 acquirers with intake validation, decision rules and reply parsing", "Designed event-based audit trails, state management and exception handling", "Gave partner-level SLA visibility, timing each party separately"],
      metrics: [["99%", "automation on partner replies, synthetic testing", "bld"], ["100%", "precision on 1,250 records from 626 bank emails", "bld"]],
      media: [{ img: "assets/work/mid-scorecard.png", alt: "Partner scorecard from the MID Procurement build" }, { img: "assets/work/mid-timeline.png", alt: "Per-request timeline with each party's clock" }],
      links: [["Open the live build", "https://workflowmidprocurement.vercel.app/"], ["Read the PRD", "https://github.com/navyajuneja1000-droid/MID-Procurement-Workflow/blob/HEAD/PRD.md"]],
      fit: "Shows how I write a PRD and work with APIs: intake validation, states, events and an audit trail, the same building blocks as a KYC and order-status system." },

    { id: "reconos", icon: "shield", cats: ["build", "pay"], org: "Independent build", when: "Oct 2026 – present",
      name: "Live MVP", title: "ReconOS: reconciliation and exception management, live",
      big: "15+", unit: "configurable leakage checks", p: "bld",
      hook: "Says which money is provably owed, and which needs a human look.",
      problem: "A D2C brand pays a gateway and a courier on every order. Both deduct their own fees, and nobody checks either against the rate card.",
      did: ["Built a live platform automating 15+ leakage checks across 6 gateways and 9 couriers on configurable rules", "Defined exception management, MVP priorities and product metrics for audit activation and claimable value", "Designed a free first audit as the activation step, before a paid plan"],
      metrics: [["15+", "leakage checks on configurable rules", "bld"], ["6 + 9", "gateways and couriers", "bld"]],
      media: [{ video: "assets/work/reconos-teaser.mp4", poster: "assets/work/reconos-teaser-poster.jpg", alt: "ReconOS 30-second product teaser" }],
      links: [["Open reconos.in", "https://www.reconos.in"]],
      fit: "Activation metric first, then the paid habit: the same thinking as first investment → recurring SIP." },

    { id: "routeiq", icon: "route", cats: ["build", "data"], org: "Independent build", when: "PRD & prototype",
      name: "PRD with guardrails", title: "RouteIQ: a dynamic payment routing engine, PRD and prototype",
      big: "≥ 2 pp", unit: "success-rate target", p: "tgt",
      hook: "A success metric, four guardrails and six non-goals, written down before any code.",
      problem: "A payment path that was right this morning can be wrong this afternoon. Static rules keep sending volume into a degraded path until someone notices.",
      did: ["Wrote a PRD for an MVP engine: success metric, four guardrails (cost, latency, complaints, wrong-decision incidents) and six deliberate non-goals", "Built a working prototype"],
      metrics: [["≥ 2 pp", "success-rate improvement", "tgt"], ["≥ 30%", "fewer manual interventions", "tgt"]],
      links: [["Open the prototype", "https://route-wise-ai-51.lovable.app"]],
      fit: "Every B2C experiment needs a guardrail: a KYC shortcut that lifts completion but raises rejections later is not a win." },

    { id: "upi", icon: "chat", cats: ["data", "onb"], org: "Christ University", when: "Mar 2023",
      name: "Trust research", title: "Why people trust (or don’t) a new way to move money",
      big: "211", unit: "users surveyed", p: "res",
      hook: "Sole-researcher dissertation on UPI adoption.",
      problem: "Why do some people adopt a new digital payment method for everything and others not at all?",
      did: ["Surveyed 211 UPI users across 7 behavioural constructs", "Analysed reliability, correlation and regression in SPSS"],
      metrics: [["211", "users surveyed", "res"], ["2", "key drivers: trust and usability", "res"]],
      fit: "A first-time investor hands over PAN, Aadhaar and a bank mandate to a new app. Trust and usability are the conversion levers, so trust cues belong in the KYC flow, not the footer." },

    { id: "perfora", icon: "trend", cats: ["growth"], org: "Masters’ Union", when: "2026",
      name: "Retention-first growth", title: "Perfora: a 2× revenue plan, pitched to the CEO",
      big: "2×", unit: "revenue plan to ₹6 Cr/month", p: "tgt",
      hook: "Checkout, RTO and retention levers before more ad spend.",
      problem: "Ad spend nearly doubled while website revenue stayed flat and checkouts were abandoned.",
      did: ["Pitched Perfora’s CEO a 2× revenue growth strategy to ₹6 Cr/month through checkout, RTO and retention levers", "Designed randomised tests before scaling any lever"],
      metrics: [["₹6 Cr", "a month target", "tgt"]],
      media: [{ img: "assets/work/perfora-slide-1.jpg", alt: "Funnel diagnosis slide" }, { img: "assets/work/perfora-slide-2.jpg", alt: "Growth bridge slide" }],
      fit: "For an investing app, retention is the SIP that doesn’t get paused. Fix the funnel and the habit before buying more installs." },

    { id: "pricing", icon: "tag", cats: ["growth"], org: "Masters’ Union", when: "2026",
      name: "Pricing & packaging", title: "WOW! World: a new FMCG category, priced and sized",
      big: "3rd", unit: "of 60+ teams, pitched to the CEO", p: "res",
      hook: "A ₹10 sachet to try, a bigger pack to keep using.",
      problem: "Find WOW! Momo’s next packaged-food category and prove gap, fit, size, SKUs, pricing and viability.",
      did: ["Owned the price ladder, unit economics per SKU and a pilot-first SOM", "Worked in a five-person team from interviews to a CEO pitch"],
      metrics: [["3rd", "of 60+ teams", "res"]],
      media: [{ img: "assets/work/wow-pricing.jpg", alt: "Pricing slide: price ladder against the shelf" }],
      fit: "A ₹500 SIP or a small FD is the sachet: a low-risk first product that starts the relationship." }
  ],

  facts: [
    { v: "4 products", l: "Mutual Funds, Bonds, Fixed Deposits and Personal Loans on one platform", src: "elevest.in", u: "https://www.elevest.in/" },
    { v: "8,000+", l: "partners growing with Elevest across India", src: "elevest.in", u: "https://www.elevest.in/" },
    { v: "2 min", l: "digital onboarding for partners: mobile OTP, basic and bank details, Aadhaar eSign", src: "elevest.in", u: "https://www.elevest.in/" },
    { v: "60 sec", l: "to register a SIP via UPI mandate in the partner app", src: "elevest.in", u: "https://www.elevest.in/" },
    { v: "B2C", l: "Direct journeys for MFs, bonds, FDs, stock broking and personal loans on Web, Android and iOS, on rails shared with the partner platform", src: "Job description", u: "" }
  ],

  hyps: [
    { t: "Check KYC status from PAN before asking for documents", w: "Some people opening a new investing app are already KYC-verified through an earlier investment. Checking status right after PAN lets them skip the heaviest step; the lab above shows KYC is the biggest leak under my assumptions. Guardrail: rejection rate at the first order.", c: ["h2h", "onboard"] },
    { t: "Let people explore before KYC, ask at the moment of intent", w: "Show funds, bond yields and FD rates before KYC and ask for it when someone taps Invest. More sign-ups, but measure KYC completion per sign-up so the top of the funnel isn’t inflated with browsers.", c: ["h2h", "upi"] },
    { t: "Make the first investment small and safe", w: "A ₹500 SIP via UPI AutoPay or a small FD as the first transaction. At H2H a no-risk first step took paid conversion to ~8%; the activation metric here would be first successful investment within 7 days of sign-up.", c: ["h2h", "pricing"] },
    { t: "One event taxonomy across Web, Android, iOS and the partner app", w: "Same event names and properties everywhere, with platform and channel as properties, so B2C and partner funnels can be compared on the shared rails. The tracking plan above is the first draft.", c: ["checkout", "mid"] },
    { t: "Payment and mandate success by bank and UPI app", w: "A weekly read of lumpsum, bond and mandate failures by bank, UPI app and error code, with a retry that keeps the order. Similar root-cause work lifted payment success from ~78% to ~82% at PhonePe.", c: ["checkout", "recon"] }
  ],

  plan: [
    ["Days 1–30", "Learn the funnel", "Use every journey as a new user on Web, Android and iOS; read support tickets and KYC rejections; audit the event data against the funnel. Write down the top three leaks."],
    ["Days 31–60", "Ship one fix", "Pick the leak that costs the most first investments, write a one-page PRD with a success metric, guardrails and non-goals, and A/B test the smallest version with Design and Engineering."],
    ["Days 61–90", "Make it a system", "Set the weekly funnel review by platform, agree the activation and retention metrics with Marketing, and build the next quarter’s roadmap from what the tests showed."]
  ],

  timeline: [
    { when: "2026 – 2027", org: "Masters’ Union", role: "PGP in Technology & Business Management", logo: "assets/logos/masters-union.svg", pts: ["Co-launched 2 revenue-generating ventures (₹7.3 L combined) and a live AI product", "Won the Startup Weekend challenge against 20+ teams; 3rd of 60+ teams pitching WOW! Momo’s CEO"] },
    { when: "Sep 2026 – now", org: "Independent builds", role: "Founder & Product Lead · MID Procurement, ReconOS", logo: "assets/logos/navya.svg", pts: ["MID Procurement: configurable partner workflows, 99% automation at 100% precision (synthetic)", "ReconOS: live MVP with 15+ configurable leakage checks"] },
    { when: "Aug 2025 – Jun 2026", org: "Cogent Infotech", role: "Assistant Project Manager – Product Development", logo: "assets/logos/cogent.svg", pts: ["Owned H2H, a 0→1 B2C career-prep product for the US market, from discovery to launch", "Monthly sign-ups 4.6× (65 → 300); form drop-off 72% → 45%; ~8% paid conversion", "~$95K gross bookings in 2 months"] },
    { when: "Jul 2024 – Jun 2025", org: "PhonePe", role: "Senior Operations Analyst – Product & Payments", logo: "assets/logos/phonepe.svg", pts: ["Payment integrations for 5+ lending partners incl. Aditya Birla Capital and Piramal", "Payment success ~78% → ~82%; ₹15 Cr recovered; ₹8 Cr projected annual savings identified", "Mentored and trained analysts"] },
    { when: "Jun 2023 – Jun 2024", org: "PhonePe", role: "Operations Analyst – Payments", logo: "assets/logos/phonepe.svg", pts: ["Onboarding TAT cut 53% (Cards) and 40% (NetBanking)", "5 bank/PSP integrations; ~1,000 onboarding requests on rules, SLAs and exceptions"] },
    { when: "2020 – 2023", org: "Christ University", role: "BBA (Hons), Finance · GPA 9.07/10", logo: "assets/logos/christ.svg", pts: ["Dissertation on UPI adoption (211 users)", "Certified in Financial Modelling & Valuation"] }
  ],

  faq: [
    ["Why Elevest?", "Because the B2C launch is the hard, interesting part: taking a platform that already works for 8,000+ partners and making it work for someone opening an investing app for the first time. Onboarding, KYC and the first transaction are exactly where I’ve done my best work."],
    ["Have you been the PM on a consumer fintech app?", "Not as the app’s PM, and I’d rather say so. At PhonePe I worked on payments product and operations (success rates, routing, partner onboarding). My B2C PM work is H2H, where I owned the funnel end to end."],
    ["Have you used Mixpanel, CleverTap or GA4?", "I’m Google Analytics (GA4) certified, and I’ve done funnel analysis and A/B tests in SQL in production. I haven’t used Mixpanel or CleverTap yet. The tracking plan on this page is how I’d spec events for those tools, and I expect to be fluent in whichever one you use within my first weeks."],
    ["Is the funnel lab Elevest’s data?", "No. The baselines and uplifts are my assumptions, labelled Modelled. It shows how I’d reason about the funnel and size an experiment, not what Elevest’s numbers are."],
    ["Where are you based?", "Gurugram."]
  ]
};
