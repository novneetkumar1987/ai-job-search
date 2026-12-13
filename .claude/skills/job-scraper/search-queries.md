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
One term per CLI call. Covers all 8 keyword categories at Director/Head/VP level for Gulf.
```
ESG Director
Head of Sustainability
Sustainability Director
Director ESG
Senior Director Sustainability
Chief Sustainability Officer
Head of ESG
VP Sustainability
Sustainability Strategy Director
Corporate Sustainability Director
ESG Lead
Head of Climate
Climate Risk Director
Climate Strategy Director
Net Zero Director
Decarbonisation Director
GHG Director
Carbon Management Director
ESG Assurance Director
Sustainability Assurance Director
ESG Due Diligence Director
Environmental Social Director
Head of Responsible Investment
ESG Transformation Director
Sustainability Transformation
```

#### WebSearch queries — Saudi Arabia
```
site:linkedin.com/jobs "ESG" OR "sustainability" OR "Head of Sustainability" Riyadh 2026
site:linkedin.com/jobs "sustainability director" OR "ESG director" OR "CSO" Saudi Arabia 2026
site:linkedin.com/jobs "ESG" OR "sustainability" NEOM OR "Red Sea Global" OR ROSHN OR Qiddiya 2026
site:linkedin.com/jobs "climate risk" OR "net zero" OR "decarbonisation" Director "Saudi Arabia" 2026
site:linkedin.com/jobs "GHG" OR "carbon accounting" OR "Scope 3" Director "Saudi Arabia" 2026
site:linkedin.com/jobs "ESG assurance" OR "sustainability assurance" OR "ISAE 3000" "Saudi Arabia" 2026
site:gulftlent.com "ESG" OR "sustainability" OR "Head of Sustainability" Saudi Arabia
site:gulftlent.com "climate" OR "GHG" OR "carbon" sustainability "Saudi Arabia"
site:bayt.com "ESG" OR "sustainability" director OR "senior manager" Saudi Arabia
site:bayt.com "climate risk" OR "net zero" OR "GHG" director "Saudi Arabia"
site:naukrigulf.com "ESG" OR "sustainability" OR "GHG" director OR "senior manager" Saudi Arabia
site:foreground.io "ESG" OR "sustainability" OR "climate" director Saudi Arabia
"sustainability director" OR "head of sustainability" OR "ESG director" Riyadh 2026 jobs
site:gulftalent.com "ESG" OR "sustainability" director "Saudi Arabia" 2026
"ESG" OR "sustainability" "Director" "Riyadh" OR "Jeddah" OR "Dammam" jobs 2026
"chief sustainability officer" OR "CSO" OR "head of sustainability" Saudi Arabia 2026 jobs
"Vision 2030" "ESG" OR "sustainability" OR "climate" director jobs 2026
"Saudi Green Initiative" OR "SGI" sustainability director jobs 2026
```

#### WebSearch queries — UAE
```
site:linkedin.com/jobs "ESG" OR "sustainability" OR "Head of Sustainability" Dubai OR "Abu Dhabi" 2026
site:linkedin.com/jobs "ESG director" OR "sustainability director" OR "Head of ESG" UAE 2026
site:linkedin.com/jobs "ESG" OR "sustainability" Masdar OR ADNOC OR Mubadala OR Aldar Dubai 2026
site:linkedin.com/jobs "climate risk" OR "TCFD" OR "IFRS S2" Director Dubai OR UAE 2026
site:linkedin.com/jobs "GHG" OR "carbon accounting" OR "net zero" Director Dubai OR UAE 2026
site:linkedin.com/jobs "ESG assurance" OR "sustainability assurance" OR "ISAE 3000" Dubai OR UAE 2026
site:linkedin.com/jobs "ESG due diligence" OR "IFC Performance Standards" Director UAE 2026
site:linkedin.com/jobs "responsible investment" OR "impact reporting" OR "SFDR" Director UAE 2026
site:bayt.com "ESG" OR "sustainability" director OR "senior manager" UAE 2026
site:bayt.com "climate" OR "GHG" OR "net zero" director UAE 2026
site:naukrigulf.com "ESG" OR "sustainability" OR "TCFD" director OR "senior manager" Dubai
site:gulftlent.com "ESG" OR "sustainability" director Dubai OR "Abu Dhabi"
"head of sustainability" OR "ESG director" OR "sustainability director" Dubai OR UAE 2026 jobs
"chief sustainability officer" OR "CSO" Dubai OR "Abu Dhabi" 2026 jobs
"CSRD" OR "IFRS S2" OR "BRSR" "sustainability" jobs Dubai OR UAE OR "Abu Dhabi" 2026
"UAE Net Zero 2050" OR "UAE climate" sustainability director jobs 2026
```

