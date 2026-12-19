import itOfficeDarkBg from '../assets/images/shivam_it_pro_dark_1797573897043.jpg';
import itOfficeLightBg from '../assets/images/shivam_it_pro_light_1797573897187.jpg';

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  startYear: number;
  startMonth: number; // 1-12
  endYear: number | null;
  endMonth: number | null; // 1-12
  durationLabel: string;
  isCurrent?: boolean;
  stack: string[];
  highlights: string[];
  relatedProjects: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  location: string;
  period: string;
  score: string;
  details: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  client: string;
  domain: string;
  year: string;
  category: 'enterprise' | 'fintech' | 'commerce';
  stack: string[];
  architectureSummary: string;
  highlightPairs: {
    label: string;
    detail: string;
  }[];
  summary: string;
  highlights: string[];
  architectureNotes: {
    label: string;
    detail: string;
  }[];
  visualVariant: 'crm' | 'insurance' | 'pharmacy' | 'wealth' | 'audition';
}

export type SkillCategory =
  | 'Languages'
  | 'Frameworks & Runtime'
  | 'Databases'
  | 'Tools & Environment';

export type SkillDepth = 'Core' | 'Production' | 'Tooling';

export interface SkillItem {
  id: string;
  name: string;
  category: SkillCategory;
  depth: SkillDepth;
  context: string;
  usedInRoles: string[];
  usedInProjects: string[];
}

export interface StackLayerItem {
  id: string;
  index: string;
  title: string;
  summary: string;
  technologies: string[];
}

export interface EngineeringNote {
  id: string;
  index: string;
  category: 'Backend & Security' | 'Databases' | 'Frontend & Workflow';
  year: string;
  readTime: string;
  title: string;
  stack: string[];
  summary: string;
  keyInsight: string;
  sections: {
    heading: string;
    body: string;
  }[];
  relatedProjectId?: string;
  relatedRoleId?: string;
}

export function getRoleMonths(
  exp: Pick<ExperienceItem, 'startYear' | 'startMonth' | 'endYear' | 'endMonth'>,
  now: Date = new Date()
): number {
  const endY = exp.endYear ?? now.getFullYear();
  const endM = exp.endMonth ?? now.getMonth() + 1;
  const diff = (endY - exp.startYear) * 12 + (endM - exp.startMonth);
  return Math.max(1, diff);
}

export function formatMonthsDuration(totalMonths: number): string {
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;
  if (years === 0) {
    return `${months} ${months === 1 ? 'mo' : 'mos'}`;
  }
  if (months === 0) {
    return `${years} ${years === 1 ? 'yr' : 'yrs'}`;
  }
  return `${years} ${years === 1 ? 'yr' : 'yrs'} ${months} ${
    months === 1 ? 'mo' : 'mos'
  }`;
}

