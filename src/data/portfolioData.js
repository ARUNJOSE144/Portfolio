// ─── NAV LINKS ────────────────────────────────────────────────────────────────
export const navLinks = [
  { id: 'about',      label: 'About'      },
  { id: 'skills',     label: 'Skills'     },
  { id: 'projects',   label: 'Projects'   },
  { id: 'experience', label: 'Experience' },
  { id: 'contact',    label: 'Contact'    },
]

// ─── HERO ─────────────────────────────────────────────────────────────────────
export const heroData = {
  greeting: "Hi, I'm",
  name: 'Arun Jose',
  // Set to null to fall back to the "AJ" initials avatar.
  photo: '/arun-jose.webp',
  roles: [
    'Senior Technical Lead',
    'Full-Stack Engineer',
    'Java & Spring Boot',
    'React & Micro-frontends',
    'AI-Assisted Development',
  ],
  description:
    'Senior Technical Lead with 10+ years building enterprise telecom platforms at 6D Technologies, currently leading a team of 11. Hands-on across Java, Spring Boot, React and microservices — and driving AI-assisted development across the team.',
  cta: {
    // Set back to { label: 'Get in Touch', href: '#contact' } to show the button again.
    primary:  null,
    secondary:{ label: 'View Projects', href: '#projects' },
  },
  socials: {
    github:   'https://github.com/ARUNJOSE144',
    linkedin: 'https://www.linkedin.com/in/arun-jose-5422b0133/',
  },
}

// ─── ABOUT ────────────────────────────────────────────────────────────────────
export const aboutData = {
  bio: [
    "I'm a Senior Technical Lead at 6D Technologies with 10+ years building and evolving enterprise telecom software platforms — campaign management, commission systems and the integration layers that tie them together.",
    'I lead a team of 11 and still work hands-on: Java and Spring Boot on the backend, React and micro-frontends on the UI, with WSO2 and Camunda on recent integration and workflow projects.',
    'I also lead the adoption of AI-assisted development across the team — Claude, GitHub Copilot, Windsurf and Cursor for feature delivery, refactoring and code review — along with the review standards that keep AI-generated code to the same bar as everything else.',
  ],
  highlights: [
    { value: '10+',  label: 'Years Experience'    },
    { value: '11',   label: 'Engineers Led'       },
    { value: '200+', label: 'REST Endpoints Built'},
    { value: '4',    label: 'Roles Progressed'    },
  ],
  education: [
    {
      degree: 'Master of Business Administration (MBA)',
      field:  'Project Management',
      school: 'Bharathiar University',
      year:   'Oct 2023',
    },
    {
      degree: 'Master of Computer Applications (MCA)',
      field:  'Computer Programming, Specific Applications',
      school: 'Federal Institute of Science and Technology (FISAT)',
      year:   '2013 – 2016',
    },
  ],
  resumeLink: '/Arun_Jose_Senior_Technical_Lead_Resume.pdf',
}

// ─── SKILLS ───────────────────────────────────────────────────────────────────
export const skillCategories = [
  {
    id: 'ai',
    label: 'AI-Assisted Dev',
    color: 'from-emerald-500 to-teal-600',
    skills: [
      { name: 'Claude / Claude Code', level: 95 },
      { name: 'GitHub Copilot',       level: 90 },
      { name: 'Windsurf',             level: 85 },
      { name: 'Cursor',               level: 80 },
      { name: 'AI-Guided Refactoring',level: 90 },
      { name: 'Legacy Modernisation', level: 88 },
    ],
  },
  {
    id: 'backend',
    label: 'Backend',
    color: 'from-cyan-500 to-blue-600',
    skills: [
      { name: 'Java (8/11/17)',  level: 95 },
      { name: 'Spring Boot 2/3', level: 95 },
      { name: 'Spring Data JPA', level: 92 },
      { name: 'Hibernate',       level: 90 },
      { name: 'Spring Security', level: 85 },
      { name: 'REST / OpenAPI',  level: 92 },
    ],
  },
  {
    id: 'frontend',
    label: 'Frontend',
    color: 'from-violet-500 to-purple-600',
    skills: [
      { name: 'React 16–19',       level: 92 },
      { name: 'Module Federation', level: 88 },
      { name: 'JavaScript (ES6+)', level: 92 },
      { name: 'Redux',             level: 85 },
      { name: 'SCSS / Material-UI',level: 85 },
      { name: 'Vite / Webpack 5',  level: 85 },
    ],
  },
  {
    id: 'data',
    label: 'Data & Integration',
    color: 'from-orange-500 to-rose-600',
    skills: [
      { name: 'MySQL',             level: 90 },
      { name: 'Oracle',            level: 85 },
      { name: 'Redis / Redisson',  level: 88 },
      { name: 'Apache Kafka',      level: 85 },
      { name: 'WSO2 Micro Integrator', level: 88 },
      { name: 'SOAP / Node-RED',   level: 78 },
    ],
  },
  {
    id: 'devops',
    label: 'DevOps & Quality',
    color: 'from-blue-500 to-indigo-600',
    skills: [
      { name: 'Docker',       level: 88 },
      { name: 'Kubernetes',   level: 80 },
      { name: 'GitLab CI/CD', level: 88 },
      { name: 'SonarQube',    level: 85 },
      { name: 'Maven',        level: 90 },
      { name: 'JUnit / Mockito', level: 85 },
    ],
  },
]

