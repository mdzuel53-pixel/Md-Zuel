export type PortfolioCategory =
  | 'All Work'
  | 'Operations & Events'
  | 'Excel & Finance'
  | 'Digital Marketing';

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  tools: string;
}

export interface PortfolioCase {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, 'All Work'>;
  organization: string;
  timeframe: string;
  role: string;
  summary: string;
  impactHighlight: string;
  visualType: 'bizcase' | 'mou' | 'excel' | 'ecommerce' | 'leaders';
  challenge: string;
  execution: string[];
  deliverables: string[];
  tools: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  location: string;
  points: string[];
}

export interface EducationItem {
  degree: string;
  majorOrGroup: string;
  institution: string;
  result: string;
  period: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
  credentialDetail: string;
  verifyUrl?: string;
  category: 'Excel & Office' | 'Digital & E-Commerce' | 'Customer & Business';
}

export interface ReferenceItem {
  name: string;
  title: string;
  organization: string;
  phone: string;
  email: string;
}

export const PROFILE = {
  name: 'Md. Zuel',
  headline: 'Financial rigor, spreadsheet analytics, and disciplined operations.',
  subheadline:
    'BBA candidate in Accounting and Information Systems at Jatiya Kabi Kazi Nazrul Islam University. I help organizations structure financial records, build Excel data models, execute digital growth campaigns, and coordinate high-attendance events.',
  location: 'Tangail, Dhaka, Bangladesh',
  email: 'mdzuel53@gmail.com',
  phone: '+8801950850681',
  linkedin: 'https://www.linkedin.com/in/md-zuel-526b42283/',
  cvUrl: '/assets/aistudio/Md_Zuel_CV__0d9d5d8b.pdf',
  portraitUrl: '/assets/zuel_photo_0.jpg',
  availability: 'Available for Internships, Consulting & Project Collaborations',
};

export const KEY_METRICS = [
  {
    value: '3.60 / 4.00',
    label: 'BBA CGPA (Up to 6th Semester)',
    context: 'Accounting & Information Systems, JKKNIU',
  },
  {
    value: '300+',
    label: 'Seminar & MOU Attendees Managed',
    context: 'Faculty of Business Administration, JKKNIU',
  },
  {
    value: '60 Hours',
    label: 'BCC ICT (EDGE) Office Training',
    context: 'Bangladesh Computer Council, ICT Division',
  },
  {
    value: '8',
    label: 'Verified Industry Certifications',
    context: 'Excel, Data Analysis, E-Commerce & CX',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'financial-accounting',
    index: '01',
    title: 'Financial Accounting & Operations Support',
    subtitle: 'Bookkeeping, reconciliation, and structured business reporting',
    description:
      'Accurate day-to-day accounting workflows, ledger maintenance, expense tracking, and financial statement organization grounded in formal BBA Accounting and Information Systems training.',
    deliverables: [
      'Ledger entry verification and account reconciliation',
      'Monthly income, expense, and cash-flow summaries',
      'Structured financial documentation in Word & Excel',
    ],
    tools: 'Financial Accounting · Microsoft Excel · Word',
  },
  {
    id: 'excel-data-analysis',
    index: '02',
    title: 'Microsoft Excel Modeling & Data Analysis',
    subtitle: 'Formulas, automated trackers, and executive dashboards',
    description:
      'Transforming raw operational and sales spreadsheets into clean, error-checked reporting workbooks with lookup functions, conditional formulas, and presentation-ready charts.',
    deliverables: [
      'Custom spreadsheet templates with dynamic formulas & functions',
      'Data cleaning, validation rules, and summary pivot tables',
      'Executive PowerPoint decks backed by structured data',
    ],
    tools: 'Excel Formulas & Functions · Data Analysis · PowerPoint',
  },
  {
    id: 'digital-marketing',
    index: '03',
    title: 'Digital Marketing & E-Commerce Fundamentals',
    subtitle: 'Social media execution, SEO basics, and CX alignment',
    description:
      'Practical digital presence support covering social media campaign calendars, on-page SEO fundamentals, e-commerce catalog readiness, and customer experience mapping.',
    deliverables: [
      'Social media content scheduling and campaign tracking',
      'Foundational SEO keyword and product listing structure',
      'Customer journey touchpoint and retention checklists',
    ],
    tools: 'Social Media Marketing · SEO Basics · E-Commerce · CX',
  },
  {
    id: 'event-operations',
    index: '04',
    title: 'Event Operations & Logistics Coordination',
    subtitle: 'End-to-end execution for seminars, competitions, and institutional programs',
    description:
      'Disciplined planning and on-site execution for academic seminars, corporate-partnered competitions, and multi-stage recruitment drives with hundreds of participants.',
    deliverables: [
      'Participant registration systems and schedule architecture',
      'Guest hospitality, faculty/partner liaison, and judging logistics',
      'Cross-functional team coordination and run-of-show management',
    ],
    tools: 'Event Management · Team Coordination · Operations',
  },
];