#### WebSearch queries — Gulf consulting (Big 4 + specialist)
```
site:linkedin.com/jobs "KPMG" "sustainability" OR "ESG" OR "climate" Dubai OR UAE OR "Saudi Arabia" Director OR "Senior Manager" 2026
site:linkedin.com/jobs "EY" "sustainability" OR "ESG" OR "CCaSS" OR "climate" Dubai OR UAE OR "Saudi Arabia" Director OR "Senior Manager" 2026
site:linkedin.com/jobs "PwC" "sustainability" OR "ESG" OR "climate risk" Dubai OR UAE OR "Saudi Arabia" Director OR "Senior Manager" 2026
site:linkedin.com/jobs "Deloitte" "sustainability" OR "ESG" Dubai OR UAE OR "Saudi Arabia" Director OR "Senior Manager" 2026
site:linkedin.com/jobs "ERM" OR "WSP" OR "Ramboll" OR "Arup" "sustainability" OR "ESG" OR "climate" Dubai OR UAE OR "Saudi Arabia" 2026
site:linkedin.com/jobs "ESG assurance" OR "sustainability assurance" OR "ISAE 3000" consulting Gulf 2026
"ESG" OR "sustainability" consulting Director "Dubai" OR "Abu Dhabi" OR "Riyadh" 2026 jobs
"GHG accounting" OR "carbon advisory" OR "decarbonisation" consulting Gulf 2026 jobs
```

---

### Priority 1: India — ESG Reporting, Assurance & Advisory

Target: Director / Senior Manager / Head of ESG. Pay: ₹75L-1.1Cr.
Preferred: Bengaluru hybrid or remote India.

#### Plain terms (portal CLIs)
One term per CLI call. Covers all 8 keyword categories at SM/Director/Head level for India.
```
ESG Director
Head of ESG
Sustainability Director
Head of Sustainability
ESG Lead
VP ESG
Director Sustainability
ESG Senior Manager
Sustainability Senior Manager
Chief Sustainability Officer
ESG Assurance
Sustainability Assurance
ESG Verification
Sustainability Verification
ESG Audit
Climate Risk
Climate Strategy
Climate Change Advisory
Net Zero Strategy
Decarbonisation
GHG Accounting
Carbon Accounting
Scope 3
GHG Inventory
Carbon Management
ESG Reporting
Sustainability Reporting
ESG Due Diligence
Environmental Social Due Diligence
IFC Performance Standards
ESG Governance
Responsible Business
Sustainable Finance
ESG Integration
```

