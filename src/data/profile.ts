export interface DoseTier {
  id: string
  dose: string
  numeric: number
  label: string
  duration: string
  animals: string
  mortality: string
  systemicToxicity: string
  endpoints: {
    label: string
    status: string
    note: string
    score: number
  }[]
  summary: string
}

export interface LabSkill {
  id: string
  name: string
  shortLabel: string
  mw: string
  lanePosition: string
  bandTop: number
  secondaryBandTop?: number
  bandHeight: number
  category: string
  summary: string
  highlights: string[]
  source: string
}

export interface TimelineEntry {
  id: string
  kind: 'education' | 'volunteering'
  title: string
  institution: string
  period: string
  detail: string
  metric?: string
}

export interface PharmaSector {
  id: string
  title: string
  shortTitle: string
  badge: string
  targetRoles: string[]
  headline: string
  pitch: string
  evidence: { label: string; detail: string }[]
  competencies: string[]
}

export const PROFILE = {
  monogram: 'FL',
  logo: '/assets/logo.webp',
  logoPng: '/assets/logo.png',
  name: 'Farjana Fardous Likha',
  firstName: 'Farjana',
  lastName: 'Fardous Likha',
  roleBadge: 'B.Pharm (Hons) · School of Pharmacy, BRAC University',
  headlineTop: 'Precision pharmacy,',
  headlineBottom: 'from bench to plant.',
  tagline: 'Aspiring Pharmacist · Quality, R&D & Pharmaceutical Operations',
  summary:
    'Final-semester Bachelor of Pharmacy (Hons) candidate at the School of Pharmacy, BRAC University, combining rigorous preclinical toxicology research with regulated EU-GMP industrial training and multi-year executive leadership.',
  detailedBio: [
    'Trained at the intersection of pharmaceutical sciences, molecular biology, and industrial quality systems, I bring a rare blend of laboratory rigor and executive communication. My undergraduate honors thesis under Dr. Farhana Alam Ripa (PhD) evaluated the 28-day sub-acute oral toxicity of Senna siamea bark methanolic extract under OECD Guideline 407, establishing a clear safety profile across three dose tiers (312.5–1250 mg/kg/day) — work I am now extending to other indigenous medicinal plants.',
    'Beyond academic research, my in-plant training at Nevian Lifescience PLC (formerly Novartis Bangladesh Ltd., an EU-GMP & ANVISA-certified facility) grounded me in real-world pharmaceutical manufacturing, in-process quality controls (IPQC), and documentation discipline. Paired with molecular diagnostics training (PCR, primer design, DNA extraction, agarose gel electrophoresis) and executive roles as Additional Director of BULDF and Secretary of BUReD, I am ready to contribute immediately across Quality Control, Quality Assurance, Production, R&D, Regulatory Affairs, and Pharmaceutical Marketing (PMD).',
  ],
  location: 'Dhaka, Bangladesh',
  email: 'farjanalikha26@gmail.com',
  linkedin: 'https://www.linkedin.com/in/farjana-fardous-likha',
  linkedinDisplay: 'linkedin.com/in/farjana-fardous-likha',
  instagram: 'https://www.instagram.com/farjanalikha',
  instagramDisplay: '@farjanalikha',
  facebook: 'https://www.facebook.com/share/1EDJn79aBx/',
  cvUrl: '/assets/Farjana_Fardous_Likha_CV.pdf',
  cvDownloadName: 'Farjana_Fardous_Likha_CV.pdf',
  portrait: '/assets/portrait-hero.webp',
  portraitFallback: '/assets/portrait-hero.jpg',
  sennaArtwork: '/assets/senna-botanical.webp',
  labGmpArtwork: '/assets/lab-gmp-bg.webp',
} as const