export const PROFILE = {
  name: 'Shivam Tiwari',
  role: 'Full Stack Developer',
  currentCompany: 'Peocit Technology',
  city: 'Mumbai',
  location: 'Mumbai, Maharashtra, India',
  phone: '+91 8795023799',
  whatsappUrl: 'https://wa.me/918795023799',
  email: 'shivamtiwari7706@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/shivam-tiwaree',
  linkedinDisplay: 'linkedin.com/in/shivam-tiwaree',
  portraitDarkSrc: itOfficeDarkBg,
  portraitLightSrc: itOfficeLightBg,
  resumePdfSrc: '/assets/aistudio/Shivam_s_Tiwari_Resume_82b87801.pdf',
  availabilityStatus: 'Full Stack Developer · MERN Stack, Angular, PHP & Laravel',
  languagesSpoken: 'English, Hindi',
  summary:
    'Skilled Full Stack Developer with expertise in MongoDB, Express.js, React.js, Node.js, Angular, JavaScript, TypeScript, PHP, and Laravel—building scalable, high-performance web applications across Mumbai engineering teams.',
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'peocit',
    role: 'Full Stack Developer',
    company: 'Peocit Technology',
    location: 'Mumbai, Maharashtra, India',
    period: 'Sept 2025 – Present',
    startYear: 2025,
    startMonth: 9,
    endYear: null,
    endMonth: null,
    durationLabel: 'Current Role',
    isCurrent: true,
    stack: [
      'MongoDB',
      'Express.js',
      'React.js',
      'Node.js',
      'Angular',
      'PHP',
      'Laravel',
    ],
    highlights: [
      'Designed, developed, and maintained high-performance MERN stack web applications ensuring speed and scalability.',
      'Collaborated cross-functionally with front-end teams to integrate React.js, Node.js, PHP, Laravel, and Angular, delivering a seamless and engaging user experience.',
      'Enhanced database efficiency using MongoDB by redesigning schemas and optimizing complex queries.',
    ],
    relatedProjects: ['tvs-crm', 'mywplan'],
  },
  {
    id: 'quantique',
    role: 'Software Engineer',
    company: 'Quantique Metadata Pvt Ltd.',
    location: 'Mumbai, Maharashtra, India',
    period: 'Dec 2023 – Jun 2025',
    startYear: 2023,
    startMonth: 12,
    endYear: 2025,
    endMonth: 6,
    durationLabel: '1 yr 6 mos',
    stack: ['PHP', 'Laravel', 'React.js', 'Angular', 'MySQL', 'SQL'],
    highlights: [
      'Developed and maintained high-performance web applications using PHP and Laravel, ensuring fast, secure, and scalable applications.',
      'Collaborated with front-end developers to integrate with React.js and Angular to enhance user experience and streamline web solutions.',
      'Focused on improving database design and performance, optimizing complex SQL queries, and enhancing application security.',
    ],
    relatedProjects: ['insurance-based', 'truetab', 'bookmyaudition'],
  },
  {
    id: 'primary-key-se',
    role: 'Software Engineer',
    company: 'Primary Key Technology Pvt Ltd.',
    location: 'Mumbai, Maharashtra, India',
    period: 'Oct 2023 – Dec 2023',
    startYear: 2023,
    startMonth: 10,
    endYear: 2023,
    endMonth: 12,
    durationLabel: '2 mos',
    stack: ['React.js', 'JavaScript', 'HTML / CSS', 'REST APIs'],
    highlights: [
      'Led the development of dynamic user interfaces using React.js, ensuring high usability and seamless interaction.',
      'Implemented responsive design principles using Bootstrap to deliver cross-platform functionality.',
      'Worked with backend APIs to integrate real-time data, enhancing user engagement and application efficiency.',
    ],
    relatedProjects: [],
  },
  {
    id: 'primary-key-intern',
    role: 'Internship',
    company: 'Primary Key Technology Pvt Ltd.',
    location: 'Mumbai, Maharashtra, India',
    period: 'Jul 2023 – Oct 2023',
    startYear: 2023,
    startMonth: 7,
    endYear: 2023,
    endMonth: 10,
    durationLabel: '3 mos',
    stack: ['React.js', 'Laravel', 'JavaScript', 'MySQL'],
    highlights: [
      'Assisted in the development of React.js applications, focusing on UI/UX design and ensuring smooth interactions.',
      'Gained experience in database management, API integration, and application testing using Laravel and JavaScript.',
    ],
    relatedProjects: [],
  },
];

// Dynamically calculated active experience strictly excluding Jun 2025 – Sept 2025 gap
export function getTotalActiveExperienceLabel(now: Date = new Date()): string {
  const totalMonths = EXPERIENCES.reduce(
    (sum, exp) => sum + getRoleMonths(exp, now),
    0
  );
  return formatMonthsDuration(totalMonths);
}

export function getSkillExperienceLabel(
  roleIds: string[],
  now: Date = new Date()
): string {
  const totalMonths = EXPERIENCES.filter((exp) =>
    roleIds.includes(exp.id)
  ).reduce((sum, exp) => sum + getRoleMonths(exp, now), 0);
  return formatMonthsDuration(totalMonths);
}