#### WebSearch queries — India
```
site:linkedin.com/jobs "ESG Director" OR "Head of ESG" OR "VP ESG" India remote 2026
site:linkedin.com/jobs "Sustainability Director" OR "Head of Sustainability" OR "Chief Sustainability Officer" India 2026
site:linkedin.com/jobs "ESG Assurance" OR "Sustainability Assurance" OR "ISAE 3000" OR "AA1000" India 2026
site:linkedin.com/jobs "ESG Verification" OR "Sustainability Verification" OR "ESG Audit" India 2026
site:linkedin.com/jobs "ESG Reporting" OR "Sustainability Reporting" Director OR "Senior Manager" India 2026
site:linkedin.com/jobs "BRSR Core" OR "BRSR" OR "CSRD" OR "IFRS S2" OR "GRI" Director India 2026
site:linkedin.com/jobs "GHG accounting" OR "Carbon accounting" OR "GHG inventory" Director India remote 2026
site:linkedin.com/jobs "Scope 3" OR "GHG Protocol" OR "ISO 14064" Director "Senior Manager" India 2026
site:linkedin.com/jobs "climate risk" OR "TCFD" OR "climate strategy" Director India remote 2026
site:linkedin.com/jobs "net zero" OR "decarbonisation" OR "decarbonization" strategy India Director 2026
site:linkedin.com/jobs "ESG Due Diligence" OR "E&S due diligence" OR "IFC Performance Standards" India 2026
site:linkedin.com/jobs "ESG governance" OR "sustainability governance" OR "responsible business" Director India 2026
site:linkedin.com/jobs "sustainable finance" OR "ESG integration" OR "responsible investment" India Director 2026
site:naukri.com "ESG" Director OR "Senior Manager" Bengaluru OR remote 2026
site:naukri.com "Head of Sustainability" OR "Sustainability Director" OR "ESG Lead" Bengaluru 2026
site:naukri.com "GHG" OR "carbon accounting" OR "net zero" Director "Senior Manager" India 2026
site:naukri.com "ESG Assurance" OR "Sustainability Assurance" OR "ISAE 3000" India 2026
site:naukri.com "BRSR" OR "CSRD" OR "ESG reporting" Director "Senior Manager" India 2026
site:iimjobs.com ESG sustainability Director OR "Senior Manager" remote India
site:iimjobs.com "climate risk" OR "GHG" OR "net zero" Director "Senior Manager" India
site:iimjobs.com "ESG assurance" OR "sustainability reporting" Director India
"Head of ESG" OR "Director ESG" OR "ESG Director" Bengaluru OR India jobs 2026
"ESG" "ISAE 3000" OR "AA1000" assurance India Director 2026 jobs
```

---

### Priority 1b: Finance / PE / DFI track (India + global remote)

IFC PS due diligence is the differentiator. Target: ESG/E&S specialists at DFIs, PE firms, lenders, rating agencies.
**Note on Impact Reporting:** "Impact reporting" terms are used ONLY for PE/VC/DFI contexts (see keyword note at bottom of file).

#### Plain terms (portal CLIs)
One term per CLI call. Covers ESG DD, assurance, impact reporting (PE/VC only), and sustainable finance.
```
ESG Due Diligence
Environmental Social Due Diligence
IFC Performance Standards
Equator Principles
ESG Private Equity
Sustainable Finance ESG
Responsible Investment ESG
ESG Lender
ESG Infrastructure
Impact Measurement
Impact Reporting
Portfolio ESG
Fund ESG
ESG Transaction Advisory
ESMS Implementation
ESG Rating
ESG Analyst Finance
Sustainability Finance Director
SFDR Reporting
PRI Reporting
ESG Risk Finance
```