export const HERO_METRICS = [
  { value: '2', label: 'In-Vivo Studies', sub: 'Preclinical medicinal plant safety' },
  { value: '28', unit: 'd', label: 'OECD Guideline 407', sub: 'Sub-acute oral protocol' },
  { value: 'EU-GMP', label: 'Plant Training', sub: 'Nevian Lifescience PLC' },
  { value: '5', label: 'Pharma Sectors', sub: 'QC · QA · Prod · R&D · PMD' },
  { value: '5.00', label: 'HSC & SSC GPA', sub: 'Board distinction record' },
] as const

export const PHARMA_SECTORS: PharmaSector[] = [
  {
    id: 'qc-qa',
    title: 'Quality Control & Quality Assurance',
    shortTitle: 'QC / QA',
    badge: 'EU-GMP & GLP Ready',
    targetRoles: ['QC Officer', 'QA Executive', 'Validation & Compliance Associate'],
    headline: 'Analytical accuracy backed by EU-GMP & ANVISA plant exposure.',
    pitch:
      'Trained on contamination-controlled molecular workflows (DNA extraction, PCR, gel electrophoresis) and exposed to EU-GMP in-process quality controls (IPQC) at Nevian Lifescience PLC. Disciplined in SOP adherence, batch-record accuracy, and deviation-free laboratory execution.',
    evidence: [
      { label: 'Industrial Exposure', detail: 'Observed IPQC & quality operations at Nevian Lifescience PLC (Sept 2026)' },
      { label: 'Analytical Lab Precision', detail: 'Rufaida Research Foundation certification in PCR & Gel Electrophoresis' },
      { label: 'Protocol Discipline', detail: '28-day daily logging & monitoring under OECD Guideline 407' },
    ],
    competencies: ['EU-GMP Principles', 'In-Process Controls (IPQC)', 'Documentation & Data Integrity', 'Analytical Troubleshooting'],
  },
  {
    id: 'production',
    title: 'Pharmaceutical Production & Operations',
    shortTitle: 'Production',
    badge: 'cGMP Manufacturing',
    targetRoles: ['Production Officer', 'Manufacturing Executive', 'Process Operations Trainee'],
    headline: 'Production-floor awareness with cross-functional team coordination.',
    pitch:
      'Directly observed automated dosage-form manufacturing and quality-integrated production workflows at an internationally accredited facility (formerly Novartis Bangladesh). Combines B.Pharm formulation knowledge with proven organizational execution from leading university teams.',
    evidence: [
      { label: 'Plant Floor Training', detail: 'Hands-on observation of EU-GMP manufacturing lines at Tongi facility' },
      { label: 'Operational Leadership', detail: 'Additional Director at BULDF — coordinated large-scale structured programs' },
      { label: 'Process Reliability', detail: 'Zero-error execution across multi-week experimental schedules' },
    ],
    competencies: ['cGMP Production Flow', 'Cross-Team Coordination', 'Time & Shift Discipline', 'Process Documentation'],
  },
  {
    id: 'marketing',
    title: 'Pharma Marketing, PMD & Medical Affairs',
    shortTitle: 'Marketing & PMD',
    badge: 'Science × Strategy',
    targetRoles: ['Product Executive (PMD)', 'Medical Information Officer', 'Brand & Marketing Associate'],
    headline: 'Translating complex pharmacology into clear, persuasive scientific value.',
    pitch:
      'Strong pharmaceutical science foundation paired with years of executive communication, public speaking, and stakeholder engagement as Additional Director (BULDF) and Secretary (BUReD). Able to bridge clinical evidence, literature synthesis, and impactful brand/product presentations.',
    evidence: [
      { label: 'Executive Communication', detail: 'Led student leadership initiatives & workshops at BULDF (2024–2025)' },
      { label: 'Scientific Storytelling', detail: 'Defended B.Pharm thesis & coordinated research culture at BUReD' },
      { label: 'Presentation Suite', detail: 'Proficient in PowerPoint, Excel data reporting, and Word technical briefs' },
    ],
    competencies: ['Scientific Detailing', 'Clinical Literature Synthesis', 'Stakeholder Persuasion', 'Executive Presentations'],
  },
  {
    id: 'rnd',
    title: 'R&D, Formulation & Preclinical Pharmacology',
    shortTitle: 'R&D / Lab',
    badge: 'OECD & Molecular',
    targetRoles: ['R&D Executive', 'Preclinical Research Associate', 'Formulation Scientist Trainee'],
    headline: 'Proven end-to-end execution from botanical extraction to in-vivo validation.',
    pitch:
      'Experienced across the full preclinical pipeline: plant extraction, dose-tier formulation (312.5–1250 mg/kg/day), animal handling, behavioral/physiological endpoint tracking, and molecular biology diagnostics. Currently expanding research across indigenous medicinal flora.',
    evidence: [
      { label: 'Completed Thesis', detail: 'Sub-acute toxicity of Senna siamea bark under Dr. Farhana Alam Ripa, PhD' },
      { label: 'Ongoing Investigation', detail: 'Acute & sub-acute toxicity profiling of local medicinal plants (2026–Present)' },
      { label: 'Genomics Toolkit', detail: 'Primer design, DNA isolation, PCR amplification & gel visualization' },
    ],
    competencies: ['OECD 407 Study Design', 'Methanolic Plant Extraction', 'In-Vivo Animal Handling', 'PCR & Molecular Assays'],
  },
  {
    id: 'regulatory',
    title: 'Regulatory Affairs & Pharmacovigilance',
    shortTitle: 'Regulatory / PV',
    badge: 'Safety & Compliance',
    targetRoles: ['Regulatory Affairs Officer', 'Pharmacovigilance Associate', 'Drug Safety Trainee'],
    headline: 'Safety-first mindset grounded in international OECD & EU-GMP standards.',
    pitch:
      'Toxicology research centers directly on identifying adverse events, systemic safety margins, and dose-response thresholds — the core of pharmacovigilance and regulatory dossier preparation. Familiar with EU-GMP and ANVISA quality expectations.',
    evidence: [
      { label: 'Safety Assessment', detail: 'Systematic monitoring of mortality, locomotor & intake safety endpoints' },
      { label: 'Global Standards', detail: 'Direct exposure to OECD 407 guidelines & EU-GMP/ANVISA environments' },
      { label: 'Technical Writing', detail: 'Structured scientific reporting in proficient English & native Bengali' },
    ],
    competencies: ['Adverse Event Monitoring', 'OECD & GMP Frameworks', 'Dossier & Literature Review', 'Risk-Benefit Analysis'],
  },
]

