/*
  The Operator's Club: content source of truth.
  Edit text, numbers, links and contact details here. Nothing else needs to change.

  Status labels used across the site:
    realised   – an outcome that happened (measured)
    projected  – a forecast or business case, not realised
    actual     – real money from the Found It pilot
    target     – a planning assumption for a proposed venture
    assignment – analysis done for an interview assignment, not a client project
    synthetic  – a result from tests on synthetic data
    built      – something that exists and can be used
*/

export const profile = {
  name: 'Navya Juneja',
  initials: 'NJ',
  club: "The Operator's Club",
  headline: 'Good business. Better decisions.',
  positioning: 'Strategy, growth and execution.',
  intro:
    "Finance graduate, two years in payments operations at PhonePe, now an MBA student at Masters' Union. I turn messy business problems into measurable outcomes.",
  roles: ["Founder's Office", 'Growth', 'Category Management', 'Program Management'],

  // Set any field to null to hide it everywhere.
  contact: {
    email: 'navyajuneja1000@gmail.com',
    phone: '+91 85568 17288',
    phoneHref: 'tel:+918556817288',
    linkedin: 'https://www.linkedin.com/in/junejanavya/',
    linkedinLabel: 'linkedin.com/in/junejanavya',
  },
  portrait: '/portrait.jpg', // null hides the photo
  resume: null, // e.g. '/Navya_Juneja_CV.pdf' once the updated CV is in /public
};

export const statusLabel = {
  realised: 'Realised',
  projected: 'Projected',
  actual: 'Actual · pilot',
  target: 'Target · plan',
  assignment: 'Assignment',
  synthetic: 'Synthetic test',
  built: 'Built · live',
};

// The five rooms, placed around the rotunda (angle in degrees, left to right).
export const rooms = [
  { id: 'impact', label: 'Impact', name: 'The Boardroom', no: 'I', angle: -30, hint: 'Outcomes, realised and projected' },
  { id: 'ventures', label: 'Ventures', name: 'The Lounge', no: 'II', angle: -15, hint: 'Found It and Chokho Jaipur' },
  { id: 'cases', label: 'Case studies', name: 'The Archive', no: 'III', angle: 0, hint: 'Nine files, filter by role' },
  { id: 'products', label: 'Products', name: 'The Workshop', no: 'IV', angle: 15, hint: 'ReconOS and MID automation' },
  { id: 'about', label: 'About', name: 'The Study', no: 'V', angle: 30, hint: 'Letter, timeline, contact' },
];

export const navOrder = ['impact', 'cases', 'ventures', 'products', 'about'];

// The Boardroom ledger. Each entry opens its case.
export const ledger = [
  {
    id: 'recovered', value: '₹15 Cr', status: 'realised', caseId: 'leakage', viz: 'money',
    label: 'Recovered from historical charge discrepancies', org: 'PhonePe',
  },
  {
    id: 'savings', value: '₹8 Cr', status: 'projected', caseId: 'migration', viz: 'money',
    label: 'Annual savings projected from dedicated terminal migration', org: 'PhonePe',
  },
  {
    id: 'migrated', value: '95%+', status: 'realised', caseId: 'migration', viz: 'migrated',
    label: 'Traffic moved to dedicated merchant IDs in about five months', org: 'PhonePe',
  },
  {
    id: 'sr', value: '+4 pp', status: 'realised', caseId: 'travel', viz: 'sr',
    label: 'Payment success rate on a travel use case, 78% → 82%', org: 'PhonePe',
  },
  {
    id: 'tat', value: '12 → 5–6 days', status: 'realised', caseId: 'onboarding', viz: 'tat',
    label: 'Cards onboarding turnaround; netbanking 15–16 → 8 days', org: 'PhonePe',
  },
  {
    id: 'foundit', value: '₹6.94 L', status: 'actual', caseId: 'foundit', viz: 'foundit',
    label: 'Revenue in a three-month retail pilot, about ₹4 L of it B2B', org: 'Found It',
  },
];