#### WebSearch queries
```
site:linkedin.com/jobs "IFC Performance Standards" OR "ESMS" OR "Equator Principles" ESG India remote 2026
site:linkedin.com/jobs "ESG Due Diligence" OR "E&S due diligence" "private equity" OR "infrastructure" India Director 2026
site:linkedin.com/jobs "ESG Due Diligence" OR "environmental social" OR "pre-acquisition ESG" India remote 2026
site:linkedin.com/jobs "ESG transaction advisory" OR "ESG M&A" OR "lender ESG" India Director 2026
site:linkedin.com/jobs "impact reporting" OR "impact measurement" "private equity" OR "VC" OR "venture" India 2026
site:linkedin.com/jobs "impact reporting" OR "SDG reporting" OR "Article 8" OR "Article 9" "fund" India 2026
site:linkedin.com/jobs "SFDR" OR "TCFD" OR "PRI reporting" "fund" OR "PE" OR "asset management" India 2026
site:linkedin.com/jobs "responsible investment" OR "portfolio ESG" OR "fund ESG" Director India 2026
site:linkedin.com/jobs "CRISIL" OR "MSCI" OR "S&P Global" ESG sustainability India Director 2026
site:linkedin.com/jobs "Moody's" OR "Sustainalytics" OR "ISS ESG" OR "FTSE Russell" ESG India 2026
site:linkedin.com/jobs "ESG" OR "sustainability" "development finance" OR "DFI" OR "multilateral" India 2026
site:linkedin.com/jobs "ESG assurance" OR "ISAE 3000" OR "AA1000" "finance" OR "PE" OR "bank" India 2026
site:linkedin.com/jobs "sustainable finance" OR "green finance" OR "ESG integration" bank OR finance India Director 2026
site:impactpool.org "ESG" OR "environmental social" OR "sustainability" India OR remote 2026
site:impactpool.org "GHG" OR "climate" OR "net zero" India OR remote 2026
site:adb.org "ESG" OR "environmental" OR "sustainability" remote 2026
site:jobs.worldbank.org "ESG" OR "environmental" OR "sustainability" India OR remote 2026
"ESG" "ISAE 3000" OR "AA1000" "rating" OR "assurance" India jobs Director 2026
site:devex.com "ESG" OR "environmental social governance" India OR remote Director 2026
```

---

### Priority 2: GHG Accounting & Decarbonisation

Deep technical expertise: GHG Protocol, ISO 14064, Scope 1/2/3, SBTi.

#### Plain terms (portal CLIs)
One term per CLI call. Full spectrum from GHG technical to climate strategy.
```
GHG Accounting
Decarbonisation Strategy
Carbon Accounting
Net Zero Strategy
Scope 3 Manager
GHG Inventory Manager
Carbon Management
Climate Change Manager
Climate Risk Manager
Climate Strategy
Climate Transition Manager
Low Carbon Strategy
Carbon Neutral
Science Based Targets
SBTi Manager
Emissions Reduction Manager
Carbon Footprint Manager
GHG Protocol
ISO 14064
Carbon Finance
Climate Finance
Physical Risk Manager
Transition Risk Manager
NGFS Scenario
Climate Disclosure
TCFD Director
IFRS S2 Manager
Carbon Market
Voluntary Carbon
```

#### WebSearch queries
```
site:linkedin.com/jobs "GHG accounting" OR "GHG inventory" OR "GHG Protocol" Director India remote 2026
site:linkedin.com/jobs "Scope 3" OR "scope 1 2 3" OR "ISO 14064" Director "Senior Manager" India 2026
site:linkedin.com/jobs "carbon accounting" OR "carbon management" OR "carbon footprint" Director India 2026
site:linkedin.com/jobs "decarbonisation" OR "decarbonization" OR "net zero" strategy Director India 2026
site:linkedin.com/jobs "SBTi" OR "science based targets" OR "emissions reduction" Director India 2026
site:linkedin.com/jobs "climate risk" OR "TCFD" OR "IFRS S2" OR "NGFS" Director India remote 2026
site:linkedin.com/jobs "climate transition" OR "transition risk" OR "physical risk" Director India 2026
site:linkedin.com/jobs "climate strategy" OR "climate change advisory" OR "climate finance" India Director 2026
site:naukri.com "GHG Protocol" OR "carbon accounting" OR "net zero" Director India 2026
site:naukri.com "decarbonisation" OR "climate risk" OR "TCFD" Director "Senior Manager" India 2026
site:linkedin.com/jobs "BRSR" OR "CSRD" OR "IFRS S2" "GHG" OR "climate" India Director 2026
site:naukri.com "SBTi" OR "science based targets" OR "Scope 3" India Director 2026
"GHG accounting" OR "carbon accounting" "Director" OR "Head" India remote 2026 jobs
"net zero" OR "decarbonisation" strategy Director India jobs 2026
site:linkedin.com/jobs "carbon market" OR "voluntary carbon" OR "carbon credits" India Director 2026
```

---

### Priority 2b: Singapore — MyCareersFuture (MCF CLI)