export const THESIS_DATA = {
  eyebrow: 'B.Pharm Honors Thesis · Completed 2026',
  title: 'Sub-acute Toxicity of Methanolic Extract of Senna siamea Bark',
  latinName: 'Senna siamea (syn. Cassia siamea)',
  institution: 'School of Pharmacy, BRAC University',
  supervisor: 'Dr. Farhana Alam Ripa, PhD',
  supervisorRole: 'Associate Professor, Department of Pharmacy · Phytochemistry & Medicinal Plants',
  protocol: 'OECD Guideline 407 · 28-Day Repeated Oral Dose',
  model: 'Swiss Albino Mice',
  status: 'Completed 2026',
  outcomeHeadline: 'Favourable sub-acute safety profile established across all three dose tiers.',
  outcomeBody:
    'Daily oral administration over 28 consecutive days demonstrated zero mortality and no observable major systemic toxicity across low, medium, and high dose regimens (312.5–1250 mg/kg/day), supporting the therapeutic safety margin of Senna siamea bark preparations and guiding further organ-level research.',
  phytochemicals: [
    { name: 'Barakol', role: 'Marker pyridine derivative · CNS & hepatic focus' },
    { name: 'Flavonoids', role: 'Polyphenolic antioxidants' },
    { name: 'Anthraquinones', role: 'Characteristic Senna metabolites' },
    { name: 'Alkaloids', role: 'Bioactive nitrogenous compounds' },
    { name: 'Saponins', role: 'Surface-active glycosides' },
    { name: 'Tannins', role: 'Astringent polyphenolic fraction' },
  ],
  doses: [
    {
      id: 'low',
      dose: '312.5',
      numeric: 312.5,
      label: 'Low Dose Tier',
      duration: 'Day 1 → Day 28',
      animals: 'Swiss albino mice (oral gavage)',
      mortality: '0% Mortality',
      systemicToxicity: 'None Observed',
      summary:
        'Baseline repeated-dose exposure assessing physiological tolerance, feeding patterns, and early behavioral stability over 4 weeks.',
      endpoints: [
        { label: 'Survival Rate', status: '100% Intact', note: 'Zero treatment-related lethality', score: 100 },
        { label: 'Locomotor Activity', status: 'Normal', note: 'Steady exploratory behavior', score: 96 },
        { label: 'Feed & Water Intake', status: 'Balanced', note: 'Consistent daily consumption', score: 95 },
        { label: 'Body Weight Trend', status: 'Healthy', note: 'Expected physiological trajectory', score: 97 },
      ],
    },
    {
      id: 'mid',
      dose: '625',
      numeric: 625,
      label: 'Intermediate Dose Tier',
      duration: 'Day 1 → Day 28',
      animals: 'Swiss albino mice (oral gavage)',
      mortality: '0% Mortality',
      systemicToxicity: 'None Observed',
      summary:
        'Two-fold escalated regimen testing cumulative sub-acute response, sustained weight gain, and signs of CNS or metabolic perturbation.',
      endpoints: [
        { label: 'Survival Rate', status: '100% Intact', note: 'Zero treatment-related lethality', score: 100 },
        { label: 'Locomotor Activity', status: 'Normal', note: 'No overt sedation or agitation', score: 94 },
        { label: 'Feed & Water Intake', status: 'Balanced', note: 'Stable hydration & appetite', score: 93 },
        { label: 'Body Weight Trend', status: 'Healthy', note: 'Normal growth maintained', score: 95 },
      ],
    },
    {
      id: 'high',
      dose: '1250',
      numeric: 1250,
      label: 'High Dose Tier',
      duration: 'Day 1 → Day 28',
      animals: 'Swiss albino mice (oral gavage)',
      mortality: '0% Mortality',
      systemicToxicity: 'None Observed',
      summary:
        'Upper-bound four-fold oral exposure stress-testing systemic tolerability and safety margin under OECD Guideline 407 observation.',
      endpoints: [
        { label: 'Survival Rate', status: '100% Intact', note: 'No mortality through Day 28', score: 100 },
        { label: 'Locomotor Activity', status: 'Stable', note: 'No major neurobehavioral deficits', score: 92 },
        { label: 'Feed & Water Intake', status: 'Monitored', note: 'Within acceptable variation', score: 90 },
        { label: 'Body Weight Trend', status: 'Preserved', note: 'No severe weight decline', score: 93 },
      ],
    },
  ] satisfies DoseTier[],
} as const

