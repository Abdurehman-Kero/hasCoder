/**
 * Staff, listed per cohort (like AddisCoder's "2026 Staff → Lecturers / Teaching Assistants").
 * Add people here and the Team page fills itself in. Photos go in /public/images/team/.
 */
export interface Member {
  name: string
  role: string
  /** school / university / company */
  affiliation?: string
  photo?: string
  bio?: string
  /** optional profile link (LinkedIn, GitHub, Telegram…) */
  link?: string
}

export interface StaffGroup {
  title: string
  members: Member[]
}

export interface StaffYear {
  year: number
  label: string
  groups: StaffGroup[]
}

export const staff: StaffYear[] = [
  {
    year: 2026,
    label: 'Cohort 1',
    groups: [
      { title: 'Instructors', members: [] },
      { title: 'Teaching Assistants & Organizers', members: [] },
    ],
  },
]

export const roles = [
  {
    title: 'Instructors',
    text: 'AddisCoder graduates who plan the lessons and teach the daily sessions, turning what they learned into clear, beginner-friendly classes.',
  },
  {
    title: 'Teaching assistants',
    text: 'Move around the lab during practice time, answer questions and help students get unstuck — usually within seconds.',
  },
  {
    title: 'Organizers',
    text: 'Handle applications, schedules, the partnership with the host center, certificates and everything that makes a smooth class day.',
  },
  {
    title: 'Guest speakers',
    text: 'Friends from universities and the tech community who share their journeys and answer career questions.',
  },
]