// Chips rendered under the skill bars.
export const otherSkills = [
  'Python', 'SQL', 'Spring Kafka', 'Spring MVC', 'ReactFlow', 'GoJS',
  'amCharts', 'JWT', 'OAuth2 / SAML 2.0', 'LDAP / AD', 'Resilience4j',
  'Kustomize', 'Nexus', 'WildFly', 'Tomcat', 'Nginx', 'Playwright',
  'Selenium', 'Camunda', 'Micro-frontends', 'Event-Driven Systems',
  'Multi-Tenant SaaS', 'Rule Engines',
]

// ─── PROJECTS ─────────────────────────────────────────────────────────────────
export const projects = [
  {
    id: 1,
    title: 'Magik — CVM / Campaign Management Platform',
    description:
      'Telecom customer-value-management platform for campaign design, audience segmentation and multi-channel engagement. Built Spring Boot/Hibernate REST services across 200+ endpoints over MySQL, Oracle and Vertica, with Redis caching and JWT security.',
    tags: ['Spring Boot', 'Hibernate', 'React', 'MySQL', 'Oracle', 'Vertica', 'Redis'],
    featured: true,
    gradient: 'from-violet-600/20 to-purple-600/10',
    border: 'border-violet-500/20',
  },
  {
    id: 2,
    title: 'COMS — Commission Management System',
    description:
      'Dealer and reseller commission platform supporting configurable commission schemes, approvals, KPI tracking and wallet credits. Spring Boot 3 on Java 17 with Kafka-based approval workflows and a configurable rule/formula engine.',
    tags: ['Spring Boot 3', 'Java 17', 'Apache Kafka', 'Redis', 'MySQL', 'React'],
    featured: true,
    gradient: 'from-cyan-600/20 to-blue-600/10',
    border: 'border-cyan-500/20',
  },
  {
    id: 3,
    title: 'Magik 5 — Micro-Frontend Re-Architecture',
    description:
      'Re-architected a monolithic React UI into Webpack 5 Module Federation micro-frontends with a shared component library, so campaign and gamification modules deploy independently.',
    tags: ['React 18', 'Module Federation', 'Webpack 5', 'Vite', 'SCSS'],
    featured: true,
    gradient: 'from-emerald-600/20 to-teal-600/10',
    border: 'border-emerald-500/20',
  },
  {
    id: 4,
    title: 'WSO2 Integration Layer',
    description:
      'WSO2 Micro Integrator APIs and custom Java mediators driving commission calculation, KPI dashboards and wallet credits, with OpenAPI definitions, fault sequences and retry policies for unreliable downstream systems.',
    tags: ['WSO2 Micro Integrator', 'Synapse', 'Java', 'OpenAPI', 'SOAP'],
    featured: false,
    gradient: 'from-orange-600/20 to-rose-600/10',
    border: 'border-orange-500/20',
  },
  {
    id: 5,
    title: 'Visual Campaign Builder',
    description:
      'Drag-and-drop node-graph canvas letting business users compose campaign workflows without code — nested audience-segmentation rules, triggers, decision branching and multi-channel orchestration across SMS, USSD, WhatsApp, email and push.',
    tags: ['React', 'ReactFlow', 'GoJS', 'Rule Engine', 'REST'],
    featured: false,
    gradient: 'from-blue-600/20 to-indigo-600/10',
    border: 'border-blue-500/20',
  },
  {
    id: 6,
    title: 'AI-Assisted Modernisation',
    description:
      'Applied AI tooling to modernisation work across the product line — Spring Boot 2 to 3, Java 8 to 17 and monolith-to-microservice decomposition — shortening codebase analysis and rewrite cycles, with review standards for AI-generated code.',
    tags: ['Claude', 'GitHub Copilot', 'Windsurf', 'Spring Boot 3', 'SonarQube'],
    featured: false,
    gradient: 'from-pink-600/20 to-rose-600/10',
    border: 'border-pink-500/20',
  },
]