export const ONGOING_RESEARCH = {
  badge: 'Ongoing · 2026 – Present',
  title: 'Acute and Sub-acute Toxicity of Local Medicinal Plants',
  institution: 'School of Pharmacy, BRAC University',
  summary:
    'Expanding preclinical in-vivo toxicology work to generate rigorous, evidence-based safety profiles supporting the rational therapeutic use of indigenous medicinal flora in Bangladesh.',
  focusAreas: ['In-vivo Safety Screening', 'Dose-Response Design', 'Ethnopharmacology', 'Preclinical Evidence'],
} as const

export const LAB_SKILLS: LabSkill[] = [
  {
    id: 'pcr',
    name: 'PCR & Primer Designing',
    shortLabel: 'PCR / PRM',
    mw: '750 bp',
    lanePosition: 'Lane 01',
    bandTop: 34,
    secondaryBandTop: 64,
    bandHeight: 8,
    category: 'Molecular Biology',
    summary:
      'Hands-on training in gene-specific primer design parameters (Tm, GC content, specificity) and conventional polymerase chain reaction workflows.',
    highlights: ['Primer Specificity & Tm Balance', 'Master Mix Preparation', 'Thermal Cycling Protocols'],
    source: 'Rufaida Research Foundation',
  },
  {
    id: 'dna',
    name: 'DNA Extraction',
    shortLabel: 'DNA EXT',
    mw: '1.5 kb',
    lanePosition: 'Lane 02',
    bandTop: 22,
    secondaryBandTop: 52,
    bandHeight: 9,
    category: 'Genomics Prep',
    summary:
      'Practical genomic DNA isolation covering cell lysis, purification, phase separation/washing, and sample preservation for downstream amplification.',
    highlights: ['Contamination-Controlled Handling', 'Lysis & Precipitation Steps', 'Template Readiness'],
    source: 'Rufaida Research Foundation',
  },
  {
    id: 'gel',
    name: 'Agarose Gel Electrophoresis',
    shortLabel: 'GEL ELEC',
    mw: '500 bp',
    lanePosition: 'Lane 03',
    bandTop: 46,
    secondaryBandTop: 72,
    bandHeight: 8,
    category: 'Analytical Visualization',
    summary:
      'Casting agarose gels, loading DNA ladders and amplicons, electrophoretic migration, and band size verification under UV transillumination.',
    highlights: ['Gel Matrix & Buffer Prep', 'DNA Ladder Calibration', 'UV Band Interpretation'],
    source: 'Rufaida Research Foundation',
  },
  {
    id: 'plant',
    name: 'Plant Extraction',
    shortLabel: 'PHYTO EXT',
    mw: '1.0 kb',
    lanePosition: 'Lane 04',
    bandTop: 29,
    secondaryBandTop: 58,
    bandHeight: 8,
    category: 'Phytochemistry',
    summary:
      'Botanical sample collection, shade-drying, pulverization, and methanolic crude extraction workflows supporting medicinal plant toxicity investigations.',
    highlights: ['Solvent Extraction (Methanol)', 'Crude Extract Preparation', 'Bark & Leaf Processing'],
    source: 'BRAC University Pharmacy Lab',
  },
  {
    id: 'invivo',
    name: 'In-vivo Testing & Animal Handling',
    shortLabel: 'IN-VIVO',
    mw: '300 bp',
    lanePosition: 'Lane 05',
    bandTop: 58,
    secondaryBandTop: 80,
    bandHeight: 7,
    category: 'Preclinical Toxicology',
    summary:
      'Ethical handling, oral dosing, physiological monitoring, locomotor observation, body-weight tracking, and survival assessment in Swiss albino mice.',
    highlights: ['OECD 407 Study Execution', 'Daily Dosing & Observation', 'Behavioral & Intake Logging'],
    source: 'B.Pharm Thesis · BRAC University',
  },
]

