export interface ServiceItem {
  number: string;
  title: string;
  description: string;
}

export interface SkillCategory {
  category: string;
  accent: string;
  items: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  duration: string;
  scoreLabel: string;
  scoreValue: string;
  isCurrent?: boolean;
}

export interface ExperienceItem {
  id: string;
  role: string;
  program: string;
  mode: string;
  duration: string;
  highlights: string[];
  tags: string[];
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  category: string;
  status?: string;
  description: string;
  features: string[];
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  mockupType:
    | 'campus'
    | 'campusWeb'
    | 'bigdata'
    | 'resume'
    | 'health'
    | 'career'
    | 'portfolio'
    | 'agriculture';
}

export interface CertificationItem {
  title: string;
  issuer: string;
  focus: string;
  accent: 'purple' | 'magenta' | 'orange' | 'violet';
}

export interface AchievementItem {
  title: string;
  subtitle: string;
  description: string;
  isFeaturedResearch?: boolean;
}

export const PROFILE = {
  fullName: 'Mohammad Kaif',
  roleLine:
    'Full-Stack & Android Developer | AI & Machine Learning Enthusiast | Open Source Contributor',
  location: 'Bengaluru, Karnataka, India',
  phone: '+91 6363351710',
  phoneHref: 'tel:+916363351710',
  email: 'mohammadkaif7795@gmail.com',
  emailHref: 'mailto:mohammadkaif7795@gmail.com',
  linkedin: 'https://linkedin.com/in/mohammad-kaif-67690433b',
  github: 'https://github.com/kaif168',
  photoPath: './images/mohammad-kaif.jpg',
};

export const MARQUEE_TECH_ROW_1 = [
  'Python',
  'Java',
  'TypeScript',
  'React',
  'Spring Boot',
  'DuckDB-Wasm',
  'Ollama',
];

export const MARQUEE_TECH_ROW_2 = [
  'LangChain',
  'Tailwind CSS',
  'SQL & MySQL',
  'Flask',
  'Firebase',
  'Android Studio',
  'scikit-learn',
];

export const ABOUT_BIO =
  "I'm Mohammad Kaif, a Computer Science Engineering student at HKBK College of Engineering, Bengaluru (2023–2027), and an active Open Source Contributor (NSOC'26, GSSoC'25). I build full-stack web applications, AI/LLM-powered tools, in-browser Big Data analytics platforms, and Android systems—from BigData Studio and Smart Resume Analyzer to AI Health Check and CampusSchedulerAI. I focus on clean architecture, practical problem-solving, and technology that makes a meaningful impact.";