export const KEY_METRICS = [
  {
    value: getTotalActiveExperienceLabel(),
    label: 'Active Full-Stack Experience (Excl. Jun–Sep 2025 Gap)',
  },
  {
    value: '5',
    label: 'Shipped Client Web Platforms',
  },
  {
    value: '6',
    label: 'Languages (JS, TS, PHP, Py, HTML/CSS, SQL)',
  },
  {
    value: '2022',
    label: 'B.Tech Computer Science · CGPA 6.84',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'btech',
    institution: 'Krishna Engineering College',
    degree: 'B.Tech in Computer Science',
    location: 'Ghaziabad, Uttar Pradesh, India',
    period: '2018 – 2022',
    score: 'CGPA: 6.84',
    details: [
      'Completed undergraduate degree in Computer Science with core coursework in data structures, databases, operating systems, and web engineering.',
      'Built strong foundations in object-oriented design, SQL schema modeling, and full-stack software development.',
    ],
  },
  {
    id: 'intermediate',
    institution: 'Shri Ganesh Prasad I C Barwa',
    degree: 'Intermediate (12th)',
    location: 'Bhadohi, Uttar Pradesh, India',
    period: '2016 – 2017',
    score: '66.66%',
    details: [
      'Completed senior secondary education with focus on Mathematics, Physics, and Chemistry.',
    ],
  },
  {
    id: 'highschool',
    institution: 'Netaji RAJ N I C Sarwatkhani',
    degree: 'High School (10th)',
    location: 'Bhadohi, Uttar Pradesh, India',
    period: '2014 – 2015',
    score: '83.66%',
    details: [
      'Completed high school with distinction in Mathematics and Science.',
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'tvs-crm',
    title: 'TVS CRM',
    client: 'TVS',
    domain: 'Enterprise CRM',
    year: '2025',
    category: 'enterprise',
    stack: ['PHP', 'Laravel', 'Angular', 'MySQL'],
    architectureSummary:
      'Enterprise Customer Relationship Management system engineered for TVS with structured user pipelines, RBAC security, and intuitive Angular portals.',
    highlightPairs: [
      { label: 'Access Control', detail: 'Role-Based Guards' },
      { label: 'API Stack', detail: 'Laravel + Angular' },
    ],
    summary:
      'A robust enterprise Customer Relationship Management system engineered for TVS with structured user management, high-efficiency data storage, and intuitive operational interfaces.',
    highlights: [
      'Developed end-to-end CRM modules focusing on user management, structured customer pipelines, and efficient data storage.',
      'Integrated role-based access control (RBAC) and application security safeguards to preserve system integrity across operational tiers.',
      'Built responsive, easy-to-use Angular front-end views backed by Laravel REST services.',
    ],
    architectureNotes: [
      {
        label: 'Access Control',
        detail: 'Granular role-based permissions & authenticated session guards',
      },
      {
        label: 'Backend Layer',
        detail: 'Laravel API controllers with optimized relational queries',
      },
      {
        label: 'Client Interface',
        detail: 'Modular Angular views for rapid lead & account workflows',
      },
    ],
    visualVariant: 'crm',
  },
  {
    id: 'insurance-based',
    title: 'Insurance Based',
    client: 'Harita Insurance Broking',
    domain: 'Insurance Brokerage',
    year: '2024',
    category: 'fintech',
    stack: ['PHP', 'Laravel', 'Angular', 'MySQL'],
    architectureSummary:
      'Comprehensive retail & commercial insurance brokerage platform featuring dynamic risk intake forms and tailored coverage recommendations.',
    highlightPairs: [
      { label: 'Dynamic Forms', detail: 'Multi-Step Intake' },
      { label: 'Coverage Engine', detail: 'Retail & Commercial' },
    ],
    summary:
      'A comprehensive insurance brokerage platform built for Harita Insurance Broking, enabling clients to evaluate coverage options, submit dynamic intake flows, and receive tailored policy recommendations.',
    highlights: [
      'Built a comprehensive insurance platform supporting tailored individual and commercial coverage workflows.',
      'Implemented dynamic multi-step forms, secure client data handling, and customized policy recommendations based on client inputs.',
      'Engineered clean separation between brokerage calculation rules in Laravel and interactive Angular client screens.',
    ],
    architectureNotes: [
      {
        label: 'Intake Engine',
        detail: 'Dynamic conditional forms tailored to policy & commercial risk inputs',
      },
      {
        label: 'Recommendation Logic',
        detail: 'Server-side policy matching & coverage comparison rules',
      },
      {
        label: 'Security',
        detail: 'Validated payloads and protected client policy records',
      },
    ],
    visualVariant: 'insurance',
  },
  {
    id: 'mywplan',
    title: 'MyWPlan',
    client: 'Personal Finance & Insurance',
    domain: 'Wealth & Policy Tracking',
    year: '2025',
    category: 'fintech',
    stack: ['PHP', 'Laravel', 'Angular', 'MySQL'],
    architectureSummary:
      'Unified financial and insurance tracking application helping users monitor assets, policies, and long-term wealth overview.',
    highlightPairs: [
      { label: 'Asset Ledger', detail: 'Holdings & Policies' },
      { label: 'Health View', detail: 'Financial Overview' },
    ],
    summary:
      'A personal financial and insurance tracking application designed to help individuals monitor assets, evaluate policy coverage, and maintain a unified view of their financial health.',
    highlights: [
      'Developed an integrated wealth and insurance tracking system giving users clear visibility over their holdings.',
      'Built structured modules for asset tracking, policy timelines, and consolidated financial health summaries.',
      'Paired clean Angular data visualizations and tables with secure Laravel persistence.',
    ],
    architectureNotes: [
      {
        label: 'Asset Ledger',
        detail: 'Unified portfolio tracking across investments & insurance policies',
      },
      {
        label: 'Health Overview',
        detail: 'Consolidated financial snapshot with tabular metrics',
      },
      {
        label: 'API Stack',
        detail: 'Laravel REST endpoints consumed by reactive Angular views',
      },
    ],
    visualVariant: 'wealth',
  },
  {
    id: 'bookmyaudition',
    title: 'BookMyAudition',
    client: 'Entertainment Casting',
    domain: 'Virtual Auditions',
    year: '2024',
    category: 'commerce',
    stack: ['PHP', 'Laravel', 'Angular', 'MySQL'],
    architectureSummary:
      'End-to-end audition booking platform connecting talent and casting directors with slot discovery and integrated virtual audition submissions.',
    highlightPairs: [
      { label: 'Slot Booking', detail: 'Role & Time Filtering' },
      { label: 'Virtual Audition', detail: 'Direct Submission' },
    ],
    summary:
      'An end-to-end entertainment audition platform connecting candidates with casting directors through structured slot discovery and integrated virtual audition submissions.',
    highlights: [
      'Built an audition booking platform allowing candidates to discover open casting calls and reserve audition slots.',
      'Integrated a virtual audition workflow enabling talent to perform and submit auditions directly through the platform.',
      'Streamlined shortlisting and submission review pipelines for casting directors and coordinators.',
    ],
    architectureNotes: [
      {
        label: 'Slot Booking',
        detail: 'Role discovery, schedule filtering, and reservation state',
      },
      {
        label: 'Virtual Submissions',
        detail: 'Direct remote audition upload & review pipeline',
      },
      {
        label: 'Casting Portal',
        detail: 'Structured candidate review queues for casting directors',
      },
    ],
    visualVariant: 'audition',
  },
  {
    id: 'truetab',
    title: 'TrueTab',
    client: 'TrueTab Online Pharmacy',
    domain: 'Healthcare & Pharmacy',
    year: '2024',
    category: 'commerce',
    stack: ['PHP', 'Laravel', 'MySQL'],
    architectureSummary:
      'Insurance-style online pharmacy care platform built with Laravel MVC enabling clients to organize recurring medicine workflows cleanly.',
    highlightPairs: [
      { label: 'Care Plan Flow', detail: 'Medicine Management' },
      { label: 'Backend Core', detail: 'Laravel MVC + MySQL' },
    ],
    summary:
      'A comprehensive insurance-style healthcare platform for TrueTab online pharmacy, enabling clients to organize prescriptions and manage ongoing medicine needs seamlessly.',
    highlights: [
      'Built a structured pharmacy management platform allowing clients to manage recurring medicine requirements.',
      'Designed clean server-rendered and API-backed Laravel workflows for prescription and order reliability.',
      'Optimized MySQL data schemas for fast catalog lookup and client record retrieval.',
    ],
    architectureNotes: [
      {
        label: 'Order & Care Flow',
        detail: 'Insurance-style guided medicine & refill management',
      },
      {
        label: 'Laravel Core',
        detail: 'MVC architecture with structured validation and migrations',
      },
      {
        label: 'Database',
        detail: 'Indexed MySQL tables for catalog and client medicine history',
      },
    ],
    visualVariant: 'pharmacy',
  },
];

export const SKILLS: SkillItem[] = [
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'Languages',
    depth: 'Core',
    context: 'Core client & server language across MERN and Laravel integrations',
    usedInRoles: ['peocit', 'quantique', 'primary-key-se', 'primary-key-intern'],
    usedInProjects: ['tvs-crm', 'insurance-based', 'mywplan', 'bookmyaudition'],
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    category: 'Languages',
    depth: 'Core',
    context: 'Strongly typed component architecture and Angular/React applications',
    usedInRoles: ['peocit', 'quantique'],
    usedInProjects: ['tvs-crm', 'insurance-based', 'mywplan', 'bookmyaudition'],
  },
  {
    id: 'php',
    name: 'PHP',
    category: 'Languages',
    depth: 'Core',
    context: 'Production server-side web engineering and API development',
    usedInRoles: ['peocit', 'quantique', 'primary-key-intern'],
    usedInProjects: [
      'tvs-crm',
      'insurance-based',
      'mywplan',
      'bookmyaudition',
      'truetab',
    ],
  },
  {
    id: 'python',
    name: 'Python',
    category: 'Languages',
    depth: 'Production',
    context: 'Scripting, data handling, and backend utility workflows',
    usedInRoles: ['peocit'],
    usedInProjects: [],
  },
  {
    id: 'html-css',
    name: 'HTML / CSS',
    category: 'Languages',
    depth: 'Core',
    context: 'Semantic markup, responsive layouts, and Bootstrap / CSS styling',
    usedInRoles: ['peocit', 'quantique', 'primary-key-se', 'primary-key-intern'],
    usedInProjects: [
      'tvs-crm',
      'insurance-based',
      'mywplan',
      'bookmyaudition',
      'truetab',
    ],
  },
  {
    id: 'powercurve',
    name: 'PowerCurve',
    category: 'Languages',
    depth: 'Production',
    context: 'Decisioning & workflow rules configuration in enterprise contexts',
    usedInRoles: ['quantique'],
    usedInProjects: ['insurance-based'],
  },
  {
    id: 'reactjs',
    name: 'React.js',
    category: 'Frameworks & Runtime',
    depth: 'Core',
    context: 'Interactive SPAs, real-time API UIs, and MERN stack front-ends',
    usedInRoles: ['peocit', 'quantique', 'primary-key-se', 'primary-key-intern'],
    usedInProjects: [],
  },
  {
    id: 'angular',
    name: 'Angular',
    category: 'Frameworks & Runtime',
    depth: 'Core',
    context: 'Enterprise front-end portals for CRM, insurance, finance & casting',
    usedInRoles: ['peocit', 'quantique'],
    usedInProjects: ['tvs-crm', 'insurance-based', 'mywplan', 'bookmyaudition'],
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    category: 'Frameworks & Runtime',
    depth: 'Core',
    context: 'Scalable server runtime for MERN applications and API services',
    usedInRoles: ['peocit'],
    usedInProjects: [],
  },
  {
    id: 'expressjs',
    name: 'Express.js',
    category: 'Frameworks & Runtime',
    depth: 'Core',
    context: 'REST API routing, middleware, and MongoDB service integration',
    usedInRoles: ['peocit'],
    usedInProjects: [],
  },
  {
    id: 'laravel',
    name: 'Laravel',
    category: 'Frameworks & Runtime',
    depth: 'Core',
    context: 'Secure MVC architecture, RBAC, and REST APIs across 5 shipped apps',
    usedInRoles: ['peocit', 'quantique', 'primary-key-intern'],
    usedInProjects: [
      'tvs-crm',
      'insurance-based',
      'mywplan',
      'bookmyaudition',
      'truetab',
    ],
  },
  {
    id: 'mongodb',
    name: 'MongoDB',
    category: 'Databases',
    depth: 'Core',
    context: 'Schema redesign, aggregation pipelines, and complex query tuning',
    usedInRoles: ['peocit'],
    usedInProjects: [],
  },
  {
    id: 'mysql',
    name: 'MySQL',
    category: 'Databases',
    depth: 'Core',
    context: 'Relational schema design, SQL query optimization, and data integrity',
    usedInRoles: ['quantique', 'primary-key-intern'],
    usedInProjects: [
      'tvs-crm',
      'insurance-based',
      'mywplan',
      'bookmyaudition',
      'truetab',
    ],
  },
  {
    id: 'vscode',
    name: 'Visual Studio Code',
    category: 'Tools & Environment',
    depth: 'Tooling',
    context: 'Primary IDE for TypeScript, React, Angular, Node, and Laravel',
    usedInRoles: ['peocit', 'quantique', 'primary-key-se', 'primary-key-intern'],
    usedInProjects: [
      'tvs-crm',
      'insurance-based',
      'mywplan',
      'bookmyaudition',
      'truetab',
    ],
  },
  {
    id: 'gitlab',
    name: 'GitLab',
    category: 'Tools & Environment',
    depth: 'Tooling',
    context: 'Version control, merge reviews, and collaborative release workflows',
    usedInRoles: ['peocit', 'quantique', 'primary-key-se'],
    usedInProjects: [
      'tvs-crm',
      'insurance-based',
      'mywplan',
      'bookmyaudition',
      'truetab',
    ],
  },
  {
    id: 'phpmyadmin',
    name: 'PHPMyAdmin',
    category: 'Tools & Environment',
    depth: 'Tooling',
    context: 'MySQL inspection, index verification, and query profiling',
    usedInRoles: ['quantique', 'primary-key-intern'],
    usedInProjects: [
      'tvs-crm',
      'insurance-based',
      'mywplan',
      'bookmyaudition',
      'truetab',
    ],
  },
  {
    id: 'sublime',
    name: 'Sublime Text',
    category: 'Tools & Environment',
    depth: 'Tooling',
    context: 'Lightweight multi-file editing and rapid configuration inspections',
    usedInRoles: ['quantique', 'primary-key-intern'],
    usedInProjects: ['truetab'],
  },
];