// ─── EXPERIENCE ────────────────────────────────────────────────────────────────
export const experiences = [
  {
    id: 1,
    role: 'Senior Technical Lead',
    company: '6D Technologies',
    period: 'Feb 2025 – Present',
    type: 'Full-time · India (Remote)',
    description:
      'Lead and provide technical direction to a team of 11 supporting telecom software product development, across both frontend and backend workstreams.',
    achievements: [
      'Lead and provide technical direction to a team of 11 employees supporting telecom software product development',
      'Introduced AI-assisted development into day-to-day delivery — Claude, GitHub Copilot and Windsurf for scaffolding, refactoring and code review — and set the standards governing its use',
      'Contribute to solution design, implementation planning, technical reviews and delivery coordination across frontend and backend workstreams',
      'Work across Java, Spring Boot, React, microservices and enterprise integration technologies',
    ],
    tech: ['Java 17', 'Spring Boot 3', 'React', 'Microservices', 'Claude', 'GitHub Copilot'],
    color: 'from-violet-500 to-purple-600',
  },
  {
    id: 2,
    role: 'Technical Lead',
    company: '6D Technologies',
    period: 'Mar 2022 – Jan 2025',
    type: 'Full-time · India (Remote)',
    description:
      'Led technical implementation and coordinated engineering activities for telecom product initiatives, including integration and workflow projects.',
    achievements: [
      'Led technical implementation and coordinated engineering activities for telecom product initiatives',
      'Supported solution design, issue resolution, code quality and delivery across full-stack development',
      'Worked on integration and workflow initiatives, including WSO2 and Camunda projects',
    ],
    tech: ['Java', 'Spring Boot', 'React', 'WSO2', 'Camunda', 'Kafka'],
    color: 'from-cyan-500 to-blue-600',
  },
  {
    id: 3,
    role: 'Senior Software Engineer',
    company: '6D Technologies',
    period: 'Oct 2019 – Feb 2022',
    type: 'Full-time · India (Remote)',
    description:
      'Developed and maintained full-stack telecom applications, delivering frontend and backend capabilities alongside REST API integrations.',
    achievements: [
      'Developed and maintained full-stack telecom applications using React.js, Java and Spring Boot',
      'Implemented frontend and backend capabilities, REST API integrations and application enhancements',
    ],
    tech: ['React.js', 'Java', 'Spring Boot', 'REST API', 'MySQL'],
    color: 'from-emerald-500 to-teal-600',
  },
  {
    id: 4,
    role: 'Software Engineer',
    company: '6D Technologies',
    period: 'Oct 2016 – Sep 2019',
    type: 'Full-time · India (Remote)',
    description:
      'Built and maintained software features for telecom platforms as part of cross-functional engineering teams.',
    achievements: [
      'Built and maintained software features for telecom platforms as part of cross-functional engineering teams',
      'Contributed to application development, debugging, integration and ongoing product improvements',
    ],
    tech: ['Java', 'Spring', 'JavaScript', 'SQL', 'REST API'],
    color: 'from-orange-500 to-rose-600',
  },
]

// ─── CONTACT ──────────────────────────────────────────────────────────────────
export const contactData = {
  // Set to true to bring back the name/email/message form and its Send button.
  showForm: false,
  email: 'arun.jose144@gmail.com',
  phone: '+91 8891784776',
  location: 'Angamaly, Kerala, India',
  socials: [
    { label: 'GitHub',   href: 'https://github.com/ARUNJOSE144',                   icon: 'github'   },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/arun-jose-5422b0133/', icon: 'linkedin' },
  ],
}