Singapore government-mandated board. Many MNC and financial-sector employers must post here before hiring foreigners (Fair Consideration Framework). Target: Director / VP ESG, Head of Sustainability at banks, asset managers, MNCs.

#### Plain terms (mycareersfuture-search CLI)
One term per CLI call. Singapore job titles skew toward "Manager" at mid-senior level; "Director" and "VP" at senior.
```
ESG Director
Head of Sustainability
Sustainability Director
ESG Manager
VP ESG
Head of ESG
Climate Risk Manager
Climate Strategy
GHG Accounting
Sustainable Finance
ESG Assurance
Sustainability Assurance
Carbon Accounting
Net Zero Manager
Decarbonisation
ESG Reporting Manager
Sustainability Reporting
ESG Due Diligence
Responsible Investment
Impact Reporting
ESG Governance
```

#### WebSearch queries — Singapore
```
site:linkedin.com/jobs "ESG" OR "sustainability" Director OR VP OR "Head of" Singapore 2026
site:linkedin.com/jobs "Head of Sustainability" OR "ESG Lead" OR "CSO" Singapore bank OR finance 2026
site:linkedin.com/jobs "TCFD" OR "IFRS S2" OR "MAS ESG" OR "SGX sustainability" Director Singapore 2026
site:linkedin.com/jobs "GHG" OR "carbon accounting" OR "net zero" Director Singapore 2026
site:linkedin.com/jobs "ESG assurance" OR "sustainability assurance" OR "ISAE 3000" Singapore 2026
site:linkedin.com/jobs "ESG due diligence" OR "responsible investment" OR "impact reporting" Singapore finance 2026
site:linkedin.com/jobs "sustainable finance" OR "green finance" OR "ESG integration" Singapore 2026
site:mycareersfuture.gov.sg "ESG" OR "sustainability" director OR manager 2026
site:mycareersfuture.gov.sg "climate risk" OR "GHG" OR "net zero" director OR manager 2026
"ESG Director" OR "Sustainability Director" OR "Head of ESG" Singapore jobs 2026
"MAS climate" OR "SGX sustainability" OR "Singapore Green Plan" ESG Director jobs 2026
```

---

### Priority 3: Global Remote — International Employers Hiring from India

Fully remote at DFIs, multilaterals, global ESG consultancies, ESG SaaS. India-based acceptable.

#### Plain terms (portal CLIs)
One term per CLI call. Use with freehire (--region mena,apac) and LinkedIn (-l "India" or no location for global remote).
```
ESG Director remote
Sustainability Director remote
Climate Risk Director remote
ESG Assurance remote
GHG Lead remote
Head of Sustainability remote
Net Zero Director remote
Carbon Accounting remote
Decarbonisation remote
ESG Reporting remote
Sustainability Assurance remote
ESG Due Diligence remote
Climate Strategy remote
Sustainable Finance remote
Impact Reporting remote
Responsible Investment remote
ESG Governance remote
GHG Accounting remote
Scope 3 remote
ESG Transformation remote
```

