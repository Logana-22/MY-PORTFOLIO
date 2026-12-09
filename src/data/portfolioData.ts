export type RoutePath =
  | '/'
  | '/doors'
  | '/about'
  | '/projects'
  | `/projects/${string}`
  | '/skills'
  | '/achievements'
  | '/story'
  | '/contact';

export interface DoorConfig {
  id: 'about' | 'projects' | 'achievements' | 'toolkit';
  number: string;
  title: string;
  subtitle: string;
  route: RoutePath;
  finishName: string;
  doorColor: string;
  accentColor: string;
  alcoveColor: string;
  summary: string;
}

export interface ProjectEntry {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  domain: string;
  accent: string;
  surfaceTint: string;
  environmentTag: string;
  image?: string;
  visualType: 'image' | 'ui-rag';
  summary: string;
  problemStatement: string;
  proposedSolution: string;
  contribution: string;
  implementationDetails: string[];
  techStack: string[];
  note?: string;
}

export interface InternshipEntry {
  id: string;
  role: string;
  organization: string;
  period?: string;
  detail?: string;
  certificateImage?: string;
}

export interface AchievementEntry {
  id: string;
  title: string;
  rank: string;
  metricBadge: string;
  event: string;
  locationOrHost: string;
  date: string;
  category: 'Hackathon' | 'Coding & Discipline';
  accent: string;
  description: string;
  teamRole?: string;
  image?: string;
  secondaryImage?: string;
  link?: string;
}

export interface CertificateEntry {
  id: string;
  issuer: string;
  title: string;
  image: string;
  recipient?: string;
  date?: string;
  certificationId?: string;
  featured?: boolean;
}

export interface SkillCategory {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  accent: string;
  items: {
    name: string;
    context: string;
    appliedIn: { label: string; projectId?: string }[];
  }[];
}

export const PROFILE = {
  name: 'Logana Latchmi E',
  firstName: 'Logana',
  identity: 'Web & AI Developer',
  tagline: 'A CURIOUS MIND. AN INFINITE POSSIBILITY.',
  heroIntro:
    'A Computer Science and Engineering student focused on software development, artificial intelligence, and building thoughtful, practical digital experiences.',
  aboutLead:
    'Designing calm, dependable software systems where web architecture meets applied artificial intelligence.',
  aboutParagraphs: [
    'I am pursuing my B.E. in Computer Science and Engineering at SNS College of Engineering (SNSCE), Coimbatore. My work focuses on turning complex real-world problems into structured, human-centered digital products across web development, AI workflows, and data analytics.',
    'Through collaborative hackathons, internships, and Design Thinking facilitation, I enjoy bridging technical clarity with thoughtful execution—from healthcare claim validation and EV charging guidance to retrieval-augmented research assistants.',
  ],
  approachPrinciples: [
    {
      code: '01',
      title: 'Frame the Question',
      detail:
        'Understand the real human or operational bottleneck before choosing tools or writing code.',
    },
    {
      code: '02',
      title: 'Structure Over Noise',
      detail:
        'Connect clean user interfaces with modular validation, reliable data pipelines, and clear outputs.',
    },
    {
      code: '03',
      title: 'Steady Craft',
      detail:
        'Practice algorithmic problem-solving daily while refining full-stack and AI fundamentals through real builds.',
    },
  ],
  education: [
    {
      degree: 'B.E Computer Science and Engineering (Pursuing)',
      institution: 'SNS College of Engineering (SNSCE)',
      location: 'Coimbatore, India',
      period: '2024 – 2028',
      score: 'CGPA: 8.4',
      highlights:
        'Focused on software engineering, artificial intelligence systems, data structures, and collaborative design thinking. Facilitated Design Thinking Bootcamp sessions for 11th and 12th standard students as part of a four-member team.',
    },
    {
      degree: 'Higher Secondary (HSC) & Secondary (SSLC)',
      institution: 'Nagamani Ammal Memorial Higher Secondary School',
      location: 'Tamil Nadu, India',
      period: '2021 – 2024',
      score: 'HSC: 90% (2023–2024) • SSLC: 95% (2021–2022)',
      highlights: 'Academic foundation in mathematics, computing, and core sciences.',
    },
  ],
  interests: [
    'Web Development',
    'Artificial Intelligence',
    'Generative AI Systems',
    'Workflow Automation',
    'Data Analytics',
    'Design Thinking',
  ],
  languages: ['English (Professional)', 'Tamil (Native)', 'Hindi (Basic)'],
  portraitUrl: './assets/profile_star.jpg',
  portraitCutoutUrl: './assets/profile_cutout.png',
  resumePdfUrl: './assets/Logana_Latchmi_E_Resume.pdf',
  resumeImageUrl: './assets/resume.png',
  email: 'loganalatchmie@gmail.com',
  phone: '+91 98650 55111',
  location: 'Coimbatore, India',
  linkedin: 'https://www.linkedin.com/in/logana-latchmi-e/',
  github: 'https://github.com/Logana-22',
  leetcode: 'https://leetcode.com/u/Logana_2006_/',
};