export const roleFilters = [
  { id: 'all', label: 'All' },
  { id: 'fo', label: "Founder's Office" },
  { id: 'growth', label: 'Growth' },
  { id: 'category', label: 'Category Management' },
  { id: 'program', label: 'Program Management' },
];

export const cases = [
  {
    id: 'leakage', no: '01', kind: 'Case', org: 'PhonePe', context: 'Payment gateway operations',
    title: 'Finding ₹15 crore in historical charge discrepancies',
    roles: ['fo', 'growth', 'program'],
    metric: { value: '₹15 Cr', label: 'recovered in the historical exercise', status: 'realised' },
    myRole: 'Analysis, evidence and follow-through with banks, acquirers and internal teams',
    decision: 'Treat every historical charge as a claim to check against the rate that should have applied.',
    problem:
      'Charges from acquiring and netbanking partners sometimes drifted from the negotiated rates and merchant category mappings that should have applied. The causes were rate-card errors, wrong MCC or category charges, and rate changes applied late.',
    reasoning: [
      'Compared actual charges with the applicable negotiated rate for each partner and category.',
      'Separated recoverable discrepancies from noise, so every claim had evidence behind it.',
      'Grouped findings by cause (rate card, MCC mapping, delayed change) to see which control was failing.',
    ],
    action: [
      'Worked with banks, acquirers and internal stakeholders to raise the discrepancies and follow through on recovery.',
      'Kept the exercise auditable with data and spreadsheet analysis and operational controls.',
    ],
    outcome:
      '₹15 crore recovered in the historical exercise. It was a team outcome; my part was the analysis, the evidence and the follow-through.',
    lessons: 'Commercial controls need accurate mappings, auditable rate changes and systematic checks. Without them, money leaks quietly.',
  },
  {
    id: 'migration', no: '02', kind: 'Case', org: 'PhonePe', context: 'Payment gateway operations',
    title: 'Moving 95%+ of traffic to dedicated terminals',
    roles: ['fo', 'growth', 'program'],
    metric: { value: '95%+', label: 'traffic migrated in about five months', status: 'realised' },
    metric2: { value: '₹8 Cr', label: 'annual savings, projected', status: 'projected' },
    myRole: 'Coordinating procurement, configuration, validation and phased migration',
    decision: 'Migrate in small, checked batches so one bad configuration never touches all traffic.',
    problem:
      'Shared payment-terminal routing left a cost-optimisation opportunity on the table. Dedicated merchant IDs (MIDs) offered better acquiring costs, but only if hundreds of merchants could be moved without breaking payments.',
    reasoning: [
      'Phased the rollout so problems surfaced in small batches.',
      'Kept maker-checker safeguards on every configuration change.',
      'Used migrated share as the operating metric, with projected savings as the business case.',
    ],
    action: [
      'Coordinated MID procurement, configuration and validation with banks and internal teams.',
      'Moved merchants in batches of around 360, supported by batch automation.',
    ],
    outcome:
      '95%+ of traffic migrated in about five months. Annual savings of about ₹8 crore are projected, not realised.',
    lessons: 'A phased rollout with safeguards matters as much as the number on the business case.',
  },
  {
    id: 'travel', no: '03', kind: 'Case', org: 'PhonePe', context: 'Payment success rate',
    title: 'Recovering four points of payment success on a travel use case',
    roles: ['growth', 'program'],
    metric: { value: '78% → 82%', label: 'success rate, +4 percentage points', status: 'realised' },
    myRole: 'Diagnosis, coordinating the fix and validating it',
    decision: 'Find where failures cluster before changing anything.',
    problem: 'Success rates on a travel use case had declined. Something in the setup, not demand, was failing payments.',
    reasoning: [
      'Cut success rates by routing split and error pattern to find where failures clustered.',
      'Traced the cluster to an offer-mapping mismatch: a configuration gap.',
    ],
    action: ['Coordinated the corrective configuration change.', 'Validated in the data that failures dropped after the fix.'],
    outcome: 'Success rate rose from 78% to 82%, an increase of 4 percentage points.',
    lessons: 'Diagnose the actual friction in the funnel, then verify the fix in the data before calling it done.',
  },
  {
    id: 'onboarding', no: '04', kind: 'Case', org: 'PhonePe', context: 'Merchant onboarding',
    title: 'Halving merchant onboarding turnaround',
    roles: ['fo', 'program', 'growth'],
    metric: { value: '12 → 5–6 days', label: 'cards onboarding turnaround', status: 'realised' },
    metric2: { value: '15–16 → 8 days', label: 'netbanking onboarding turnaround', status: 'realised' },
    myRole: 'SOP design, Salesforce transition and UAT, in a team of three',
    decision: 'Make every bottleneck visible and owned before automating anything.',
    problem:
      'Onboarding ran through many stages and cross-functional handoffs, and tracking was inconsistent. Nobody could say where a request was stuck.',
    reasoning: [
      'Mapped the workflow stage by stage to see where requests waited.',
      'Standardised what a request looks like at each stage, so tracking meant the same thing to every team.',
    ],
    action: [
      'Defined a 10-stage SOP.',
      'Moved the workflow to Salesforce and supported UAT.',
      'Standardised request tracking and coordination across about 1,000 requests.',
    ],
    outcome: 'Cards onboarding fell from 12 days to 5–6 days, and netbanking from 15–16 days to 8 days.',
    lessons: 'Improve visibility and ownership of bottlenecks before you automate the process.',
  },
  {
    id: 'intl', no: '05', kind: 'Case', org: 'PhonePe', context: 'International payments',
    title: 'Unblocking an international payments launch',
    roles: ['fo', 'program'],
    metric: { value: 'Go-live', label: 'supported through UAT to launch', status: 'realised' },
    myRole: 'Finding the gap, writing requirements, coordinating UAT',
    decision: 'Name the blocker precisely and turn it into a requirement others can build against.',
    problem:
      'Domestic and international transactions relied on a shared acquiring rail. That created settlement and rate-card conflicts that blocked the launch.',
    reasoning: ['Identified the configuration gap behind the conflicts.', 'Framed the fix as one requirement: segregate the two kinds of transaction.'],
    action: ['Defined the requirements for segregating transactions.', 'Coordinated stakeholders and supported UAT through go-live.'],
    outcome: 'The launch went ahead after the segregation requirement was delivered and tested.',
    lessons: 'Under ambiguity, the most useful thing is often a precise problem statement.',
  },
  {
    id: 'goat', no: '06', kind: 'Assignment', org: 'GOAT Labs', context: 'Interview assignment · quick commerce',
    title: 'Which need-state should a premium haircare brand enter quick commerce with?',
    roles: ['category', 'growth', 'fo'],
    metric: { value: 'Damage repair', label: 'recommended entry need-state', status: 'assignment' },
    note: 'An analytical interview assignment. Not a client project or a launched business. Figures are assignment data, not current market facts.',
    myRole: 'Sole author: Excel model, presentation and a live concept prototype',
    decision: 'Choose on momentum and room to compete, not on the biggest headline number.',
    problem: 'How should GOAT Labs, a premium haircare brand, enter quick commerce, and with which need-state first?',
    reasoning: [
      'Analysed six months of MRP-based listing sales by need-state, platform, price, pack size, competition and search demand.',
      'Cleaned anomalies, classified listing names with a refined dictionary, and separated missing values from genuine zero sales.',
      'Used same-listing growth instead of headline growth, which new listings inflate.',
      'Read sponsored-listing share as a signal of how expensive visibility would be.',
    ],
    action: [
      'Recommended damage repair, with a phased rollout and a pack and pricing strategy.',
      'Used comparable-listing benchmarks instead of a sales forecast.',
    ],
    outcome:
      'Damage repair: +22% QoQ, +16% same-listing growth, 59–64% YoY search growth and the lowest sponsored share (~30.5%). Hairfall and anti-dandruff were larger but crowded with sponsored listings and flat underneath. Anti-frizz grew fast but was concentrated among leaders and fit GOAT’s formulation less well. Volume and thickening growth came mostly from a small base and new listings.',
    lessons: 'Headline growth misleads when new listings make up the base. Compare like with like before choosing where to compete.',
    more: [
      'Benchmarks (not forecasts): comparable premium repair shampoos, 221–300 ml, priced ₹150–350 per 100 ml. Quarterly units estimated from MRP-based sales ÷ MRP, converted to monthly and multiplied by the proposed ₹509 price.',
      'Across three apps, low / mid / high benchmarks of about 15 / 66 / 170 bottles a month, or about ₹7.4k / ₹33.6k / ₹86.3k gross sales.',
    ],
    viz: 'needstates',
    links: [{ label: 'Open the assignment prototype', href: 'https://gobblecube-product.vercel.app' }],
  },
  {
    id: 'foundit', no: '07', kind: 'Venture', org: 'Found It', context: 'Three-person retail pilot · 3 months', room: 'ventures',
    title: 'Found It: a three-month pilot that sold ₹6.94 lakh',
    roles: ['fo', 'growth', 'category'],
    metric: { value: '₹6.94 L', label: 'actual revenue in three months', status: 'actual' },
    metric2: { value: '0.1%', label: 'final EBT margin', status: 'actual' },
    myRole: 'Led B2B end to end: outreach, sourcing, order coordination and corporate gifting',
    decision: 'Test three channels at once to find where demand was real.',
    problem: 'Would people pay for curated everyday products sold through WhatsApp, pop-up stalls and corporate gifting, and could three people run it profitably?',
    reasoning: [
      'Ran WhatsApp, offline stalls in Gurugram and corporate gifting side by side.',
      'Kept inventory light with dropshipping across copper bottles, apparel and tote bags, and accessories.',
    ],
    action: ['Led B2B end to end, from outreach to corporate gifting fulfilment.', 'Ran logistics through Shiprocket.'],
    outcome:
      '₹6.94 lakh actual revenue, about ₹4 lakh of it B2B. Final EBT margin was 0.1%: demand and willingness to pay were validated; profitable scale was not.',
    lessons:
      'The thin margin pointed at basket size, acquisition and fulfilment cost. COD settlement visibility and courier weight overcharges were real leaks, and they later shaped ReconOS.',
  },
  {
    id: 'reconos', no: '08', kind: 'Product', org: 'ReconOS', context: 'Live product · independent build', room: 'products',
    title: 'ReconOS: revenue assurance for D2C operators',
    roles: ['fo', 'growth', 'program'],
    metric: { value: '15+', label: 'leakage checks in a live concept', status: 'built' },
    myRole: 'Built independently, from problem to live product',
    decision: 'Start from leaks seen first-hand, and process files in the browser.',
    problem:
      'D2C operators lose money where nobody checks: courier weight disputes and deadlines, wrong weight slabs, duplicate COD, RTO fees, gateway MDR, and settlement and refund timelines.',
    reasoning: ['Started from the leaks Found It ran into.', 'Designed uploads to be processed in the browser.', 'Followed the money from detection to review to claim.'],
    action: ['Built a live concept with more than 15 leakage checks.'],
    outcome: 'Live at reconos.in, with early informal feedback from founder-users. No customers, revenue or savings are claimed.',
    lessons: 'Leak detection only matters if it ends in a claim someone can send.',
    more: ['Not built yet: claim outcome tracking, support for unknown file formats, more dispute workflows, a Shopify connection.'],
    links: [{ label: 'Open ReconOS', href: 'https://reconos.in' }],
  },
  {
    id: 'mid', no: '09', kind: 'Product', org: 'MID automation', context: 'Working prototype · independent build', room: 'products',
    title: 'MID procurement automation: a working prototype',
    roles: ['program', 'fo'],
    metric: { value: '~99%', label: 'auto-processed in synthetic tests, ~1% to review', status: 'synthetic' },
    myRole: 'Built independently, modelled on the workflow behind the terminal migration',
    decision: 'Never update a record unless legal name and MCC both match.',
    problem: 'The request-to-approval-to-configuration flow for merchant IDs ran on manual intake, email threads and hand-made bank files.',
    reasoning: ['Guarded against wrong updates with legal name and MCC matching.', 'Logged every event, so turnaround can be measured rather than guessed.'],
    action: ['Built intake validation, an event log for turnaround times, bank-file generation from config, and a reply parser.'],
    outcome:
      'In logic tests on synthetic data, about 99% of requests were processed automatically and about 1% routed to review. Not validated on real data; bank templates are placeholders.',
    lessons: 'Build the guardrails first; automation is only as good as what it refuses to do.',
    more: ['Next steps (not built): real rules, redacted inbox data, a shadow run, mailbox and CRM integration, secure credentials, an operator interface.'],
    links: [{ label: 'Open the prototype', href: 'https://workflowmidprocurement.vercel.app' }],
  },
];