export const CERTIFICATION = {
  title: 'Skill Development Program',
  subtitle: 'PCR, Primer Designing, Agarose Gel Electrophoresis & DNA Extraction',
  issuer: 'Rufaida Research Foundation',
  issuerNote: 'Hands-on molecular diagnostics & genomics laboratory training, Bangladesh',
} as const

export const DIGITAL_AND_LANGUAGES = {
  software: ['Microsoft Word', 'Microsoft Excel', 'Microsoft PowerPoint'],
  competencies: ['Leadership', 'Time Management', 'Problem-Solving', 'Communication'],
  languages: [
    { name: 'Bengali', level: 'Native', pct: 100 },
    { name: 'English', level: 'Proficient', pct: 90 },
  ],
} as const

export const EXPERIENCE_AND_LEADERSHIP = [
  {
    id: 'nevian',
    kind: 'Industry · EU-GMP Manufacturing',
    title: 'In-plant Training',
    organization: 'Nevian Lifescience PLC',
    legacy: 'Formerly Novartis (Bangladesh) Ltd. · Radiant Pharma Group',
    location: 'Tongi, Gazipur · EU-GMP & ANVISA Certified Facility',
    period: 'September 2026',
    accent: 'emerald',
    description:
      'Observed EU-GMP-compliant pharmaceutical manufacturing workflows, in-process quality controls (IPQC), and quality assurance operations across automated production lines at a globally accredited facility supplying regulated markets.',
    tags: ['EU-GMP Compliance', 'Quality Operations', 'In-Process Controls', 'Industrial Pharmacy'],
  },
  {
    id: 'buldf',
    kind: 'Executive Leadership',
    title: 'Additional Director',
    organization: 'BRAC University Leadership Development Forum (BULDF)',
    legacy: 'Premier co-curricular leadership & community forum',
    location: 'BRAC University, Dhaka',
    period: 'Summer 2024 – Summer 2025',
    accent: 'brass',
    description:
      'Directed organizational initiatives alongside the forum’s executive board, planning and executing student-facing programs designed to cultivate leadership capability, collaboration, and public confidence.',
    tags: ['Executive Strategy', 'Program Operations', 'Team Leadership'],
  },
  {
    id: 'bured',
    kind: 'Research Leadership',
    title: 'Secretary',
    organization: 'BRAC University Research for Development Club (BUReD)',
    legacy: 'Formative early-era club leadership (club founded March 2022)',
    location: 'BRAC University, Dhaka',
    period: 'Summer 2023 – Summer 2024',
    accent: 'teal',
    description:
      'Coordinated student research initiatives, documentation, and interdisciplinary events — helping strengthen an active undergraduate research culture bridging academia and real-world inquiry.',
    tags: ['Research Coordination', 'Scientific Culture', 'Event Operations'],
  },
] as const

