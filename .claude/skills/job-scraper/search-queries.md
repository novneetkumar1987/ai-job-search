# Search Queries for Novneet Kumar — ESG & Sustainability

> **Strategy as of Dec 2026:** Three parallel tracks per master playbook.
> Gulf is Track 1 (highest pay, relocate with family, USD 130-200K tax-free).
> India is Track 2 (₹75L-1.1Cr realistic, safety net + leverage).
> Global remote is Track 3 (India-based, $70-100K USD).
> Run Gulf + India in every scrape. Rotate Global Remote every other run.
> Ramadan (approx 8 Feb - 9 Mar 2027) will slow Gulf hiring — front-load Gulf applications in Jan.

## Installed portal CLIs (primary for `/scrape`)

| Portal | Status | Region | Invocation |
|--------|--------|--------|------------|
| `linkedin-search` | ✅ enabled | Global | `bun run .agents/skills/linkedin-search/cli/src/cli.ts search -q "<term>" -l "<location>" --jobage 14 --limit 20 --format json` |
| `freehire-search` | ✅ enabled | MENA / APAC | `bun run .agents/skills/freehire-search/cli/src/cli.ts search -q "<term>" --region mena,apac --jobage 14 --limit 20 --format json --no-description` |
| `mycareersfuture-search` | ✅ enabled | Singapore | `bun run .agents/skills/mycareersfuture-search/cli/src/cli.ts search -q "<term>" --jobage 14 --limit 20 --format json` |
| `gracklehq-search` | ❌ disabled | Games industry — not relevant | — |
| `into-design-systems-search` | ❌ disabled | Design jobs — not relevant | — |
| `remotegamejobs-search` | ❌ disabled | Game industry — not relevant | — |

**Coverage gap:** No portal CLIs for Naukri, iimjobs, GulfTalent, NaukriGulf. These boards use WebSearch fallback. Run `/add-portal` to build a Naukri CLI.
GulfTalent is Cloudflare hard-blocked (not buildable as a CLI). Naukri requires recaptcha (not buildable). Both use WebSearch fallback.

---

## Search Sites

### Gulf boards (Priority 0 — highest priority)
- **gulftlent.com** — Gulf's largest job board; strong ESG/sustainability listings
- **bayt.com** — Pan-Arab job board; Saudi/UAE/Qatar roles
- **naukrigulf.com** — India-to-Gulf placements; ESG, HSE, sustainability
- **linkedin.com/jobs** — Set location: Riyadh, Dubai, Abu Dhabi
- **gulftalent.com** — Gulf professional roles; strong finance/consulting section

### Gulf employer career pages (direct — do not wait for aggregators)
- **PIF portfolio:** pif.gov.sa/en/careers, careers.neom.com, redseaglobal.com/careers, roshn.sa/careers, qiddiya.com/careers, diriyah.sa/careers
- **Saudi energy/utilities:** acwapower.com/en/careers, maaden.com.sa/en/careers, se.com.sa/careers (Saudi Electricity), aramco.jobs
- **Saudi finance:** snb.com.sa/en/careers (SNB), alrajhibank.com.sa/careers, saudiexchange.sa
- **UAE energy/sovereign:** jobs.adnoc.ae, masdar.ae/careers, mubadala.ae/en/careers, adq.ae/careers, adia.ae/careers
- **UAE real estate/aviation:** aldar.com/en/careers, emaar.com/careers, dp-world.com/en/careers, group.emirates.com/careers
- **UAE/Gulf finance:** emiratesnbd.com/careers, fab.ae/careers (FAB), ittihad.ae/careers
- **Qatar:** careers.qatarenergy.com, qia.qa/careers, qatarairways.com/careers

### Gulf consulting firms (direct career pages)
- **Big 4 Gulf:** kpmg.com/xe/en/careers.html (KPMG ME), ey.com/mena (EY MENA), pwc.com/m1/en/careers.html (PwC ME), careers.deloitte.com (Deloitte ME)
- **Specialist:** erm.com/careers, wsp.com/en-gl/careers, arcadis.com/en/careers, jacobs.com/careers, dnvgl.com/careers
- **Gulf search firms with active ESG mandates:** foreground.io/jobs, cooperfitch.com (search), haysmiddleeast.com/jobs

### India-based boards (Priority 1 — India track)
- **naukri.com** — India's largest job board; update profile weekly; set CTC ₹75L+
- **iimjobs.com** — Senior management roles in India (JS-rendered; open manually)
- **linkedin.com/jobs** — Filter: Bengaluru, Remote India
- **foundit.in** (formerly Monster India)
- **instahyre.com** — Senior management; India + global remote

