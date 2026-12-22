/**
 * Verified external primary sources per article slug (settlement batch
 * plus remaining blog articles, both live-checked 2026-12-23).
 * Each URL was live-checked (HTTP 200) on 2026-12-23 before being added.
 * Rendered in the article Sources & methodology box alongside any
 * external links already cited in the article body.
 */
export const PRIMARY_SOURCES: Record<string, { href: string; label: string }[]> = {
  "average-pradaxa-settlement-2027": [
    { href: "https://www.boehringer-ingelheim.com/us/media/press-releases/boehringer-ingelheim-announces-comprehensive-settlement-us-pradaxa-dabigatran-etexilate-mesylate", label: "Boehringer Ingelheim press release: comprehensive settlement of U.S. Pradaxa litigation ($650 million)" },
    { href: "https://www.boehringer-ingelheim.com/sites/default/files/Documents/Statement_Pradaxa.pdf", label: "Boehringer Ingelheim statement on Pradaxa U.S. litigation settlement (PDF)" },
    { href: "https://www.accessdata.fda.gov/drugsatfda_docs/label/2012/022512s014mg.pdf", label: "FDA-approved Pradaxa medication guide: serious bleeding warning (PDF)" },
  ],
  "average-xarelto-settlement-2027": [
    { href: "https://www.bayer.com/media/en-us/bayer-reaches-settlement-to-resolve-xareltotm-litigation/", label: "Bayer press release: settlement to resolve Xarelto litigation ($775 million, ~25,000 U.S. claims)" },
    { href: "https://www.accessdata.fda.gov/drugsatfda_docs/label/2021/215859s000lbl.pdf", label: "FDA-approved Xarelto (rivaroxaban) prescribing information: bleeding warnings (PDF)" },
  ],
  "average-depakote-settlement-2027": [
    { href: "https://www.justice.gov/archive/usao/vaw/news/abbott_02oct2012.html", label: "U.S. Department of Justice: Abbott Laboratories sentenced for misbranding Depakote ($1.5 billion global resolution)" },
    { href: "https://www.accessdata.fda.gov/drugsatfda_docs/label/2025/018723s069lbl.pdf", label: "FDA-approved Depakote label: boxed warning on fetal risk, neural tube defects and decreased IQ (PDF)" },
  ],
  "average-fosamax-settlement-2027": [
    { href: "https://www.merck.com/news/merck-favorably-resolves-fosamax-alendronate-sodium-onj-litigation/", label: "Merck press release: Fosamax osteonecrosis-of-the-jaw litigation resolved ($27.7 million ONJ settlement)" },
    { href: "https://www.sec.gov/Archives/edgar/data/1821825/000182182525000066/R23.htm", label: "Organon SEC filing (contingencies): July 28, 2025 Fosamax master settlement agreement" },
    { href: "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/020560s073lbl.pdf", label: "FDA-approved Fosamax label: osteonecrosis of the jaw and atypical femur fracture warnings (PDF)" },
  ],
  "average-elmiron-settlement-2027": [
    { href: "https://www.accessdata.fda.gov/drugsatfda_docs/label/2020/020193s014lbl.pdf", label: "FDA-approved Elmiron label: pigmentary maculopathy warning (PDF)" },
    { href: "https://www.jpml.uscourts.gov/sites/jpml/files/MDL-2973-Transfer%20Order-12-20.pdf", label: "JPML transfer order creating Elmiron MDL No. 2973 (PDF)" },
  ],
  "average-risperdal-settlement-2026": [
    { href: "https://www.justice.gov/archives/opa/pr/johnson-johnson-pay-more-22-billion-resolve-criminal-and-civil-investigations", label: "U.S. Department of Justice: Johnson & Johnson to pay more than $2.2 billion over Risperdal and other drugs" },
    { href: "https://www.accessdata.fda.gov/drugsatfda_docs/label/2025/020272s088,020588s074,021444s060lbl.pdf", label: "FDA-approved Risperdal label: hyperprolactinemia and gynecomastia (PDF)" },
  ],
  "average-hip-replacement-settlement-2026": [
    { href: "https://www.jnj.com/media-center/press-releases/depuy-announces-us-settlement-agreement-to-compensate-asr-hip-system-patients-who-had-surgery-to-replace-their-asr-hip", label: "Johnson & Johnson / DePuy press release: U.S. settlement agreement for ASR hip system revision patients" },
    { href: "https://www.fda.gov/medical-devices/metal-metal-hip-implants/metal-metal-hip-implants-fdas-activities", label: "FDA: metal-on-metal hip implants, the FDA's activities" },
    { href: "https://ag.ny.gov/press-release/2019/attorney-general-james-and-45-attorneys-general-nationwide-reach-120-million", label: "New York Attorney General: $120 million multistate settlement over DePuy hip implant marketing" },
  ],
  "average-hair-relaxer-settlement-2026": [
    { href: "https://www.nih.gov/news-events/news-releases/hair-straightening-chemicals-associated-higher-uterine-cancer-risk", label: "National Institutes of Health: hair straightening chemicals associated with higher uterine cancer risk" },
    { href: "https://www.fda.gov/cosmetics/cosmetic-products/hair-smoothing-products-release-formaldehyde-when-heated", label: "FDA: hair smoothing products that release formaldehyde when heated" },
  ],
  "average-3m-earplug-settlement-2026": [
    { href: "https://investors.3m.com/news-events/press-releases/detail/1797/3m-announces-combat-arms-settlement", label: "3M press release: Combat Arms earplug settlement ($6.0 billion, 2023-2029)" },
  ],
  "average-prilosec-settlement-2026": [
    { href: "https://levinlaw.com/newsroom/plaintiffs-attorneys-in-heartburn-drugs-lawsuits-announce-425m-astrazeneca-settlement-but-say-the-fight-is-not-over/", label: "Plaintiffs' counsel announcement of $425 million AstraZeneca proton-pump-inhibitor settlement (secondary)" },
    { href: "https://www.accessdata.fda.gov/drugsatfda_docs/label/2012/019810s096lbl.pdf", label: "FDA-approved Prilosec (omeprazole) label (PDF)" },
  ],
  "average-ozempic-settlement-2026": [
    { href: "https://www.paed.uscourts.gov/mdl/mdl-3094-re-glucagon-peptide-1-receptor-agonists-glp-1-ras-products-liability-litigation-gi", label: "U.S. District Court (E.D. Pa.): MDL 3094 GLP-1 receptor agonists products liability litigation" },
    { href: "https://www.accessdata.fda.gov/drugsatfda_docs/label/2025/209637s025lbl.pdf", label: "FDA-approved Ozempic (semaglutide) prescribing information: gastrointestinal warnings (PDF)" },
  ],
  "car-accident-settlement-loan-2026": [
    { href: "https://www.consumerfinance.gov/enforcement/actions/rd-legal-funding-llc-rd-legal-finance-llc-rd-legal-funding-partners-lp-and-roni-dersovitz/", label: "Consumer Financial Protection Bureau enforcement action: RD Legal Funding settlement-advance funding" },
  ],
  "average-bard-powerport-settlement-2026": [
    { href: "https://www.azd.uscourts.gov/re-bard-implanted-port-catheter-products-liability-litigation", label: "U.S. District Court (D. Ariz.): Bard implanted port catheter products liability litigation" },
    { href: "https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfRes/res.cfm?id=186691", label: "FDA recall record: Bard PowerPort duo MRI implantable port (Class 2 device recall)" },
  ],
  "average-ivc-filter-settlement-2026": [
    { href: "https://www.insd.uscourts.gov/cook-mdl-case-management", label: "U.S. District Court (S.D. Ind.): Cook Medical IVC filter MDL case management and orders" },
    { href: "https://www.fda.gov/news-events/press-announcements/fda-grants-marketing-authorization-inferior-vena-cava-filter-removal-device", label: "FDA press announcement: marketing authorization for IVC filter removal device (2014 safety communication background)" },
  ],
  "average-nec-baby-formula-settlement-2026": [
    { href: "https://www.ilnd.uscourts.gov/mdl-details.aspx?Lbz1nwUsE4JWF/IQJN6GpA==", label: "U.S. District Court (N.D. Ill.): MDL 3026 preterm infant formula / NEC litigation" },
    { href: "https://www.aap.org/en/patient-care/necrotizing-enterocolitis-nec/", label: "American Academy of Pediatrics: necrotizing enterocolitis (NEC) in preterm infants" },
    { href: "https://www.fda.gov/news-events/press-announcements/fda-raises-concerns-about-probiotic-products-sold-use-hospitalized-preterm-infants", label: "FDA press announcement: probiotic products sold for use in hospitalized preterm infants" },
  ],
  "average-suboxone-settlement-2026": [
    { href: "https://www.fda.gov/drugs/drug-safety-and-availability/fda-warns-about-dental-problems-buprenorphine-medicines-dissolved-mouth-treat-opioid-use-disorder", label: "FDA drug safety communication: dental problems with buprenorphine medicines dissolved in the mouth" },
    { href: "https://oag.ca.gov/news/press-releases/attorney-general-bonta-announces-300-million-settlement-against-indivior", label: "California Attorney General: $300 million settlement against Indivior (Suboxone maker)" },
  ],
  "average-drunk-driving-accident-settlement-2026": [
    { href: "https://www.cdc.gov/impaired-driving/facts/index.html", label: "CDC: impaired driving facts" },
  ],
  "average-philips-cpap-settlement-2026": [
    { href: "https://www.philips.com/about/news-and-insights/results-press-release/philips-first-quarter-results-2024", label: "Philips Q1 2024 results release: Philips Respironics agreed to pay USD 1.1 billion under the settlement" },
    { href: "https://www.fda.gov/medical-devices/recalled-philips-ventilators-bipap-machines-and-cpap-machines/foam-testing-summary-recalled-philips-ventilators-bipap-machines-and-cpap-machines", label: "FDA: foam testing summary for recalled Philips ventilators, BiPAP and CPAP machines" },
  ],
  "average-burn-injury-settlement-2026": [
    { href: "https://www.ameriburn.org/prevention/burn-incidence-and-treatment-in-the-united-states", label: "American Burn Association: burn incidence and treatment in the United States fact sheet (secondary)" },
    { href: "https://www.cdc.gov/mmwr/preview/mmwrhtml/00000617.htm", label: "CDC MMWR: burn injuries in the United States" },
  ],
  "average-medical-malpractice-settlement-2026": [
    { href: "https://www.npdb.hrsa.gov/resources/publicData.jsp", label: "HRSA National Practitioner Data Bank: public use data file on medical malpractice payments" },
    { href: "https://www.npdb.hrsa.gov/", label: "HRSA National Practitioner Data Bank (medical malpractice payment reporting)" },
  ],
  "average-nursing-home-abuse-settlement-2026": [
    { href: "https://www.justice.gov/elderjustice/video/identifying-and-investigating-abuse-occurring-long-term-care-facilities", label: "U.S. Department of Justice Elder Justice Initiative: identifying and investigating abuse in long-term care facilities" },
    { href: "https://www.medicare.gov/care-compare/?redirect=true&providerType=NursingHome", label: "Medicare.gov Care Compare: find nursing homes including rehab services" },
  ],
  "average-hernia-mesh-settlement-2026": [
    { href: "https://investors.bd.com/news-events/press-releases/detail/852/bd-reaches-agreement-to-resolve-vast-majority-of-hernia-litigation", label: "BD press release: agreement to resolve vast majority of hernia litigation" },
    { href: "https://www.fda.gov/medical-devices/implants-and-prosthetics/surgical-mesh-used-hernia-repair", label: "FDA: surgical mesh used for hernia repair" },
  ],
  "average-afff-settlement-2026": [
    { href: "https://investors.3m.com/news-events/press-releases/detail/1836/3m-settlement-with-public-water-suppliers-to-address-pfas", label: "3M press release: settlement with public water suppliers to address PFAS" },
    { href: "https://www.epa.gov/sdwa/and-polyfluoroalkyl-substances-pfas", label: "EPA: PFAS national primary drinking water regulation (PFOA and PFOS)" },
  ],
  "average-roundup-settlement-2026": [
    { href: "https://www.bayer.com/media/en-us/monsanto-announces-roundup-class-settlement-agreement-to-resolve-current-and-future-claims/", label: "Bayer / Monsanto press release: Roundup class settlement agreement" },
    { href: "https://www.epa.gov/newsreleases/epa-and-hhs-announce-new-scientific-partnership-strengthen-glyphosate-review", label: "EPA: new scientific partnership to strengthen glyphosate review" },
  ],
  "average-talc-powder-settlement-2026": [
    { href: "https://www.jnj.com/media-center/press-releases/johnson-johnson-announces-a-proposed-resolution-of-ovarian-talc-litigation", label: "Johnson & Johnson press release: proposed resolution of ovarian talc litigation" },
    { href: "https://www.fda.gov/cosmetics/cosmetic-ingredients/talc", label: "FDA: talc in cosmetics and asbestos testing" },
  ],
  "average-paraquat-settlement-2026": [
    { href: "https://www.epa.gov/ingredients-used-pesticide-products/paraquat-dichloride", label: "EPA: paraquat dichloride pesticide review" },
    { href: "https://www.epa.gov/pesticides/epa-finalizes-new-stronger-safety-measures-pesticide-paraquat", label: "EPA: stronger safety measures for the pesticide paraquat" },
    { href: "https://www.syngenta.com/media/paraquat-in-the-media", label: "Syngenta: paraquat in the media (company position page)" },
  ],
  "average-depo-provera-settlement-2026": [
    { href: "https://www.accessdata.fda.gov/drugsatfda_docs/label/2025/020246s074lbl021583s045lbl.pdf", label: "FDA-approved Depo-Provera label (2025, meningioma warning) (PDF)" },
    { href: "https://www.flnd.uscourts.gov/mdl3140-orders-by-date", label: "U.S. District Court (N.D. Fla.): Depo-Provera liability litigation MDL No. 3140 orders" },
  ],
  "average-camp-lejeune-settlement-2026": [
    { href: "https://www.justice.gov/civil/camp-lejeune-justice-act-claims", label: "U.S. Department of Justice: Camp Lejeune Justice Act claims" },
    { href: "https://www.atsdr.cdc.gov/camp-lejeune/index.html", label: "ATSDR: Camp Lejeune drinking water contamination" },
  ],
  "average-whiplash-settlement-2026": [
    { href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC1739736/", label: "Peer-reviewed cohort study: whiplash following rear-end collisions (PMC/NIH)" },
  ],
  "bicycle-accident-settlement-amounts-2026": [
    { href: "https://www.cdc.gov/pedestrian-bike-safety/about/bicycle-safety.html", label: "CDC: bicycle safety and bicyclist deaths" },
  ],
  "insurance-company-lowball-settlement-offer-2026": [
    { href: "https://content.naic.org/sites/default/files/model-law-900.pdf", label: "NAIC Model Law 900: Unfair Claims Settlement Practices Act (PDF)" },
  ],
  "average-dog-bite-settlement-2026": [
    { href: "https://www.cdc.gov/mmwr/volumes/72/wr/mm7236a6.htm", label: "CDC MMWR QuickStats: deaths resulting from being bitten or struck by a dog" },
  ],
  "hit-by-a-drunk-driver-settlement-2026": [
    { href: "https://www.cdc.gov/impaired-driving/facts/index.html", label: "CDC: impaired driving facts and deaths" },
  ],
  "rear-end-accident-settlement-amounts-2026": [
    { href: "https://www.iihs.org/news/detail/front-crash-prevention-slashes-police-reported-rear-end-crashes", label: "IIHS study: front crash prevention slashes police-reported rear-end crashes" },
  ],
  "uber-accident-settlement-2026": [
    { href: "https://www.uber.com/us/en/drive/insurance/", label: "Uber: insurance for rideshare drivers (coverage by trip phase)" },
  ],
  "wrongful-death-lawsuit-settlement-2026": [
    { href: "https://www.law.cornell.edu/wex/wrongful_death_action", label: "Cornell Legal Information Institute: wrongful death action (secondary legal reference)" },
    { href: "https://www.cdc.gov/nchs/nvss/leading-causes-of-death.htm", label: "CDC National Center for Health Statistics: leading causes of death" },
  ],
  "average-slip-and-fall-settlement-2026": [
    { href: "https://www.cdc.gov/falls/data-research/facts-stats/", label: "CDC: facts about falls in older adults" },
  ],
  "average-pedestrian-accident-settlement-2026": [
    { href: "https://www.cdc.gov/pedestrian-bike-safety/about/pedestrian-safety.html", label: "CDC: pedestrian safety and pedestrian deaths" },
    { href: "https://www.cdc.gov/mmwr/volumes/74/wr/mm7408a2.htm", label: "CDC MMWR: pedestrian and overall road traffic crash deaths" },
  ],
  "average-motorcycle-accident-settlement-2026": [
    { href: "https://www.cdc.gov/pedestrian-bike-safety/about/index.html", label: "CDC: pedestrian, bicycle and motorcycle safety" },
    { href: "https://archive.cdc.gov/www_cdc_gov/policy/hi5/motorcycleinjury/index.html", label: "CDC: motorcycle injury prevention and helmet laws" },
  ],
  "construction-accident-settlement-third-party-lawsuit-math": [
    { href: "https://www.osha.gov/fatalities", label: "OSHA: fatality inspection data for construction and other industries" },
  ],
  "jones-act-vs-lhwca-offshore-injury-settlement-math": [
    { href: "https://www.dol.gov/agencies/owcp/dlhwc/FAQ/lsfaqs", label: "U.S. Department of Labor: Longshore and Harbor Workers' Compensation Act FAQs" },
    { href: "https://www.law.cornell.edu/uscode/text/46/30104", label: "46 U.S. Code section 30104: personal injury to or death of seamen (Jones Act) via Cornell LII (secondary host of primary statute)" },
  ],
  "average-mesothelioma-settlement-2026": [
    { href: "https://www.cancer.gov/types/mesothelioma", label: "National Cancer Institute: mesothelioma" },
    { href: "https://www.epa.gov/sites/default/files/2016-10/documents/asbestos.pdf", label: "EPA: asbestos health effects fact sheet (PDF)" },
  ],
  "average-car-accident-settlement-2026": [
    { href: "https://www.iihs.org/research-areas/fatality-statistics", label: "IIHS fatality statistics (passenger vehicle crash deaths)" },
    { href: "https://www.cdc.gov/transportation-safety/index.html", label: "CDC: transportation safety and motor vehicle crash deaths" },
  ],
  "average-truck-accident-settlement-2026": [
    { href: "https://www.iihs.org/research-areas/fatality-statistics/detail/large-trucks", label: "IIHS fatality statistics: large trucks" },
    { href: "https://www.osha.gov/trucking-industry", label: "OSHA: trucking industry overview and worker safety" },
  ],
  "personal-injury-settlement-timeline-month-by-month": [
    { href: "https://www.uscourts.gov/data-table-topics/civil", label: "U.S. Courts: civil caseload statistics data tables" },
  ],
  "workers-compensation-settlement-payout-math": [
    { href: "https://www.dol.gov/general/topic/workcomp", label: "U.S. Department of Labor: workers' compensation" },
    { href: "https://www.bls.gov/news.release/pdf/osh.pdf", label: "Bureau of Labor Statistics: employer-reported workplace injuries and illnesses (PDF)" },
  ],
  "chapter-7-vs-chapter-13-the-math-that-decides": [
    { href: "https://www.uscourts.gov/services-forms/bankruptcy/bankruptcy-basics/chapter-7-bankruptcy-basics", label: "U.S. Courts: Chapter 7 bankruptcy basics (liquidation, eligibility, discharge)" },
    { href: "https://www.uscourts.gov/services-forms/bankruptcy/bankruptcy-basics/chapter-13-bankruptcy-basics", label: "U.S. Courts: Chapter 13 bankruptcy basics (3-5 year repayment plan)" },
  ],
  "divorce-attorney-consultation-document-checklist": [
    { href: "https://selfhelp.courts.ca.gov/divorce", label: "California Courts Self-Help: the divorce process, forms and financial disclosures" },
    { href: "https://www.irs.gov/publications/p504", label: "IRS Publication 504: Divorced or Separated Individuals (property, support, filing status)" },
  ],
  "divorce-mediation-vs-litigation-cost-math": [
    { href: "https://selfhelp.courts.ca.gov/mediation", label: "California Courts Self-Help: what to expect from family court mediation" },
    { href: "https://statutes.capitol.texas.gov/Docs/CP/htm/CP.154.htm", label: "Texas Civil Practice and Remedies Code Chapter 154: mediation and alternative dispute resolution procedures" },
  ],
  "estate-planning-attorney-fees-will-vs-trust-cost-math": [
    { href: "https://www.irs.gov/businesses/small-businesses-self-employed/estate-tax", label: "IRS: estate tax basics, filing thresholds and portability" },
    { href: "https://selfhelp.courts.ca.gov/probate", label: "California Courts Self-Help: guide to property after someone dies (probate vs non-probate transfers)" },
  ],
  "how-long-does-a-mesothelioma-lawsuit-take-2026": [
    { href: "https://www.cancer.gov/types/mesothelioma", label: "National Cancer Institute: malignant mesothelioma \u2014 treatment and prognosis" },
    { href: "https://www.publichealth.va.gov/exposures/asbestos/", label: "U.S. Department of Veterans Affairs: asbestos exposure and VA benefits" },
  ],
  "how-long-does-a-truck-accident-lawsuit-take": [
    { href: "https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-395/subpart-A/section-395.3", label: "eCFR 49 CFR 395.3: federal hours-of-service limits for truck drivers" },
    { href: "https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-387/subpart-C/section-387.9", label: "eCFR 49 CFR 387.9: minimum insurance levels for motor carriers" },
  ],
  "how-long-does-divorce-take-timeline-month-by-month": [
    { href: "https://statutes.capitol.texas.gov/Docs/FA/htm/FA.6.htm", label: "Texas Family Code Chapter 6: suit for dissolution of marriage (60-day waiting period, Sec. 6.702)" },
    { href: "https://selfhelp.courts.ca.gov/divorce", label: "California Courts Self-Help: the divorce process and timeline (six-month waiting period)" },
  ],
  "how-long-does-probate-take-timeline-state-by-state": [
    { href: "https://selfhelp.courts.ca.gov/probate", label: "California Courts Self-Help: guide to property after someone dies (probate timeline)" },
    { href: "https://www.flcourts.gov/Resources-Services/Court-Improvement/Family-Courts/Probate", label: "Florida Courts: probate \u2014 administration of estates in Florida" },
  ],
  "how-much-does-a-bed-bug-lawyer-cost-2026": [
    { href: "https://www.epa.gov/bedbugs", label: "U.S. EPA: bed bugs \u2014 identification, prevention and control" },
    { href: "https://www.epa.gov/bedbugs/bed-bug-laws-and-regulations", label: "U.S. EPA: bed bug laws and regulations by state" },
  ],
  "how-much-does-a-construction-accident-lawyer-cost-2026": [
    { href: "https://www.osha.gov/construction", label: "OSHA: construction industry safety and health topics" },
    { href: "https://www.osha.gov/data/commonstats", label: "OSHA: commonly used statistics \u2014 workplace fatality and injury data" },
  ],
  "how-much-does-a-dog-bite-lawyer-cost-2026": [
    { href: "https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0700-0799/0767/Sections/0767.04.html", label: "Florida Statutes Section 767.04: dog owner's liability for bites (official Online Sunshine)" },
    { href: "https://statutes.capitol.texas.gov/Docs/HS/htm/HS.822.htm", label: "Texas Health and Safety Code Chapter 822: regulation of animals \u2014 dangerous dog liability and insurance" },
  ],
  "how-much-does-a-lawyer-cost-in-kansas": [
    { href: "https://www.onetonline.org/link/summary/23-1011.00", label: "U.S. Department of Labor O*NET: lawyers \u2014 wages, outlook and job data (23-1011.00)" },
    { href: "https://ksbar.org/?pg=lrs_public", label: "Kansas Bar Association: Lawyer Referral Service \u2014 find an attorney" },
  ],
  "how-much-does-a-lawyer-cost-in-wisconsin": [
    { href: "https://www.onetonline.org/link/summary/23-1011.00", label: "U.S. Department of Labor O*NET: lawyers \u2014 wages, outlook and job data (23-1011.00)" },
    { href: "https://www.wicourts.gov/services/public/selfhelp/divorce.htm", label: "Wisconsin Court System Self-Help Law Center: divorce and family law forms and procedures" },
  ],
  "how-much-does-a-lyft-accident-lawyer-cost-2026": [
    { href: "https://www.cpuc.ca.gov/regulatory-services/licensing/transportation-licensing-and-analysis-branch/transportation-network-companies/tnc-insurance-requirements", label: "California Public Utilities Commission: insurance requirements for transportation network companies (periods 1-3, $1M coverage)" },
    { href: "https://statutes.capitol.texas.gov/Docs/OC/htm/OC.2402.htm", label: "Texas Occupations Code Chapter 2402: transportation network companies ($1 million insurance requirement)" },
  ],
  "how-much-does-a-pedestrian-accident-lawyer-cost-2026": [
    { href: "https://statutes.capitol.texas.gov/Docs/TN/htm/TN.552.htm", label: "Texas Transportation Code Chapter 552: pedestrians \u2014 rights and duties on roadways" },
    { href: "https://www.iihs.org/research-areas/pedestrians-and-bicyclists", label: "IIHS/HLDI: pedestrians and bicyclists \u2014 crash deaths and injury statistics" },
  ],
  "how-much-does-a-train-accident-lawyer-cost-2026": [
    { href: "https://www.govinfo.gov/link/uscode/45/51", label: "45 U.S.C. Section 51 (FELA): railroad carrier liability for employee injuries (official U.S. Code, govinfo PDF)" },
    { href: "https://www.ecfr.gov/current/title-49/subtitle-B/chapter-II/part-225", label: "eCFR 49 CFR Part 225: railroad accidents/incidents \u2014 reporting, classification and investigations" },
  ],
  "how-much-does-a-truck-accident-lawyer-cost-2026": [
    { href: "https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-387/subpart-C/section-387.9", label: "eCFR 49 CFR 387.9: minimum insurance levels for motor carriers ($750,000 and up)" },
    { href: "https://www.iihs.org/topics/large-trucks", label: "IIHS: large trucks \u2014 crash statistics and fatality data" },
  ],
  "how-much-does-an-oil-rig-injury-lawyer-cost-2026": [
    { href: "https://www.govinfo.gov/link/uscode/46/30104", label: "46 U.S.C. Section 30104 (Jones Act): seaman's personal injury action (official U.S. Code, govinfo PDF)" },
    { href: "https://www.ecfr.gov/current/title-20/chapter-VI/subchapter-A/part-702", label: "eCFR 20 CFR Part 702: Longshore and Harbor Workers' Compensation Act claims administration" },
  ],
  "how-much-does-bankruptcy-attorney-cost-2026": [
    { href: "https://www.uscourts.gov/services-forms/fees/bankruptcy-court-miscellaneous-fee-schedule", label: "U.S. Courts: bankruptcy court miscellaneous fee schedule (filing fees)" },
    { href: "https://www.justice.gov/ust/means-testing", label: "U.S. Trustee Program (DOJ): means testing \u2014 income limits that decide Chapter 7 vs 13" },
  ],
  "how-much-does-divorce-attorney-cost-2026": [
    { href: "https://www.onetonline.org/link/summary/23-1011.00", label: "U.S. Department of Labor O*NET: lawyers \u2014 wages, outlook and job data (23-1011.00)" },
    { href: "https://selfhelp.courts.ca.gov/divorce", label: "California Courts Self-Help: the divorce process, forms and fee waivers" },
  ],
  "how-much-does-dui-attorney-cost-2026": [
    { href: "https://statutes.capitol.texas.gov/Docs/PE/htm/PE.49.htm", label: "Texas Penal Code Chapter 49: intoxication and alcoholic beverage offenses (DWI penalties)" },
    { href: "https://madd.org/drunk-driving/", label: "MADD: drunk driving \u2014 impact, statistics and victim resources" },
  ],
  "how-much-does-immigration-attorney-cost-2026": [
    { href: "https://www.uscis.gov/g-1055", label: "USCIS Form G-1055: official fee schedule for immigration forms" },
    { href: "https://www.justice.gov/eoir/recognition-and-accreditation-program", label: "U.S. Department of Justice EOIR: recognition and accreditation program for legal representatives" },
  ],
  "how-much-does-probate-cost-in-florida": [
    { href: "https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0700-0799/0733/Sections/0733.617.html", label: "Florida Statutes Section 733.617: compensation of personal representative (official Online Sunshine)" },
    { href: "https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0700-0799/0733/Sections/0733.6171.html", label: "Florida Statutes Section 733.6171: compensation of attorneys for the personal representative" },
  ],
  "how-to-choose-bankruptcy-attorney": [
    { href: "https://www.uscourts.gov/services-forms/bankruptcy/bankruptcy-basics", label: "U.S. Courts: bankruptcy basics \u2014 chapters, eligibility and process" },
    { href: "https://www.justice.gov/ust/means-testing", label: "U.S. Trustee Program (DOJ): means testing \u2014 income limits that decide Chapter 7 vs 13" },
  ],
  "how-to-choose-bankruptcy-attorney-texas": [
    { href: "https://statutes.capitol.texas.gov/Docs/PR/htm/PR.42.htm", label: "Texas Property Code Chapter 42: personal property exemptions in bankruptcy and collection" },
    { href: "https://www.justice.gov/ust/means-testing", label: "U.S. Trustee Program (DOJ): means testing \u2014 income limits that decide Chapter 7 vs 13" },
  ],
  "how-to-choose-criminal-defense-attorney-california": [
    { href: "https://apps.calbar.ca.gov/attorney/LicenseeSearch/QuickSearch", label: "State Bar of California: attorney search \u2014 verify license and discipline history" },
    { href: "https://selfhelp.courts.ca.gov/criminal-court", label: "California Courts Self-Help: guide to criminal court in California" },
  ],
  "how-to-choose-divorce-attorney-texas": [
    { href: "https://www.txcourts.gov/programs-services/self-help/", label: "Texas Judicial Branch: self-help resources for family law cases" },
    { href: "https://statutes.capitol.texas.gov/Docs/FA/htm/FA.6.htm", label: "Texas Family Code Chapter 6: suit for dissolution of marriage" },
  ],
  "how-to-choose-dui-attorney": [
    { href: "https://statutes.capitol.texas.gov/Docs/PE/htm/PE.49.htm", label: "Texas Penal Code Chapter 49: intoxication and alcoholic beverage offenses (DWI penalties)" },
    { href: "https://madd.org/drunk-driving/", label: "MADD: drunk driving \u2014 impact, statistics and victim resources" },
  ],
  "how-to-choose-estate-planning-attorney": [
    { href: "https://www.calbar.ca.gov/Attorneys/Legal-Specialization", label: "State Bar of California: legal specialization \u2014 certified specialists including estate planning" },
    { href: "https://www.irs.gov/businesses/small-businesses-self-employed/estate-tax", label: "IRS: estate tax basics, filing thresholds and portability" },
  ],
  "how-to-choose-immigration-attorney-avoid-notario-scam": [
    { href: "https://www.uscis.gov/avoid-scams/find-legal-services", label: "USCIS: find legal services and avoid immigration scams" },
    { href: "https://www.justice.gov/eoir/recognition-and-accreditation-program", label: "U.S. Department of Justice EOIR: recognition and accreditation program (who may legally represent you)" },
  ],
  "how-to-choose-personal-injury-lawyer": [
    { href: "https://apps.calbar.ca.gov/attorney/LicenseeSearch/QuickSearch", label: "State Bar of California: attorney search \u2014 verify license and discipline history" },
    { href: "https://www.govinfo.gov/link/uscode/28/2678", label: "28 U.S.C. Section 2678: attorney fee caps in Federal Tort Claims Act cases (official U.S. Code, govinfo PDF)" },
  ],
  "how-to-choose-real-estate-attorney-texas": [
    { href: "https://www.trec.texas.gov/public/consumer-information", label: "Texas Real Estate Commission: consumer guide \u2014 licensing, contracts and complaints" },
    { href: "https://statutes.capitol.texas.gov/Docs/PR/htm/PR.5.htm", label: "Texas Property Code Chapter 5: seller's disclosure notice (Sec. 5.008) and executory contracts" },
  ],
  "how-to-choose-workers-compensation-attorney": [
    { href: "https://www.dir.ca.gov/dwc/InjuredWorker.htm", label: "California Division of Workers' Compensation: injured worker guide \u2014 claims and attorney fees" },
    { href: "https://www.flhouse.gov/Statutes/2024/0440.34/", label: "Florida Statutes Section 440.34: attorney's fees in workers' compensation cases (fee schedule caps)" },
  ],
  "how-to-choose-workers-compensation-attorney-texas": [
    { href: "https://www.tdi.texas.gov/wc/employee/index.html", label: "Texas Department of Insurance, Division of Workers' Compensation: injured employee resources" },
    { href: "https://statutes.capitol.texas.gov/Docs/LA/htm/LA.406.htm", label: "Texas Labor Code Chapter 406: workers' compensation insurance coverage (subscriber vs non-subscriber)" },
  ],
  "how-to-fire-your-lawyer-switch-attorneys-mid-case": [
    { href: "https://www.calbar.ca.gov/Attorneys/Conduct-Discipline/Rules", label: "State Bar of California: rules of professional conduct governing attorneys" },
    { href: "https://www.calbar.ca.gov/Public/Complaints-Claims/Fee-Disputes", label: "State Bar of California: resolve a fee dispute \u2014 mandatory fee arbitration" },
  ],
  "hurt-on-an-oil-rig-jones-act-rights-30-day-checklist": [
    { href: "https://www.govinfo.gov/link/uscode/46/30104", label: "46 U.S.C. Section 30104 (Jones Act): seaman's personal injury action (official U.S. Code, govinfo PDF)" },
    { href: "https://www.ecfr.gov/current/title-20/chapter-VI/subchapter-A/part-702", label: "eCFR 20 CFR Part 702: Longshore and Harbor Workers' Compensation Act claims administration" },
  ],
  "personal-injury-lawyer-contingency-fee-math": [
    { href: "https://www.govinfo.gov/link/uscode/28/2678", label: "28 U.S.C. Section 2678: attorney fee caps in Federal Tort Claims Act cases (official U.S. Code, govinfo PDF)" },
    { href: "https://www.calbar.ca.gov/Public/Complaints-Claims/Fee-Disputes", label: "State Bar of California: resolve a fee dispute \u2014 mandatory fee arbitration" },
  ],
  "probate-attorney-fees-state-by-state-cost-math": [
    { href: "https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0700-0799/0733/Sections/0733.6171.html", label: "Florida Statutes Section 733.6171: compensation of attorneys for the personal representative" },
    { href: "https://selfhelp.courts.ca.gov/probate", label: "California Courts Self-Help: guide to property after someone dies (probate costs)" },
  ],
  "questions-to-ask-before-hiring-criminal-defense-attorney": [
    { href: "https://apps.calbar.ca.gov/attorney/LicenseeSearch/QuickSearch", label: "State Bar of California: attorney search \u2014 verify license and discipline history before hiring" },
    { href: "https://www.uscourts.gov/administration-policies/judiciary-policies/guidelines-administering-cja-and-related-statutes-6/", label: "U.S. Courts: Criminal Justice Act panel attorney compensation guidelines" },
  ],
  "questions-to-ask-divorce-attorney-before-hiring": [
    { href: "https://www.txcourts.gov/programs-services/self-help/", label: "Texas Judicial Branch: self-help resources for family law cases" },
    { href: "https://www.irs.gov/publications/p504", label: "IRS Publication 504: Divorced or Separated Individuals (tax questions to raise with your attorney)" },
  ],
  "real-estate-attorney-fees-for-sale-by-owner": [
    { href: "https://www.consumerfinance.gov/owning-a-home/closing-disclosure/", label: "CFPB: closing disclosure explainer \u2014 reviewing your final loan and closing costs" },
    { href: "https://www.irs.gov/taxtopics/tc701", label: "IRS Topic No. 701: sale of your home \u2014 capital gains exclusion rules" },
  ],
  "remote-worker-workers-comp-claim-home-office-injury-guide": [
    { href: "https://www.osha.gov/enforcement/directives/cpl-02-00-125", label: "OSHA directive CPL 02-00-125: home-based worksites \u2014 employer duties and recordkeeping" },
    { href: "https://www.dir.ca.gov/dwc/InjuredWorker.htm", label: "California Division of Workers' Compensation: injured worker guide \u2014 filing a claim" },
  ],
  "retainer-agreement-clauses-to-read-before-signing": [
    { href: "https://www.calbar.ca.gov/Attorneys/Conduct-Discipline/Rules", label: "State Bar of California: rules of professional conduct governing attorneys and fee agreements" },
    { href: "https://www.calbar.ca.gov/Public/Complaints-Claims/Fee-Disputes", label: "State Bar of California: resolve a fee dispute \u2014 mandatory fee arbitration" },
  ],
  "small-claims-court-vs-hiring-lawyer-dollar-math": [
    { href: "https://selfhelp.courts.ca.gov/small-claims", label: "California Courts Self-Help: the small claims process \u2014 limits, filing and hearings" },
    { href: "https://www.txcourts.gov/programs-services/self-help/", label: "Texas Judicial Branch: self-help resources including justice court (small claims) cases" },
  ],
  "truck-accident-vs-car-accident-lawsuit-differences": [
    { href: "https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-387/subpart-C/section-387.9", label: "eCFR 49 CFR 387.9: minimum insurance levels for motor carriers vs personal auto policies" },
    { href: "https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-395/subpart-A/section-395.3", label: "eCFR 49 CFR 395.3: federal hours-of-service limits for truck drivers" },
  ],
  "what-to-do-after-car-accident-legal-checklist": [
    { href: "https://www.dmv.ca.gov/portal/vehicle-registration/accident-reporting/", label: "California DMV: report of traffic accident occurring in California (SR-1 requirement)" },
    { href: "https://www.insurance.ca.gov/01-consumers/105-type/95-guides/01-auto/", label: "California Department of Insurance: automobile consumer guides \u2014 claims and coverage" },
  ],
  "what-to-do-after-dog-bite-legal-checklist": [
    { href: "https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0700-0799/0767/Sections/0767.04.html", label: "Florida Statutes Section 767.04: dog owner's liability for bites (official Online Sunshine)" },
    { href: "https://www.dshs.texas.gov/rabies", label: "Texas Department of State Health Services: rabies \u2014 what to do after an animal bite" },
  ],
  "what-to-do-after-dui-arrest-72-hour-checklist": [
    { href: "https://statutes.capitol.texas.gov/Docs/PE/htm/PE.49.htm", label: "Texas Penal Code Chapter 49: intoxication and alcoholic beverage offenses (DWI penalties)" },
    { href: "https://madd.org/drunk-driving/", label: "MADD: drunk driving \u2014 impact, statistics and victim resources" },
  ],
  "what-to-do-after-slip-and-fall-accident-checklist": [
    { href: "https://acl.gov/programs/health-wellness/falls-prevention", label: "Administration for Community Living (HHS): Falls Prevention Program" },
    { href: "https://www.osha.gov/walking-working-surfaces", label: "OSHA: walking-working surfaces standard and slip, trip and fall prevention" },
  ],
  "what-to-do-after-truck-accident-72-hour-checklist": [
    { href: "https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-395/subpart-A/section-395.3", label: "eCFR 49 CFR 395.3: federal hours-of-service limits (driver log evidence)" },
    { href: "https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-387/subpart-C/section-387.9", label: "eCFR 49 CFR 387.9: minimum insurance levels for motor carriers" },
  ],
  "what-to-do-after-workplace-injury-legal-checklist": [
    { href: "https://www.osha.gov/workers", label: "OSHA: worker rights and protections \u2014 reporting injuries without retaliation" },
    { href: "https://www.osha.gov/report", label: "OSHA: report a fatality or severe injury to OSHA" },
  ],
  "who-keeps-the-house-in-divorce-buyout-vs-sell-math": [
    { href: "https://www.irs.gov/publications/p504", label: "IRS Publication 504: Divorced or Separated Individuals (property transfers and home sale)" },
    { href: "https://www.consumerfinance.gov/data-research/research-reports/homeowners-face-problems-with-mortgage-companies-after-divorce-or-death-of-a-loved-one/", label: "CFPB Issue Spotlight: homeowners face problems with mortgage companies after divorce (assumption vs refinance)" },
  ],
  "workers-comp-claim-denied-appeal-timeline-payout-math-2026": [
    { href: "https://www.tdi.texas.gov/wc/employee/dispute.html", label: "Texas Department of Insurance, Division of Workers' Compensation: dispute resolution for injured employees" },
    { href: "https://www.dir.ca.gov/dwc/InjuredWorker.htm", label: "California Division of Workers' Compensation: injured worker guide \u2014 disputes and appeals" },
  ],
};
