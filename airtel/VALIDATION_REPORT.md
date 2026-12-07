# Airtel Digital · Product Manager – AI/ML · CV validation report

**Files:** `Navya_Juneja_CV_Airtel_PM_AIML.docx` (editable), `Navya_Juneja_CV_Airtel_PM_AIML.pdf` (final). The source is `cv/content.py` + `cv/build_cv.py`; `cv/validate.py` checks the PDF's layout.

**Master used:** the latest CV, in the fintech portfolio and updated 7 Dec 2026. It has the same layout, Calibri 9 pt, US Letter, 0.5" side margins and yellow section labels. No file was attached in this session, so this was the most recent version available.

## Checks (run on the final PDF)

| Check | Result |
|---|---|
| Exactly one page | Pass |
| Every bullet on a single line (line-by-line text-position check) | Pass, 0 wrapped bullets |
| Professional summary ≤ 3 lines | Pass, 3 lines |
| Skills = 3 lines | Pass |
| Dates and locations right-aligned on the same tab stop; no overlaps | Pass, 0 geometry issues |
| Bullet-to-text spacing, indentation and section gaps match the master | Pass (checked visually against the master) |
| Cogent bullets = 7, PhonePe bullets = 11 | Pass |
| Four projects, in order: MID → ReconOS → Found It → UPI | Pass |
| Leadership 3, Achievements 3, Certifications 2, Education unchanged | Pass |
| Clickable links: email, LinkedIn, personal portfolio, MID, ReconOS | Pass (5 link annotations) |
| Text can be selected and extracted (pdftotext) | Pass |
| None of these terms appear: Python, ML model, LLM, MLOps, RAG, fine-tuning, predictive, prompt engineering, data science, AI-powered, anomaly | Pass |

## Changes to flag (please confirm)

1. **MID header was shortened** because it did not fit on one line next to the date. The original *"Intelligent Workflow Automation **Platform** (Live Prototype)"* is now *"Intelligent Workflow Automation (Live Prototype)"*. The meaning and keywords are unchanged.
2. **Header links now show without "https://"**. With the longer portfolio URL, the contact line wrapped to two lines. The display text is now `www.linkedin.com/in/junejanavya | personalportfolio-lilac-tau.vercel.app`, and both links still open the full URLs.
3. The **travel payment success** bullet uses "78% to 82%", as written in your brief. The master had "~78% to ~82%".
4. **Font:** the DOCX uses Calibri, so it lays out the same in Word. The PDF was rendered with Carlito, which has the same metrics as Calibri (Calibri isn't installed here), so the line breaks are the same. If you'd like Calibri embedded, open the DOCX in Word and export it as PDF.

## JD alignment: my own estimate, not an ATS score

This is a manual keyword and evidence check against the 26 competencies you listed. **It is not output from any ATS software**, and real ATS scores depend on the vendor and how it parses.

- **Explicitly present (22/26):** product management, customer research (interviews), competitive analysis, product discovery, roadmapping, MVP prioritisation, product requirements/PRDs, product KPIs/success metrics, SQL, data analysis, A/B testing/experimentation, funnel optimisation, customer experience, root cause analysis, AI-assisted development, workflow automation, solution evaluation, automation precision, human-in-the-loop (manual review/exception handling), cross-functional collaboration, Engineering collaboration, business impact.
- **Implied, not named (4/26):** customer empathy, customer-centric thinking, AI use-case identification, end-to-end execution. These are shown through evidence such as "from customer discovery … to launch" and "confidence-based exception handling".
- **Estimated alignment: ~85%** on core PM, analytics and execution. It is lower on the ML-technical depth that some AI/ML PM job descriptions screen for (model building, MLOps). That gap is deliberate, because those claims can't be backed up.