// GOAT Labs assignment data (six-month MRP-based sales, ₹ lakh).
export const needStates = [
  { k: 'Hairfall', sales: 374, qoq: 0, same: -1, search: '4–10%', searchMid: 7, sponsored: 66.5 },
  { k: 'Anti-dandruff', sales: 351, qoq: 12, same: 9, search: '0–3%', searchMid: 1.5, sponsored: 60 },
  { k: 'Damage repair', sales: 296, qoq: 22, same: 16, search: '59–64%', searchMid: 61.5, sponsored: 30.5, pick: true },
  { k: 'Anti-frizz', sales: 191, qoq: 41, same: 37, search: '0–6%', searchMid: 3, sponsored: 48 },
];

export const venture = {
  foundit: {
    revenue: 6.94, b2b: 4, ebt: 0.1,
    channels: [
      { k: 'WhatsApp', d: 'Direct orders from personal and community networks' },
      { k: 'Offline stalls', d: 'Pop-up stalls in Gurugram' },
      { k: 'Corporate gifting', d: 'B2B orders, which I led end to end' },
    ],
    categories: ['Copper bottles', 'Apparel and tote bags', 'Accessories'],
    problems: ['COD settlement visibility', 'Courier weight overcharges'],
  },
  chokho: {
    name: 'Chokho Jaipur',
    what: 'A proposed D2C lifestyle and gifting brand. Not launched; every figure here is a planning assumption.',
    basket: 1300, cac: 300, target: 170, start: -70,
  },
};

