# Navya Juneja · Lending Console

Job-application portfolio for **Product Manager – Lending at Loans24 by CARS24**, deployed at https://fintech-portfolio-navya.vercel.app (Vercel project `fintech-portfolio-navya`). It replaces the earlier payments-console version at the same URL. Built as an original loan-origination console: loan files, a car-loan lifecycle, three lending tools, and a "sanction letter" contact page. Light and dark themes.

Static site: `index.html` + `assets/app.css` + `assets/app.js` + `assets/data.js` (+ `assets/buildlinks.js`). Vanilla JS, hash routing, no build step. Serve the folder (`python3 -m http.server`).

## Routes

| Route | What it is |
| --- | --- |
| `#/` | Overview: headline, Loans24 fit strip (four role areas → proof), KPI tiles, lifecycle, loan files |
| `#/fit` | Navya × Loans24: sourced facts from loans24.co.in, where my work maps, four hypotheses (one per area), first 90 days |
| `#/cases`, `#/case/<id>` | Every case with a loan-status provenance; each case says why it matters in lending |
| `#/lifecycle` | Seven car-loan stages (intent → collections), my closest work, RBI-sourced glossary |
| `#/phonepe` | The two years at PhonePe |
| `#/simulator` | Lender allocation: approval vs customer rate vs platform earn, with cascade |
| `#/simulator/funnel` | Application-to-disbursal funnel and where a +5 pp fix is worth most |
| `#/simulator/collections` | Collections queue: spread evenly vs worst first vs biggest lift first |
| `#/experience`, `#/hire` | Experience ledger, skills; contact and email-drafting form |

The Loans24 view is the default (no `?for=` needed). `?for=generic` shows a company-neutral lending version; add `&edit` for the private switcher.

## Provenance labels

Disbursed = Result · Sanctioned = Built · In-principle = Target · Under review = Modelled · Verified = Sourced.

PhonePe figures are as stated on the CV; no internal data. Loans24 facts come from loans24.co.in (read December 2026) and are linked. Glossary entries are checked against the RBI's Guidelines on Digital Lending (2022, since consolidated into the Digital Lending Directions 2025) and the 2020 co-lending circular. Tool numbers are illustrative and the lenders are invented.

Independent job-application portfolio. Not affiliated with or endorsed by Loans24, CARS24, PhonePe or the RBI. No company logos are used for Loans24 or CARS24.