export const DOORS: DoorConfig[] = [
  {
    id: 'about',
    number: '01',
    title: 'About Me',
    subtitle: 'Identity & Approach',
    route: '/about',
    finishName: 'Dusty Blue',
    doorColor: '#566F82',
    accentColor: '#7A96AB',
    alcoveColor: '#25313B',
    summary: 'Personal profile, academic foundation at SNSCE, interests, and resume.',
  },
  {
    id: 'projects',
    number: '02',
    title: 'My Projects',
    subtitle: 'Interactive Case Studies',
    route: '/projects',
    finishName: 'Soft Muted Lavender',
    doorColor: '#776B86',
    accentColor: '#9A8DAA',
    alcoveColor: '#2F2938',
    summary: 'Interactive showcase of Revenora AI, ChargeWise EV, and Research Paper QA (RAG).',
  },
  {
    id: 'achievements',
    number: '03',
    title: 'My Achievements',
    subtitle: 'Honors & Milestones',
    route: '/achievements',
    finishName: 'Sage Green',
    doorColor: '#637A69',
    accentColor: '#849E8B',
    alcoveColor: '#253028',
    summary: 'SWAFINIX Global Top 10 & State 1st, Pathway IIT Madras Top 30, MAAYAI 4th Place & more.',
  },
  {
    id: 'toolkit',
    number: '04',
    title: 'My Toolkit',
    subtitle: 'Languages & Craft',
    route: '/skills',
    finishName: 'Muted Terracotta',
    doorColor: '#966353',
    accentColor: '#B57F6E',
    alcoveColor: '#37241E',
    summary: 'Organized technical stack across programming, frontend, backend, AI/ML, analytics & tools.',
  },
];

