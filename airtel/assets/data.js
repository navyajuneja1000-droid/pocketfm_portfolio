/* =========================================================
   Navya Juneja · portfolio for Airtel Digital, Product Manager – AI/ML
   All copy and numbers live here. Every figure carries a label:
     result     = achieved
     built      = a working product you can open
     synthetic  = measured on synthetic test data, not live traffic
     modelled   = invented / illustrative, stated so you can argue with it
     sourced    = external public fact, linked
     hypothesis = what I would explore at Airtel, not a claim
   Numbers match the CV (Navya_Juneja_CV_Airtel_PM_AIML.pdf).
   ========================================================= */
window.NJ = {
  person: {
    name: "Navya Juneja",
    role: "Product Manager – AI/ML",
    line: "Product professional · ~3 years across consumer products, fintech and 0→1 product development",
    location: "Gurgaon, India · open to relocating",
    email: "navyajuneja1000@gmail.com",
    phone: "+91 85568 17288",
    phoneHref: "tel:+918556817288",
    linkedin: "https://www.linkedin.com/in/junejanavya/",
    linkedinShort: "linkedin.com/in/junejanavya",
    portfolio: "https://personalportfolio-lilac-tau.vercel.app/",
    cv: "Navya_Juneja_CV_Airtel_PM_AIML.pdf"
  },

  labels: {
    result:     { t: "Result",     tip: "Achieved. The number happened." },
    built:      { t: "Built",      tip: "A working product you can open." },
    synthetic:  { t: "Synthetic test", tip: "Measured on synthetic data, not live traffic." },
    modelled:   { t: "Illustrative", tip: "Invented data or my own assumption, stated." },
    sourced:    { t: "Sourced",    tip: "Public fact, with the source linked." },
    hypothesis: { t: "Hypothesis", tip: "Something I would test at Airtel. Not a claim." }
  },

  /* ---------- home: usage meters ---------- */
  meters: [
    { v: "78→82%", n: 82, l: "travel payment success after SQL-led RCA and offer-mapping fixes", p: "result", c: "phonepe-analytics", ring: "PhonePe" },
    { v: "99%", n: 99, l: "automation at 100% precision on 1,250 records from 626 bank emails", p: "synthetic", c: "mid", ring: "MID build" },
    { v: "4.6×", n: 100, l: "monthly sign-ups (65→300), grown organically", p: "result", c: "h2h", ring: "Cogent" },
    { v: "72→45%", n: 45, l: "sign-up drop-off after optimising the flow", p: "result", c: "h2h", ring: "Cogent" },
    { v: "₹15 Cr", n: 100, l: "excess processing charges recovered via MDR reconciliation", p: "result", c: "phonepe-impact", ring: "PhonePe" },
    { v: "~8%", n: 8, l: "paid conversion (120 of 1,580) after a free resume audit", p: "result", c: "h2h", ring: "Cogent" }
  ],

  /* ---------- how I build ---------- */
  loop: [
    { k: "Discover", d: "Talk to customers before writing anything. 60+ interviews and 15+ competitor reviews shaped H2H's pricing pivot.", c: "h2h" },
    { k: "Define", d: "Turn the problem into requirements and a success metric. Salesforce requirements, UAT and sign-off at PhonePe.", c: "phonepe-workflow" },
    { k: "Prioritise", d: "Score the options and cut scope. 20 US states ranked on persona, job-market and reach; ReconOS MVP trade-offs.", c: "reconos" },
    { k: "Build", d: "Prototype with AI-assisted development, so the idea is testable in days, not quarters.", c: "mid" },
    { k: "Evaluate", d: "Measure coverage and precision, not vibes. Route anything uncertain to a person.", c: "lab" }
  ],

  /* ---------- the honest scope ---------- */
  scope: {
    have: [
      "Built two live products end to end with AI-assisted development (MID Procurement Automation, ReconOS)",
      "Designed automated decision rules with confidence-based exception handling and manual review",
      "Evaluated automation on coverage and precision with synthetic test sets",
      "Ran split-traffic experiments and SQL-led root cause analysis on payments at scale",
      "Owned discovery, requirements, metrics and launch for a 0→1 consumer product"
    ],
    havent: [
      "Trained, fine-tuned or deployed a production ML model",
      "Run production LLM inference or measured real-world model accuracy",
      "Owned an engineering architecture or an ML platform"
    ],
    note: "The role needs a PM who can find the right AI use case, define what good looks like, evaluate it honestly and ship it with engineers and data scientists. That is the part I have done, and the part this site shows."
  },

  /* ---------- cases ---------- */
  cats: [
    { id: "all", t: "All work" },
    { id: "ai", t: "AI-assisted builds" },
    { id: "product", t: "0→1 & growth" },
    { id: "analytics", t: "Analytics & experiments" },
    { id: "research", t: "Research & strategy" }
  ],

  cases: [
    { id: "mid", cat: "ai", org: "Independent build", tag: "Live prototype", when: "Sep 2026 – present",
      name: "MID Procurement Automation",
      kicker: "Intelligent workflow automation, with a person in the loop",
      head: { v: "99%", u: "automation at 100% precision", p: "synthetic" },
      hook: "Six acquiring banks, four teams, and nobody could say where the weeks went.",
      links: [{ t: "Open the live prototype", u: "https://workflowmidprocurement.vercel.app/" }, { t: "Read the PRD", u: "https://github.com/navyajuneja1000-droid/MID-Procurement-Workflow/blob/HEAD/PRD.md" }],
      media: [{ type: "img", src: "assets/work/mid-scorecard.png", alt: "Acquirer scorecard from the MID procurement dashboard" }, { type: "img", src: "assets/work/mid-timeline.png", alt: "Per-request timeline with overlapping party clocks" }],
      problem: "A merchant can't take card payments until an acquiring bank issues a MID. Every request crosses business, onboarding, ops and the bank, across six banks, and each bank replies by email in its own format. The tracker showed that a request was late, not whose time it was, and people re-keyed every bank reply by hand.",
      did: [
        "Wrote the requirements and workflow from two years of running this at PhonePe: intake validation, bank files, reply parsing and SLA tracking for 6 acquirers.",
        "Built it as a working prototype with AI-assisted development, iterating on the rules with each failed test.",
        "Bank replies are matched to requests on legal name and MCC. Clear matches update automatically; ambiguous ones go to a manual review queue instead of guessing.",
        "Event-log-based SLA tracking times each party separately, so the bank is judged on its own response time."
      ],
      landed: "99% of records handled automatically at 100% precision in synthetic testing on 1,250 records from 626 bank emails. It runs on synthetic data: no real MID has been procured through it, and it does not use a trained ML model or a production LLM agent.",
      metrics: [
        { v: "99%", l: "automation coverage, synthetic test", p: "synthetic" },
        { v: "100%", l: "precision: no incorrect automatic updates in the test", p: "synthetic" },
        { v: "1,250", l: "records from 626 bank emails in the test set", p: "synthetic" },
        { v: "6", l: "acquirers on the synthetic panel, names invented", p: "built" }
      ],
      eval: [
        ["What is automated", "Intake checks, bank file generation, reading bank replies, applying status updates, SLA timers"],
        ["How decisions are made", "Rule-based matching on legal name and MCC, with a confidence check before any update"],
        ["When it is not sure", "Routes the case to manual review, so a wrong update never reaches the record"],
        ["How it was measured", "Coverage (share handled without a person) and precision (share of automatic updates that were right)"],
        ["What it is not", "Not a trained classifier, not a production LLM agent, not tested on live bank traffic"]
      ],
      airtel: "Any automation that touches a customer record at Airtel's scale should be judged the same way: precision first, coverage second, and a cheap path to a human for the uncertain tail." },

    { id: "reconos", cat: "ai", org: "Independent build", tag: "Live MVP", when: "Oct 2026 – present",
      name: "ReconOS",
      kicker: "E-commerce revenue assurance for D2C brands",
      head: { v: "15+", u: "automated leakage checks", p: "built" },
      hook: "Gateways and couriers both deduct fees on every order. Nobody checks either against the rate card.",
      links: [{ t: "Open reconos.in", u: "https://www.reconos.in/" }],
      media: [{ type: "video", src: "assets/work/reconos-teaser.mp4", poster: "assets/work/reconos-teaser-poster.jpg", alt: "ReconOS, 30-second product teaser" }],
      problem: "A D2C founder pays a payment gateway and a courier on every order. Overcharges of a few rupees per order are invisible in a month of exports, but add up to real money. Finding them means matching thousands of rows across files nobody has time to read.",
      did: [
        "Took the problem from my reconciliation work at PhonePe and narrowed the buyer to the founder of a Shopify D2C brand.",
        "Owned the MVP roadmap and scope trade-offs: courier and gateway first, one free audit, everything else later.",
        "Built a live platform with AI-assisted development that reads uploaded reports and rate cards and runs 15+ rules-based checks across 6 payment gateways and 9 couriers.",
        "Defined audit activation and claimable value as the product's success metrics."
      ],
      landed: "Live at reconos.in in early access. It works on uploaded reports and rate cards, not direct API integrations. The audit engine is rules-based; LLM-based report recognition and rate-card extraction are planned, not built.",
      metrics: [
        { v: "15+", l: "leakage checks, rules-based", p: "built" },
        { v: "6 + 9", l: "payment gateways and couriers whose reports it reads", p: "built" },
        { v: "2", l: "success metrics: audit activation, claimable value", p: "built" }
      ],
      eval: [
        ["Activation", "Does a founder upload files and finish a first audit?"],
        ["Claimable value", "How much money the brand's own files prove is owed"],
        ["Claim vs check", "Proven overcharges are claims; things that look off but can't be proven are flagged as checks, so nothing is over-claimed"],
        ["Next, planned", "LLM-assisted report recognition and rate-card extraction, to cut set-up time"]
      ],
      airtel: "Leakage hides wherever two systems disagree: billing and usage, partner payouts, recharges and settlements. The same claim-vs-check discipline keeps an automated audit trustworthy." },

    { id: "h2h", cat: "product", org: "Cogent Infotech", tag: "0→1 launch", when: "Aug 2025 – Jun 2026",
      name: "H2H, a US career-prep product",
      kicker: "Customer discovery to launch, as Assistant Project Manager – Product Development",
      head: { v: "~$95K", u: "gross bookings in 2 months", p: "result" },
      hook: "A pricing pivot and a launch, grown by fixing the funnel rather than adding budget.",
      problem: "US job seekers bought CV writers, LinkedIn optimisers and coaching separately and still got few callbacks. The original pay-after-placement model (an ISA) left revenue waiting on every customer's job search.",
      did: [
        "Ran 60+ user interviews and reviewed 15+ competitors, then built a payback analysis that drove the ISA-to-upfront pricing pivot.",
        "Defined launch success metrics and prioritised 20 US states using persona, job-market and audience-reach scores.",
        "Built a 0–100 LinkedIn scoring rubric that standardised audits on search fit, market demand and executive appeal.",
        "Optimised the sign-up flow and shipped a free resume audit and purchase flow with Engineering.",
        "Defined SLAs, SOPs and hand-offs across 3 teams to deliver what was sold."
      ],
      landed: "~$95K gross bookings in 2 months; monthly sign-ups grew 4.6× (65→300) organically; drop-off fell from 72% to 45%; ~8% paid conversion (120 of 1,580); 90% on-time delivery across 130+ orders.",
      metrics: [
        { v: "4.6×", l: "monthly sign-ups, 65→300, organic", p: "result" },
        { v: "72→45%", l: "sign-up drop-off", p: "result" },
        { v: "~8%", l: "paid conversion, 120 of 1,580", p: "result" },
        { v: "90%", l: "on-time delivery across 130+ orders", p: "result" }
      ],
      eval: [
        ["North-star", "Paid conversions from sign-ups, not traffic"],
        ["Funnel", "Drop-off per step of the sign-up flow, fixed one step at a time"],
        ["Rubric", "A structured 0–100 score, not a model: consistent audits by people"],
        ["Note", "Funnel changes were shipped and tracked, not run as formal A/B tests"]
      ],
      airtel: "Free value first (an audit) and then the purchase is the same shape as a trial-to-paid journey for a subscription or a plan upgrade." },

    { id: "phonepe-analytics", cat: "analytics", org: "PhonePe", tag: "Analytics & experimentation", when: "Jul 2024 – Jun 2025",
      name: "Travel payment success and routing experiments",
      kicker: "Senior Operations Analyst – Product & Payments",
      head: { v: "78→82%", u: "travel payment success", p: "result" },
      hook: "Every failed payment is a customer who wanted to buy and couldn't.",
      problem: "Travel merchants saw too many payments fail, and the cause was hidden across acquirers, issuers, card networks, instruments and decline codes.",
      did: [
        "Ran SQL-led root cause analysis on failures and traced a share of them to offer-mapping issues, then fixed the mapping.",
        "A/B tested payment routes on split traffic, validating the performance uplift against processing-cost trade-offs before scaling.",
        "Analysed payment performance in SQL across acquirers, issuers, card networks, instruments and decline codes."
      ],
      landed: "Travel payment success rose from 78% to 82%, and the work contributed to 13–15% annual travel TPV growth through higher payment success, faster go-lives and routing optimisation.",
      metrics: [
        { v: "+4 pp", l: "travel payment success, 78% to 82%", p: "result" },
        { v: "13–15%", l: "annual travel TPV growth contributed to", p: "result" }
      ],
      eval: [
        ["Primary metric", "Payment success rate"],
        ["Guardrail", "Processing cost per transaction"],
        ["Method", "Split traffic, compare, then scale the winner"],
        ["Note", "Routing was rule-based and experiment-led, not ML-powered"]
      ],
      airtel: "Success rate is a customer-experience metric as much as an ops one: a failed recharge or bill payment is a trust problem." },

    { id: "phonepe-impact", cat: "analytics", org: "PhonePe", tag: "Business impact", when: "Jul 2024 – Jun 2025",
      name: "MDR reconciliation, savings and migration",
      kicker: "Senior Operations Analyst – Product & Payments",
      head: { v: "₹15 Cr", u: "recovered", p: "result" },
      hook: "The expensive failures don't throw errors. They drift.",
      problem: "Processing charges drifted above what had been agreed, routing left savings on the table, and card traffic sat on shared MIDs that made routing hard to scale.",
      did: [
        "Traced excess processing charges through historical MDR reconciliation and negotiated the recovery with acquirers.",
        "Analysed acquirer MDR and merchant-level routing to find projected annual savings.",
        "Migrated card traffic to dedicated MIDs, coordinating acquirers and internal teams."
      ],
      landed: "₹15 Cr recovered (actual). ₹8 Cr in projected annual savings identified (a projection, not a booked saving). 95%+ of card traffic migrated to dedicated MIDs in ~5 months.",
      metrics: [
        { v: "₹15 Cr", l: "excess charges recovered, actual", p: "result" },
        { v: "₹8 Cr", l: "projected annual savings identified", p: "result" },
        { v: "95%+", l: "card traffic on dedicated MIDs in ~5 months", p: "result" }
      ],
      eval: [["Recovered vs projected", "Kept separate on purpose: one is money back, the other is a forecast"]],
      airtel: "Reconciliation is where automation earns trust fastest, because every rupee it finds can be checked." },

    { id: "phonepe-workflow", cat: "analytics", org: "PhonePe", tag: "Requirements & automation", when: "Jun 2023 – Jun 2024",
      name: "Bulk configuration and onboarding on Salesforce",
      kicker: "Operations Analyst – Payments",
      head: { v: "360", u: "merchants per batch", p: "result" },
      hook: "Faster go-live is revenue that starts sooner.",
      problem: "Merchant set-up took 25–30 minutes each, by hand, and MID onboarding took 12 days on Cards and 15–16 on NetBanking with no shared view of SLA breaches.",
      did: [
        "Took bulk configuration from prototype to rollout, replacing one-by-one set-ups with 360-merchant batches.",
        "Defined Salesforce product requirements, led UAT and secured cross-team sign-off for SLA breach tracking.",
        "Delivered 5 bank and PSP integrations, owning partner requirements, UAT and go-live coordination."
      ],
      landed: "MID onboarding TAT cut from 12 to 5–6 days on Cards and from 15–16 to 8 days on NetBanking via Salesforce.",
      metrics: [
        { v: "12→5–6", l: "days, Cards onboarding TAT", p: "result" },
        { v: "15–16→8", l: "days, NetBanking onboarding TAT", p: "result" },
        { v: "5", l: "bank and PSP integrations delivered", p: "result" }
      ],
      eval: [["Ownership", "Requirements, UAT and roll-out; Engineering owned the build"]],
      airtel: "Most AI wins in operations start as a well-written requirement for a boring workflow." },

    { id: "upi", cat: "research", org: "Christ University", tag: "Consumer research", when: "Mar 2023",
      name: "UPI adoption in India",
      kicker: "Dissertation, sole researcher",
      head: { v: "211", u: "UPI users analysed", p: "result" },
      hook: "Why some people pay by UPI for everything, and others not at all.",
      problem: "Adoption drivers decide what a payments product should fix first.",
      did: ["Surveyed 211 UPI users across 7 behavioural constructs.", "Analysed the data in SPSS with reliability, correlation and regression tests."],
      landed: "Trust and usability came out as the adoption drivers. A statistical study of consumer behaviour, not an ML model.",
      metrics: [{ v: "211", l: "users", p: "result" }, { v: "7", l: "behavioural constructs", p: "result" }],
      eval: [["Method", "Survey, SPSS: reliability, correlation, regression"]],
      airtel: "Trust is the adoption driver for any automated decision a customer can see, from a spam label to a payment prompt." },

    { id: "foundit", cat: "product", org: "Masters' Union", tag: "Venture", when: "Jul – Sep 2026",
      name: "Found It, a D2C e-commerce venture",
      kicker: "Co-founder",
      head: { v: "₹6.94L", u: "revenue", p: "result" },
      hook: "Jaipur sourcing, Gurgaon stalls, and a B2B channel nobody planned.",
      problem: "Build a retail venture from nothing and make it pay inside three months.",
      did: ["Led customer acquisition, sourcing and order execution.", "Opened a B2B gifting channel through cold outreach and catalogues."],
      landed: "A ₹6.94L venture, with ~₹4L from B2B sales.",
      metrics: [{ v: "₹6.94L", l: "venture revenue", p: "result" }, { v: "~₹4L", l: "from B2B sales", p: "result" }],
      eval: [], airtel: "" },

    { id: "perfora", cat: "research", org: "Masters' Union", tag: "Strategy pitch", when: "2026",
      name: "Perfora: a 2x revenue growth strategy",
      kicker: "Pitched to Perfora's CEO",
      head: { v: "₹6 Cr", u: "a month target", p: "modelled" },
      hook: "Checkout, RTO and retention before more ad spend.",
      deck: { u: "assets/decks/Perfora-Growth-Plan-Navya-Juneja.pdf", t: "Growth plan (PDF)" },
      problem: "Ad spend rose while website revenue stayed flat and checkouts were abandoned.",
      did: ["Built a driver tree from today's revenue to ₹6 Cr/month through checkout, RTO and retention levers."],
      landed: "A plan, not an implementation, pitched to the CEO.",
      metrics: [{ v: "2x", l: "revenue growth strategy", p: "modelled" }],
      eval: [], airtel: "" },

    { id: "wow", cat: "research", org: "Masters' Union", tag: "Category pitch", when: "2026",
      name: "WOW! Momo's next FMCG category",
      kicker: "3rd of 60+ teams",
      head: { v: "3rd", u: "of 60+ teams", p: "result" },
      hook: "I owned pricing, unit economics and SOM.",
      deck: { u: "assets/decks/WOW-World-Pitch-Deck.pdf", t: "Pitch deck (PDF)" },
      problem: "Find the brand's next packaged-food category and prove it.",
      did: ["Owned the price ladder, unit economics and a pilot-first SOM."],
      landed: "Placed 3rd of 60+ teams.",
      metrics: [{ v: "3rd", l: "of 60+ teams", p: "result" }],
      eval: [], airtel: "" }
  ],

  /* ---------- AI lab: the human-in-the-loop explainer ---------- */
  lab: {
    intro: "Automation is only useful if people can trust what it changes. This demo shows the trade-off I designed for in MID Procurement Automation: let the system act only when it is sure, and send the rest to a person.",
    disclaimer: "Illustrative only. 1,000 invented matches with invented scores, generated in your browser. It is not the MID build's data and not a trained model. The MID build's own result was 99% automation at 100% precision in synthetic testing on 1,250 records.",
    scorecard: [
      ["Coverage", "Share of cases handled with no person involved", "MID: 99% (synthetic)"],
      ["Precision", "Share of automatic actions that were right", "MID: 100% (synthetic)"],
      ["Manual-review rate", "What lands on a person's desk, and how fast it clears", "Designed as a queue, not an error"],
      ["Cost of a wrong action", "What breaks if the system is wrong: decides how high the bar sits", "A wrong bank status is expensive"],
      ["Fallback", "What happens when the system is unsure or down", "Manual review; nothing is guessed"],
      ["Customer trust", "Do people accept the automated outcome without re-checking it?", "Measured by re-work and overrides"]
    ],
    rules_vs_ml: [
      { k: "Use rules when", d: "the logic is known, auditable and stable: matching a bank reply on legal name and MCC, checking a fee against a rate card." },
      { k: "Consider ML when", d: "the pattern is real but can't be written down, there is labelled data, and an error is cheap or reviewable: ranking, intent, anomaly scoring." },
      { k: "Use an LLM when", d: "the input is messy language or documents (emails, PDFs, rate cards) and a person or a rule can check the output before it acts." },
      { k: "Always", d: "define the metric and the fallback first, then pick the technique. A PM should say what and why, and let engineering and data science decide how." }
    ]
  },

  /* ---------- JD fit: signal bars ---------- */
  fit: [
    { g: "Customer & discovery", items: [
      { k: "Customer research & empathy", s: 4, e: "60+ user interviews for H2H; 211-user UPI study", c: "h2h" },
      { k: "Competitive analysis", s: 4, e: "15+ competitor reviews behind the pricing pivot", c: "h2h" },
      { k: "Product discovery", s: 4, e: "Found ReconOS's problem from reconciliation work; MID from PhonePe ops", c: "reconos" },
      { k: "Customer experience", s: 3, e: "Payment success 78→82%; sign-up drop-off 72→45%", c: "phonepe-analytics" } ] },
    { g: "Strategy & definition", items: [
      { k: "Roadmapping & MVP prioritisation", s: 4, e: "ReconOS MVP roadmap and scope trade-offs; 20 US states prioritised", c: "reconos" },
      { k: "Product requirements", s: 4, e: "Salesforce requirements, UAT, sign-off; MID PRD", c: "phonepe-workflow" },
      { k: "Product KPIs", s: 4, e: "Launch success metrics; audit activation and claimable value", c: "h2h" } ] },
    { g: "Data & experimentation", items: [
      { k: "SQL & data analysis", s: 4, e: "SQL across acquirers, issuers, networks, instruments, decline codes", c: "phonepe-analytics" },
      { k: "A/B testing & experimentation", s: 3, e: "Payment routes A/B tested on split traffic", c: "phonepe-analytics" },
      { k: "Funnel optimisation", s: 4, e: "4.6× sign-ups; ~8% paid conversion", c: "h2h" },
      { k: "Root cause analysis", s: 4, e: "SQL-led RCA to offer-mapping fixes", c: "phonepe-analytics" } ] },
    { g: "AI & automation", items: [
      { k: "AI-assisted product development", s: 4, e: "Two live products built with AI-assisted development", c: "mid" },
      { k: "AI use-case identification", s: 3, e: "Where rules, ML or an LLM fit, and where they don't", c: "lab" },
      { k: "Workflow automation", s: 4, e: "6-acquirer workflow; 360-merchant bulk configuration", c: "mid" },
      { k: "Solution evaluation & precision", s: 4, e: "Coverage and precision measured on 1,250 synthetic records", c: "mid" },
      { k: "Human-in-the-loop design", s: 4, e: "Confidence-based exception handling with manual review", c: "lab" },
      { k: "ML model building", s: 1, e: "Not done: no model training or production deployment. I'd partner with data science.", c: "lab" } ] },
    { g: "Execution", items: [
      { k: "Cross-functional collaboration", s: 4, e: "SLAs, SOPs, hand-offs across 3 teams; acquirers and internal teams", c: "h2h" },
      { k: "Product & engineering collaboration", s: 3, e: "Shipped resume audit and purchase flow with Engineering", c: "h2h" },
      { k: "Business impact", s: 4, e: "₹15 Cr recovered; ~$95K bookings in 2 months", c: "phonepe-impact" },
      { k: "End-to-end execution", s: 4, e: "H2H from discovery to launch; two builds from idea to live", c: "h2h" } ] }
  ],

  airtel: {
    facts: [
      { t: "Airtel says its AI-powered spam detection has flagged 98.4 billion calls and 4.4 billion messages in two years since launch.", src: "ET Telecom", u: "https://telecom.economictimes.indiatimes.com/news/industry/airtel-says-ai-powered-spam-detection-solution-flags-98-4-bn-calls-4-4-bn-messages-in-two-years-of-launch/134495632" },
      { t: "Airtel partnered with Perplexity to offer a 12-month Perplexity Pro subscription to its customers through the Airtel Thanks app.", src: "The Fast Mode", u: "https://www.thefastmode.com/technology-solutions/43365-airtel-perplexity-to-offer-free-genai-search-tool-to-360-million-users" }
    ],
    ideas: [
      { k: "Precision dashboards for customer-facing AI", d: "For any label a customer sees, such as a spam warning, I'd track a wrong-label rate and the cost of a correction next to coverage, and give customers a one-tap way to say 'this was wrong' that feeds review.", m: "Wrong-label rate, correction time" },
      { k: "A human-in-the-loop lane for support automation", d: "Let automated resolution act only above a confidence bar the team agrees on, and route the rest to an agent with the context attached, so the customer never repeats themselves.", m: "Automated resolution at a fixed precision; repeat contacts" },
      { k: "Activation, not access, for AI perks", d: "For bundled AI benefits, measure whether customers activate and come back, and test the in-app moment the offer appears in, not only how many are eligible.", m: "Activation rate, week-4 return" }
    ]
  },

  /* ---------- experience ---------- */
  roles: [
    { org: "Cogent Infotech", logo: "assets/logos/cogent.svg", role: "Assistant Project Manager – Product Development (Full-time)", when: "Aug '25 – Jun '26", where: "Remote",
      line: "Owned H2H, a US career-prep product, from customer discovery and product strategy to launch", c: "h2h",
      groups: [
        { h: "Product Discovery & Strategy", b: ["Drove H2H's ISA-to-upfront pricing pivot via 60+ user interviews, 15+ competitor reviews and payback analysis", "Defined launch success metrics and prioritised 20 US states using persona, job-market and audience-reach scores", "Built a 0–100 LinkedIn scoring rubric standardising audits on search fit, market demand and executive appeal"] },
        { h: "Product Growth & Execution", b: ["Grew monthly sign-ups 4.6× (65→300) organically; optimised the sign-up flow to cut drop-off from 72% to 45%", "Hit ~8% paid conversion (120 of 1,580) by shipping a free resume audit and purchase flow with Engineering", "Generated ~$95K gross bookings in 2 months, owning H2H's launch roadmap, pricing and packages", "Achieved 90% on-time delivery across 130+ orders by defining SLAs, SOPs and hand-offs across 3 teams"] } ] },
    { org: "PhonePe", logo: "assets/logos/phonepe.svg", role: "Senior Operations Analyst – Product & Payments (Full-time)", when: "Jul '24 – Jun '25", where: "Bengaluru",
      line: "Drove data-led product optimisation, customer experience improvements and scalable payment initiatives", c: "phonepe-analytics",
      groups: [
        { h: "Product Analytics & Experimentation", b: ["Improved travel payment success from 78% to 82% through SQL-led RCA and offer-mapping fixes", "A/B tested payment routes on split traffic, validating performance uplift and processing-cost trade-offs", "Contributed to 13–15% annual travel TPV growth via higher payment success, faster go-lives and routing optimisation"] },
        { h: "Business Impact & Scalable Execution", b: ["Recovered ₹15 Cr in excess processing charges through historical MDR reconciliation and acquirer negotiations", "Identified ₹8 Cr in projected annual savings through acquirer MDR analysis and merchant-level routing optimisation", "Migrated 95%+ of card traffic to dedicated MIDs in ~5 months, coordinating acquirers and internal teams"] } ] },
    { org: "PhonePe", logo: "assets/logos/phonepe.svg", role: "Operations Analyst – Payments (Full-time)", when: "Jun '23 – Jun '24", where: "Bengaluru", c: "phonepe-workflow",
      groups: [
        { h: "Product Requirements & Workflow Automation", b: ["Replaced 25–30 min setups with 360-merchant batches by taking bulk configuration from prototype to rollout", "Defined Salesforce product requirements, led UAT and secured cross-team sign-off for SLA breach tracking", "Cut MID onboarding TAT from 12 to 5–6 days (Cards) and 15–16 to 8 days (NetBanking) via Salesforce"] },
        { h: "Data Analytics & Partner Integrations", b: ["Analysed payment performance using SQL across acquirers, issuers, card networks, instruments and decline codes", "Delivered 5 bank and PSP integrations, owning partner requirements, UAT and go-live coordination"] } ] }
  ],

  education: [
    { org: "Masters' Union", logo: "assets/logos/masters-union.svg", what: "PGP in Technology & Business Management (PGP TBM)", when: "2026 – 2027", where: "Gurgaon", note: "Co-launched 2 revenue-generating ventures (₹7.3L combined) and a live AI product" },
    { org: "Christ University", logo: "assets/logos/christ.svg", what: "BBA (Hons), Finance · GPA 9.07/10", when: "2020 – 2023", where: "Bengaluru", note: "Head, Live Illusion Productions (Theatre Club) · Member, Student Council, Cultural Society and HR Club" },
    { org: "Saint Kabir Public School", logo: "assets/logos/school.svg", what: "CBSE Class XII (Commerce) · 94.8%", when: "2020", where: "Chandigarh", note: "Ranked in top 5% of batch · Outclass Team President" },
    { org: "The Gurukul School", logo: "assets/logos/school.svg", what: "CBSE Class X · 93.4%", when: "2018", where: "Panchkula", note: "Senior School Prefect" }
  ],

  leadership: [
    ["Mentored and trained analysts at PhonePe on payment workflows, routing and bank-partner onboarding", "2024 – 2025"],
    ["Led 30+ members as Operations Head, Pravah (HR Club) and Mime Head, Live Illusion Productions", "2022 – 2023"],
    ["Designed a curriculum for underprivileged students as Curriculum Design Lead, Aahwahan Foundation", "2021"]
  ],
  achievements: [
    ["Pitched Perfora's CEO a 2x revenue growth strategy to ₹6 Cr/month through checkout, RTO and retention levers", "2026"],
    ["Placed 3rd of 60+ teams pitching WOW! Momo's FMCG category, owning pricing, unit economics and SOM", "2026"],
    ["Won Masters' Union Startup Weekend challenge, pitching a D2C pet-care venture against 20+ competing teams", "2026"]
  ],
  certs: [
    ["Financial Modelling & Valuation · Udemy", "Three-statement modelling, DCF valuation, and unit economics", "2023"],
    ["Project Management · Google", "Project scoping, stakeholder alignment, risk planning, and Agile delivery", "2023"]
  ],
  skills: [
    { g: "Product", s: ["Product Discovery", "Customer Research", "Roadmapping", "MVP Prioritisation", "PRDs", "Product Metrics"] },
    { g: "Analytics & Experimentation", s: ["SQL", "Advanced Excel", "A/B Testing", "Funnel Analysis", "Root Cause Analysis"] },
    { g: "AI & Execution", s: ["AI-Assisted Prototyping", "Workflow Automation", "Solution Evaluation", "UAT", "Jira", "Figma"] }
  ]
};
