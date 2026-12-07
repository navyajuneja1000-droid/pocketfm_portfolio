# Navya Juneja × Airtel Digital · Product Manager – AI/ML

A portfolio site in an app-like style: red and white, card-first, with a mobile tab bar. It also holds the tailored CV.

- **Home**: an account card, a "plan" card, usage meters (every figure labelled), featured work, how I work, and what I have and haven't done with AI.
- **Work** (`#/work`, `#/case/<id>`): problem → what I did → where it landed → metrics → how it was judged → a hypothesis for Airtel.
- **AI Lab** (`#/lab`): an interactive confidence-bar demo of human-in-the-loop automation on invented data, an evaluation scorecard, and "rules, ML or an LLM?".
- **JD fit** (`#/fit`): signal bars for each JD competency, linked to evidence; two sourced Airtel facts; three hypotheses.
- **Experience**, **Contact** (opens a `mailto:` draft; nothing is sent by the site).

Static site with vanilla JS and no build step. Serve this folder (`python3 -m http.server`). Content is in `assets/data.js`.

Resume served by the site: `Navya_Juneja_Airtel_PM.pdf` (final version supplied by Navya). The generated draft and its source are in `cv/`. To rebuild the draft, edit `cv/content.py`, then run:

    cd cv && python3 build_cv.py && soffice --headless --convert-to pdf Navya_Juneja_CV_Airtel_PM_AIML.docx && python3 validate.py Navya_Juneja_CV_Airtel_PM_AIML.pdf

Independent job-application portfolio. Not affiliated with or endorsed by Bharti Airtel or Airtel Digital. No Airtel logos or artwork are used; the "nj" mark is original.
