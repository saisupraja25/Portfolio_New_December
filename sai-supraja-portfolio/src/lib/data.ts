/**
 * Single source of content for the site. Components only read from here.
 */

export { asset } from './asset';

export type HeroVideo = { mp4: string; webm: string; poster: string };

export const PROFILE = {
  name: 'Sai Supraja',
  firstName: 'Sai',
  initials: 'SS',
  role: 'Financial Analyst',
  /** hero heading: lead words + one italic accent word */
  roleLead: 'Financial',
  roleAccent: 'Analyst.',
  dept: 'Finance & Risk',
  email: 'saisupraja294@gmail.com',
  phone: '+1 (346) 638-2828',
  phoneHref: 'tel:+13466382828',
  location: 'USA',
  resumeSummary:
    'Financial Analyst with nearly four years of experience in financial risk analysis, FP&A forecasting, and executive performance reporting across financial services and enterprise environments. Combines credit, market, and operational risk assessment with hands-on skills in Advanced Excel, SQL, Python, and Power BI to turn complex financial data into clear decisions.',
  extraLine:
    'Recent results include resolving more than $75,000 in cost discrepancies, improving reporting accuracy by 25%, and cutting reporting turnaround time by 30%.',
  quote: 'Financial data in. Clear decisions out.',
  heroIntro: 'FP&A forecasting, financial risk analysis, and executive reporting backed by Excel, SQL, Python, and Power BI.',
  linkedin: 'https://www.linkedin.com/in/sai-supraja-kumar',
  github: 'https://github.com/saisupraja25' as string | null,
  resume: '/Sai_Supraja_Financial_Analyst_Resume.pdf',
  resumeFileName: 'Sai_Supraja_Financial_Analyst_Resume.pdf',
  education: 'M.S. Engineering Data Science, University of Houston',
  graduation: '2025',
  currentRole: 'Financial Analyst, Morgan Stanley',
  careerStart: '2021',
  cardLines: [
    'Financial Analyst · Morgan Stanley',
    'Financial Risk Analyst · XLogic (2021–2023)',
    'M.S. Engineering Data Science · Univ. of Houston',
    'B.E. Electronics & Comm. · Anna University',
    'FMVA · BMC · Power BI · Azure Data Certified',
  ],
  heroVideo: null as HeroVideo | null,
  heroStill: '/hero/hero-still.webp',
  heroStillSmall: '/hero/hero-still-sm.webp',
  portrait: '/portrait-bust.webp',
};

export type SectionId =
  | 'about'
  | 'skills'
  | 'work'
  | 'certifications'
  | 'experience'
  | 'education'
  | 'achievements'
  | 'contact';

/* ------------------------------------------------------------------ */
/* Experience (verbatim career history from the résumé)                */
/* ------------------------------------------------------------------ */

export type Role = {
  company: string;
  place: string;
  title: string;
  start: string;
  end: string;
  bullets: string[];
};