// Strictly verified projects only (EdBytes is an internship entry, NOT a project)
export const PROJECTS: ProjectEntry[] = [
  {
    id: 'revenora-ai',
    number: '01',
    title: 'Revenora AI',
    subtitle: 'Intelligent Claim Quality & Validation Platform',
    domain: 'Healthcare AI & Compliance',
    accent: '#7A96AB',
    surfaceTint: '#171C24',
    environmentTag: 'Healthcare Technology Interface',
    image: './assets/projects/revenora_env.jpg',
    visualType: 'image',
    summary:
      'An AI-driven pre-submission validation platform for healthcare insurance claims that combines claim review, medical coding validation, and compliance checks to improve claim accuracy.',
    problemStatement:
      'Healthcare revenue operations regularly encounter claim rejections and processing delays due to medical coding mismatches, incomplete documentation, and manual compliance verification.',
    proposedSolution:
      'Revenora AI introduces an intelligent claim-to-claim validation flow that cross-checks medical coding criteria and compliance rules automatically prior to claim submission.',
    contribution:
      'Architected the claim-to-claim validation flow, structured compliance rule checks, and built the frontend interface and workflow orchestration layer.',
    implementationDetails: [
      'Pre-submission validation flow designed to surface coding mismatches and compliance gaps early.',
      'Modular validation layers separating medical coding checks, compliance logic, and structured review routing.',
      'Built with React, Next.js, TypeScript, Tailwind CSS, Gemini AI, n8n, and Python.',
    ],
    techStack: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Gemini AI', 'n8n', 'Python'],
    note: 'Verified from portfolio documentation and resume.',
  },
  {
    id: 'chargewise-ev',
    number: '02',
    title: 'ChargeWise EV',
    subtitle: 'EV Charging & Battery Guidance Web Application',
    domain: 'Electric Mobility',
    accent: '#9A8DAA',
    surfaceTint: '#1B1924',
    environmentTag: 'Electric Vehicle & Charging Interface',
    image: './assets/projects/chargewise_env.jpg',
    visualType: 'image',
    summary:
      'A web application designed to help electric vehicle drivers locate nearby charging stations, view live charging details, estimate charging costs, and receive data-informed charging guidance.',
    problemStatement:
      'Electric vehicle drivers often face fragmented charging station availability, unclear cost estimates, and limited guidance around optimal charging habits.',
    proposedSolution:
      'ChargeWise EV unifies nearby station discovery, real-time charging status tracking, cost estimation, and dataset-backed charging recommendations in one responsive application.',
    contribution:
      'Built the responsive React frontend, implemented Node.js backend functionality, integrated Firebase data storage, and processed charging station datasets in Google Colab.',
    implementationDetails: [
      'Responsive React.js interface presenting nearby charging station details, status, and estimated charging costs.',
      'Node.js backend functionality paired with Firebase for station data management and real-time updates.',
      'Charging station datasets analyzed and prepared in Google Colab to inform charging recommendations.',
    ],
    techStack: ['React.js', 'Node.js', 'JavaScript', 'HTML', 'CSS', 'Google Colab', 'Firebase'],
    note: 'Verified from portfolio documentation and resume.',
  },
  {
    id: 'rag-capstone',
    number: '03',
    title: 'Research Paper QA System (RAG)',
    subtitle: 'Analytics Vidhya Pinnacle Plus Capstone Project',
    domain: 'Retrieval-Augmented Generation',
    accent: '#B57F6E',
    surfaceTint: '#1E1918',
    environmentTag: 'Multi-PDF Citation QA Architecture',
    visualType: 'ui-rag',
    summary:
      'An end-to-end Retrieval-Augmented Generation pipeline answering questions across multiple AI research-paper PDFs while preserving source paper names and page-level citations.',
    problemStatement:
      'Searching dense multi-paper technical literature is slow and prone to ungrounded answers when general chatbots lack verifiable page-level provenance.',
    proposedSolution:
      'Built a modular PDF extraction, overlapping chunking, vector embedding, and FAISS retrieval pipeline supporting both Similarity Search and Maximum Marginal Relevance (MMR).',
    contribution:
      'Implemented the end-to-end Python pipeline: PyMuPDF page-record extraction, FAISS vector indexing, grounded prompting, evaluation metrics, and Streamlit dashboard.',
    implementationDetails: [
      'Extracts text page-by-page with PyMuPDF while preserving source paper name and exact page number.',
      'Local FAISS vector store using sentence-transformers/all-MiniLM-L6-v2 and BAAI/bge-small-en-v1.5 embeddings.',
      'Supports Similarity Search & MMR retrieval, grounded prompts with citations, and a 10-question evaluation benchmark.',
    ],
    techStack: ['Python', 'FAISS', 'Sentence-Transformers', 'PyMuPDF', 'Streamlit'],
    note: 'Verified Analytics Vidhya Pinnacle Plus Capstone project.',
  },
];

// Strictly verified Experience & Internships only (no invented duration/responsibilities for EdBytes)
export const INTERNSHIPS: InternshipEntry[] = [
  {
    id: 'edbytes',
    role: 'Data Analytics Intern',
    organization: 'EdBytes',
  },
  {
    id: 'appin',
    role: 'Data Analytics Intern',
    organization: 'Appin Technology, Coimbatore',
    period: '05 Jun 2026 – 05 Jul 2026',
    detail:
      'Executed data preprocessing, feature engineering, visualization, and exploratory analytics on industry-oriented datasets.',
    certificateImage: './assets/appin.png',
  },
  {
    id: 'internpe',
    role: 'Web Development Intern',
    organization: 'InternPe',
    period: '30 Jun 2025 – 27 Jul 2025',
    detail:
      'Built responsive web applications using HTML, CSS, and JavaScript during a structured summer internship.',
    certificateImage: './assets/internpe.png',
  },
];

export const CERTIFICATES: CertificateEntry[] = [
  {
    id: 'av-pinnacle',
    issuer: 'Analytics Vidhya',
    title: 'Pinnacle Plus Program — AI Accelerator Program',
    recipient: 'LOGANA LATCHMI E',
    date: '30-09-26',
    certificationId: 'ILROCXVHWU',
    image: './assets/certificates/pinnacle_plus_official.png',
    featured: true,
  },
  {
    id: 'databricks-sql',
    issuer: 'Databricks',
    title: 'SQL Fundamentals',
    image: './assets/certificates/databrick2.jpg',
  },
  {
    id: 'databricks-aibi',
    issuer: 'Databricks',
    title: 'AI / BI Fundamentals',
    image: './assets/certificates/databrick.jpg',
  },
  {
    id: 'ibm-web',
    issuer: 'IBM SkillsBuild',
    title: 'Web Development',
    image: './assets/certificates/ibm.jpg',
  },
  {
    id: 'bytexl-python',
    issuer: 'ByteXL',
    title: 'Python for Placement Training',
    image: './assets/certificates/python_bytexl.jpg',
  },
  {
    id: 'bytexl-dm',
    issuer: 'ByteXL',
    title: 'Digital Marketing',
    image: './assets/certificates/bytexl.jpg',
  },
];

