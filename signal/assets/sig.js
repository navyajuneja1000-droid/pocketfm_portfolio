/* Signal · site content. Case detail comes from data.js (window.NJ).
   Every headline carries its provenance: result · built · modelled · target · sourced */
window.SIG = {
  stages: [
    { text: "Navya Juneja", k: "Gurgaon, India · open to relocating",
      t: "I find the number that matters, then run the plan that moves it.",
      b: "Two years in payments at PhonePe, a US product launch at Cogent Infotech, and categories and ventures at Masters' Union. Four numbers first, then the map." },
    { text: "₹15 Cr", p: "result", org: "PhonePe", c: "pp-recon",
      t: "Excess charges recovered.",
      b: "Reconciled two years of MDR data and closed rate and MCC gaps with banks and acquirers." },
    { text: "4.6×", p: "result", org: "Cogent Infotech", c: "h2h",
      t: "Monthly sign-ups, 65 → 300.",
      b: "Fixed the funnel before buying traffic: drop-off cut from 72% to 45% with a free résumé audit and a cleaner checkout." },
    { text: "~$95K", p: "result", org: "Cogent Infotech", c: "h2h",
      t: "Gross bookings in two months.",
      b: "From H2H's launch roadmap, fixed pricing and packages, after 60+ user interviews and 15+ competitor reviews." },
    { text: "95%+", p: "result", org: "PhonePe", c: "pp-migration",
      t: "Card traffic migrated in ~5 months.",
      b: "Moved to dedicated MCC-based MIDs across banks and acquirers, enabling merchant-level routing." }
  ],

  skills: [
    { id: "pricing",   t: "Pricing",          s: "Pricing",    d: "Price ladders, packs and plans, checked against the shelf, the competitor and the margin." },
    { id: "funnels",   t: "Funnels & growth", s: "Funnels",    d: "Find the leak before buying traffic: sign-ups, checkout, delivery, payment success." },
    { id: "unit",      t: "Unit economics",   s: "Unit econ",  d: "Every SKU or transaction from price to contribution, before anything scales." },
    { id: "data",      t: "SQL & analysis",   s: "SQL",        d: "Pulling the data myself: reconciliations, failure analysis, driver trees and models." },
    { id: "programme", t: "Programme management", s: "Programmes", d: "Stages, owners, SLAs and a measured close, across teams that don't report to me." },
    { id: "partners",  t: "Partners & banks", s: "Partners",   d: "Banks, acquirers, PSPs, couriers and B2B buyers: getting outside teams to move." },
    { id: "research",  t: "Customer research", s: "Research",  d: "Interviews, surveys and shelf checks that changed the decision, not decorated it." },
    { id: "launch",    t: "0→1 launches",     s: "0→1",        d: "Scope, non-goals, a first version and the launch, then the first real numbers." }
  ],

  /* ring order groups by organisation */
  cases: [
    { id: "pp-recon", n: "MDR recon",     org: "PhonePe", y: "2024–25", v: "₹15 Cr", u: "excess charges recovered", p: "result", sk: ["data", "partners", "unit"] },
    { id: "pp-routing", n: "Payment econ",   org: "PhonePe", y: "2024–25", v: "₹8 Cr", u: "projected annual savings", p: "modelled", sk: ["data", "unit", "funnels", "partners"] },
    { id: "pp-migration", n: "MID migration", org: "PhonePe", y: "2024–25", v: "95%+", u: "card traffic migrated", p: "result", sk: ["programme", "partners", "data"] },
    { id: "pp-golive", n: "Onboarding",    org: "PhonePe", y: "2023–24", v: "−53%", u: "Cards onboarding TAT", p: "result", sk: ["programme", "partners"] },
    { id: "pp-launches", n: "Integrations",  org: "PhonePe", y: "2023–24", v: "5", u: "bank & PSP integrations", p: "result", sk: ["programme", "partners", "launch"] },
    { id: "h2h", n: "H2H",          org: "Cogent Infotech", y: "2025–26", v: "~$95K", u: "gross bookings in 2 months", p: "result", sk: ["funnels", "pricing", "research", "launch", "programme"] },
    { id: "perfora", n: "Perfora",      org: "Masters' Union", y: "2026", v: "₹3 → 6 Cr", u: "monthly revenue plan", p: "target", sk: ["funnels", "unit", "data", "pricing"] },
    { id: "wowworld", n: "WOW! World",     org: "Masters' Union", y: "2026", v: "3rd", u: "of 60+ teams", p: "result", sk: ["pricing", "unit", "research"] },
    { id: "prolectro", n: "Prolectro",    org: "Masters' Union", y: "2026", v: "41 of 74", u: "triers had quit protein", p: "sourced", sk: ["research", "pricing", "launch"] },
    { id: "foundit", n: "Found It",      org: "Masters' Union", y: "2026", v: "₹6.94 L", u: "revenue in 3 months", p: "result", sk: ["unit", "partners", "launch", "funnels"] },
    { id: "reconos", n: "ReconOS",      org: "Independent", y: "2026", v: "15+", u: "leakage checks, live MVP", p: "built", sk: ["launch", "data", "unit"] },
    { id: "mid", n: "MID tool",          org: "Independent", y: "2026", v: "99%", u: "automation (synthetic test)", p: "modelled", sk: ["launch", "data", "programme"] },
    { id: "routeiq", n: "RouteIQ",      org: "Independent", y: "2026", v: "6", u: "deliberate non-goals", p: "target", sk: ["launch", "data"] }
  ],

  path: [
    { when: "Jun 2023 – Jun 2024", org: "PhonePe", logo: "assets/logos/phonepe.svg", t: "Operations Analyst – Payments",
      h: [["−53%", "Cards onboarding TAT, 10-stage workflow"], ["5", "bank & PSP integrations, requirements to launch"]] },
    { when: "Jul 2024 – Jun 2025", org: "PhonePe", logo: "assets/logos/phonepe.svg", t: "Senior Operations Analyst – Product & Payments",
      h: [["₹15 Cr", "excess charges recovered"], ["78 → 82%", "travel payment success"]] },
    { when: "Aug 2025 – Jun 2026", org: "Cogent Infotech", logo: "assets/logos/cogent.svg", t: "Assistant Project Manager – Product Development",
      h: [["~$95K", "gross bookings in 2 months"], ["4.6×", "monthly sign-ups, 65 → 300"]] },
    { when: "2026 – 2027", org: "Masters' Union", logo: "assets/logos/masters-union.svg", t: "PGP in Technology & Business Management",
      h: [["₹7.3 L", "from 2 revenue-generating ventures, combined"], ["3rd", "of 60+ teams, WOW! Momo category pitch"]], now: true }
  ]
};
