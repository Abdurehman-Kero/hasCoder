/**
 * Single source of truth for contact details, links and cohort status.
 * Edit this file when something changes (e.g. applications open, dates are announced).
 */
export const site = {
  name: 'HAS Coders',
  tagline: 'Students teaching students to code',
  email: 'hascodersadmin@gmail.com',
  telegramHandle: 'hascodersadmin',
  telegramUrl: 'https://t.me/hascodersadmin',

  /** Add public profile URLs here and they appear in the footer / contact page automatically. */
  social: {
    linkedin: 'https://www.linkedin.com/company/has-coders/',
    instagram: '',
    facebook: '',
    youtube: '',
  },

  venue: {
    name: 'Kotebe University STEM Center',
    city: 'Addis Ababa, Ethiopia',
    mapQuery: 'Kotebe University STEM Center, Addis Ababa, Ethiopia',
  },

  /**
   * When applications for the next cohort open, paste the application form link here.
   * While this is empty, the Apply page shows the "notify me / interest" form instead.
   */
  applyUrl: '',

  nextCohort: {
    label: 'Summer 2027',
    /** ISO date, e.g. '2027-08-30T08:30:00+03:00'. Leave null until dates are announced. */
    startDate: null as string | null,
    status: 'Dates will be announced soon',
  },

  cohort1: {
    label: 'Cohort 1',
    year: 2026,
    start: 'August 31, 2026',
    deadline: 'August 29, 2026',
    weeks: 2,
    daysPerWeek: 5,
    hoursPerDay: 3,
  },

  partners: [
    {
      name: 'Kotebe University STEM Center',
      role: 'Host & certificate partner · Cohort 1',
      blurb:
        'Opened its computer lab to our first cohort and co-issues the joint certificate that graduates receive.',
    },
  ],

  /** AddisCoder is the program our founders graduated from. */
  addiscoderUrl: 'https://www.addiscoder.com/',
} as const

export const programFacts = {
  totalDays: site.cohort1.weeks * site.cohort1.daysPerWeek,
  totalHours: site.cohort1.weeks * site.cohort1.daysPerWeek * site.cohort1.hoursPerDay,
}