### Finance / PE / DFI boards (Priority 1b — high-value niche)
- **impactpool.org** — DFIs, multilaterals, development finance (IFC, ADB, BII, FMO)
- **devex.com** — Development sector; DFIs, NGOs, multilaterals
- **jobs.worldbank.org** — IFC/World Bank group careers
- **adb.org/careers** — Asian Development Bank
- **reliefweb.int/jobs** — UN agencies, multilaterals

### Global remote boards (Priority 2 — rotate)

**ESG / Climate / Impact-specific:**
- **inclimate.com/climate-jobs/remote** — Best live feed; daily refresh; filter Carbon & ESG Reporting
- **climatebase.org** — Climate & ESG roles globally; daily email alert
- **climatechangecareers.com** — ESG/climate roles, global employers
- **80000hours.org/job-board** — Impact-driven global roles; DFI/NGO/climate focus
- **devex.com** — Development sector; DFIs, NGOs, multilaterals

**General remote-first boards:**
- **himalayas.app** — ESG SaaS and sustainability startups; India-eligible common
- **wellfound.com** — Startup hiring; ESG SaaS, climate tech, impact startups
- **hiring.cafe** — ATS aggregator; catches ESG roles not on job boards

### ATS platforms (direct search — catches roles before job boards)
- **boards.greenhouse.io** — Used by ESG SaaS, climate tech startups
- **jobs.lever.co** — Used by mid-size ESG consultancies
- **jobs.ashbyhq.com** — ESG SaaS and climate tech startups
- **apply.workable.com** — Mid-size ESG consultancies
- **myworkdayjobs.com** — Big 4, global banks, corporates

### Consulting GCC / India delivery centres (Priority 3)
- **careers.kpmg.com/in** — KPMG Delivery Network (KDN)
- **jobs.ey.com** — EY GDS / Parthenon India (filter: India + GDS)
- **deloitte.com/in/en/careers.html** — Deloitte USI
- **pwc.in/careers** — PwC Acceleration Centers
- **accenture.com/in-en/careers** — Accenture sustainability practice
- **careers.bcg.com** — BCG India / BCG X
- **mckinsey.com/careers** — McKinsey Knowledge Centre

---

## Query Categories

### Priority 0: Gulf — Saudi Arabia, UAE, Qatar (HIGHEST PRIORITY)

Relocate with family. Target: Director / Senior Director ESG, CSO, Head of Sustainability.
Pay target: USD 130-170K tax-free base, USD 200K total package.
Ramadan (8 Feb - 9 Mar 2027): front-load Gulf applications in January.

#### Plain terms (portal CLIs — LinkedIn + freehire)
```
ESG Director
Head of Sustainability
Sustainability Director
Director ESG
Senior Director Sustainability
CSO Chief Sustainability
Head ESG
```

#### WebSearch queries — Saudi Arabia
```
site:linkedin.com/jobs "ESG" OR "sustainability" OR "Head of Sustainability" Riyadh 2026
site:linkedin.com/jobs "sustainability director" OR "ESG director" OR "CSO" Saudi Arabia 2026
site:linkedin.com/jobs "ESG" OR "sustainability" NEOM OR "Red Sea Global" OR ROSHN OR Qiddiya 2026
site:gulftlent.com "ESG" OR "sustainability" OR "Head of Sustainability" Saudi Arabia
site:bayt.com "ESG" OR "sustainability" director OR "senior manager" Saudi Arabia
site:naukrigulf.com "ESG" OR "sustainability" OR "GHG" director OR "senior manager" Saudi Arabia
site:foreground.io "ESG" OR "sustainability" director Saudi Arabia
"sustainability director" OR "head of sustainability" OR "ESG director" Riyadh 2026 jobs
site:gulftalent.com "ESG" OR "sustainability" director "Saudi Arabia" 2026
"ESG" OR "sustainability" "Director" "Riyadh" OR "Jeddah" OR "Dammam" jobs 2026
```

#### WebSearch queries — UAE
```
site:linkedin.com/jobs "ESG" OR "sustainability" OR "Head of Sustainability" Dubai OR "Abu Dhabi" 2026
site:linkedin.com/jobs "ESG director" OR "sustainability director" OR "Head of ESG" UAE 2026
site:linkedin.com/jobs "ESG" OR "sustainability" Masdar OR ADNOC OR Mubadala OR Aldar Dubai 2026
site:bayt.com "ESG" OR "sustainability" director OR "senior manager" UAE 2026
site:naukrigulf.com "ESG" OR "sustainability" OR "TCFD" director OR "senior manager" Dubai
site:gulftlent.com "ESG" OR "sustainability" director Dubai OR "Abu Dhabi"
"head of sustainability" OR "ESG director" OR "sustainability director" Dubai OR UAE 2026 jobs
"BRSR" OR "CSRD" OR "IFRS S2" "sustainability" jobs Dubai OR UAE OR "Abu Dhabi" 2026
```