export const ACHIEVEMENTS: AchievementEntry[] = [
  {
    id: 'swafinix',
    title: 'SWAFINIX Global AI Agent Hackathon',
    rank: 'Global Top 10 (2,500+ Participants) • State 1st',
    metricBadge: 'Top 10 / 2,500+',
    event: 'SWAFINIX AI Hackathon 2025 — Hospitality & Travel',
    locationOrHost: 'Global & State Recognition',
    date: '2025',
    category: 'Hackathon',
    accent: '#C2A675',
    description:
      'Secured Global Top 10 among 2,500+ participants and State 1st by collaborating with Team Innovators on an AI-powered hospitality & travel solution.',
    teamRole: 'Documentation Creator — Team Innovators (II CSE 2024–28, SNS Institutions)',
    image: './assets/swafinix.jpg',
  },
  {
    id: 'pathway',
    title: 'Pathway GenAI Hackathon, IIT Madras',
    rank: 'Top 30 among 2,200+ Participants',
    metricBadge: 'Top 30 / 2,200+',
    event: 'Pathway Generative AI Hackathon',
    locationOrHost: 'IIT Madras',
    date: '2025 – 2026',
    category: 'Hackathon',
    accent: '#7A96AB',
    description:
      'Ranked in the Top 30 among 2,200+ competing participants at the Pathway GenAI Hackathon hosted at IIT Madras, including Top 30 placement in the quiz round.',
  },
  {
    id: 'maayai',
    title: 'MAAYAI Gaming Hackathon',
    rank: '4th Place',
    metricBadge: '4th Place',
    event: "MAAYAI'26 — 24-Hrs Game Development Hackathon",
    locationOrHost: 'Erode Sengunthar Engineering College',
    date: 'Sep 2026',
    category: 'Hackathon',
    accent: '#9A8DAA',
    description:
      'Earned 4th Place in the 24-hour MAAYAI Gaming Hackathon at Erode Sengunthar Engineering College through interactive gameplay collaboration and rapid execution.',
    image: './assets/achievements/maayai.jpeg',
  },
  {
    id: 'multipli-vit',
    title: 'Multipli Hackathon, VIT Vellore',
    rank: 'Top 10 — Funobotz World-Building Game',
    metricBadge: 'Top 10',
    event: "Multipli Hackathon / VIT Gravitas'26",
    locationOrHost: 'VIT Vellore',
    date: '2026',
    category: 'Hackathon',
    accent: '#849E8B',
    description:
      'Achieved Top 10 at VIT Vellore with the Funobotz World-Building Game built during the hackathon.',
  },
  {
    id: 'vit-tetherx',
    title: 'VIT Chennai "TetherX" Hackathon',
    rank: 'Finalist',
    metricBadge: 'Finalist',
    event: 'TetherX National Hackathon — CodeChef VIT Chennai Chapter',
    locationOrHost: 'VIT Chennai',
    date: '06–07 Mar 2026',
    category: 'Hackathon',
    accent: '#7A96AB',
    description:
      'Selected as a Finalist at the TetherX National Hackathon organized by CodeChef VIT Chennai Chapter.',
    image: './assets/vit.jpg',
  },
  {
    id: 'leetcode',
    title: 'LeetCode 500 Days & 200+ Day Streak',
    rank: '500 Days Badge • 200+ Day Daily Streak',
    metricBadge: '500 Days',
    event: 'LeetCode Daily Coding & Algorithmic Practice',
    locationOrHost: 'LeetCode (@Logana_2006_)',
    date: '2025 – 2026',
    category: 'Coding & Discipline',
    accent: '#C2A675',
    description:
      'Awarded the LeetCode 500 Days Badge for submitting code on 500+ total days alongside a 200+ day daily coding challenge streak.',
    image: './assets/achievements/leetcode_500.png',
    secondaryImage: './assets/leetcode.jpg',
    link: 'https://leetcode.com/u/Logana_2006_/',
  },
  {
    id: 'hackspora',
    title: 'HackSpora 2K25',
    rank: 'National 24-Hour Hackathon Participant',
    metricBadge: '24H National',
    event: 'National Level 24 Hours Hackathon — AIQUBIT',
    locationOrHost: 'Karpagam Academy of Higher Education',
    date: '12–13 Sep 2025',
    category: 'Hackathon',
    accent: '#B57F6E',
    description:
      'Participated in the 24-hour national-level HackSpora 2K25 hackathon.',
    image: './assets/hackspora.jpg',
  },
  {
    id: 'mobilityx',
    title: 'MobilityX 2.0 (IEEE VTS)',
    rank: 'Smart Mobility Innovation Participant',
    metricBadge: 'IEEE VTS',
    event: 'MobilityX 2.0 — IEEE VTS Student Branch Chapter',
    locationOrHost: 'KPR Institute of Engineering and Technology',
    date: '26–27 Sep 2025',
    category: 'Hackathon',
    accent: '#849E8B',
    description:
      'Collaborated on future transportation and smart mobility concepts during IEEE VTS MobilityX 2.0.',
    image: './assets/mobility.jpg',
  },
];