#### WebSearch queries
```
site:inclimate.com "ESG" OR "sustainability" OR "GHG" remote Director OR "Senior Manager" OR "Lead"
site:inclimate.com "climate risk" OR "net zero" OR "decarbonisation" remote Director OR Lead
site:inclimate.com "ESG assurance" OR "sustainability assurance" OR "ISAE 3000" remote
site:inclimate.com "ESG due diligence" OR "IFC Performance Standards" remote
site:climatebase.org "ESG" OR "sustainability" OR "GHG" remote Director OR "Senior Manager"
site:climatebase.org "climate risk" OR "TCFD" OR "net zero" remote Director
site:climatebase.org "ESG assurance" OR "carbon accounting" OR "Scope 3" remote
site:wellfound.com "ESG" OR "sustainability" OR "climate" OR "GHG" remote India
site:hiring.cafe "ESG" OR "sustainability" OR "GHG" OR "climate risk" remote
site:boards.greenhouse.io ("ESG" OR "sustainability" OR "GHG") ("remote" OR "Remote India" OR "Remote APAC")
site:boards.greenhouse.io ("climate risk" OR "net zero" OR "decarbonisation") ("remote" OR "Remote India")
site:boards.greenhouse.io ("ESG assurance" OR "sustainability assurance") ("remote" OR "Remote India")
site:jobs.lever.co ("ESG" OR "sustainability" OR "GHG") ("remote" OR "Remote India")
site:jobs.ashbyhq.com ("ESG" OR "sustainability" OR "GHG") ("remote" OR "Remote India")
site:linkedin.com/jobs "ESG" OR "sustainability" remote "India" -relocation Director OR "Senior Manager" 2026
site:linkedin.com/jobs "ESG assurance" OR "ISAE 3000" OR "AA1000" remote global 2026
site:linkedin.com/jobs "GHG accounting" OR "carbon accounting" OR "Scope 3" remote global 2026
site:linkedin.com/jobs "climate risk" OR "TCFD" OR "net zero" remote Director global 2026
site:linkedin.com/jobs "IFC Performance Standards" OR "ESMS" OR "Equator Principles" remote global 2026
site:linkedin.com/jobs "ESG due diligence" OR "E&S due diligence" remote global 2026
site:linkedin.com/jobs "impact reporting" OR "responsible investment" OR "SFDR" remote PE OR fund 2026
"ESG" OR "sustainability reporting" "remote" "India" site:careers.ifc.org OR site:adb.org/careers
site:southpole.com/careers ESG sustainability remote
site:erm.com/careers sustainability ESG remote India
site:climatechangecareers.com ESG OR sustainability Director remote India-eligible 2026
```

---

### Priority 4: Consulting GCCs & India Delivery Centres

GCC/offshore delivery for Big 4 and large consulting firms. India only. Manager and above.
India pay bands at target level: Senior Manager ₹40-65L, Director ₹65-90L+. Flag salary gap vs Gulf.

#### Plain terms (portal CLIs)
One term per CLI call. GCC roles skew to SM/Manager; use company name in term only where portal supports it.
```
ESG Manager KPMG
Sustainability Manager EY
ESG Senior Manager Deloitte
Sustainability Senior Manager PwC
ESG Manager GCC India
Climate Risk Manager GCC
GHG Manager consulting
Carbon Manager consulting
ESG Assurance Manager
Sustainability Assurance Manager
ESG Reporting Manager consulting
Climate Change Manager consulting
ESG Due Diligence Manager
Sustainable Finance Manager
```