#### WebSearch queries — Gulf consulting (Big 4 + specialist)
```
site:linkedin.com/jobs "KPMG" "sustainability" OR "ESG" OR "climate" Dubai OR UAE OR "Saudi Arabia" Director OR "Senior Manager" 2026
site:linkedin.com/jobs "EY" "sustainability" OR "ESG" OR "CCaSS" Dubai OR UAE OR "Saudi Arabia" Director OR "Senior Manager" 2026
site:linkedin.com/jobs "PwC" "sustainability" OR "ESG" Dubai OR UAE OR "Saudi Arabia" Director OR "Senior Manager" 2026
site:linkedin.com/jobs "Deloitte" "sustainability" OR "ESG" Dubai OR UAE OR "Saudi Arabia" Director OR "Senior Manager" 2026
site:linkedin.com/jobs "ERM" OR "WSP" OR "Ramboll" "sustainability" OR "ESG" Dubai OR UAE OR "Saudi Arabia" 2026
"ESG" OR "sustainability" consulting Director "Dubai" OR "Abu Dhabi" OR "Riyadh" 2026 jobs
```

---

### Priority 1: India — ESG Reporting, Assurance & Advisory

Target: Director / Senior Manager / Head of ESG. Pay: ₹75L-1.1Cr.
Preferred: Bengaluru hybrid or remote India.

#### Plain terms (portal CLIs)
```
ESG Director
Head of ESG
ESG Assurance
Sustainability Assurance
ESG Reporting Director
```

#### WebSearch queries — India
```
site:linkedin.com/jobs "ESG Director" OR "Head of ESG" remote India 2026
site:linkedin.com/jobs "ESG Assurance" OR "Sustainability Assurance" remote India 2026
site:linkedin.com/jobs "ESG Reporting" Director OR "Senior Manager" India 2026
site:naukri.com "ESG" Director OR "Senior Manager" Bengaluru OR remote 2026
site:iimjobs.com ESG sustainability Director OR "Senior Manager" remote India
site:linkedin.com/jobs "BRSR Core" OR "CSRD" OR "IFRS S2" Director India 2026
site:linkedin.com/jobs "GHG accounting" OR "Scope 3" Director "Senior Manager" India remote 2026
site:linkedin.com/jobs "ESG Due Diligence" OR "IFC Performance Standards" India 2026
site:naukri.com "Head of Sustainability" OR "ESG Lead" OR "Sustainability Director" Bengaluru 2026
"Head of ESG" OR "Director ESG" OR "ESG Director" Bengaluru OR India jobs 2026
```

---

### Priority 1b: Finance / PE / DFI track (India + global remote)

IFC PS due diligence is the differentiator. Target: ESG/E&S specialists at DFIs, PE firms, lenders, rating agencies.

#### Plain terms (portal CLIs)
```
ESG Due Diligence
IFC Performance Standards
Environmental Social Governance Finance
ESG Private Equity
Sustainable Finance ESG
```

#### WebSearch queries
```
site:linkedin.com/jobs "IFC Performance Standards" OR "ESMS" OR "Equator Principles" ESG India remote 2026
site:linkedin.com/jobs "ESG Due Diligence" "private equity" OR "infrastructure" India Director remote 2026
site:linkedin.com/jobs "CRISIL" OR "MSCI" OR "S&P" ESG sustainability India Director 2026
site:linkedin.com/jobs "Moody's" OR "Sustainalytics" OR "ISS ESG" ESG India 2026
site:linkedin.com/jobs "ESG" OR "sustainability" "development finance" OR "DFI" remote India 2026
site:impactpool.org "ESG" OR "environmental social" OR "sustainability" India OR remote 2026
site:adb.org "ESG" OR "environmental" OR "sustainability" remote 2026
site:jobs.worldbank.org "ESG" OR "environmental" OR "sustainability" India OR remote 2026
"ESG" "ISAE 3000" OR "AA1000" "rating" OR "assurance" India jobs Director 2026
site:devex.com "ESG" OR "environmental social governance" India OR remote Director 2026
```

---

### Priority 2: GHG Accounting & Decarbonisation

