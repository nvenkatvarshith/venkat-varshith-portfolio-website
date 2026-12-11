export interface ArchitectureLayer {
  id: string;
  label: string;
  component: string;
  detail: string;
  accent: 'amber' | 'cyan';
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  status: string;
  techStack: string[];
  highlights: string[];
  architectureLayers?: ArchitectureLayer[];
  githubUrl?: string;
  liveUrl?: string;
  featured?: boolean;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  duration: string;
  focus: string;
  domains: string[];
}

export interface SkillGroup {
  id: string;
  label: string;
  code: string;
  accent: 'amber' | 'cyan';
  items: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  year: string;
  score: string;
}

export interface CertificationItem {
  label: string;
  title: string;
  issuer: string;
}

export interface ProfileData {
  name: string;
  title: string;
  location: string;
  availability: string;
  statusCode: string;
  heroStatement: string;
  contactHeadline: string;
  email: string;
  links: {
    resume: string;
    github: string;
    linkedin: string;
  };
}

export const PROFILE: ProfileData = {
  name: 'N Venkat Varshith',
  title: 'Software Engineer — Java Backend & Applied AI',
  location: 'Hyderabad, India',
  availability: 'Available Immediately',
  statusCode: 'HYD // IMMEDIATE JOINER',
  heroStatement:
    'Crafting resilient enterprise backends, scalable REST APIs, and intelligent developer workflows.',
  contactHeadline:
    'Open to Backend & Software Engineering roles in Hyderabad.',
  email: 'venkatvarshith2@gmail.com',
  links: {
    resume:
      'https://drive.google.com/file/d/12eeBJEK64KgR64G4d5WRHU2aU56s0IMU/view?usp=sharing',
    github: 'https://github.com/nvenkatvarshith',
    linkedin: 'https://linkedin.com/in/venkat-varshith-n',
  },
};

export const PROJECTS: Project[] = [
  {
    id: 'devboard-ai-agile',
    title: 'DevBoard — AI-Powered Agile Project Management Dashboard',
    subtitle:
      'Interactive Kanban SPA paired with an integrated OpenAI workflow engine for autonomous sprint planning and error unblocking.',
    category: 'Applied AI & Frontend Engineering',
    status: 'Flagship Build',
    techStack: [
      'React.js (Functional Components, Hooks)',
      'TypeScript',
      'React Router v6',
      'Tailwind CSS',
      '@dnd-kit/react',
      'OpenAI API',
    ],
    highlights: [
      'Architected a highly interactive Kanban-style Agile project management Single Page Application (SPA) using React and TypeScript, implementing complex drag-and-drop mechanics and collision detection algorithms via @dnd-kit.',
      'Integrated a proprietary AI assistant (via OpenAI API) directly into the development workflow to autonomously break down high-level feature requests into actionable sub-tasks, user stories, and acceptance criteria.',
      'Engineered advanced prompt-engineering pipelines capable of summarizing dense technical discussions and providing automated, context-aware unblocking solutions for code-related errors directly within the dashboard environment.',
      'Utilized Tailwind CSS and CSS Modules to ensure a sleek, responsive, and highly accessible user interface optimized for varying viewport dimensions.',
    ],
    architectureLayers: [
      {
        id: 'kanban-core',
        label: 'Interaction Engine',
        component: '@dnd-kit/react + TypeScript',
        detail:
          'Custom drag-and-drop state choreography and collision detection algorithms governing column transitions and board state.',
        accent: 'amber',
      },
      {
        id: 'ai-pipeline',
        label: 'Autonomous AI Workflow',
        component: 'OpenAI API + Prompt Pipelines',
        detail:
          'Structured prompt chains decomposing high-level features into user stories, sub-tasks, acceptance criteria, and context-aware error resolution.',
        accent: 'cyan',
      },
      {
        id: 'spa-shell',
        label: 'SPA Routing & UI System',
        component: 'React.js Hooks + React Router v6 + Tailwind CSS',
        detail:
          'Functional component architecture with responsive CSS Modules and Tailwind styling tuned for multi-viewport accessibility.',
        accent: 'amber',
      },
    ],
    featured: true,
  },
  /*
   * ---------------------------------------------------------------------------
   * ADD NEW PROJECT TEMPLATE — Copy, uncomment, and fill in fields below.
   * The Projects section automatically expands into a balanced editorial grid.
   * ---------------------------------------------------------------------------
   * {
   *   id: 'spring-boot-project-id',
   *   title: 'Project Title — Short Architectural Descriptor',
   *   subtitle: 'One-sentence summary of the backend system or AI workflow.',
   *   category: 'Java Backend & Spring Boot',
   *   status: 'Production / Active Build',
   *   techStack: [
   *     'Java 17',
   *     'Spring Boot',
   *     'Spring Data JPA',
   *     'PostgreSQL',
   *     'RESTful APIs',
   *   ],
   *   highlights: [
   *     'Designed and built scalable REST APIs with clean layered architecture.',
   *     'Implemented database persistence and transaction management with Hibernate/JPA.',
   *   ],
   *   githubUrl: 'https://github.com/nvenkatvarshith/your-repo',
   *   liveUrl: 'https://your-live-demo-url.com',
   *   featured: false,
   * },
   */
];

