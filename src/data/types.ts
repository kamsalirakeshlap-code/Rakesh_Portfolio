/* ─────────────────────────────────────────────────────────────────────────
   Shared content types. All site content is typed and lives in src/data/.
   ───────────────────────────────────────────────────────────────────────── */

export interface PhotoConfig {
  /** Path served from /public. Replace public/portrait.jpg with your photo. */
  src: string
  alt: string
  /** CSS object-position for the portrait crop, e.g. "50% 30%". */
  objectPosition: string
}

export interface SocialLinks {
  github: string
  linkedin: string
  leetcode: string
  hackerrank: string
}

export interface SiteConfig {
  name: string
  role: string
  tagline: string
  headline: { before: string; highlight: string; after: string }
  intro: string
  degree: string
  branch: string
  college: string
  graduationYear: string
  location: string
  email: string
  resumeUrl: string
  resumeFileName: string
  /** Production URL, e.g. "https://yourname.dev". Empty = canonical/og:url omitted. */
  siteUrl: string
  metaDescription: string
  photo: PhotoConfig
  socials: SocialLinks
  /** Tech keys shown under the hero CTAs — keep only what you genuinely use. */
  heroTech: string[]
  about: { paragraphs: string[]; focus: string[] }
}

export type ProjectCategory = 'Web Development' | 'Full-Stack' | 'Python' | 'Data Analytics' | 'AI/ML'

/**
 * "template" = structured entry awaiting your verified details.
 * The UI shows a subtle "case study soon" chip and hides empty claims.
 * Flip to "verified" once every field is accurate.
 */
export type ProjectStatus = 'template' | 'verified'

export type CoverKind = 'dashboard' | 'chart' | 'pulse' | 'vision' | 'detection' | 'chat'
export type Accent = 'blue' | 'cyan' | 'violet'

export interface MLDetails {
  dataset?: string
  preprocessing?: string
  model?: string
  evaluation?: string
  limitations?: string
}

export interface Project {
  id: string
  name: string
  tagline: string
  description: string
  problem?: string
  features: string[]
  contribution?: string
  tech: string[]
  categories: ProjectCategory[]
  github: string
  demo: string
  status: ProjectStatus
  cover: CoverKind
  accent: Accent
  note?: string
  ml?: MLDetails
}

export interface SkillItem {
  name: string
  /** Key into the tech icon registry (src/components/TechIcon.tsx). */
  tech?: string
}

export type SkillCategoryIcon = 'code' | 'frontend' | 'backend' | 'database' | 'ai' | 'tools'

export interface SkillCategory {
  id: string
  title: string
  icon: SkillCategoryIcon
  skills: SkillItem[]
}

export interface EducationEntry {
  degree: string
  branch: string
  college: string
  location: string
  graduationYear: string
  startYear?: string | null
  /** Only shown when you supply a real value. Never invented. */
  cgpa?: string | null
  coursework?: string[] | null
  achievements?: string[] | null
}

export interface Certification {
  title: string
  issuer: string
  date: string
  description?: string
  url?: string
}