export const PORTFOLIO_CASES: PortfolioCase[] = [
  {
    id: 'mou-signing-seminar',
    title: 'Faculty MOU Signing Ceremony & Seminar',
    category: 'Operations & Events',
    organization: 'Faculty of Business Administration, JKKNIU',
    timeframe: 'May 2026',
    role: 'Co-organizer & Operations Lead',
    summary:
      'Led end-to-end logistics, participant registration, guest coordination, and on-site operations for a 300+ participant seminar and institutional MOU signing ceremony.',
    impactHighlight: '300+ attendees coordinated seamlessly',
    visualType: 'mou',
    challenge:
      'Coordinating an institutional MOU ceremony and large academic seminar required synchronizing external corporate guests, faculty leadership, venue scheduling, and real-time attendee check-ins.',
    execution: [
      'Structured participant registration workflows and attendee tracking sheets to prevent bottlenecks on arrival.',
      'Managed formal guest coordination and ceremonial sequence timing across faculty members and external bodies.',
      'Supervised on-site operations team assignments covering hall readiness, seating, and schedule adherence.',
    ],
    deliverables: [
      'Master Run-of-Show & Schedule Matrix',
      '300+ Attendee Registration & Check-in Roster',
      'Faculty & External Partner Liaison Protocol',
    ],
    tools: 'Operations Planning · Excel Rosters · Stakeholder Coordination',
  },
  {
    id: 'biz-case-2025',
    title: 'Biz Case 2025 National Business Case Competition',
    category: 'Operations & Events',
    organization: 'JKKNIU Skill Development Club (SDC)',
    timeframe: 'Jan 2025 – Feb 2025',
    role: 'Co-organizer & Logistics Coordinator',
    summary:
      'Co-organized SDC’s flagship National Business Case Competition powered by SR Dream IT and Monno Ceramic, overseeing multi-tier judging schedules, contestant logistics, and guest hospitality.',
    impactHighlight: 'National competition · Dual corporate sponsors',
    visualType: 'bizcase',
    challenge:
      'Running a multi-round national competition required tight coordination across competing university teams, corporate judges from sponsor organizations, and sequential evaluation rooms.',
    execution: [
      'Built contestant registration and team verification pipelines across multiple competition tiers.',
      'Coordinated multi-tier judging schedules and score-collection workflows for corporate and academic evaluators.',
      'Oversaw guest hospitality and team logistics in alignment with sponsors SR Dream IT and Monno Ceramic.',
    ],
    deliverables: [
      'Multi-Tier Judging & Room Allocation Schedule',
      'Contestant Registration & Team Logistics Tracker',
      'Sponsor & Guest Hospitality Operations Brief',
    ],
    tools: 'Event Logistics · Schedule Modeling · Team Leadership',
  },
  {
    id: 'excel-financial-workbook',
    title: 'Financial Ledger & Excel Data Analysis Suite',
    category: 'Excel & Finance',
    organization: 'Academic & Certified Training Practice',
    timeframe: 'Feb 2025 – Aug 2025',
    role: 'Accounting & Data Analysis Specialist',
    summary:
      'Applied financial accounting principles and certified Excel training (EDGE 60-hr, Futurenation, Coursera, Alison CPD) to structure automated data analysis workbooks and business reports.',
    impactHighlight: '4 verified Excel & Data certifications applied',
    visualType: 'excel',
    challenge:
      'Manual business spreadsheets often suffer from formula errors, inconsistent categorizations, and slow month-end summaries that obscure cash-flow or performance trends.',
    execution: [
      'Implemented lookup functions, conditional aggregations, and error-proof validation rules across tabular financial datasets.',
      'Built modular summary tabs separating raw transaction inputs from management reporting views.',
      'Translated quantitative findings into structured Word reports and executive PowerPoint briefs.',
    ],
    deliverables: [
      'Automated Formula & Function Analysis Workbook',
      'Structured Financial Summary & Variance Tables',
      'Executive Presentation & Documentation Pack',
    ],
    tools: 'Microsoft Excel · Financial Accounting · PowerPoint · Word',
  },
  {
    id: 'ecommerce-cx-blueprint',
    title: 'E-Commerce Operations & Digital Marketing Blueprint',
    category: 'Digital Marketing',
    organization: 'UniAthena (UK Level 7) · CodersTrust · HP LIFE',
    timeframe: 'Feb 2025 – Aug 2025',
    role: 'Digital Strategy & CX Practitioner',
    summary:
      'Synthesized Level 7 E-Commerce concepts (UniAthena & CIQ UK), Digital Marketing training (Futurenation — CodersTrust), and HP LIFE Customer Experience frameworks into an actionable growth framework.',
    impactHighlight: 'Level 7 E-Commerce (UK) & CodersTrust Certified',
    visualType: 'ecommerce',
    challenge:
      'Emerging online businesses often invest in social media visibility without aligning search fundamentals, product catalog structure, and post-purchase customer experience.',
    execution: [
      'Mapped social media acquisition channels to clear landing and product discovery touchpoints.',
      'Applied foundational SEO principles for product titles, metadata clarity, and search discoverability.',
      'Integrated HP LIFE Customer Experience (CX) checkpoints across inquiry, order, and follow-up stages.',
    ],
    deliverables: [
      'Social Media & SEO Basics Audit Checklist',
      'E-Commerce Storefront Readiness Framework',
      'Customer Experience (CX) Journey Map',
    ],
    tools: 'Social Media Marketing · SEO Basics · E-Commerce · CX Design',
  },
  {
    id: 'leaders-hunting-operations',
    title: 'Leaders Hunting 7.0 & 8.0 Recruitment & Industry Visits',
    category: 'Operations & Events',
    organization: 'JKKNIU Skill Development Club (SDC)',
    timeframe: '2024 – 2026',
    role: 'Senior Executive — Operations Team',
    summary:
      'Progressed from General Member to Finance Management Trainee Officer and Senior Executive, coordinating large-scale SDC member recruitment drives and corporate industry visits.',
    impactHighlight: '3-tier leadership progression · 2024–2026',
    visualType: 'leaders',
    challenge:
      'Sustaining a high-performing student organization requires structured onboarding, transparent finance coordination, and bridge-building with external corporate partners.',
    execution: [
      'Coordinated Leaders Hunting 7.0 & 8.0 (Fantasy Kingdom) for SDC Entertainment member recruitment.',
      'Supported institutional industry visits to Akij Bakers Ltd (ABL) and JKKNIU to Abroad (Western Education Presents).',
      'Served on the Finance Management Team as Management Trainee Officer (Oct 2024) prior to Senior Executive appointment.',
    ],
    deliverables: [
      'Recruitment Cohort Screening & Event Logistics',
      'Corporate Industry Visit Coordination (Akij Bakers Ltd)',
      'Club Finance & Operations Documentation',
    ],
    tools: 'Team Coordination · Finance Management · Event Execution',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'sdc-senior-exec',
    role: 'Senior Executive — Operations Team',
    organization: 'JKKNIU Skill Development Club (SDC)',
    period: '2024 – 2026',
    location: 'Jatiya Kabi Kazi Nazrul Islam University, Mymensingh',
    points: [
      'Promoted from General Member (Feb 2024) to Management Trainee Officer, Finance Management Team (Oct 2024), and Senior Executive — Operations Team.',
      'Organized Biz Case 2025, SDC’s premier National Business Case Competition powered by SR Dream IT.',
      'Coordinated Leaders Hunting 7.0 & 8.0 (Fantasy Kingdom) for SDC Entertainment member recruitment.',
      'Attended and supported industry visits to Akij Bakers Ltd (ABL) and JKKNIU to Abroad (Western Education Presents).',
    ],
  },
  {
    id: 'mou-lead',
    role: 'Co-organizer & Operations Lead · MOU Signing Ceremony & Seminar',
    organization: 'Faculty of Business Administration, JKKNIU',
    period: 'May 2026',
    location: 'Mymensingh, Bangladesh',
    points: [
      'Coordinated logistics and on-site operations for a 300+ participant seminar and MOU Signing Ceremony, ensuring smooth execution.',
      'Managed participant registration, guest coordination, scheduling, and collaborated closely with faculty members and external bodies.',
    ],
  },
  {
    id: 'biz-case-coord',
    role: 'Co-organizer & Logistics Coordinator · Biz Case 2025',
    organization: 'JKKNIU Skill Development Club (SDC)',
    period: 'Jan 2025 – Feb 2025',
    location: 'Mymensingh, Bangladesh',
    points: [
      'Co-organized SDC’s premier National Business Case Competition powered by SR Dream IT and Monno Ceramic.',
      'Managed contestant registration, multi-tier judging schedules, guest hospitality, and cross-team logistics.',
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'Bachelor of Business Administration (BBA)',
    majorOrGroup: 'Major: Accounting and Information Systems',
    institution: 'Jatiya Kabi Kazi Nazrul Islam University, Mymensingh',
    result: 'CGPA: 3.60 (up to 6th Semester)',
    period: 'Expected Graduation: Sep 2026',
  },
  {
    degree: 'Higher Secondary Certificate (HSC)',
    majorOrGroup: 'Group: Business Studies',
    institution: 'Madhupur Government College, Madhupur, Tangail',
    result: 'GPA: 4.75',
    period: 'Completed: 2021',
  },
  {
    degree: 'Secondary School Certificate (SSC)',
    majorOrGroup: 'Group: Business Studies',
    institution: 'Madhupur Rani Bhabani Government High School, Tangail',
    result: 'GPA: 4.17',
    period: 'Completed: 2019',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'Microsoft Office Packages Training (60 Hours)',
    issuer: 'Bangladesh Computer Council, ICT Division (EDGE Project), JKKNIU',
    date: 'Feb 2025 – May 2025',
    credentialDetail: 'Serial No: EDGE-DSTS-107-10079-00024',
    category: 'Excel & Office',
  },
  {
    title: 'Essentials of E-Commerce Concepts (Level 7)',
    issuer: 'UniAthena & Cambridge International Qualifications (CIQ), UK',
    date: 'Aug 10, 2025',
    credentialDetail: 'Score: 68/100 · ID: 5646-1829-3193',
    category: 'Digital & E-Commerce',
  },
  {
    title: 'Introduction to MS Excel',
    issuer: 'Simplilearn SkillUp · Powered by Microsoft',
    date: 'Aug 22, 2025',
    credentialDetail: 'Certificate Code: 8834563',
    category: 'Excel & Office',
  },
  {
    title: 'Customer Experience (CX) for Business Success',
    issuer: 'HP LIFE & HP Foundation',
    date: 'Aug 10, 2025',
    credentialDetail: 'Verified Completion',
    category: 'Customer & Business',
  },
  {
    title: 'Data Analysis with Excel',
    issuer: 'Futurenation (Grameenphone), Bangladesh',
    date: 'May 26, 2025',
    credentialDetail: 'Verified Completion',
    category: 'Excel & Office',
  },
  {
    title: 'Digital Marketing',
    issuer: 'Futurenation (Grameenphone) — CodersTrust, Bangladesh',
    date: 'Feb 21, 2025',
    credentialDetail: 'Verified Completion',
    category: 'Digital & E-Commerce',
  },
  {
    title: 'Introduction to Microsoft Excel',
    issuer: 'Coursera Project Network',
    date: 'Feb 2, 2025',
    credentialDetail: 'Verify ID: QKPL3876RMWE',
    verifyUrl: 'https://coursera.org/verify/QKPL3876RMWE',
    category: 'Excel & Office',
  },
  {
    title: 'Microsoft Excel Formulas and Functions',
    issuer: 'Alison — Empower Yourself (CPD Certified)',
    date: '2025',
    credentialDetail: 'Verify ID: 4460-44814196',
    category: 'Excel & Office',
  },
];

export const SKILL_GROUPS = [
  {
    category: 'Microsoft Office & Analytics',
    items: [
      'Excel (Formulas, Functions, Advanced Data Analysis)',
      'Microsoft Word (Structured Documentation)',
      'Microsoft PowerPoint (Executive Presentations)',
    ],
  },
  {
    category: 'Business & Finance',
    items: [
      'Financial Accounting & Reconciliation',
      'Business Management & Operations',
      'Customer Experience (CX) Strategy',
    ],
  },
  {
    category: 'Digital Marketing & Commerce',
    items: [
      'Social Media Marketing',
      'SEO Basics & Content Structure',
      'E-Commerce Storefront Concepts',
    ],
  },
  {
    category: 'Leadership & Languages',
    items: [
      'Problem Solving & Strategic Thinking',
      'Event Management & Team Coordination',
      'Bengali (Native) · English (Professional Proficiency)',
    ],
  },
];

export const REFERENCES: ReferenceItem[] = [
  {
    name: 'Dr. Prahallad Chandra Das, FCMA',
    title: 'Professor, Department of Accounting and Information Systems',
    organization: 'Jatiya Kabi Kazi Nazrul Islam University',
    phone: '+8801711977035',
    email: 'prahalladdas@yahoo.com',
  },
  {
    name: 'Mehedi Azam',
    title: 'Operation Manager',
    organization: 'Shunkai Logistics (Bangladesh) Ltd',
    phone: '+8801718007664',
    email: 'mehedi@shunkai-sh.com',
  },
];