export const SKILL_STACK_LAYERS: StackLayerItem[] = [
  {
    id: 'frontend',
    index: '01 ·',
    title: 'Frontend (React.js, Angular, TS, HTML/CSS)',
    summary:
      'Responsive component architectures built in React.js and Angular with TypeScript and clean CSS.',
    technologies: ['React.js', 'Angular', 'TypeScript', 'JavaScript', 'HTML / CSS'],
  },
  {
    id: 'backend',
    index: '02 ·',
    title: 'Backend & APIs (Node, Express, PHP, Laravel)',
    summary:
      'RESTful services, RBAC middleware, and business workflows in Node.js/Express and PHP/Laravel.',
    technologies: ['Node.js', 'Express.js', 'PHP', 'Laravel', 'PowerCurve'],
  },
  {
    id: 'databases',
    index: '03 ·',
    title: 'Databases (MongoDB, MySQL & SQL Tuning)',
    summary:
      'Schema redesigns, compound indexes, and complex SQL / aggregation optimization across MongoDB and MySQL.',
    technologies: ['MongoDB', 'MySQL', 'SQL Indexing', 'Schema Design'],
  },
  {
    id: 'tooling',
    index: '04 ·',
    title: 'Languages & Tooling (GitLab, VS Code, PHPMyAdmin)',
    summary:
      'Version-controlled delivery with GitLab, profiling in PHPMyAdmin, and daily development in VS Code.',
    technologies: ['Visual Studio Code', 'GitLab', 'PHPMyAdmin', 'Sublime Text'],
  },
];