export const EDUCATION_HISTORY: EducationItem[] = [
  {
    degree: 'B.E. – Computer Science and Engineering',
    institution: 'HKBK College of Engineering, Bengaluru',
    duration: 'Sept 2023 – Present',
    scoreLabel: 'Academic Standing (2023–2027)',
    scoreValue: 'CGPA: 7.2',
    isCurrent: true,
  },
  {
    degree: 'Higher Secondary Certificate – State Syllabus',
    institution: 'Sea Composite PU College, Bengaluru',
    duration: 'June 2021 – May 2023',
    scoreLabel: 'Aggregate Percentage',
    scoreValue: '70.88%',
  },
  {
    degree: 'Secondary School Certificate',
    institution: 'Sterling English Residential School, Bengaluru',
    duration: 'June 2010 – September 2020',
    scoreLabel: 'Aggregate Percentage',
    scoreValue: '90.88%',
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'nsoc-2026',
    role: 'Open Source Contributor',
    program: "Nexus Spring of Code 2026 (NSOC'26)",
    mode: 'Online',
    duration: 'Apr 2026 – Jun 2026',
    highlights: [
      'Participated in a three-month open-source program, resolving issues and submitting pull requests across multiple community-driven repositories.',
      'Strengthened proficiency in reading unfamiliar codebases and coordinating changes with maintainers through structured code reviews.',
    ],
    tags: ['Open Source', 'Pull Requests', 'Code Reviews', 'Git & GitHub'],
  },
  {
    id: 'gssoc-2025',
    role: 'Open Source Contributor',
    program: 'GirlScript Summer of Code 2025',
    mode: 'Online',
    duration: '2025',
    highlights: [
      'Contributed to open-source projects by understanding existing codebases, fixing bugs, and improving documentation.',
      'Followed standard Git/GitHub workflows — forking, branching, and pull requests — while collaborating with maintainers to ensure code quality.',
    ],
    tags: ['Fork & Branch', 'Bug Fixes', 'Documentation', 'Collaboration'],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'Full-Stack Web Engineering',
    description:
      'Building scalable web apps with React, TypeScript, Spring Boot 3, Flask, Tailwind CSS, and MySQL/SQLite.',
  },
  {
    number: '02',
    title: 'AI, ML & LLM Systems',
    description:
      'Integrating locally-hosted LLMs (Ollama + LangChain), scikit-learn pipelines, and constraint-based AI algorithms.',
  },
  {
    number: '03',
    title: 'Big Data & SQL Analytics',
    description:
      'Engineering in-browser analytical engines with DuckDB-Wasm, Web Workers, interactive visualizations, and SQL workflows.',
  },
  {
    number: '04',
    title: 'Android Development',
    description:
      'Developing role-based Android applications using Java, XML, Android Studio, Firebase Auth, and Cloud Firestore.',
  },
  {
    number: '05',
    title: 'Open Source Collaboration',
    description:
      'Contributing bug fixes, features, and documentation across community repositories with clean Git/GitHub workflows.',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: 'Programming Languages',
    accent: 'from-[#B600A8]/30 to-[#7621B0]/10',
    items: ['Python', 'SQL', 'Java', 'C', 'TypeScript', 'JavaScript', 'Kotlin'],
  },
  {
    category: 'Web & App Development',
    accent: 'from-[#7621B0]/30 to-[#BE4C00]/10',
    items: [
      'React',
      'HTML',
      'CSS',
      'Tailwind CSS',
      'Spring Boot 3',
      'Flask',
      'Framer Motion',
      'Android Studio',
      'XML',
    ],
  },
  {
    category: 'AI, ML & Data Analytics',
    accent: 'from-[#BE4C00]/30 to-[#B600A8]/10',
    items: [
      'Ollama',
      'LangChain',
      'Prompt Engineering',
      'scikit-learn',
      'TF-IDF',
      'Logistic Regression',
      'NumPy',
      'joblib',
      'DuckDB-Wasm',
      'Big Data Analytics',
    ],
  },
  {
    category: 'Databases & Dev Tools',
    accent: 'from-[#7721B1]/30 to-[#646973]/20',
    items: [
      'MySQL',
      'SQLite',
      'Cloud Firestore',
      'Firebase Auth',
      'Git & GitHub',
      'VS Code',
      'Jupyter Notebook',
      'PyCharm',
      'Vitest',
      'Overleaf',
    ],
  },
];

