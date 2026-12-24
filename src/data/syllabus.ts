export interface Part {
  title: string
  detail: string
}

export interface Resource {
  label: string
  href: string
}

export interface Day {
  n: number
  title: string
  partA: Part
  partB: Part
  topics: string[]
  /**
   * 'taught'  → confirmed from the Cohort 1 recap posts
   * 'outline' → planned path, shown with a small "Outline" tag.
   *             Change to 'taught' (and edit the text) once you've confirmed what was covered.
   */
  status: 'taught' | 'outline'
  milestone?: string
  /** Optional links: slides, notebook, exercises, solutions … Only rendered when present. */
  resources?: Resource[]
}

export interface Week {
  n: number
  title: string
  summary: string
  days: Day[]
}

export interface SyllabusYear {
  year: number
  label: string
  status: 'available' | 'soon'
  dates: string
  venue: string
  intro: string
  weeks: Week[]
}

export const syllabi: SyllabusYear[] = [
  {
    year: 2026,
    label: 'Cohort 1',
    status: 'available',
    dates: 'From August 31, 2026 · 5 days a week · 3 hours a day',
    venue: 'Kotebe University STEM Center, Addis Ababa',
    intro:
      'A two-week course on Python and algorithms for high school students, taught by AddisCoder graduates. Week 1 builds the programming fundamentals; Week 2 turns them into problem-solving skill. Guest speakers join throughout the course.',
    weeks: [
      {
        n: 1,
        title: 'Python Fundamentals',
        summary: 'From your first line of code to functions — the building blocks of every program.',
        days: [
          {
            n: 1,
            title: 'Meet Python',
            partA: { title: 'Introduction to Python', detail: 'What programming is, and writing and running your first programs.' },
            partB: { title: 'Programming fundamentals', detail: 'Variables, data types and the basic building blocks of a program.' },
            topics: ['First program', 'Variables', 'Data types'],
            status: 'taught',
          },
          {
            n: 2,
            title: 'Building on the foundations',
            partA: { title: 'More core concepts', detail: 'Extending Day 1 with new language features and ideas.' },
            partB: { title: 'Practical exercises', detail: 'Applying each concept to short, hands-on coding problems.' },
            topics: ['New concepts', 'Guided exercises'],
            status: 'taught',
          },
          {
            n: 3,
            title: 'Review & practice',
            partA: { title: 'Review of Days 1–2', detail: 'Stepping back to consolidate what we learned and answer questions.' },
            partB: { title: 'Problem-solving practice', detail: 'Working through a variety of problems with growing independence.' },
            topics: ['Review', 'Practice problems'],
            status: 'taught',
          },
          {
            n: 4,
            title: 'Making decisions & repeating work',
            partA: { title: 'Conditions', detail: 'if / elif / else and comparing values.' },
            partB: { title: 'Loops', detail: 'for and while loops to repeat work.' },
            topics: ['if / else', 'for loops', 'while loops'],
            status: 'outline',
          },
          {
            n: 5,
            title: 'Functions & checkpoint',
            partA: { title: 'Functions', detail: 'Packaging code with parameters and return values.' },
            partB: { title: 'Checkpoint challenge', detail: 'A mid-course quiz and mixed problems to see how far you have come.' },
            topics: ['Functions', 'Return values', 'Quiz'],
            status: 'outline',
            milestone: 'Mid-course checkpoint',
          },
        ],
      },
      {
        n: 2,
        title: 'Algorithms & Problem-Solving',
        summary: 'Learn to think like a computer scientist: search, sort and break problems down.',
        days: [
          {
            n: 6,
            title: 'Working with collections',
            partA: { title: 'Lists & strings', detail: 'Storing many values and processing text.' },
            partB: { title: 'Dictionaries', detail: 'Looking things up by key.' },
            topics: ['Lists', 'Strings', 'Dictionaries'],
            status: 'outline',
          },
          {
            n: 7,
            title: 'Thinking in algorithms',
            partA: { title: 'What is an algorithm?', detail: 'Step-by-step recipes and planning a solution before coding.' },
            partB: { title: 'Searching', detail: 'Linear search and binary search — and why one is faster.' },
            topics: ['Algorithms', 'Linear search', 'Binary search'],
            status: 'outline',
          },
          {
            n: 8,
            title: 'Sorting',
            partA: { title: 'Sorting by hand and in code', detail: 'Bubble sort and selection sort.' },
            partB: { title: 'Comparing algorithms', detail: 'An intuition for efficiency: which solution scales?' },
            topics: ['Bubble sort', 'Selection sort', 'Efficiency'],
            status: 'outline',
          },
          {
            n: 9,
            title: 'Problem-solving patterns',
            partA: { title: 'Decomposing problems', detail: 'Splitting a big problem into small, solvable parts.' },
            partB: { title: 'A first look at recursion', detail: 'Functions that call themselves.' },
            topics: ['Decomposition', 'Recursion'],
            status: 'outline',
          },
          {
            n: 10,
            title: 'Show what you have learned',
            partA: { title: 'Final challenge', detail: 'A set of problems to put the whole course to work.' },
            partB: { title: 'Graduation & certificates', detail: 'Closing ceremony and joint certificates from HAS Coders and Kotebe University STEM Center.' },
            topics: ['Final challenge', 'Graduation'],
            status: 'outline',
            milestone: 'Graduation',
          },
        ],
      },
    ],
  },
  {
    year: 2027,
    label: 'Cohort 2',
    status: 'soon',
    dates: 'Summer 2027 · dates to be announced',
    venue: 'Addis Ababa',
    intro: 'The next cohort’s syllabus will be published here once dates are confirmed.',
    weeks: [],
  },
]