export const ENGINEERING_NOTES: EngineeringNote[] = [
  {
    id: 'rbac-tvs-crm',
    index: '01.',
    category: 'Backend & Security',
    year: '2025',
    readTime: '5 min read',
    title: 'Designing Granular RBAC Guards in TVS CRM',
    stack: ['PHP', 'Laravel', 'Angular', 'MySQL'],
    summary:
      'How tiered role permissions, route middleware, and scoped dealer queries protect enterprise CRM workflows without slowing down daily sales operations.',
    keyInsight:
      'Centralize permission policies inside Laravel middleware while exposing UI capability flags to Angular views so both layers enforce strict tier boundaries.',
    sections: [
      {
        heading: 'Operational Tiers & Permission Boundaries',
        body: 'In multi-region dealership CRM systems, regional managers, partner operators, and sales leads require strictly partitioned data visibility. Implementing centralized Laravel policy gates ensured authorization checks remain decoupled from controller business logic.',
      },
      {
        heading: 'Keeping Angular Views Synced with Server Permissions',
        body: 'By exposing structured permission claims alongside authenticated user profiles, Angular route guards and action buttons reflect real server privileges while every API endpoint independently enforces strict role validation.',
      },
    ],
    relatedProjectId: 'tvs-crm',
    relatedRoleId: 'peocit',
  },
  {
    id: 'mongodb-schema-peocit',
    index: '02.',
    category: 'Databases',
    year: '2025',
    readTime: '4 min read',
    title: 'MongoDB Schema Redesign & Query Optimization',
    stack: ['MongoDB', 'Node.js', 'Express.js', 'React.js'],
    summary:
      'Practical lessons from restructuring document relationships, aligning compound indexes with query filters, and keeping MERN API responses fast under load.',
    keyInsight:
      'Model MongoDB documents around primary read patterns and back filter/sort paths with targeted compound indexes to prevent collection scans.',
    sections: [
      {
        heading: 'Eliminating Unbounded Document Scans',
        body: 'Redesigning heavily queried collections to match actual read access patterns reduced unnecessary multi-collection lookups and kept response payloads predictable across React dashboards.',
      },
      {
        heading: 'Indexing Strategy for Express.js APIs',
        body: 'Aligning filter and sort fields inside targeted compound indexes cut query execution overhead while maintaining clean data consistency across MERN application services.',
      },
    ],
    relatedRoleId: 'peocit',
  },
  {
    id: 'dynamic-intake-harita',
    index: '03.',
    category: 'Frontend & Workflow',
    year: '2024',
    readTime: '5 min read',
    title: 'Dynamic Multi-Step Policy Intake for Harita Insurance',
    stack: ['Angular', 'PHP', 'Laravel', 'PowerCurve'],
    summary:
      'Structuring conditional insurance intake forms and server-side policy comparison rules for both retail and commercial brokerage workflows.',
    keyInsight:
      'Separate conditional UI step schemas in Angular from server-side Laravel quote verification so commercial risk inputs never drift out of sync.',
    sections: [
      {
        heading: 'Conditional Form State Without Bloat',
        body: 'Commercial liability and retail insurance products require different underwriting inputs. Separating step definitions cleanly in Angular keeps validation reliable as coverage categories change.',
      },
      {
        heading: 'Server-Verified Coverage Recommendations',
        body: 'Client inputs are validated and matched server-side in Laravel before returning tailored plan options, ensuring quote accuracy and protected customer records.',
      },
    ],
    relatedProjectId: 'insurance-based',
    relatedRoleId: 'quantique',
  },
  {
    id: 'sql-tuning-casting-pharmacy',
    index: '04.',
    category: 'Databases',
    year: '2024',
    readTime: '4 min read',
    title: 'SQL Query Tuning for Booking Queues & Pharmacy Refills',
    stack: ['MySQL', 'Laravel', 'Angular', 'PHPMyAdmin'],
    summary:
      'Balancing relational integrity and fast lookups across BookMyAudition slot scheduling and TrueTab recurring prescription histories.',
    keyInsight:
      'Composite indexes over reservation status and schedule timestamps keep MySQL slot checks deterministic under concurrent user bookings.',
    sections: [
      {
        heading: 'Slot Availability & Refill Lookups',
        body: 'Whether checking open casting slots in BookMyAudition or retrieving patient prescription schedules in TrueTab, properly indexed foreign keys and composite status/date columns prevent table lock bottlenecks.',
      },
      {
        heading: 'Structured Migrations & Verification',
        body: 'Routine query profiling in PHPMyAdmin alongside clean Laravel migrations ensured predictable response times as customer records scaled.',
      },
    ],
    relatedProjectId: 'bookmyaudition',
    relatedRoleId: 'quantique',
  },
];
