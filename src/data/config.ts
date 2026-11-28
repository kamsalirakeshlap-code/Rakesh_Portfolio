import type { SiteConfig } from './types'

/* ═════════════════════════════════════════════════════════════════════════
   YOUR DETAILS — EDIT THIS FILE FIRST.
   Every value below updates the whole site (hero, nav, SEO tags, footer,
   contact) automatically. Nothing here invents achievements or scores.
   ═════════════════════════════════════════════════════════════════════════ */

const name = 'Kamsali Rakesh Achari'
const role = 'Aspiring Software Engineer'

export const site: SiteConfig = {
  name,
  role,
  tagline: 'Building practical solutions through code.',

  headline: {
    before: 'Building ',
    highlight: 'Practical Solutions',
    after: ' Through Code.',
  },

  intro:
    "I'm a BTech Artificial Intelligence student passionate about software development, full-stack applications, and intelligent technology. I enjoy turning ideas into useful projects while continuously strengthening my engineering skills.",

  degree: 'BTech',
  branch: 'Artificial Intelligence',
  college: 'Dr. K.V. Subba Reddy Institute of Technology',
  graduationYear: '2028',
  location: 'Kurnool, Andhra Pradesh, India',
  email: 'kamsalirakeshlap@gmail.com',

  /** Your real résumé — served with a professional filename. */
  resumeUrl: '/K_Rakesh_Achari_Resume.pdf',
  resumeFileName: 'K_Rakesh_Achari_Resume.pdf',

  /** Set your deployed URL to enable canonical + og:url, e.g. https://rakesh.dev */
  siteUrl: '',

  metaDescription: `Portfolio of ${name} — ${role.toLowerCase()} and BTech Artificial Intelligence student at Dr. K.V. Subba Reddy Institute of Technology, Kurnool. Explore projects, technical skills, education, résumé, and contact details.`,

  photo: {
    // Your real photograph, optimized via: npm run photo
    // (source: photo-source/portrait.jpg → public/portrait.webp + .jpg fallback)
    src: '/portrait.webp',
    alt: `Portrait of ${name}`,
    objectPosition: '50% 30%', // raise/lower the crop if your face sits higher/lower
  },

  socials: {
    github: 'https://github.com/kamsalirakeshlap-code',
    linkedin: 'https://www.linkedin.com/in/rakesh-achari-544468324',
    leetcode: 'https://leetcode.com/u/Kamsali_Rakesh/',
    hackerrank: '', // optional
  },

  // Keys map to src/components/TechIcon.tsx — all evidenced by your repos.
  heroTech: ['python', 'typescript', 'react', 'express', 'pandas', 'docker'],

  about: {
    paragraphs: [
      "I'm a BTech Artificial Intelligence student at Dr. K.V. Subba Reddy Institute of Technology, Kurnool, who enjoys building software that solves everyday problems — from responsive web interfaces to the APIs and data layers behind them.",
      'My learning approach is project-first: pick a problem, design a small solution, and iterate until it works reliably. Every project teaches me something new about writing cleaner, more maintainable code.',
      "Right now I'm strengthening my foundations in data structures, full-stack development, and applied machine learning while preparing for internships and entry-level engineering roles.",
    ],
    focus: [
      'Full-stack web development',
      'Applied machine learning',
      'Data analytics dashboards',
      'Problem solving & DSA',
    ],
  },
}
