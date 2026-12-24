export interface NavChild {
  label: string
  to: string
  desc?: string
}
export interface NavItem {
  label: string
  to?: string
  children?: NavChild[]
}

/** 7 top-level items + a gold CTA, mirroring the ETKNOCS header. */
export const navItems: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  {
    label: 'Program',
    to: '/program',
    children: [
      { label: 'Overview', to: '/program', desc: 'What we teach and how a day works' },
      { label: 'Syllabus', to: '/syllabus', desc: 'Day-by-day course outline' },
      { label: 'Course Materials', to: '/materials', desc: 'Free slides, notes and problem sets' },
      { label: 'Gallery', to: '/gallery', desc: 'Photos from our classes' },
    ],
  },
  {
    label: 'Community',
    children: [
      { label: 'Alumni', to: '/alumni', desc: 'Graduates of HAS Coders' },
      { label: 'Team', to: '/team', desc: 'The students who teach' },
    ],
  },
  {
    label: 'Get Involved',
    to: '/get-involved',
    children: [
      { label: 'Apply as a Student', to: '/apply', desc: 'Join the next cohort' },
      { label: 'Volunteer & Teach', to: '/get-involved', desc: 'Help run the program' },
      { label: 'Donate', to: '/donate', desc: 'Keep every seat free' },
      { label: 'Support Us', to: '/support', desc: 'Sponsor, partner or host a cohort' },
    ],
  },
  { label: 'Updates', to: '/updates' },
  { label: 'Contact', to: '/contact' },
]

export const footerQuickLinks = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Program', to: '/program' },
  { label: 'Syllabus', to: '/syllabus' },
  { label: 'Course Materials', to: '/materials' },
  { label: 'Alumni', to: '/alumni' },
  { label: 'Team', to: '/team' },
  { label: 'Gallery', to: '/gallery' },
]

export const footerSupportLinks = [
  { label: 'Apply as a Student', to: '/apply' },
  { label: 'Volunteer & Teach', to: '/get-involved' },
  { label: 'Donate', to: '/donate' },
  { label: 'Support Us', to: '/support' },
  { label: 'Updates', to: '/updates' },
  { label: 'Contact Us', to: '/contact' },
]