Deep technical expertise: GHG Protocol, ISO 14064, Scope 1/2/3, SBTi.

#### Plain terms (portal CLIs)
```
GHG Accounting
Decarbonisation Strategy
Carbon Accounting
Net Zero
Scope 3
```

#### WebSearch queries
```
site:linkedin.com/jobs "GHG" "Scope 3" remote India Director OR "Senior Manager" 2026
site:linkedin.com/jobs "BRSR" OR "CSRD" OR "IFRS S2" remote India 2026
site:linkedin.com/jobs "Decarbonisation" OR "net zero" remote India consulting 2026
site:naukri.com "GHG Protocol" OR "carbon accounting" remote India 2026
site:linkedin.com/jobs "SBTi" OR "science based targets" Director India remote 2026
```

---

### Priority 2b: Singapore — MyCareersFuture (MCF CLI)

Singapore government-mandated board. Many MNC and financial-sector employers must post here before hiring foreigners (Fair Consideration Framework). Target: Director / VP ESG, Head of Sustainability at banks, asset managers, MNCs.

#### Plain terms (mycareersfuture-search CLI)
```
ESG Director
Head of Sustainability
Sustainability Director
ESG Manager
Climate Risk
GHG Accounting
Sustainable Finance
```

#### WebSearch queries — Singapore
```
site:linkedin.com/jobs "ESG" OR "sustainability" Director OR VP Singapore 2026
site:linkedin.com/jobs "Head of Sustainability" OR "ESG Lead" Singapore bank OR finance 2026
site:linkedin.com/jobs "TCFD" OR "IFRS S2" OR "GHG" Director Singapore 2026
site:mycareersfuture.gov.sg "ESG" OR "sustainability" director OR manager 2026
"ESG Director" OR "Sustainability Director" OR "Head of ESG" Singapore jobs 2026
```

---

### Priority 3: Global Remote — International Employers Hiring from India

Fully remote at DFIs, multilaterals, global ESG consultancies, ESG SaaS. India-based acceptable.

#### Plain terms (portal CLIs)
```
ESG Director remote
Sustainability Director remote
Climate Risk Director remote
ESG Assurance remote
GHG Lead remote
```

#### WebSearch queries
```
site:inclimate.com "ESG" OR "sustainability" OR "GHG" remote Director OR "Senior Manager" OR "Lead"
site:climatebase.org "ESG" OR "sustainability" OR "GHG" remote Director OR "Senior Manager"
site:himalayas.app "ESG" OR "sustainability" OR "GHG" OR "climate risk" remote India-eligible
site:wellfound.com "ESG" OR "sustainability" OR "climate" remote India
site:hiring.cafe "ESG" OR "sustainability" OR "GHG" remote
site:boards.greenhouse.io ("ESG" OR "sustainability" OR "GHG") ("remote" OR "Remote India" OR "Remote APAC")
site:jobs.lever.co ("ESG" OR "sustainability" OR "GHG") ("remote" OR "Remote India")
site:jobs.ashbyhq.com ("ESG" OR "sustainability" OR "GHG") ("remote" OR "Remote India")
site:linkedin.com/jobs "ESG" OR "sustainability" remote "India" -relocation Director OR "Senior Manager" 2026
site:linkedin.com/jobs "ESG assurance" OR "ISAE 3000" OR "AA1000" remote global 2026
site:linkedin.com/jobs "IFC Performance Standards" OR "ESMS" remote global 2026
"ESG" OR "sustainability reporting" "remote" "India" site:careers.ifc.org OR site:adb.org/careers
site:southpole.com/careers ESG sustainability remote
site:erm.com/careers sustainability ESG remote India
```

---

### Priority 4: Consulting GCCs & India Delivery Centres

GCC/offshore delivery for Big 4 and large consulting firms. India only. Manager and above.
India pay bands at target level: Senior Manager ₹40-65L, Director ₹65-90L+. Flag salary gap vs Gulf.

#### Plain terms (portal CLIs)
```
ESG Manager KPMG
Sustainability Manager EY
ESG Senior Manager Deloitte
Carbon Manager PwC
ESG Manager GCC India
```

