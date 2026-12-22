/**
 * Verified external primary sources per settlement article slug.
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
};
