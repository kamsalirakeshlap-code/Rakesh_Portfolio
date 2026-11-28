import type { Project } from './types'

/* ═════════════════════════════════════════════════════════════════════════
   YOUR PROJECTS — verified against your real GitHub repositories.
   • SmartBank & Student Performance Dashboard: features documented from
     actual source code / README (status: 'verified').
   • RakeshAi: early-stage repo (README only) — honestly labeled.
   To add a project: copy an entry, fill real details, link the repo.
   ═════════════════════════════════════════════════════════════════════════ */

export const projects: Project[] = [
  {
    id: 'smartbank',
    name: 'SmartBank',
    tagline: 'Full-stack banking dashboard — React client + Express API',
    description:
      'A full-stack banking application with a React + TypeScript client and an Express API: JWT authentication, account views, transaction history, and a stats dashboard — running on simulated in-memory data.',
    problem:
      'Banking interfaces must make complex account data feel simple while keeping every action explicit and secure. SmartBank explores that balance with token-based auth, strict validation, and abuse protection.',
    features: [
      'JWT login with refresh-token rotation',
      'Registration with Zod validation & bcrypt hashing',
      'Login rate limiting + temporary lockout',
      'Demo password-reset flow',
      'Dashboard: balances, income & expense stats',
      'Accounts, transactions & beneficiaries APIs',
    ],
    contribution:
      'Solo build — designed and implemented the React client and the Express API end to end.',
    tech: ['react', 'typescript', 'tailwind', 'nodejs', 'express', 'rest'],
    categories: ['Full-Stack', 'Web Development'],
    github: 'https://github.com/kamsalirakeshlap-code/banking_dashboard',
    demo: '', // add a live demo URL here if you deploy it
    status: 'verified',
    cover: 'dashboard',
    accent: 'blue',
    note: 'Educational demo with in-memory simulated data — not a real financial service.',
  },
  {
    id: 'student-dashboard',
    name: 'Student Performance Analytics Dashboard',
    tagline: 'Interactive analytics with Streamlit & Plotly',
    description:
      'A Python dashboard that turns student marks data into interactive insight: department and gender filters, subject-wise visual comparisons, top-performer ranking, and one-click CSV export.',
    problem:
      'Raw marks tables hide patterns. The dashboard makes performance trends visible at a glance so students and faculty can act on them.',
    features: [
      'Student dataset display',
      'Department & gender filters',
      'Subject-wise marks visualization',
      'Subject average comparison',
      'Top performer identification & ranking',
      'Filtered data download as CSV',
      'Dockerfile for containerized runs',
    ],
    contribution:
      'Solo build — sample-dataset generation, Pandas analysis, Streamlit UI, and Docker packaging.',
    tech: ['python', 'pandas', 'streamlit', 'plotly', 'docker'],
    categories: ['Python', 'Data Analytics'],
    github: 'https://github.com/kamsalirakeshlap-code/Student-Performance-Analytics-Dashboard',
    demo: '',
    status: 'verified',
    cover: 'chart',
    accent: 'cyan',
    note: 'Runs on a generated sample dataset (Python, Maths, DBMS, Statistics marks) — no real student records.',
  },
  {
    id: 'rakeshai',
    name: 'RakeshAi',
    tagline: 'Modular personal AI assistant in Python',
    description:
      'A modular personal assistant application in Python — features organized into separate modules for chatbot interaction, tools, games, and utilities. Currently in development.',
    features: [
      'Modular Python architecture',
      'Chatbot interaction module',
      'Tools, games & utilities modules',
    ],
    contribution: '',
    tech: ['python'],
    categories: ['Python', 'AI/ML'],
    github: 'https://github.com/kamsalirakeshlap-code/RakeshAi',
    demo: '',
    status: 'template', // flip to 'verified' once the implementation lands
    cover: 'chat',
    accent: 'violet',
    note: 'Early-stage repository — implementation and case study will follow as the project develops.',
  },
]

export const projectFilters = ['All', 'Web Development', 'Full-Stack', 'Python', 'Data Analytics', 'AI/ML'] as const