#### WebSearch queries
```
site:linkedin.com/jobs "KPMG Delivery Network" OR "KDN" ESG sustainability Manager OR "Senior Manager" India 2026
site:linkedin.com/jobs "EY GDS" OR "EY Global Delivery" ESG sustainability Manager OR "Senior Manager" India 2026
site:linkedin.com/jobs "Deloitte USI" OR "Deloitte US India" ESG sustainability Manager OR "Senior Manager" India 2026
site:linkedin.com/jobs "PwC" "Acceleration Center" ESG sustainability Manager OR "Senior Manager" India 2026
site:naukri.com "KPMG" "ESG" OR "sustainability" Bengaluru Manager OR "Senior Manager" 2026
site:naukri.com "EY" "ESG" OR "sustainability" Bengaluru Manager OR "Senior Manager" GDS 2026
site:naukri.com "Deloitte" "ESG" OR "sustainability" Bengaluru Manager OR "Senior Manager" 2026
site:naukri.com "PwC" "ESG" OR "sustainability" Bengaluru Manager OR "Senior Manager" 2026
site:iimjobs.com "ESG" "KPMG" OR "EY" OR "Deloitte" OR "PwC" Manager OR "Senior Manager" India 2026
site:careers.kpmg.com ESG sustainability Manager OR "Senior Manager" India 2026
site:jobs.ey.com ESG sustainability GDS India Manager OR "Senior Manager" 2026
site:linkedin.com/jobs "Accenture" "sustainability" OR "ESG" India Manager OR "Senior Manager" 2026
```

---

## Level Filter

| Track | Level target | Salary target | Location |
|-------|-------------|--------------|----------|
| Gulf | Director / Senior Director / CSO | USD 130-200K tax-free total package | Riyadh / Dubai / Abu Dhabi (relocate with family) |
| India Corporate/GCC | Head of ESG / Director / Senior Manager | ₹75L - 1.1Cr | Bengaluru hybrid or remote India |
| Finance/PE/DFI | Director / Senior Specialist (equivalent) | ₹75L+ or USD 70-100K remote | India or global remote |
| International remote | Director / Senior Manager | USD 70-100K | Fully remote, India-eligible |
| India GCC / Big 4 | Manager and above | ₹40-65L (Senior Manager), ₹65L+ (Director) | On-site / hybrid India |

Auto-exclude: Consultant / AM / Associate level (except DFI/multilateral where equivalent = senior specialist).
Auto-exclude: Relocation required (any country except Gulf — user is open to relocating to Gulf).
Auto-exclude: On-site only outside India / Gulf.

## Location Filter

Acceptable:
- **Gulf (Saudi Arabia, UAE, Qatar)** — relocate with family; primary priority
- **Fully remote from Bengaluru** — India-eligible, no relocation
- **Bengaluru hybrid** (max 2 days/week on-site)

Not acceptable:
- Relocation required to any non-Gulf country (flag EU/UK/US for user to decide)
- On-site only outside India / Gulf

## Language Filter

Working languages: English (native), Hindi (native).
Language Gate: a posting requiring a language not in this table is excluded.
Arabic-only postings: flag for user, not auto-excluded (many Gulf ESG roles use English).

## Date Filter

Last 14 days only. If posting date is unavailable, include but flag as "date unknown".

---

## Resume variants to prepare (before applying to each track)

Per master playbook — do not apply before fixing:
1. **Gulf variant:** Lead with international frameworks (IFC PS, Equator Principles, TCFD, IFRS S2). Add nationality, visa status ("Available for relocation"), notice period ("Immediate"), family status optional. Headline: "ESG & Climate Risk Leader | 13+ yrs | KPMG · Flipkart · ESG SaaS | IFC PS Due Diligence · CSRD · IFRS S2 · ESG Assurance"
2. **India Corporate/GCC variant:** Lead with BRSR Core assurance, CSRD, GHG accounting depth.
3. **Finance/PE/DFI variant:** Lead with 8-10 IFC PS due diligence deals, 35-40 ISAE 3000 assurance engagements, ESMS, Equator Principles.
4. **Consulting variant:** Lead with client P&L ownership, team leadership (10 FTE), Big 4 pedigree.

**Fixes needed before any application (do now):**
- KPMG 2014-2018: show progression (Associate Consultant → Consultant → Assistant Manager from Apr 2017)
- Flipkart: show both roles (Program Manager SHE Jun 2018-May 2019, then Senior PM May 2019-Nov 2021)
- "Ass. Director" → "Associate Director" throughout
- Headline: change from "Senior Specialist" to leadership headline
- Add Selected Impact block: 35-40 assurance engagements, 8-10 PE/infra due diligence deals, 95%+ on-time delivery, 3x upsell, 40% faster onboarding, 30% faster GHG reporting, team of 10
- Gap line: "Independent ESG Advisor, May 2026 – Present" (if accurate)
- IoD cert near top of Certifications
- Fix Skills section LinkedIn URL (ends in CAREER/ — wrong)
