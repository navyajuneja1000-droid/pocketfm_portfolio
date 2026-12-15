/* =========================================================
   Navya Inc. · annual report content layer
   Case facts come from data.js (window.NJ), reconciled to the résumé.
   Every figure carries a provenance label (result / built / modelled /
   target / sourced). Nothing here is invented.
   ========================================================= */
(function () {
  const NJ = window.NJ;
  const P = NJ.person;
  const mail = (subject, body) => `mailto:${P.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body || "")}`;

  /* report sections (the cover's table of contents + nav) */
  const sections = [
    { r: "letter", n: "01", name: "Letter to shareholders", short: "Letter", page: "04",
      line: "Three years, four organisations, and how I like to work.", fig: "3 yrs · 4 orgs" },
    { r: "growth", n: "02", name: "Growth drivers", short: "Growth", page: "08",
      line: "Funnels, payment success and a revenue bridge you can move yourself.", fig: "4.6× sign-ups" },
    { r: "portfolio", n: "03", name: "Product portfolio review", short: "Portfolio", page: "14",
      line: "A new category priced on a shelf, a win-back brand, and a venture sold from stock.", fig: "3rd of 60+" },
    { r: "operations", n: "04", name: "Operations report", short: "Operations", page: "20",
      line: "Programmes across teams, banks and partners: scoped, timed against SLAs, closed.", fig: "−53% TAT" },
    { r: "ventures", n: "05", name: "New ventures", short: "Ventures", page: "26",
      line: "Two products built end to end and live, and the venture work behind them.", fig: "2 live" },
    { r: "outlook", n: "06", name: "Outlook & risk factors", short: "Outlook", page: "30",
      line: "What's next, what I'm still learning, and the people who taught me.", fig: "FY27" }
  ];

  /* financial highlights (cover) */
  const highlights = [
    { v: 15, pre: "₹", suf: " Cr", label: "excess charges recovered by reconciling 2 years of MDR data", prov: "result", note: "pp-recon", seg: "PhonePe" },
    { v: 95, pre: "~$", suf: "K", label: "gross bookings in 2 months from a US product launch", prov: "result", note: "h2h", seg: "Cogent Infotech" },
    { v: 4.6, dec: 1, pre: "", suf: "×", label: "monthly sign-ups (65 → 300) by fixing the funnel", prov: "result", note: "h2h", seg: "Cogent Infotech" },
    { v: 7.3, dec: 1, pre: "₹", suf: " L", label: "combined, from 2 revenue-generating ventures co-launched at Masters' Union", prov: "result", note: "foundit", seg: "Masters' Union" }
  ];

  /* ticker: results only */
  const ticker = [
    ["RECOVERED", "₹15 Cr", "excess charges"],
    ["IDENTIFIED", "₹8 Cr/yr", "projected savings"],
    ["H2H", "~$95K", "gross bookings · 2 mo"],
    ["SIGN-UPS", "4.6×", "65 → 300 / month"],
    ["PAYMENT SUCCESS", "78 → 82%", "travel"],
    ["MIGRATED", "95%+", "card traffic · ~5 mo"],
    ["ONBOARDING TAT", "−53%", "cards"],
    ["SETUPS", "360", "merchants · one run"],
    ["FOUND IT", "₹6.94 L", "sales · 3 mo"],
    ["WOW! WORLD", "3rd", "of 60+ teams"],
    ["MID AUTOMATION", "99%", "at 100% precision · synthetic"],
    ["RECONOS", "LIVE", "15+ checks"]
  ];

  /* career chart: monthly points Jun 2023 → Dec 2026; y is an illustrative scope index */
  const eras = [
    { from: "2023-06", to: "2024-06", org: "PhonePe", role: "Operations Analyst – Payments",
      lines: ["Onboarding TAT −53% (Cards), −40% (NetBanking)", "360 merchant setups in one run", "5 bank & PSP integrations"], note: "pp-golive" },
    { from: "2024-07", to: "2025-06", org: "PhonePe", role: "Senior Operations Analyst – Product & Payments",
      lines: ["₹15 Cr excess charges recovered", "95%+ card traffic to MCC-based MIDs in ~5 months", "Travel payment success 78% → 82%"], note: "pp-recon" },
    { from: "2025-08", to: "2026-06", org: "Cogent Infotech", role: "Assistant Project Manager – Product Development",
      lines: ["~$95K gross bookings in 2 months", "Sign-ups 4.6× (65 → 300)", "60+ user interviews behind the pricing pivot"], note: "h2h" },
    { from: "2026-07", to: "2026-12", label: "2026 – today", org: "Masters' Union", role: "PGP-TBM · ventures and builds",
      lines: ["Found It: ₹6.94 L sales in 3 months", "MID automation prototype · ReconOS live", "Pitched Perfora and WOW! Momo CEOs"], note: "foundit" }
  ];
  const milestones = [
    { d: "2023-06", t: "Joins PhonePe", s: "Operations Analyst" },
    { d: "2024-07", t: "Promoted", s: "Senior Operations Analyst" },
    { d: "2025-08", t: "Joins Cogent", s: "H2H, discovery to launch" },
    { d: "2026-07", t: "Found It", s: "₹6.94 L in 3 months", zoom: "mu" },
    { d: "2026-10", t: "ReconOS live", s: "Live MVP" }
  ];

  /* operations: programme register */
  const programmes = [
    { name: "Card traffic → dedicated MCC-based MIDs", org: "PhonePe", when: "2024–25", scope: "Card traffic · merchant-level routing", dur: "~5 months", out: "95%+", outl: "of card traffic migrated", note: "pp-migration" },
    { name: "MDR reconciliation & recovery", org: "PhonePe", when: "2024–25", scope: "2 years of MDR data · rate & MCC gaps", dur: "2 yrs of data", out: "₹15 Cr", outl: "excess charges recovered", note: "pp-recon" },
    { name: "Merchant onboarding workflow", org: "PhonePe", when: "2023–24", scope: "10-stage Salesforce workflow · SLA tracking · UAT", dur: "10 stages", out: "−53%", outl: "onboarding TAT, Cards (−40% NetBanking)", note: "pp-golive" },
    { name: "Bulk merchant setup", org: "PhonePe", when: "2023–24", scope: "Bulk configuration needs · routing validation", dur: "One run", out: "360", outl: "merchant setups in one run", note: "pp-golive" },
    { name: "Bank & PSP integrations", org: "PhonePe", when: "2023–24", scope: "Settlement files · refund TATs · response codes", dur: "5 partners", out: "5", outl: "integrations, requirements → UAT → launch", note: "pp-launches" },
    { name: "H2H MVP and launch", org: "Cogent", when: "2025–26", scope: "2 personas · 20 US states · 4 teams aligned", dur: "MVP → launch", out: "~$95K", outl: "gross bookings in 2 months", note: "h2h" },
    { name: "MID procurement workflow", org: "Masters' Union", when: "2026", scope: "6 acquirers · intake → bank file → reply → status", dur: "Live prototype", live: true, out: "99%", outl: "automation at 100% precision (synthetic)", note: "mid" }
  ];
  const playbook = [
    ["Map the stages", "Write the workflow down before fixing it. Ten stages on one page showed where onboarding days went."],
    ["Put a clock on each", "SLAs per stage and per party, so a delay has an owner rather than an opinion."],
    ["Prove it in UAT", "Requirements validated with the people who'll live with them, before go-live, not after."],
    ["Close it with a number", "Every programme ends on a measured outcome: TAT, migrated share, money recovered."]
  ];

  /* outlook */
  const risks = [
    ["Concentration risk", "Most of my full-time experience is in payments.", "Since August 2025 the work has spanned a US consumer product, FMCG category work, a D2C venture and e-commerce logistics."],
    ["Key-person risk", "Navya Inc. has one employee.", "Writes things down: PRDs, SOPs and SLAs, so the work outlives the meeting."],
    ["Early-stage ventures", "ReconOS has no paying customers yet.", "The product page says so. Figures here are labelled Result, Built, Modelled, Target or Sourced."],
    ["Behavioural risk", "Will ask where a number came from.", "Usually brings the spreadsheet that answers it."]
  ];

  const plans = {
    intro: mail("Intro call with Navya", "Hi Navya,\n\nI read your annual report and would like to set up a 20-minute intro call.\n\n"),
    role: mail("A role for Navya", "Hi Navya,\n\nWe have a role we'd like to talk to you about.\n\nRole: \nTeam: \n")
  };

  window.INC = { sections, highlights, ticker, eras, milestones, programmes, playbook, risks, plans, mail };
})();
