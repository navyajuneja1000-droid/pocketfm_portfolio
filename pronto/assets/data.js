/* Navya Juneja · portfolio for a 0→1 Product role at Pronto · content
   p (provenance): res = Result, bld = Built, tgt = Target, mod = Modelled, src = Sourced
   Figures are as stated on Navya's résumé. Pronto facts are linked to public sources. */
window.NJ = {
  person: {
    email: "navyajuneja1000@gmail.com",
    phone: "+91 85568 17288",
    linkedin: "https://www.linkedin.com/in/junejanavya/",
    resume: "Navya_Juneja_Pronto_PM.pdf"
  },

  marquee: ["PhonePe", "Cogent Infotech", "Masters' Union", "Christ University", "Aditya Birla Capital · lending partner", "Piramal · lending partner", "CheQ · merchant", "ReconOS · live MVP", "MID Procurement · live build", "Found It · venture"],

  stats: [
    { v: 4.6, suf: "×", l: "monthly sign-ups in a 0→1 launch (65 → 300)", p: "res", c: "h2h" },
    { v: 53, suf: "%", l: "faster partner onboarding (Cards), 40% for NetBanking", p: "res", c: "onboard" },
    { v: 15, pre: "₹", suf: " Cr", l: "excess processing charges recovered", p: "res", c: "recon" },
    { v: 1000, pre: "~", suf: "", l: "onboarding requests run on rules, SLAs and exceptions", p: "res", c: "onboard" },
    { v: 99, suf: "%", l: "automation at 100% precision in my AI workflow build (synthetic test)", p: "bld", c: "mid" },
    { v: 90, suf: "%", l: "on-time delivery across 130+ orders, via SLAs across 3 teams", p: "res", c: "h2h" }
  ],

  cats: [["all", "All"], ["zero", "0→1"], ["ops", "Marketplace ops"], ["growth", "Growth & pricing"], ["pay", "Payments"], ["ai", "AI builds"], ["research", "Research"]],

  cases: [
    { id: "h2h", icon: "rocket", cats: ["zero", "growth"], org: "Cogent Infotech", when: "Aug 2025 – Jun 2026",
      name: "0→1 launch", title: "H2H: a 0→1 product, from discovery to launch and iteration",
      price: "~$95K", unit: "gross bookings in 2 months", p: "res",
      hook: "A new category, a sceptical buyer, and a funnel that leaked at the form.",
      problem: "US job seekers bought CV writers, LinkedIn optimisers and coaching separately and still got no callbacks. The original pay-after-placement model left revenue waiting on each customer's job search.",
      did: ["Drove the pricing pivot and MVP priorities from 60+ user interviews and 15+ competitor reviews", "Owned the launch roadmap, pricing and packages", "Defined MVP requirements and mapped customer journeys for 2 personas, aligning 4 cross-functional teams", "Shipped a free résumé audit and purchase flow with Engineering as a no-risk first step", "Built a 0–100 rule-based scoring framework for LinkedIn audits (search fit, demand, executive appeal)", "Set SLAs, SOPs and hand-offs across 3 teams for delivery"],
      metrics: [["~$95K", "gross bookings in 2 months", "res"], ["4.6×", "monthly sign-ups, 65 → 300", "res"], ["72% → 45%", "form drop-off", "res"], ["~8%", "paid conversion (120 of 1,580)", "res"], ["90%", "on-time delivery, 130+ orders", "res"]],
      pronto: "Pronto’s first booking works the same way: remove the risk of trying, make the first experience fast and reliable, then give a reason to come back. On-time delivery across teams is the same muscle as on-time Pro arrival." },

    { id: "onboard", icon: "users", cats: ["ops", "zero"], org: "PhonePe", when: "Jun 2023 – Jun 2024",
      name: "Supply onboarding & SLAs", title: "Digitised a 10-stage onboarding workflow with SLAs and exception management",
      price: "53%", unit: "faster onboarding (Cards)", p: "res",
      hook: "Many teams, slow handoffs, one record at a time. Exactly what onboarding 10,000 Pros looks like.",
      problem: "Merchant onboarding ran across many teams with slow handoffs and 25–30 minute manual setups, with no shared view of who owned a delay.",
      did: ["Digitised the 10-stage Salesforce onboarding workflow; drove requirements, UAT and cross-team sign-off for SLA tracking", "Replaced 25–30 minute setups with 360-merchant batches using bulk configuration and maker-checker validation", "Ran ~1,000 onboarding requests through eligibility rules, SLA governance and exception management", "Mentored and trained analysts on the workflows"],
      metrics: [["53%", "cut in onboarding TAT, Cards", "res"], ["40%", "cut in onboarding TAT, NetBanking", "res"], ["360", "merchants per batch, replacing 25–30 min setups", "res"], ["~1,000", "requests on rules, SLAs and exceptions", "res"]],
      pronto: "Pronto’s supply side is an onboarding funnel: apply, verify, train, first job, tenth job. Every stage needs an owner, an SLA and an exceptions queue, and a batch path when a new city opens." },

    { id: "partners", icon: "link", cats: ["ops", "pay"], org: "PhonePe", when: "Jun 2023 – Jun 2025",
      name: "Partner integrations", title: "Integrations for 5+ lending partners and 5 banks/PSPs",
      price: "5+", unit: "lending partners integrated", p: "res",
      hook: "Requirements, configuration, UAT and go-live with partners who each have their own systems and risk teams.",
      problem: "Partners need rails that work on day one, and banks whose risk and compliance teams will approve them.",
      did: ["Enabled payment integrations for 5+ lending partners, including Aditya Birla Capital and Piramal, via MIDs and routing", "Delivered 5 bank/PSP integrations, owning requirements, configuration, UAT and go-live coordination", "Secured multi-MID coverage for CheQ after 2 acquirer rejections, through bank risk and compliance reviews"],
      metrics: [["5+", "lending partners integrated", "res"], ["5", "bank/PSP integrations, end to end", "res"], ["2 → covered", "acquirer rejections turned into multi-MID coverage", "res"]],
      pronto: "B2B and partner channels (societies, offices, payments and insurance partners for Pros) are integration programs. Getting a ‘no’ turned into a ‘yes’ through risk reviews is a skill Pronto will need as house help formalises." },

    { id: "checkout", icon: "card", cats: ["pay", "growth"], org: "PhonePe", when: "Jul 2024 – Jun 2025",
      name: "Checkout success", title: "Travel payment success from ~78% to ~82%, and routing economics",
      price: "+4 pp", unit: "payment success (~78% → ~82%)", p: "res",
      hook: "A booking that fails at payment is a home that calls someone else.",
      problem: "Payment failures on high-intent travel checkouts lose the sale at the last step; poor allocation across banks costs fees on every success.",
      did: ["Ran SQL-led root-cause analysis on failures by bank, method and error code", "Fixed offer mapping and A/B tested payment routes on split traffic, weighing success rate against processing cost", "Analysed acquirer MDR and optimised merchant-level routing", "Migrated 95%+ of card traffic to dedicated MIDs in ~5 months, coordinating acquirers and internal teams"],
      metrics: [["~78% → ~82%", "travel payment success", "res"], ["13–15%", "annual travel TPV growth supported", "res"], ["₹8 Cr", "projected annual savings identified", "res"], ["95%+", "card traffic to dedicated MIDs in ~5 months", "res"]],
      pronto: "Instant bookings are paid in seconds, often by UPI. Failure rate by bank and method, and a retry that keeps the slot, is cheap to build and protects the 15-minute promise." },

    { id: "recon", icon: "search", cats: ["pay", "ops"], org: "PhonePe", when: "Jul 2024 – Jun 2025",
      name: "Money-leak recovery", title: "₹15 Cr of excess processing charges recovered",
      price: "₹15 Cr", unit: "recovered", p: "res",
      hook: "The expensive failures don't throw errors. They drift.",
      problem: "Charges above the agreed rate don't raise an alarm. They sit in the books until someone reconciles them against the contract.",
      did: ["Ran a historical MDR reconciliation to find excess processing charges", "Negotiated the recovery with the acquirers"],
      metrics: [["₹15 Cr", "excess processing charges recovered", "res"]],
      pronto: "Every booking moves money three ways: customer payment, refunds and cancellation fees, and Pro payouts. An expected-vs-actual check per booking catches leaks before they become a quarter's problem." },

    { id: "mid", icon: "flow", cats: ["ai", "ops", "zero"], org: "Independent build", when: "Sep 2026 – present",
      name: "AI workflow build", title: "MID Procurement: configurable onboarding workflows with AI reply parsing",
      price: "99%", unit: "automation, 100% precision", p: "bld",
      hook: "Four teams, six partners, and nobody could say where the weeks went. So I built the tool.",
      problem: "Onboarding with six acquiring banks ran on spreadsheets and inboxes: requests bounced for missing data, and a tracker could show something was late but not whose time it was.",
      did: ["Prototyped configurable workflows for 6 acquirers with intake validation, decision rules and reply parsing", "Designed event-based audit trails, state management and exception handling", "Gave partner-level SLA visibility, timing each party separately"],
      metrics: [["99%", "automation on partner replies, synthetic testing", "bld"], ["100%", "precision on 1,250 records from 626 bank emails", "bld"], ["6", "acquirers on the synthetic panel (names invented)", "bld"]],
      media: [{ img: "assets/work/mid-scorecard.png", alt: "Partner scorecard from the MID Procurement build" }, { img: "assets/work/mid-timeline.png", alt: "Per-request timeline with each party's clock" }],
      links: [["Open the live build", "https://workflowmidprocurement.vercel.app/"]],
      pronto: "Dispatch exceptions, Pro no-shows, reschedules and disputes are state machines with an owner and a clock. The same event log answers ‘what happened in this booking, and whose time is it?’" },

    { id: "reconos", icon: "shield", cats: ["ai", "zero"], org: "Independent build", when: "Oct 2026 – present",
      name: "Evidence-first disputes", title: "ReconOS: a live MVP for reconciliation and exception management",
      price: "15+", unit: "configurable leakage checks", p: "bld",
      hook: "Says which money is provably owed, and which needs a human look.",
      problem: "A D2C brand pays a gateway and a courier on every order. Both deduct their own fees, and nobody checks either against the rate card.",
      did: ["Built a live platform automating 15+ leakage checks across 6 gateways and 9 couriers on configurable rules", "Defined exception management, MVP priorities and product metrics for audit activation and claimable value", "Split every finding into Claim (the brand's own files prove it) and Check (needs a human), so nothing is over-claimed"],
      metrics: [["15+", "leakage checks on configurable rules", "bld"], ["6 + 9", "gateways and couriers", "bld"]],
      media: [{ video: "assets/work/reconos-teaser.mp4", poster: "assets/work/reconos-teaser-poster.jpg", alt: "ReconOS 30-second product teaser" }],
      links: [["Open reconos.in", "https://www.reconos.in"]],
      pronto: "Pronto Verified records sessions so disputes can be settled on evidence. Claim vs Check is that idea as a product rule: resolve instantly when the evidence is complete, route to a person when it isn’t." },

    { id: "routeiq", icon: "route", cats: ["ai", "pay"], org: "Independent build", when: "PRD & prototype",
      name: "Decision engine PRD", title: "RouteIQ: a dynamic routing engine, PRD and prototype",
      price: "≥ 2 pp", unit: "success-rate target", p: "tgt",
      hook: "Static rules can't see a partner degrade. A matching engine has the same problem.",
      problem: "A partner that was right this morning can be wrong this afternoon. Static rules keep sending volume into a degraded path until someone notices.",
      did: ["Wrote a PRD for an MVP engine: success metric, four guardrails (cost, latency, complaints, wrong-decision incidents) and six deliberate non-goals", "Built a working prototype"],
      metrics: [["≥ 2 pp", "success-rate improvement", "tgt"], ["≥ 30%", "fewer manual interventions", "tgt"]],
      links: [["Open the prototype", "https://route-wise-ai-51.lovable.app"]],
      pronto: "Matching a booking to a Pro is routing: nearest free Pro vs best-rated vs the one whose shift ends soonest. Guardrails and non-goals matter more than the algorithm." },

    { id: "pricing", icon: "tag", cats: ["growth"], org: "Masters' Union", when: "2026",
      name: "Pricing & packaging", title: "WOW! World: a new FMCG category, priced and sized",
      price: "3rd", unit: "of 60+ teams, pitched to the CEO", p: "res",
      hook: "A ₹10 sachet to try, a bigger pack to keep using.",
      problem: "Find WOW! Momo's next packaged-food category and prove gap, fit, size, SKUs, pricing and viability.",
      did: ["Owned the price ladder, unit economics per SKU and a pilot-first SOM", "Worked in a five-person team from interviews to a CEO pitch"],
      metrics: [["3rd", "of 60+ teams", "res"]],
      media: [{ img: "assets/work/wow-pricing.jpg", alt: "Pricing slide: price ladder against the shelf" }],
      pronto: "Pronto prices per task and per hour, with instant, scheduled and recurring. A trial price, a habit price and a subscription price are the same ladder." },

    { id: "perfora", icon: "trend", cats: ["growth"], org: "Masters' Union", when: "2026",
      name: "Retention-first growth", title: "Perfora: a 2× revenue plan, pitched to the CEO",
      price: "2×", unit: "revenue plan to ₹6 Cr/month", p: "tgt",
      hook: "Checkout, RTO and retention levers before more ad spend.",
      problem: "Ad spend nearly doubled while website revenue stayed flat and checkouts were abandoned.",
      did: ["Pitched Perfora's CEO a 2× revenue growth strategy to ₹6 Cr/month through checkout, RTO and retention levers", "Designed randomised tests before scaling any lever"],
      metrics: [["₹6 Cr", "a month target", "tgt"]],
      media: [{ img: "assets/work/perfora-slide-1.jpg", alt: "Funnel diagnosis slide" }, { img: "assets/work/perfora-slide-2.jpg", alt: "Growth bridge slide" }],
      pronto: "With 500,000+ monthly bookings, repeat rate and instant-to-recurring conversion move revenue more than another acquisition channel." },

    { id: "foundit", icon: "bag", cats: ["zero", "growth"], org: "Masters' Union", when: "Jul – Sep 2026",
      name: "Venture P&L", title: "Found It: a D2C venture co-built from zero",
      price: "₹6.94 L", unit: "revenue in 3 months", p: "res",
      hook: "Sourcing, selling and a B2B channel nobody planned.",
      problem: "Build an ethnic and lifestyle venture from nothing and make it pay inside three months.",
      did: ["Co-built the venture with a Masters' Union team", "Drove ~₹4 L in B2B sales through corporate acquisition and order execution", "Tracked landed costs on a weekly P&L"],
      metrics: [["₹6.94 L", "revenue", "res"], ["~₹4 L", "from B2B sales", "res"]],
      pronto: "Unit economics per booking, per city, decide where Pronto expands next. I’ve run a P&L where every rupee was mine to explain." },

    { id: "upi", icon: "chat", cats: ["research"], org: "Christ University", when: "Mar 2023",
      name: "Trust research", title: "Why people trust (or don't) a new digital service",
      price: "211", unit: "users surveyed", p: "res",
      hook: "Sole-researcher dissertation on UPI adoption.",
      problem: "Why do some people adopt a new digital service for everything and others not at all?",
      did: ["Surveyed 211 UPI users across 7 behavioural constructs", "Analysed reliability, correlation and regression in SPSS"],
      metrics: [["211", "users surveyed", "res"], ["2", "key drivers: trust and usability", "res"]],
      pronto: "Letting a stranger into your home in 15 minutes is the hardest trust problem in consumer tech. Trust and usability were the adoption drivers; Pronto’s verification and recordings are trust features." }
  ],

  steps: [
    { k: "01", t: "Find the real problem", d: "Talk to users, then check it in data. 60+ interviews and 15+ competitor reviews drove H2H’s pivot; SQL root-cause analysis found the payment failures at PhonePe.",
      screen: { title: "Discovery", chips: ["60+ interviews", "15+ competitors", "SQL RCA"], rows: [["Form drop-off", "72%", "bad"], ["Paid conversion", "low", "bad"], ["Top blocker", "risk of trying", "mid"]], cta: "Write the problem statement" } },
    { k: "02", t: "Stack it into one MVP", d: "Prioritise ruthlessly, write the non-goals down, ship the smallest thing that removes the blocker: a free résumé audit, a bulk upload, a rule engine.",
      screen: { title: "MVP cart", chips: ["PRD", "Non-goals", "Guardrails"], rows: [["Free first step", "in", "good"], ["Purchase flow", "in", "good"], ["Everything else", "later", "mid"]], cta: "Ship with Engineering" } },
    { k: "03", t: "Ship, measure, make it recurring", d: "Launch, watch the guardrails, fix the funnel, then build the ops so it holds at scale: SLAs, exceptions, audit trails.",
      screen: { title: "Live", chips: ["Instant", "Scheduled", "Recurring"], rows: [["Sign-ups", "4.6×", "good"], ["Form drop-off", "45%", "good"], ["On-time", "90%", "good"]], cta: "Iterate weekly" } }
  ],

  facts: [
    { v: "500,000+", l: "homes, 11 cities live, 10,000+ Pronto Professionals", src: "withpronto.com", u: "https://www.withpronto.com/" },
    { v: "15 min", l: "instant house help; also scheduled and recurring bookings across 20 services at flat prices", src: "withpronto.com", u: "https://www.withpronto.com/" },
    { v: "~22,000", l: "daily bookings in March 2026 (500,000+ monthly fulfilled bookings), after one year of operations", src: "Entrackr, Mar 2026", u: "https://entrackr.com/news/pronto-hits-500000-bookings-in-march-11447056" },
    { v: "8×", l: "valuation jump in under a year, to $100M, with a $25M raise to expand across cities", src: "TechCrunch, Mar 2026", u: "https://techcrunch.com/2026/03/02/indias-pronto-formalizes-house-help-as-its-valuation-jumps-8x-in-under-a-year/" },
    { v: "Verified", l: "Pronto Verified: a certified Pro records the session, encrypted and anonymised, used only if a dispute is raised, with explicit consent each booking", src: "withpronto.com FAQ", u: "https://www.withpronto.com/frequently-asked-questions/" }
  ],

  hyps: [
    { t: "Make the 15-minute promise honest, per micro-market", w: "Show an ETA from live Pro supply in that neighbourhood, not a constant, and track ‘promise kept’ as the north-star guardrail. The dispatch lab above shows how fast the promise breaks once utilisation passes ~85%.", c: ["checkout", "routeiq"] },
    { t: "Turn the third instant booking into a recurring slot", w: "When a home books the same service in the same time window three times, offer a recurring slot with the same Pro. At H2H a no-risk first step took paid conversion to ~8%; the next step is the habit.", c: ["h2h", "pricing"] },
    { t: "Run Pro onboarding as a funnel with SLAs", w: "Applied → verified → trained → first job → tenth job, with an owner, an SLA and an exceptions queue per stage, and a batch path for new cities. That’s how onboarding TAT fell 53% at PhonePe.", c: ["onboard", "mid"] },
    { t: "Evidence-first disputes for Pronto Verified", w: "Classify each dispute as Claim (evidence complete: resolve now) or Check (needs review), and measure time to resolution and repeat-booking after a dispute.", c: ["reconos", "recon"] },
    { t: "Payment success by bank and method on instant bookings", w: "A weekly read of failures by bank, UPI app and error code, with a retry that holds the slot. Similar root-cause work lifted payment success from ~78% to ~82% at PhonePe.", c: ["checkout"] }
  ],

  plan: [
    ["Days 1–30", "Learn the home", "Ride along with Pros, sit with ops and support, read 200 support tickets and the booking funnel by city. Write down the top three blockers for homes and for Pros."],
    ["Days 31–60", "Ship one fix", "Pick the blocker that costs the most bookings, write a one-page PRD with guardrails and non-goals, and A/B test the smallest version with Engineering."],
    ["Days 61–90", "Make it a system", "Turn the fix into something ops can configure per city, agree the metric and guardrails, and set a weekly review on them."]
  ],

  timeline: [
    { when: "2026 – 2027", org: "Masters' Union", role: "PGP in Technology & Business Management", logo: "assets/logos/masters-union.svg", pts: ["Co-launched 2 revenue-generating ventures (₹7.3 L combined) and a live AI product", "Won the Startup Weekend challenge against 20+ teams; 3rd of 60+ teams pitching WOW! Momo's CEO"] },
    { when: "Sep 2026 – now", org: "Independent builds", role: "Founder & Product Lead · MID Procurement, ReconOS", logo: "assets/logos/navya.svg", pts: ["MID Procurement: configurable partner workflows, 99% automation at 100% precision (synthetic)", "ReconOS: live MVP with 15+ configurable leakage checks"] },
    { when: "Aug 2025 – Jun 2026", org: "Cogent Infotech", role: "Assistant Project Manager – Product Development", logo: "assets/logos/cogent.svg", pts: ["Owned H2H, a 0→1 US career-prep product, from discovery to launch", "~$95K gross bookings in 2 months; monthly sign-ups 4.6× (65 → 300)", "90% on-time delivery across 130+ orders"] },
    { when: "Jul 2024 – Jun 2025", org: "PhonePe", role: "Senior Operations Analyst – Product & Payments", logo: "assets/logos/phonepe.svg", pts: ["Payment infrastructure, partner implementations and routing across lending, fintech and enterprise merchants", "₹15 Cr recovered; ₹8 Cr projected annual savings identified; payment success ~78% → ~82%", "Mentored and trained analysts"] },
    { when: "Jun 2023 – Jun 2024", org: "PhonePe", role: "Operations Analyst – Payments", logo: "assets/logos/phonepe.svg", pts: ["Onboarding TAT cut 53% (Cards) and 40% (NetBanking)", "360-merchant batches with maker-checker; ~1,000 onboarding requests"] },
    { when: "2020 – 2023", org: "Christ University", role: "BBA (Hons), Finance · GPA 9.07/10", logo: "assets/logos/christ.svg", pts: ["Dissertation on UPI adoption (211 users)", "Head, Live Illusion Productions (theatre club)"] }
  ],

  faq: [
    ["Why Pronto?", "Because it is a 0→1 company solving a real, daily problem at speed, and the hard parts are the ones I like: a two-sided marketplace, a time promise, trust inside the home, and the ops that make it hold at 20,000+ bookings a day."],
    ["Have you worked on a home-services marketplace before?", "No, and I’d rather say so. What I bring is the pieces: onboarding a supply side on rules and SLAs, payments that go through, 0→1 launches where the funnel had to be fixed by hand, and builds where ops exceptions are first-class."],
    ["Is the dispatch lab Pronto’s data?", "No. It is a standard queueing model (M/M/c) with invented inputs, built to show how I’d reason about the 15-minute promise. Every number in it is Modelled."],
    ["Is any PhonePe or Cogent data shown?", "No. Figures are as stated on my résumé. No internal data or documents are reproduced."],
    ["Where are you based?", "Gurgaon, and open to relocating to Bengaluru."]
  ]
};
