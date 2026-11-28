import type { SkillCategory } from './types'

/* ═════════════════════════════════════════════════════════════════════════
   YOUR SKILLS — currently listed from what your public repos evidence
   (Python/Pandas/Streamlit/Plotly, React/TS/Tailwind, Express/JWT/Zod,
   Git/GitHub/Docker/Vite). Add anything else you genuinely use — e.g.
   Java, C, SQL, NumPy, scikit-learn — and it appears here instantly.
   No proficiency percentages, no "expert" labels: just an honest toolkit.
   ═════════════════════════════════════════════════════════════════════════ */

export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    icon: 'code',
    skills: [
      { name: 'Python', tech: 'python' },
      { name: 'JavaScript', tech: 'javascript' },
      { name: 'TypeScript', tech: 'typescript' },
      { name: 'HTML5', tech: 'html' },
      { name: 'CSS3', tech: 'css' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    icon: 'frontend',
    skills: [
      { name: 'React', tech: 'react' },
      { name: 'Tailwind CSS', tech: 'tailwind' },
      { name: 'Responsive Design', tech: 'responsive' },
      { name: 'Vite', tech: 'vite' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend & APIs',
    icon: 'backend',
    skills: [
      { name: 'Node.js', tech: 'nodejs' },
      { name: 'Express', tech: 'express' },
      { name: 'REST APIs', tech: 'rest' },
      { name: 'JWT Auth', tech: 'jwt' },
      { name: 'Zod Validation', tech: 'zod' },
    ],
  },
  {
    id: 'data',
    title: 'Data & Analytics',
    icon: 'database',
    skills: [
      { name: 'Pandas', tech: 'pandas' },
      { name: 'NumPy', tech: 'numpy' },
      { name: 'Matplotlib', tech: 'matplotlib' },
      { name: 'Streamlit', tech: 'streamlit' },
      { name: 'Plotly', tech: 'plotly' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Deployment',
    icon: 'tools',
    skills: [
      { name: 'Git', tech: 'git' },
      { name: 'GitHub', tech: 'github' },
      { name: 'Docker', tech: 'docker' },
      { name: 'VS Code', tech: 'vscode' },
      { name: 'Jupyter', tech: 'jupyter' },
    ],
  },
]