export const EXPERIENCE: Role[] = [
  {
    company: 'Morgan Stanley',
    place: 'USA',
    title: 'Financial Analyst',
    start: 'Jul 2025',
    end: 'Present',
    bullets: [
      'Reconcile monthly results against projected targets; identified and resolved more than $75,000 in cost discrepancies.',
      'Extract, transform, validate and reconcile financial datasets in SQL, improving reporting accuracy by 25%.',
      'Evaluate financial scenarios and market fluctuations to flag risks, improving decision-making efficiency by 20%.',
      'Build Advanced Excel models and forecasts for revenue, expenses, cash flow and portfolio performance.',
      'Assess financial exposure using financial statements, market trends and key risk indicators.',
      'Develop Power BI dashboards (DAX, Power Query) tracking financial KPIs, risk exposure and budget performance, and prepare performance reports and management presentations that support strategic decisions.',
      'Automate repetitive reporting and identify trends in financial data with Python (Pandas, NumPy).',
    ],
  },
  {
    company: 'XLogic',
    place: 'India',
    title: 'Financial Risk Analyst',
    start: 'Feb 2021',
    end: 'Jul 2023',
    bullets: [
      'Identified the three largest causes of budget overruns; presented findings that led management to adjust allocations and stopped recurring spend leaks.',
      'Built Power BI dashboards tracking financial KPIs and risk indicators, reducing reporting time by 30%.',
      'Reduced reporting turnaround time by 25% using Advanced Excel (PivotTables, VLOOKUP, financial formulas).',
      'Improved data accuracy by 20% by extracting, validating and reconciling financial data with SQL.',
      'Conducted credit risk assessments using financial ratios, payment histories, credit indicators and historical data.',
      'Evaluated balance sheets, income statements and cash flow reports to assess financial health; performed market and operational risk analysis and recommended mitigation strategies.',
      'Prepared risk assessment reports, audit documentation and management summaries, processing and analyzing data with Python (Pandas, NumPy), SQL Server and Microsoft Azure.',
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Education (Dedicated Section: Master's & Bachelor's)                */
/* ------------------------------------------------------------------ */

export type Study = {
  level: string;
  school: string;
  place: string;
  degree: string;
  start: string;
  end: string;
  highlights: string[];
  coursework: string[];
};

export const EDUCATION: Study[] = [
  {
    level: 'Master’s Degree',
    school: 'University of Houston',
    place: 'Houston, TX, USA',
    degree: 'M.S., Engineering Data Science',
    start: 'Aug 2023',
    end: 'May 2025',
    highlights: [
      'Applied statistical modeling, time-series forecasting, and SQL/Python analytics to financial and enterprise datasets.',
      'Built end-to-end BI reporting pipelines and predictive risk models bridging quantitative methods with executive decision-making.',
    ],
    coursework: [
      'Statistical Methods & Time-Series Forecasting',
      'Database Systems & SQL Analytics',
      'Machine Learning & Predictive Modeling',
      'Data Visualization & Executive BI',
    ],
  },
  {
    level: 'Bachelor’s Degree',
    school: 'Anna University',
    place: 'Chennai, India',
    degree: 'B.E., Electronics & Communication Engineering',
    start: 'Jun 2018',
    end: 'Jul 2022',
    highlights: [
      'Developed strong quantitative, mathematical, and analytical problem-solving foundations across probability, linear algebra, and systems modeling.',
      'Transitioned analytical engineering rigor directly into financial risk modeling, variance analysis, and automated reporting.',
    ],
    coursework: [
      'Probability & Random Processes',
      'Linear Algebra & Numerical Methods',
      'Data Structures & Programming',
      'Quantitative Systems Analysis',
    ],
  },
];

/** Experience timeline (pure career progression, newest or chronological). */
export type PathStop = {
  kind: 'work' | 'study';
  year: string;
  title: string;
  place: string;
  period: string;
  details: string[];
};

export const PATH: PathStop[] = [
  {
    kind: 'work',
    year: '2021',
    title: 'Financial Risk Analyst',
    place: 'XLogic, India',
    period: 'Feb 2021 – Jul 2023',
    details: EXPERIENCE[1].bullets.slice(0, 4),
  },
  {
    kind: 'work',
    year: '2025',
    title: 'Financial Analyst',
    place: 'Morgan Stanley, USA',
    period: 'Jul 2025 – Present',
    details: EXPERIENCE[0].bullets.slice(0, 4),
  },
];

/* ------------------------------------------------------------------ */
/* Skills: the periodic table                                          */
/* ------------------------------------------------------------------ */

export type Family = 'Financial Analysis & FP&A' | 'Risk Management' | 'Reporting & Controls' | 'Tools & Technology';

export const FAMILY_COLOR: Record<Family, string> = {
  'Financial Analysis & FP&A': '#10b981',
  'Risk Management': '#f43f5e',
  'Reporting & Controls': '#f59e0b',
  'Tools & Technology': '#6366f1',
};

export type Skill = {
  name: string;
  symbol: string;
  family: Family;
  logo: string;
  match?: string[];
};

const S = (name: string, symbol: string, family: Family, logo: string, match?: string[]): Skill => ({
  name,
  symbol,
  family,
  logo,
  match,
});

export const SKILL_GROUPS: { family: Family; skills: Skill[] }[] = [
  {
    family: 'Financial Analysis & FP&A',
    skills: [
      S('Financial Statement Analysis', 'Fs', 'Financial Analysis & FP&A', 'c:statement', ['financial statements', 'balance sheets', 'income statements']),
      S('Financial Modeling', 'Fm', 'Financial Analysis & FP&A', 'c:model', ['models']),
      S('Budgeting', 'Bu', 'Financial Analysis & FP&A', 'c:budget', ['budget']),
      S('Forecasting', 'Fc', 'Financial Analysis & FP&A', 'c:forecast', ['forecast']),
      S('Variance Analysis', 'Va', 'Financial Analysis & FP&A', 'c:variance', ['against projected targets']),
      S('Cash Flow Analysis', 'Cf', 'Financial Analysis & FP&A', 'c:cashflow', ['cash flow']),
      S('Profitability Analysis', 'Pf', 'Financial Analysis & FP&A', 'c:profit', ['profitab']),
      S('Revenue Analysis', 'Rv', 'Financial Analysis & FP&A', 'c:trend', ['revenue']),
      S('Financial Ratio Analysis', 'Fr', 'Financial Analysis & FP&A', 'c:ratio', ['financial ratios']),
    ],
  },
  {
    family: 'Risk Management',
    skills: [
      S('Credit Risk Assessment', 'Cr', 'Risk Management', 'c:credit', ['credit risk']),
      S('Market Risk Analysis', 'Mr', 'Risk Management', 'c:market', ['market risk', 'market fluctuations', 'market trends']),
      S('Operational Risk Management', 'Op', 'Risk Management', 'c:operational', ['operational risk']),
      S('Key Risk Indicators', 'Kr', 'Risk Management', 'c:kpi', ['risk indicators']),
      S('Scenario Analysis', 'Sc', 'Risk Management', 'c:scenario', ['scenarios']),
      S('Sensitivity Analysis', 'Se', 'Risk Management', 'c:sensitivity', ['sensitivity']),
      S('Risk Mitigation', 'Rm', 'Risk Management', 'c:shield', ['mitigation']),
    ],
  },
  {
    family: 'Reporting & Controls',
    skills: [
      S('Management Reporting', 'Mg', 'Reporting & Controls', 'c:report', ['management presentations', 'management summaries']),
      S('KPI Monitoring', 'Kp', 'Reporting & Controls', 'c:dashboard', ['KPIs']),
      S('Financial Reconciliation', 'Rc', 'Reporting & Controls', 'c:reconcile', ['reconcil']),
      S('Cost Analysis', 'Co', 'Reporting & Controls', 'c:cost', ['cost discrepancies', 'spend']),
      S('Audit Support', 'Au', 'Reporting & Controls', 'c:audit', ['audit']),
      S('Internal Controls', 'Ic', 'Reporting & Controls', 'c:controls', ['internal controls']),
    ],
  },
  {
    family: 'Tools & Technology',
    skills: [
      S('Advanced Excel', 'Xl', 'Tools & Technology', 'c:excel', ['Excel']),
      S('PivotTables', 'Pt', 'Tools & Technology', 'c:pivot'),
      S('VLOOKUP', 'Vl', 'Tools & Technology', 'c:lookup'),
      S('SQL', 'Sq', 'Tools & Technology', 'c:sql', ['\\bSQL\\b']),
      S('SQL Server', 'Ss', 'Tools & Technology', 'microsoftsqlserver'),
      S('Python', 'Py', 'Tools & Technology', 'python'),
      S('Pandas', 'Pd', 'Tools & Technology', 'pandas'),
      S('NumPy', 'Np', 'Tools & Technology', 'numpy'),
      S('Power BI', 'Pb', 'Tools & Technology', 'c:powerbi'),
      S('DAX', 'Dx', 'Tools & Technology', 'c:dax'),
      S('Power Query', 'Pq', 'Tools & Technology', 'c:query'),
      S('Microsoft Azure', 'Az', 'Tools & Technology', 'azure', ['Azure']),
    ],
  },
];

export const FAMILIES: Family[] = SKILL_GROUPS.map((g) => g.family);

export function usedAt(skill: Skill): string[] {
  const patterns = (skill.match ?? [skill.name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')]).map((p) => new RegExp(p, 'i'));
  return EXPERIENCE.filter((role) => role.bullets.some((b) => patterns.some((re) => re.test(b)))).map(
    (r) => `${r.company} · ${r.title}`,
  );
}

/* ------------------------------------------------------------------ */
/* Projects: High-Impact Financial Analyst Portfolio with Live UI      */
/* ------------------------------------------------------------------ */

export type Project = {
  id: string;
  index: string;
  title: string;
  kicker: string;
  impact: string;
  description: string;
  features: string[];
  tech: { name: string; logo: string }[];
  github?: string;
  ui: 'fpa' | 'valuation' | 'risk' | 'cashflow';
};

export const PROJECTS: Project[] = [
  {
    id: 'fpa-variance',
    index: '01',
    title: 'Executive FP&A & Budget Variance Suite',
    kicker: 'FP&A · Power BI · SQL',
    impact: 'Identifies cost overruns & margin leakage in real time',
    description:
      'An executive P&L and Budget-vs-Actuals reporting suite built with SQL reconciliation views and Power BI (DAX, Power Query). Surfaces revenue bridges, department cost variances, and EBITDA margin shifts with interactive Bull/Base/Bear scenario toggles.',
    features: [
      'Budget vs. Actuals variance bridge',
      'Departmental cost-overrun drilldown',
      'Dynamic Bull / Base / Bear toggles',
      'Automated SQL reconciliation layer',
    ],
    tech: [
      { name: 'Power BI (DAX)', logo: 'c:powerbi' },
      { name: 'SQL Server', logo: 'microsoftsqlserver' },
      { name: 'Advanced Excel', logo: 'c:excel' },
      { name: 'Variance Analysis', logo: 'c:variance' },
    ],
    github: 'https://github.com/saisupraja25',
    ui: 'fpa',
  },
  {
    id: 'three-statement-dcf',
    index: '02',
    title: '3-Statement Financial Model & DCF Valuation',
    kicker: 'Financial Modeling · Valuation',
    impact: '5-year integrated IS/BS/CF forecast with WACC sensitivity',
    description:
      'A fully linked 3-statement operating model and Discounted Cash Flow (DCF) valuation engine. Integrates revenue drivers, working capital schedules, debt/capex roll-forwards, and a Python-validated WACC vs. Terminal Growth sensitivity matrix.',
    features: [
      'Linked Income, Balance Sheet & CF',
      'DCF & Enterprise Value bridge',
      'WACC vs. Growth sensitivity grid',
      'Python Monte Carlo stress test',
    ],
    tech: [
      { name: 'Financial Modeling', logo: 'c:model' },
      { name: 'Advanced Excel', logo: 'c:excel' },
      { name: 'Python', logo: 'python' },
      { name: 'Pandas', logo: 'pandas' },
    ],
    github: 'https://github.com/saisupraja25',
    ui: 'valuation',
  },
  {
    id: 'credit-market-risk',
    index: '03',
    title: 'Credit & Market Risk KRI Monitor',
    kicker: 'Risk Management · Python · SQL',
    impact: 'Automated KRI breach alerts & portfolio VaR tracking',
    description:
      'A portfolio risk monitoring dashboard combining credit risk tiering (PD, LGD, Expected Loss) with market risk Value-at-Risk (VaR) stress scenarios. Designed for risk committees to flag threshold breaches before exposure compounds.',
    features: [
      'Credit tiering & Expected Loss (EL)',
      '95% / 99% Historical VaR tracking',
      'Automated KRI threshold alerts',
      'Audit-ready exposure summaries',
    ],
    tech: [
      { name: 'Credit Risk', logo: 'c:credit' },
      { name: 'Market Risk', logo: 'c:market' },
      { name: 'Python (NumPy)', logo: 'numpy' },
      { name: 'Power BI', logo: 'c:powerbi' },
    ],
    github: 'https://github.com/saisupraja25',
    ui: 'risk',
  },
  {
    id: 'liquidity-cashflow',
    index: '04',
    title: '13-Week Cash Flow & Liquidity Forecast',
    kicker: 'Treasury · Cash Flow · Automation',
    impact: 'Tracks weekly runway, AR/AP timing & covenant buffers',
    description:
      'A rolling 13-week direct cash flow forecasting tool built for treasury and FP&A teams. Models customer collection lag (DSO), vendor payment terms (DPO), and minimum liquidity covenants with automated variance tracking.',
    features: [
      'Rolling 13-week inflows & outflows',
      'DSO / DPO working capital levers',
      'Minimum cash covenant alerts',
      'Automated weekly actuals roll-up',
    ],
    tech: [
      { name: 'Cash Flow Analysis', logo: 'c:cashflow' },
      { name: 'SQL', logo: 'c:sql' },
      { name: 'Advanced Excel', logo: 'c:excel' },
      { name: 'Microsoft Azure', logo: 'azure' },
    ],
    github: 'https://github.com/saisupraja25',
    ui: 'cashflow',
  },
];

/* ------------------------------------------------------------------ */
/* Certifications (High-Impact Financial Analyst + Data Credentials)   */
/* ------------------------------------------------------------------ */

export const CERTIFICATIONS: { title: string; issuer: string; note: string; tag: string; logo: string }[] = [
  {
    title: 'Financial Modeling & Valuation Analyst (FMVA)',
    issuer: 'Corporate Finance Institute (CFI)',
    note: '3-Statement Modeling · DCF Valuation · Budgeting & Forecasting · Sensitivity Analysis',
    tag: 'FP&A & Valuation',
    logo: 'c:model',
  },
  {
    title: 'Bloomberg Market Concepts (BMC)',
    issuer: 'Bloomberg for Education',
    note: 'Equities · Fixed Income · Currencies · Economic Indicators & Market Risk',
    tag: 'Capital Markets',
    logo: 'c:market',
  },
  {
    title: 'Microsoft Certified: Power BI Data Analyst Associate',
    issuer: 'Microsoft (PL-300)',
    note: 'DAX Modeling · Power Query · Executive Financial Dashboards & Governance',
    tag: 'BI & Reporting',
    logo: 'c:powerbi',
  },
  {
    title: 'Microsoft Certified: Azure Data Fundamentals',
    issuer: 'Microsoft (DP-900)',
    note: 'Relational Data · SQL Analytics · Cloud Data Warehousing & Controls',
    tag: 'Cloud & SQL',
    logo: 'azure',
  },
  {
    title: 'Wall Street Prep: Financial & Valuation Modeling',
    issuer: 'Wall Street Prep',
    note: 'Corporate Finance · LBO & Comps · Variance & Scenario Modeling in Excel',
    tag: 'Excel Modeling',
    logo: 'c:excel',
  },
];

/* ------------------------------------------------------------------ */
/* Achievements: impact figures stated on the résumé                   */
/* ------------------------------------------------------------------ */

export type Achievement = {
  value: number;
  prefix?: string;
  suffix: string;
  label: string;
  caption: string;
  detail: string;
  logo: string;
};

export const ACHIEVEMENTS: Achievement[] = [
  { value: 75, prefix: '$', suffix: 'K+', label: 'Cost discrepancies resolved', caption: 'Monthly results reconciled against projected targets', detail: 'Morgan Stanley · Financial Analyst', logo: 'c:reconcile' },
  { value: 25, suffix: '%', label: 'Better reporting accuracy', caption: 'Financial datasets validated and reconciled in SQL', detail: 'Morgan Stanley · Financial Analyst', logo: 'microsoftsqlserver' },
  { value: 20, suffix: '%', label: 'Faster decision-making', caption: 'Scenario and market-fluctuation analysis', detail: 'Morgan Stanley · Financial Analyst', logo: 'c:scenario' },
  { value: 30, suffix: '%', label: 'Less reporting time', caption: 'Power BI dashboards for KPIs and risk indicators', detail: 'XLogic · Financial Risk Analyst', logo: 'c:powerbi' },
  { value: 25, suffix: '%', label: 'Faster reporting turnaround', caption: 'Advanced Excel: PivotTables, VLOOKUP, formulas', detail: 'XLogic · Financial Risk Analyst', logo: 'c:excel' },
  { value: 20, suffix: '%', label: 'Higher data accuracy', caption: 'Financial data extracted and reconciled with SQL', detail: 'XLogic · Financial Risk Analyst', logo: 'c:sql' },
  { value: 3, suffix: '', label: 'Budget-overrun causes fixed', caption: 'Findings led management to adjust allocations', detail: 'XLogic · Financial Risk Analyst', logo: 'c:budget' },
];

/* ------------------------------------------------------------------ */
/* Navigation and section order                                        */
/* ------------------------------------------------------------------ */

export const SECTION_ORDER: { id: SectionId; label: string; nav: boolean; show: boolean }[] = [
  { id: 'about', label: 'About', nav: true, show: true },
  { id: 'skills', label: 'Skills', nav: true, show: SKILL_GROUPS.length > 0 },
  { id: 'work', label: 'Projects & Dashboards', nav: true, show: PROJECTS.length > 0 },
  { id: 'certifications', label: 'Certifications', nav: true, show: CERTIFICATIONS.length > 0 },
  { id: 'experience', label: 'Experience', nav: true, show: PATH.length > 0 },
  { id: 'education', label: 'Education', nav: true, show: EDUCATION.length > 0 },
  { id: 'achievements', label: 'Achievements', nav: true, show: ACHIEVEMENTS.length > 0 },
  { id: 'contact', label: 'Contact', nav: true, show: true },
];

const visible = SECTION_ORDER.filter((s) => s.show);

/** Mono section tags in render order: "01 — About" */
export const sectionTag = (id: SectionId) => {
  const i = visible.findIndex((s) => s.id === id);
  return { index: String(i + 1).padStart(2, '0'), label: visible[i]?.label ?? '' };
};

export const NAV = visible
  .filter((s) => s.nav)
  .map((s) => ({
    id: s.id,
    label: s.id === 'work' ? 'Projects' : s.label,
  }));

export const SHOW = Object.fromEntries(SECTION_ORDER.map((s) => [s.id, s.show])) as Record<SectionId, boolean>;