export const TIMELINE_ENTRIES: TimelineEntry[] = [
  {
    id: 'bpharm',
    kind: 'education',
    title: 'Bachelor of Pharmacy (Hons)',
    institution: 'School of Pharmacy, BRAC University',
    period: '2022 – Present',
    detail:
      'CGPA 2.96 / 4.00 (final result pending). Focused on medicinal plant toxicology, phytochemistry, pharmacology, and quality-focused pharmaceutical science.',
    metric: 'CGPA 2.96',
  },
  {
    id: 'hsc',
    kind: 'education',
    title: 'Higher Secondary Certificate (HSC) — Science',
    institution: 'Abdul Kadir Mollah City College, Narsingdi',
    period: '2020',
    detail: 'Graduated with highest board distinction in Science.',
    metric: 'GPA 5.00 / 5.00',
  },
  {
    id: 'ssc',
    kind: 'education',
    title: 'Secondary School Certificate (SSC) — Science',
    institution: 'Govt. Model Girls High School, Brahmanbaria',
    period: '2018',
    detail: 'Graduated with highest board distinction in Science.',
    metric: 'GPA 5.00 / 5.00',
  },
  {
    id: 'ihf',
    kind: 'volunteering',
    title: 'Volunteer — Annual Science Fair, “Joy of Innovation”',
    institution: 'It’s Humanity Foundation · BRAC University Multi-Purpose Hall',
    period: 'Nov 23, 2024',
    detail:
      'Supported the Universal Children’s Day science showcase bringing together 12 competing teams from 10 schools serving underprivileged communities.',
    metric: '12 Teams',
  },
  {
    id: 'orientation',
    kind: 'volunteering',
    title: 'Volunteer — Freshers’ Orientation',
    institution: 'BRAC University',
    period: 'Summer 2023',
    detail:
      'Guided incoming undergraduate students through campus onboarding, event logistics, and welcoming community activities.',
  },
  {
    id: 'robokickers',
    kind: 'volunteering',
    title: 'Crew Facilitator — Robo Kickers National Championship',
    institution: 'BRAC University · Space Innovation Camp',
    period: 'National Event',
    detail:
      'Facilitated match operations and student coordination at the youth STEM+C robot-soccer national championship.',
  },
]
