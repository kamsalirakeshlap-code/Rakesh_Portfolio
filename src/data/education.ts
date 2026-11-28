import { site } from './config'
import type { EducationEntry } from './types'

/* ═════════════════════════════════════════════════════════════════════════
   YOUR EDUCATION — mirrors src/data/config.ts for degree/college/branch.
   cgpa, coursework, achievements: null = hidden. Only add real values.
   ═════════════════════════════════════════════════════════════════════════ */

export const education: EducationEntry[] = [
  {
    degree: site.degree,
    branch: site.branch,
    college: site.college,
    location: site.location,
    graduationYear: site.graduationYear,
    startYear: '2024', // third-year in 2026 → joined 2024 (matches résumé)
    cgpa: '8.2 / 10', // confirmed by Rakesh on 2026-11-27 (résumé PDF update pending)
    coursework: null, // e.g. ['Data Structures & Algorithms', 'DBMS', 'Operating Systems', 'Computer Networks']
    achievements: null, // only verified academic achievements
  },
]