#### WebSearch queries
```
site:linkedin.com/jobs "KPMG Delivery Network" OR "KDN" ESG sustainability Manager OR "Senior Manager" India 2026
site:linkedin.com/jobs "KPMG" ESG OR sustainability OR "climate risk" OR "GHG" OR assurance India Manager 2026
site:linkedin.com/jobs "EY GDS" OR "EY Global Delivery" ESG sustainability Manager OR "Senior Manager" India 2026
site:linkedin.com/jobs "EY" "CCaSS" OR "climate change" OR "sustainability assurance" India Manager 2026
site:linkedin.com/jobs "Deloitte USI" OR "Deloitte US India" ESG sustainability Manager OR "Senior Manager" India 2026
site:linkedin.com/jobs "PwC" "Acceleration Center" ESG sustainability Manager OR "Senior Manager" India 2026
site:linkedin.com/jobs "ESG assurance" OR "sustainability assurance" OR "ISAE 3000" consulting India Manager 2026
site:linkedin.com/jobs "GHG accounting" OR "carbon accounting" OR "net zero" consulting India Manager 2026
site:linkedin.com/jobs "climate risk" OR "TCFD" OR "ESG due diligence" consulting India Manager 2026
site:naukri.com "KPMG" "ESG" OR "sustainability" OR "climate" Bengaluru Manager OR "Senior Manager" 2026
site:naukri.com "EY" "ESG" OR "sustainability" OR "GHG" Bengaluru Manager OR "Senior Manager" GDS 2026
site:naukri.com "Deloitte" "ESG" OR "sustainability" OR "carbon" Bengaluru Manager OR "Senior Manager" 2026
site:naukri.com "PwC" "ESG" OR "sustainability" OR "BRSR" Bengaluru Manager OR "Senior Manager" 2026
site:naukri.com "ESG assurance" OR "sustainability assurance" consulting India Manager 2026
site:iimjobs.com "ESG" "KPMG" OR "EY" OR "Deloitte" OR "PwC" Manager OR "Senior Manager" India 2026
site:iimjobs.com "ESG assurance" OR "climate risk" OR "GHG" consulting India Manager
site:careers.kpmg.com ESG sustainability OR climate OR GHG Manager OR "Senior Manager" India 2026
site:jobs.ey.com ESG sustainability OR "climate change" GDS India Manager OR "Senior Manager" 2026
site:linkedin.com/jobs "Accenture" "sustainability" OR "ESG" OR "climate" India Manager OR "Senior Manager" 2026
site:linkedin.com/jobs "BCG" OR "McKinsey" OR "Bain" sustainability OR ESG India Manager OR "Senior Manager" 2026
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

---

## Keyword Reference — 8 Core Search Categories

This table documents the full synonym set for each keyword category. Portal CLIs receive one plain term per call; WebSearch queries combine synonyms with OR operators. The `/scrape` skill uses Plain terms blocks above, not this table directly — this is the master reference for expanding or updating those blocks.

| # | Category | Core terms | Synonyms / framework names | Scope rule |
|---|----------|------------|---------------------------|-----------|
| 1 | **Sustainability** | Sustainability Director, Head of Sustainability, VP Sustainability, CSO, Chief Sustainability Officer | Corporate Sustainability, Sustainability Strategy, Sustainable Development, Sustainability Transformation, Responsible Business, ESG & Sustainability | All tracks |
| 2 | **ESG** | ESG Director, Head of ESG, VP ESG, ESG Lead, ESG Manager | ESG Governance, ESG Strategy, ESG Integration, ESG Transformation, ESG Risk, ESG Programme, ESG Analytics, Chief ESG Officer | All tracks |
| 3 | **Climate** | Climate Risk, Climate Strategy, Climate Change Advisory, Climate Transition | TCFD, IFRS S2, NGFS, Climate Finance, Low Carbon, Physical Risk, Transition Risk, Climate Intelligence, Climate Disclosure, Net Zero, Decarbonisation, Carbon Neutral | All tracks |
| 4 | **GHG Emissions** | GHG Accounting, GHG Inventory, Carbon Accounting, Carbon Management | GHG Protocol, ISO 14064, Scope 1 2 3, Scope 3, Carbon Footprint, Emissions Reduction, SBTi, Science Based Targets, Carbon Market, Voluntary Carbon, PCAF | All tracks |
| 5 | **ESG Assurance** | ESG Assurance, Sustainability Assurance, ESG Verification | ISAE 3000, AA1000AS, Third Party Verification, ESG Audit, Limited Assurance, Reasonable Assurance, Non-financial Audit | All tracks |
| 6 | **Sustainability Assurance** | Sustainability Assurance, Sustainability Verification, Sustainability Audit | ISAE 3000, AA1000AS, GRI verified, Assured disclosure | All tracks — overlaps with #5; use both sets |
| 7 | **Impact Reporting** | Impact Reporting, Impact Measurement, ESG Reporting PE | SDG Reporting, SFDR, Article 8, Article 9, PRI Reporting, LP Reporting ESG, Portfolio ESG, Fund ESG, Impact Assessment | **PE / VC / DFI context only** — do NOT use in corporate or consulting queries |
| 8 | **ESG Due Diligence** | ESG Due Diligence, E&S Due Diligence, Environmental Social Due Diligence | IFC Performance Standards, Equator Principles, ESMS, Pre-acquisition ESG, ESG Transaction Advisory, ESG M&A, Lender ESG, ESG Infrastructure | Finance / PE / DFI track primarily; also Gulf (IFC PS banks) |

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