export const SPRINT_PIPELINE = {
  kicker: 'Currently Building // Sprint Pipeline',
  title: 'Next-Generation Java Backend & Applied AI Builds',
  description:
    'Expanding this portfolio with Spring Boot microservice architectures, resilient REST API platforms, and LangChain-powered RAG developer tooling.',
  focusAreas: [
    'Spring Boot & Hibernate / JPA',
    'Scalable RESTful API Design',
    'LangChain & RAG Workflows',
  ],
};

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'iksula',
    role: 'Software Engineer',
    company: 'Iksula',
    duration: 'May 2023 – December 2023',
    focus:
      'Enterprise backend development and support on SAP Commerce Cloud (CCv2), Java, Spring, OCC REST APIs, CronJobs, and third-party system integrations.',
    domains: [
      'SAP Commerce Cloud (CCv2)',
      'Java & Spring',
      'OCC REST APIs',
      'CronJobs & Integrations',
    ],
  },
  {
    id: 'cognizant',
    role: 'Programmer Analyst',
    company: 'Cognizant',
    duration: 'October 2021 – April 2023',
    focus:
      'Enterprise Java & Spring backend development, custom OCC API implementation, and production system engineering on SAP Commerce Cloud.',
    domains: [
      'Enterprise Java & Spring',
      'Custom OCC APIs',
      'Production Engineering',
      'SAP Commerce Cloud',
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'backend-core',
    label: 'Backend & Core',
    code: '01 / CORE',
    accent: 'amber',
    items: [
      'Java 8+',
      'Spring Boot',
      'Spring Framework',
      'RESTful APIs',
      'Hibernate / JPA',
      'SQL',
    ],
  },
  {
    id: 'enterprise-cloud',
    label: 'Enterprise & Cloud',
    code: '02 / INFRA',
    accent: 'cyan',
    items: ['SAP Commerce Cloud (CCv2)', 'OCC APIs', 'AWS', 'Git'],
  },
  {
    id: 'frontend',
    label: 'Frontend',
    code: '03 / INTERFACE',
    accent: 'amber',
    items: ['React.js', 'TypeScript', 'Tailwind CSS'],
  },
  {
    id: 'applied-ai',
    label: 'Applied AI',
    code: '04 / INTELLIGENCE',
    accent: 'cyan',
    items: ['OpenAI API', 'Prompt Engineering', 'LangChain', 'RAG Workflows'],
  },
];

export const EDUCATION: EducationItem = {
  degree: 'B.Tech in Computer Science & Engineering',
  institution: 'CVR College of Engineering',
  year: '2021',
  score: '9.34 CGPA',
};

export const CERTIFICATION: CertificationItem = {
  label: 'Certification',
  title: 'SAP Certified Development Professional — SAP Commerce Cloud 2211 Developer',
  issuer: 'SAP Global Certification',
};