export const recon = {
  checks: [
    'Courier weight disputes', 'Dispute deadlines', 'Wrong weight slabs', 'Duplicate COD', 'RTO fees',
    'Gateway MDR', 'Settlement timelines', 'Refund timelines',
  ],
};

export const midFlow = [
  { k: 'Intake', d: 'Validates each request before it enters the queue' },
  { k: 'Event log', d: 'Timestamps every step for turnaround time' },
  { k: 'Bank file', d: 'Generated from config, not typed by hand' },
  { k: 'Reply parser', d: 'Reads bank replies, matches legal name + MCC' },
  { k: 'Update', d: 'Applied only when the match passes' },
];

export const timeline = [
  { when: "Jun 2026 –", org: "Masters' Union", what: 'PGP in Technology & Business Management, Cohort 27', now: true },
  { when: '2025 – 2026', org: 'Cogent Infotech', what: 'Assistant Project Manager, about 11–12 months' },
  { when: '2023 – 2025', org: 'PhonePe', what: 'Operations Analyst → Senior Operations Analyst, payment gateway operations' },
  { when: '2020 – 2023', org: 'Christ University, Bengaluru', what: 'BBA (Hons), Finance · CGPA 9.07/10' },
];

export const skills = [
  'Unit economics', 'Market research', 'Business analytics', 'Excel', 'SQL / Hive', 'Dashboards',
  'GTM', 'Workflow design', 'UAT', 'Stakeholder coordination', 'Salesforce workflows', 'Finance',
];

export const letter = [
  'Dear reader,',
  'I spent two years in payments operations at PhonePe, where a wrong rate card or a stuck handoff costs real money. The job taught me to find the number that matters, prove it with data, and then do the slow follow-through with banks and internal teams until it moves.',
  'Since then I have run a small retail pilot that sold ₹6.94 lakh in three months, at a 0.1% margin that taught me more than the revenue did. I have also built two working tools from problems I saw up close.',
  "I'm now at Masters' Union, looking for a Founder's Office, growth, category or programme role where the problems are messy and commercial.",
];