// Exact 6 categories requested for Toolkit, strictly verified technologies only
export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    number: '01',
    title: 'Programming Languages',
    subtitle: 'Core languages used across software development, data analysis, and AI',
    accent: '#7A96AB',
    items: [
      {
        name: 'Python',
        context:
          'Primary language for AI workflows, retrieval-augmented generation (RAG), and data preprocessing.',
        appliedIn: [
          { label: 'Revenora AI', projectId: 'revenora-ai' },
          { label: 'Research Paper QA (RAG)', projectId: 'rag-capstone' },
        ],
      },
      {
        name: 'Java',
        context: 'Object-oriented programming, data structures, and daily LeetCode practice.',
        appliedIn: [{ label: 'LeetCode Daily Practice' }, { label: 'B.E. CSE Coursework' }],
      },
      {
        name: 'C',
        context: 'Foundational structured programming and core computer science coursework.',
        appliedIn: [{ label: 'B.E. CSE Fundamentals' }],
      },
      {
        name: 'JavaScript',
        context: 'Interactive web scripting, API integration, and frontend/backend development.',
        appliedIn: [
          { label: 'ChargeWise EV', projectId: 'chargewise-ev' },
          { label: 'InternPe Internship' },
        ],
      },
      {
        name: 'TypeScript',
        context: 'Type-safe React applications and maintainable component architecture.',
        appliedIn: [{ label: 'Revenora AI', projectId: 'revenora-ai' }],
      },
      {
        name: 'SQL',
        context: 'Structured querying and analytical fundamentals certified via Databricks.',
        appliedIn: [{ label: 'Databricks SQL Certification' }],
      },
    ],
  },
  {
    id: 'frontend',
    number: '02',
    title: 'Frontend Development',
    subtitle: 'Responsive web interfaces, styling systems, and visual UI prototyping',
    accent: '#9A8DAA',
    items: [
      {
        name: 'React.js',
        context: 'Component-based web interfaces built for Revenora AI and ChargeWise EV.',
        appliedIn: [
          { label: 'Revenora AI', projectId: 'revenora-ai' },
          { label: 'ChargeWise EV', projectId: 'chargewise-ev' },
        ],
      },
      {
        name: 'Next.js',
        context: 'Structured React application framework used in Revenora AI.',
        appliedIn: [{ label: 'Revenora AI', projectId: 'revenora-ai' }],
      },
      {
        name: 'HTML',
        context: 'Semantic document markup across web applications and internships.',
        appliedIn: [
          { label: 'ChargeWise EV', projectId: 'chargewise-ev' },
          { label: 'InternPe Internship' },
        ],
      },
      {
        name: 'CSS',
        context: 'Responsive layout styling, grid/flex systems, and visual hierarchy.',
        appliedIn: [
          { label: 'ChargeWise EV', projectId: 'chargewise-ev' },
          { label: 'InternPe Internship' },
        ],
      },
      {
        name: 'Tailwind CSS',
        context: 'Utility-first styling for clean, consistent interfaces.',
        appliedIn: [{ label: 'Revenora AI', projectId: 'revenora-ai' }],
      },
      {
        name: 'FlutterFlow',
        context: 'Visual interface prototyping listed in verified technical toolkit.',
        appliedIn: [{ label: 'UI Prototyping' }],
      },
    ],
  },
  {
    id: 'backend',
    number: '03',
    title: 'Backend Development',
    subtitle: 'Server-side logic, data persistence, and workflow orchestration',
    accent: '#849E8B',
    items: [
      {
        name: 'Node.js',
        context: 'Backend services and application logic built for ChargeWise EV.',
        appliedIn: [{ label: 'ChargeWise EV', projectId: 'chargewise-ev' }],
      },
      {
        name: 'Firebase',
        context: 'Cloud data storage and real-time station updates for ChargeWise EV.',
        appliedIn: [{ label: 'ChargeWise EV', projectId: 'chargewise-ev' }],
      },
    ],
  },
  {
    id: 'ai',
    number: '04',
    title: 'AI & Machine Learning',
    subtitle: 'Applied generative AI, vector retrieval, and validation pipelines',
    accent: '#B57F6E',
    items: [
      {
        name: 'Gemini AI',
        context: 'Integrating Gemini models for intelligent claim validation workflows.',
        appliedIn: [{ label: 'Revenora AI', projectId: 'revenora-ai' }],
      },
      {
        name: 'Generative AI',
        context: 'Designing grounded LLM workflows and citation-aware QA pipelines.',
        appliedIn: [
          { label: 'Revenora AI', projectId: 'revenora-ai' },
          { label: 'Research Paper QA (RAG)', projectId: 'rag-capstone' },
        ],
      },
      {
        name: 'RAG',
        context: 'Retrieval-Augmented Generation pipelines combining FAISS search and grounded prompts.',
        appliedIn: [{ label: 'Research Paper QA (RAG)', projectId: 'rag-capstone' }],
      },
      {
        name: 'FAISS',
        context: 'Local vector store supporting Similarity Search and MMR retrieval.',
        appliedIn: [{ label: 'Research Paper QA (RAG)', projectId: 'rag-capstone' }],
      },
      {
        name: 'Sentence-Transformers',
        context: 'Embedding models (all-MiniLM-L6-v2, bge-small-en-v1.5) for document indexing.',
        appliedIn: [{ label: 'Research Paper QA (RAG)', projectId: 'rag-capstone' }],
      },
    ],
  },
  {
    id: 'analytics',
    number: '05',
    title: 'Data Analytics',
    subtitle: 'Dataset preprocessing, feature engineering, notebooks, and analytical tooling',
    accent: '#C2A675',
    items: [
      {
        name: 'Data Analytics',
        context: 'Data cleaning, preprocessing, and exploratory visualization on structured datasets.',
        appliedIn: [{ label: 'Appin Technology Internship' }],
      },
      {
        name: 'Feature Engineering',
        context: 'Preparing and transforming dataset attributes for analysis.',
        appliedIn: [{ label: 'Appin Technology Internship' }],
      },
      {
        name: 'Google Colab',
        context: 'Notebook environment used to process EV charging station datasets.',
        appliedIn: [{ label: 'ChargeWise EV', projectId: 'chargewise-ev' }],
      },
      {
        name: 'Databricks',
        context: 'SQL and AI/BI Fundamentals certified training.',
        appliedIn: [{ label: 'Databricks Certifications' }],
      },
      {
        name: 'PyMuPDF',
        context: 'Page-preserving PDF text extraction for multi-paper research QA.',
        appliedIn: [{ label: 'Research Paper QA (RAG)', projectId: 'rag-capstone' }],
      },
      {
        name: 'Streamlit',
        context: 'Interactive Python dashboard interface for the RAG capstone project.',
        appliedIn: [{ label: 'Research Paper QA (RAG)', projectId: 'rag-capstone' }],
      },
    ],
  },
  {
    id: 'devtools',
    number: '06',
    title: 'Developer Tools',
    subtitle: 'Version control, workflow automation, and engineering environments',
    accent: '#7A96AB',
    items: [
      {
        name: 'Git',
        context: 'Version control across personal and collaborative projects.',
        appliedIn: [{ label: 'Software Projects' }],
      },
      {
        name: 'GitHub',
        context: 'Repository hosting and collaborative team workflows.',
        appliedIn: [{ label: 'Team & Academic Projects' }],
      },
      {
        name: 'VS Code',
        context: 'Primary editor for Python, TypeScript, and web application development.',
        appliedIn: [{ label: 'Daily Engineering Workflow' }],
      },
      {
        name: 'n8n',
        context: 'Workflow automation connecting validation checks and triggers in Revenora AI.',
        appliedIn: [{ label: 'Revenora AI', projectId: 'revenora-ai' }],
      },
    ],
  },
];
