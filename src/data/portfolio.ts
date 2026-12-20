import type { Experience, Project, SkillGroup, Stat, Certification, ContactLink } from '../types';

export const stats: Stat[] = [
  { num: '2', suffix: '+', label: 'Years Experience' },
  { num: '90', suffix: '%+', label: 'Test Coverage' },
  { num: '5', suffix: '', label: 'Critical Production Defects Identified' },
  { num: '67', suffix: '%', label: 'Faster Validation & Reporting' },
  { num: '30', suffix: '+', label: 'Payment Flow Types Daily' },
  { num: '278', suffix: '', label: 'PayGuard-AI Unit & API Tests' },
];

export const experiences: Experience[] = [
  {
    id: 'associate',
    period: 'Jun 2025 — Present',
    role: 'Associate Engineer',
    company: 'Worldline Global Services',
    location: 'Pune, India',
    bullets: [
      'Built and maintained a transaction-validation automation workflow covering <strong>30+ daily payment flow types</strong> across VISA, Mastercard, CUP, Diners Club, and JCB, reducing bug detection and reporting time from 90 minutes to 30 minutes per flow.',
      'Developed a <strong>GUI- and Excel-based data-extraction framework</strong> that automated manual transaction-data collection across 3 critical payment rails, saving approximately 60 minutes per workflow cycle.',
      'Executed and maintained a regression suite of <strong>30+ payment flows in HP ALM</strong>, recording pipeline-generated results for each build cycle to support traceability and audit readiness under PCI-DSS requirements.',
    ],
  },
  {
    id: 'trainee',
    period: 'Oct 2024 — May 2025',
    role: 'Graduate Engineering Trainee',
    company: 'Worldline Global Services',
    location: 'Pune, India',
    bullets: [
      'Designed a data-driven transaction-validation framework for <strong>Mastercard and VISA processing flows</strong> (ESTEY project), achieving 90%+ test coverage and identifying 5 critical production defects while following PCI-DSS standards.',
    ],
  },
  {
    id: 'intern',
    period: 'Jun 2024 — Sep 2024',
    role: 'Intern',
    company: 'Worldline Global Services',
    location: 'Pune, India',
    bullets: [
      'Executed and analysed <strong>300+ functional, regression, and integration test cases</strong> for payment gateway validation, using transaction-level log analysis to investigate failures and support subsequent automation work.',
    ],
  },
];

export const skillGroups: SkillGroup[] = [
  {
    id: 'automation',
    index: '01',
    category: 'Test Automation',
    title: 'Automation Frameworks',
    skills: ['Playwright', 'Selenium WebDriver', 'Pytest', 'Robot Framework', 'TestNG (Java)', 'Appium (Foundational)'],
  },
  {
    id: 'languages',
    index: '02',
    category: 'Programming & Data',
    title: 'Languages & Data Handling',
    skills: ['Python', 'SQL', 'Java', 'JavaScript', 'Excel-based Data Processing'],
  },
  {
    id: 'testing',
    index: '03',
    category: 'Software Testing',
    title: 'Quality Engineering',
    skills: ['Functional Testing', 'API Testing', 'Regression Testing', 'End-to-End Testing', 'System Integration Testing', 'Risk-Based Testing', 'Shift-Left Testing'],
  },
  {
    id: 'management',
    index: '04',
    category: 'Test Management',
    title: 'Test Operations & Compliance',
    skills: ['HP ALM', 'Test Execution', 'Defect Analysis', 'Audit Reporting', 'PCI-DSS'],
  },
  {
    id: 'devops',
    index: '05',
    category: 'CI/CD & DevOps',
    title: 'Delivery & Infrastructure',
    skills: ['Jenkins', 'GitHub Actions', 'Docker', 'Git', 'Unix/Linux'],
  },
  {
    id: 'ai-backend',
    index: '06',
    category: 'AI & Backend',
    title: 'AI Engineering & APIs',
    skills: ['RAG', 'LangChain', 'ChromaDB', 'FastAPI', 'Prompt Engineering', 'Google Cloud Vertex AI'],
  },
];

export const projects: Project[] = [
  {
    id: 'payguard',
    num: '001',
    title: 'PayGuard-AI — Payment Integration Reliability Lab',
    description:
      'Built a synthetic payment integration reliability-testing platform covering authorization, capture, settlement, refunds, transaction-state validation, idempotency, audit events, and decimal-based monetary handling. Implemented layered unit, API, and browser E2E automation using Pytest and Playwright with the Page Object Model, covering payment lifecycle, webhook reliability, and controlled concurrency scenarios. Verified the documented CI baseline of 278 Python unit/API tests and 7 dashboard E2E tests in GitHub Actions (run #170).',
    tech: ['Python', 'FastAPI', 'PostgreSQL', 'Pytest', 'Playwright', 'React', 'Docker', 'GitHub Actions'],
    link: 'https://github.com/Atharvagarud137/PayGuard-AI',
  },
  {
    id: 'health-monitor',
    num: '002',
    title: 'Distributed System Health Monitor & Diagnostic Toolkit',
    description:
      'Developed a transaction-diagnostics toolkit that reconciles payment processor, ledger, and settlement records to detect timing lags, duplicate transactions, and rounding mismatches. Implemented root-cause diagnostics with severity and confidence scoring, batch analysis, automated tests, Docker support, and a GitHub Actions CI workflow.',
    tech: ['Python', 'FastAPI', 'Pytest', 'Docker', 'GitHub Actions'],
    link: 'https://github.com/Atharvagarud137/distributed-system-diagnostics',
  },
  {
    id: 'incident-intelligence',
    num: '003',
    title: 'AI Incident Intelligence Platform',
    description:
      'Built an incident-analysis platform for DevOps/SRE workflows that ingests operational logs, retrieves relevant context through semantic vector search, and generates structured AI-assisted root-cause analysis. Implemented an interchangeable LLM-provider layer for Gemini and local Ollama, with PostgreSQL persistence, ChromaDB retrieval, Docker Compose orchestration, and automated tests.',
    tech: ['Python', 'FastAPI', 'RAG', 'LangChain', 'Gemini API', 'ChromaDB', 'PostgreSQL', 'Docker'],
    link: 'https://github.com/Atharvagarud137/ai-incident-intelligence-platform',
  },
];

export const certifications: Certification[] = [
  { id: 'istqb', name: 'ISTQB Certified Tester — Foundation Level (CTFL)', issuer: 'ISTQB' },
  { id: 'vertex', name: 'Prompt Design in Vertex AI', issuer: 'Google Cloud' },
  { id: 'mlops', name: 'MLOps on GCP', issuer: 'Google Cloud' },
  { id: 'agents', name: 'Generative AI Agents & Fine-Tuning LLMs', issuer: 'Generative AI' },
];

export const education = [
  {
    id: 'btech',
    degree: 'B.Tech, Information Technology',
    institution: 'Pimpri Chinchwad College of Engineering, Pune',
    period: '2020–2024',
  },
];

export const contactLinks: ContactLink[] = [
  { id: 'email', label: 'Email', value: 'atharvag289@gmail.com', href: 'mailto:atharvag289@gmail.com', icon: 'mail' },
  { id: 'linkedin', label: 'LinkedIn', value: 'linkedin.com/in/atharva-garud', href: 'https://linkedin.com/in/atharva-garud', icon: 'linkedin' },
  { id: 'github', label: 'GitHub', value: 'github.com/Atharvagarud137', href: 'https://github.com/Atharvagarud137', icon: 'github' },
  { id: 'phone', label: 'Phone', value: '+91 94218 17764', href: 'tel:+919421817764', icon: 'phone' },
];