export const CORE_STRENGTHS: string[] = [
  'Problem-solving',
  'Analytical Thinking',
  'Team Collaboration',
  'Communication',
  'Adaptability',
  'Continuous Learning',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'bigdata-studio',
    number: '01',
    title: 'BigData Studio',
    category: 'In-Browser Big Data & SQL Lab',
    status: 'Completed',
    description:
      'An in-browser Big Data analytics platform and SQL laboratory featuring zero-backend analytical query execution across 6 relational datasets using DuckDB-Wasm and Web Workers.',
    features: [
      'Zero-Backend DuckDB-Wasm & Web Workers Execution',
      'Monaco Editor with ANSI SQL Highlighting & Auto-Formatting',
      'CTEs, Window Functions (DENSE_RANK, LAG) & Multi-Table Joins',
      '6-Stage Interactive MapReduce Execution Simulator',
      'Dynamic Recharts Visualization Builder',
      'Client-Side CSV/JSON Ingestion & Schema Inference',
      '26 Automated SQL Challenges with Row-by-Row Validation',
      '14-Test Automated Suite with Vitest',
    ],
    techStack: [
      'React',
      'TypeScript',
      'DuckDB-Wasm',
      'Monaco Editor',
      'Tailwind CSS',
      'Recharts',
      'Vitest',
    ],
    githubUrl: 'https://github.com/kaif168/bigdata-studio',
    mockupType: 'bigdata',
  },
  {
    id: 'campus-scheduler-ai-web',
    number: '02',
    title: 'CampusSchedulerAI-Web',
    category: 'Institutional Web Platform',
    status: 'Live',
    description:
      'Unified institutional web platform extending the CampusSchedulerAI Android app, sharing the same Firebase Auth, role permissions (Owner, Admin, Teacher, Student), and real-time Cloud Firestore academic data.',
    features: [
      'Shared Firebase Auth & Cloud Firestore Sync with Android App',
      'Role-Based Portals (Official Owner, College Admin, Teacher, Student)',
      'SheetJS (.xlsx / .csv) Bulk Import & 2-Sheet Excel Export',
      'Automated A4 Landscape Timetable & Audit PDFs (jsPDF)',
      'React Router v6 Multi-Role Navigation & Responsive UI',
      'Deployed Live on Firebase Hosting',
    ],
    techStack: [
      'React 18',
      'TypeScript',
      'React Router v6',
      'Tailwind CSS',
      'Firebase v10',
      'SheetJS (xlsx)',
      'jsPDF',
      'Vite 5',
    ],
    githubUrl: 'https://github.com/kaif168/CampusSchedulerAI-Web',
    liveUrl: 'https://campusschedulerai-pro.web.app',
    mockupType: 'campusWeb',
  },
  {
    id: 'smart-resume-analyzer',
    number: '03',
    title: 'Smart Resume Analyzer',
    category: 'Full-Stack SaaS Web Application',
    status: 'Completed',
    description:
      'A secure full-stack SaaS web application built with Java 21, Spring Boot 3, and React.js enabling candidates to upload resumes, receive ATS scores, and compare profiles against target job descriptions.',
    features: [
      'Stateless JWT Auth & BCrypt Password Hashing',
      'Spring Security 6 Role-Protected Admin Dashboards',
      'Real-Time Job Description Comparison & ATS Scoring',
      'Skill Gap Roadmap Visualization with Chart.js',
      'Multi-Version Resume Score Improvement Tracking',
      'Automated A4 PDF Audit Report Generation (OpenPDF)',
    ],
    techStack: [
      'Java 21',
      'Spring Boot 3',
      'React.js',
      'Spring Data JPA',
      'MySQL',
      'Tailwind CSS',
      'OpenPDF',
    ],
    githubUrl: 'https://github.com/kaif168/smart-resume-analyzer',
    mockupType: 'resume',
  },
  {
    id: 'ai-health-check',
    number: '04',
    title: 'AI Health Check – AI Symptom Assistant',
    category: 'Full-Stack AI & LLM Application',
    status: 'Completed',
    description:
      'A full-stack conversational AI health assistant powered by a Flask REST API backend and React (Vite) frontend, integrating a locally-hosted LLM via Ollama and LangChain grounded on curated symptom/disease datasets.',
    features: [
      'Flask REST API & Reusable React (Vite) Frontend',
      'Locally-Hosted LLM via Ollama & LangChain',
      'Grounded on Curated Symptom & Disease Datasets',
      'SQLite-Backed Persistent Per-User Chat History',
      'Session-Based User Authentication',
      'Consistent Responsive Design System',
    ],
    techStack: [
      'Python',
      'Flask',
      'React',
      'SQLite',
      'Ollama',
      'LangChain',
    ],
    githubUrl: 'https://github.com/kaif168/AIHealthCheck',
    mockupType: 'health',
  },
  {
    id: 'campus-scheduler-ai',
    number: '05',
    title: 'CampusSchedulerAI',
    category: 'AI-Based Android Application',
    status: 'Completed',
    description:
      'An Android-based academic timetable and management application streamlining college scheduling and operations through role-based access for administrators, teachers, and students.',
    features: [
      'Genetic Algorithm Timetable Generation with Constraint Validation',
      'Admin, Teacher & Student Role-Based Dashboards',
      'Faculty Availability, Classroom & Lab Allocation',
      'Firebase Authentication & Cloud Firestore Sync',
      'Attendance Management & Notifications',
      'Functional Testing Covering 56 Test Cases',
    ],
    techStack: [
      'Java',
      'XML',
      'Android Studio',
      'Firebase Auth',
      'Cloud Firestore',
      'Genetic Algorithm',
    ],
    githubUrl: 'https://github.com/kaif168/CampusShedulerAI',
    mockupType: 'campus',
  },
  {
    id: 'career-camps',
    number: '06',
    title: 'Career Camps – College & Exam Info System',
    category: 'Database-Driven Python System',
    status: 'Completed',
    description:
      'A modularized Python and MySQL platform featuring Admin/User authentication, a structured college information directory, and a competitive exam registration and management tracker.',
    features: [
      'Structured MySQL Schema & Real-Time Queries',
      'Admin/User Auth with Secure Password Validation',
      'College Directory (Courses, Reviews & Direct Links)',
      'Competitive Exam Registration & Schedule Tracker',
      'mysql.connector Database Integration Layer',
    ],
    techStack: ['Python', 'MySQL', 'mysql.connector', 'Authentication'],
    githubUrl: 'https://github.com/kaif168/career-camps',
    mockupType: 'career',
  },
  {
    id: 'interactive-developer-portfolio',
    number: '07',
    title: 'Interactive Developer Portfolio',
    category: 'Frontend Engineering & Motion UI',
    status: 'Live',
    description:
      'A high-performance developer portfolio featuring modular sections, dynamic project showcases, physics-based micro-interactions, and a sticky stacking-card scroll architecture.',
    features: [
      'Cursor Magnetic Attraction with Proximity Damping',
      'Sticky Stacking-Card Scroll (Framer Motion useScroll/useTransform)',
      'Ambient 3D Floating Objects & Scroll-Driven Marquee',
      'Custom Interactive Domain Workflow Mockups',
      'Strict TypeScript & Mobile-First Responsive Layout',
    ],
    techStack: [
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Framer Motion',
      'Vite',
      'Lucide React',
    ],
    githubUrl: 'https://github.com/kaif168/mohammad-kaif-portfolio',
    liveUrl: 'https://kaif168.github.io/mohammad-kaif-portfolio/',
    mockupType: 'portfolio',
  },
  {
    id: 'smart-agriculture-system',
    number: '08',
    title: 'Smart Agriculture System',
    category: 'Internet of Things',
    status: 'Completed',
    description:
      'An IoT-based smart agriculture project focused on applying sensor telemetry and embedded logic to improve agricultural monitoring and support smarter farming practices.',
    features: [
      'Agricultural Field Monitoring',
      'Connected Sensor Data Flow',
      'Smart Farming Decision Support',
      'Automated Resource Awareness',
    ],
    techStack: [
      'Internet of Things (IoT)',
      'Sensor Monitoring',
      'Embedded Logic',
      'Data Processing',
    ],
    githubUrl: 'https://github.com/kaif168',
    mockupType: 'agriculture',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'AWS Machine Learning',
    issuer: 'NASSCOM',
    focus: 'Cloud ML fundamentals, model workflows, and applied AI concepts.',
    accent: 'magenta',
  },
  {
    title: 'Big Data Analytics',
    issuer: 'NASSCOM',
    focus:
      'Large-scale data processing, analytics architectures, and data-driven insights.',
    accent: 'purple',
  },
  {
    title: 'Ethical Hacking',
    issuer: 'Cisco Networking Academy',
    focus:
      'Cybersecurity foundations, network defense mindset, and vulnerability assessment.',
    accent: 'orange',
  },
  {
    title: 'Skill & Technical Learning Track',
    issuer: 'Self-Directed & Academic Certificates',
    focus:
      'Completed additional learning and skill-development certificates across full-stack, AI/LLM, and open-source workflows.',
    accent: 'violet',
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    title: 'IEEE Scopus-Indexed Research Publication',
    subtitle: 'Presented at BMS',
    description:
      'Represented and published a project implementation research paper in an IEEE Scopus-indexed publication at BMS.',
    isFeaturedResearch: true,
  },
  {
    title: 'Guinness World Record Plantation Drive',
    subtitle: 'Steward Team Member · BDA (June 2026)',
    description:
      'Served as a Steward Team Member for the BDA Guinness World Record Plantation Drive — "Most Plants Planted by a Team in 12 Hours" (15 lakh saplings, Bengaluru).',
  },
  {
    title: "Open Source Contributor (NSOC'26 & GSSoC'25)",
    subtitle: 'Nexus Spring of Code & GirlScript Summer of Code',
    description:
      'Resolved issues, authored pull requests, fixed bugs, and collaborated with maintainers across multiple community-driven open-source repositories.',
  },
  {
    title: 'Completed CampusSchedulerAI & Full-Stack Suite',
    subtitle: '56 Functional Test Cases · Genetic Algorithm',
    description:
      'Engineered an AI-assisted academic scheduling Android platform alongside full-stack AI, Big Data, and SaaS systems.',
  },
];
