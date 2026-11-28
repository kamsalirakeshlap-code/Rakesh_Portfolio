import { certifications } from './certifications'

export interface NavItem {
  id: string
  label: string
}

/** Nav adapts to content: hidden sections don't get dead links. */
export const navItems: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  ...(certifications.length > 0 ? [{ id: 'certifications', label: 'Certifications' }] : []),
  { id: 'contact', label: 'Contact' },
]

export const sectionIds = navItems.map((item) => item.id)
