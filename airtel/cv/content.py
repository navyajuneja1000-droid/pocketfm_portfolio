"""CV content for the Airtel Digital Product Manager – AI/ML application. Edit text here."""
MID_URL = "https://workflowmidprocurement.vercel.app/"
RECON_URL = "https://www.reconos.in/"

def render(section, Body, S, E, R):
    # ---------- Professional Summary ----------
    b = Body(*section("Professional Summary", S))
    b.line("**Product professional** with **~3 years** of experience across **consumer products**, **fintech** and **0→1 product development**. "
           "Skilled in **customer discovery**, **SQL-led analytics**, **experimentation** and **product prioritisation**. Builds **AI-assisted solutions** "
           "with a focus on **automation accuracy**, **customer experience** and **measurable business impact**.", italic=True)

    # ---------- Education (unchanged) ----------
    b = Body(*section("Education", S))
    b.head([("MASTERS' UNION", "b"), ("PGP in Technology & Business Management (PGP TBM)", "bi")], "2026 – 2027")
    b.bullet("Co-launched **2 revenue-generating ventures** (₹7.3L combined) and a **live AI product**", "Gurgaon")
    b.head([("CHRIST UNIVERSITY", "b"), ("BBA (Hons), Finance | GPA 9.07/10", "bi")], "2020 – 2023", before=E)
    b.bullet("**Head**, Live Illusion Productions (Theatre Club) | **Member**, Student Council, Cultural Society and HR Club", "Bengaluru")
    b.head([("SAINT KABIR PUBLIC SCHOOL", "b"), ("CBSE Class XII (Commerce) | 94.8%", "bi")], "2020", before=E)
    b.bullet("Ranked in **top 5% of batch** | **Outclass Team President**", "Chandigarh")
    b.head([("THE GURUKUL SCHOOL", "b"), ("CBSE Class X | 93.4%", "bi")], "2018", before=E)
    b.bullet("**Senior School Prefect**", "Panchkula")

    # ---------- Experience ----------
    b = Body(*section("Experience", S))
    b.line("**COGENT INFOTECH**")
    p = b.line("**Assistant Project Manager – Product Development (Full-time)**", "Aug '25 – Jun '26", italic=True)
    b.line("Owned **H2H**, a **US career-prep product**, from **customer discovery** and **product strategy** to **launch**", "Remote", True, italic=True)
    b.sub("Product Discovery & Strategy")
    b.bullet("Drove **H2H**'s **ISA-to-upfront pricing pivot** via **60+ user interviews**, **15+ competitor reviews** and **payback analysis**")
    b.bullet("Defined **launch success metrics** and prioritised **20 US states** using **persona**, **job-market** and **audience-reach scores**")
    b.bullet("Built a **0–100 LinkedIn scoring rubric** standardising **audits** on **search fit**, **market demand** and **executive appeal**")
    b.sub("Product Growth & Execution")
    b.bullet("Grew **monthly sign-ups 4.6× (65→300)** organically; optimised the **sign-up flow** to cut **drop-off from 72% to 45%**")
    b.bullet("Hit **~8% paid conversion (120 of 1,580)** by shipping a **free resume audit** and **purchase flow** with **Engineering**")
    b.bullet("Generated **~$95K gross bookings** in **2 months**, owning **H2H**'s **launch roadmap**, **pricing** and **packages**")
    b.bullet("Achieved **90% on-time delivery** across **130+ orders** by defining **SLAs**, **SOPs** and **hand-offs** across **3 teams**")

    b.line("**PHONEPE**", before=R)
    b.line("**Senior Operations Analyst – Product & Payments (Full-time)**", "Jul '24 – Jun '25", italic=True)
    b.line("Drove **data-led product optimisation**, **customer experience improvements** and **scalable payment initiatives**", "Bengaluru", True, italic=True)
    b.sub("Product Analytics & Experimentation")
    b.bullet("Improved **travel payment success** from **78% to 82%** through **SQL-led RCA** and **offer-mapping fixes**")
    b.bullet("**A/B tested payment routes** on **split traffic**, validating **performance uplift** and **processing-cost trade-offs**")
    b.bullet("Contributed to **13–15% annual travel TPV growth** via **higher payment success**, **faster go-lives** and **routing optimisation**")
    b.sub("Business Impact & Scalable Execution")
    b.bullet("Recovered **₹15 Cr** in **excess processing charges** through **historical MDR reconciliation** and **acquirer negotiations**")
    b.bullet("Identified **₹8 Cr** in **projected annual savings** through **acquirer MDR analysis** and **merchant-level routing optimisation**")
    b.bullet("Migrated **95%+ of card traffic** to **dedicated MIDs** in **~5 months**, coordinating **acquirers** and **internal teams**")

    b.line("**Operations Analyst – Payments (Full-time)**", "Jun '23 – Jun '24", before=R, italic=True)
    b.sub("Product Requirements & Workflow Automation", "Bengaluru")
    b.bullet("Replaced **25–30 min setups** with **360-merchant batches** by taking **bulk configuration** from **prototype to rollout**")
    b.bullet("Defined **Salesforce product requirements**, led **UAT** and secured **cross-team sign-off** for **SLA breach tracking**")
    b.bullet("Cut **MID onboarding TAT** from **12 to 5–6 days** (Cards) and **15–16 to 8 days** (NetBanking) via **Salesforce**")
    b.sub("Data Analytics & Partner Integrations")
    b.bullet("Analysed **payment performance** using **SQL** across **acquirers**, **issuers**, **card networks**, **instruments** and **decline codes**")
    b.bullet("Delivered **5 bank and PSP integrations**, owning **partner requirements**, **UAT** and **go-live coordination**")

    # ---------- Projects ----------
    b = Body(*section("Projects", S))
    b.head([("MID Procurement Automation", "b"), ("Founder & Product Lead", "bi"),
            ("Intelligent Workflow Automation (Live Prototype)", "bi")], "Sep '26 – Present", url=MID_URL)
    b.bullet("Built an **AI-assisted 6-acquirer workflow prototype** for **intake validation**, **bank files**, **reply parsing** and **SLA tracking**")
    b.bullet("Achieved **99% automation** at **100% precision** in **synthetic testing** on **1,250 records** from **626 bank emails**")
    b.bullet("Designed **confidence-based exception handling**, routing **ambiguous cases** for **manual review** to prevent **incorrect updates**")
    b.head([("ReconOS", "b"), ("Founder & Product Lead", "bi"),
            ("E-commerce Revenue Assurance Platform (Live MVP)", "bi")], "Oct '26 – Present", before=E, url=RECON_URL)
    b.bullet("Built a **live platform** automating **15+ leakage checks** across **6 payment gateways** and **9 couriers** using **AI-assisted development**")
    b.bullet("Owned **MVP roadmap** and **scope trade-offs**, defining **audit activation** and **claimable value** as **product success metrics**")
    b.head([("FOUND IT", "b"), ("Co-founder", "bi"), ("D2C E-commerce Venture", "bi")], "Jul '26 – Sep '26", before=E)
    b.bullet("Co-built a **₹6.94L e-commerce venture**, driving **~₹4L in B2B sales** through **customer acquisition** and **order execution**", "Gurgaon")
    b.head([("UPI Adoption in India", "b"), ("Dissertation (Sole Researcher)", "bi")], "Mar '23", before=E)
    b.bullet("Identified **trust** and **usability** as **UPI adoption drivers** by analysing **211 users** across **7 constructs** in **SPSS**")

    # ---------- Leadership ----------
    b = Body(*section("Leadership", S))
    b.bullet("Mentored and trained **analysts** at **PhonePe** on **payment workflows**, **routing** and **bank-partner onboarding**", "2024 – 2025")
    b.bullet("Led **30+ members** as **Operations Head**, Pravah (HR Club) and **Mime Head**, Live Illusion Productions", "2022 – 2023")
    b.bullet("Designed a **curriculum** for **underprivileged students** as **Curriculum Design Lead**, **Aahwahan Foundation**", "2021")

    # ---------- Achievements ----------
    b = Body(*section("Achievements", S))
    b.bullet("Pitched **Perfora's CEO** a **2x revenue growth strategy** to **₹6 Cr/month** through **checkout**, **RTO** and **retention** levers", "2026")
    b.bullet("Placed **3rd of 60+ teams** pitching **WOW! Momo's FMCG category**, owning **pricing**, **unit economics** and **SOM**", "2026")
    b.bullet("Won **Masters' Union Startup Weekend** challenge, pitching a **D2C pet-care venture** against **20+ competing teams**", "2026")

    # ---------- Certifications ----------
    b = Body(*section("Certifications", S))
    b.bullet("**Financial Modelling & Valuation** | **Udemy** | **Three-statement modelling**, **DCF valuation**, and **unit economics**", "2023")
    b.bullet("**Project Management** | **Google** | Project scoping, **stakeholder alignment**, **risk planning**, and **Agile delivery**", "2023")

    # ---------- Skills ----------
    b = Body(*section("Skills", S))
    b.line("**Product:** Product Discovery | Customer Research | Roadmapping | MVP Prioritisation | PRDs | Product Metrics")
    b.line("**Analytics & Experimentation:** SQL | Advanced Excel | A/B Testing | Funnel Analysis | Root Cause Analysis")
    b.line("**AI & Execution:** AI-Assisted Prototyping | Workflow Automation | Solution Evaluation | UAT | Jira | Figma")
