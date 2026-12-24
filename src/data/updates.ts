export type Block =
  | { type: 'p'; text: string }
  | { type: 'h'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'facts'; items: { label: string; value: string }[] }
  | { type: 'note'; text: string }

export interface Post {
  slug: string
  title: string
  tag: string
  dateLabel: string
  excerpt: string
  image: string
  imageAlt: string
  hashtags: string[]
  body: Block[]
}

/** Newest first. Add new announcements to the top of this array. */
export const posts: Post[] = [
  {
    slug: 'cohort-1-days-1-3',
    title: 'HAS Coders — Days 1–3',
    tag: 'Cohort 1 recap',
    dateLabel: 'September 2026',
    excerpt:
      'On August 31 we officially started HAS Coders. Here is how the first three days of our free, hands-on coding program went.',
    image: '/images/class-hands-on.webp',
    imageAlt: 'Students practising Python at computers in the Kotebe University STEM Center',
    hashtags: ['#HASCoders', '#Kotebe_STEM_Center', '#Coding', '#Python', '#STEM', '#ComputerScience', '#Education', '#YouthInTech'],
    body: [
      {
        type: 'p',
        text: 'On August 31, we officially started HAS Coders, a free hands-on coding program where we’re helping students take their first steps into programming and develop their problem-solving skills.',
      },
      {
        type: 'p',
        text: 'The first few days have been exciting! On Day 1, we introduced the students to Python and programming fundamentals. On Day 2, we continued building on those foundations with more concepts and practical exercises.',
      },
      {
        type: 'p',
        text: 'By Day 3, we took a step back to review what we had learned during the first two days and spent more time practicing through different problems. It was great to see the students engaging, asking questions, and becoming more comfortable with solving problems on their own.',
      },
      {
        type: 'p',
        text: 'This is just the beginning of the HAS Coders journey, and we’re excited to see how far these students will go. 🚀',
      },
    ],
  },
  {
    slug: 'free-python-algorithms-bootcamp',
    title: 'Free Python & Algorithms Bootcamp for High School Students',
    tag: 'Announcement',
    dateLabel: 'August 2026',
    excerpt:
      'Curious about coding but don’t know where to start? HAS Coders offered a free, hands-on Python program for students starting from the basics.',
    image: '/images/class-teaching.webp',
    imageAlt: 'An instructor helping a student at a computer during a HAS Coders session',
    hashtags: ['#HASCoders', '#Python', '#Algorithms', '#FreeBootcamp', '#Ethiopia'],
    body: [
      {
        type: 'note',
        text: 'This is the original Cohort 1 announcement. Applications for Cohort 1 closed on August 29, 2026 — see the Apply page for the next cohort.',
      },
      {
        type: 'p',
        text: 'Are you a high school student curious about coding but don’t know where to start? HAS Coders is offering a FREE, hands-on Python programming program designed to help students start from the basics and build strong problem-solving skills.',
      },
      { type: 'h', text: 'What you’ll learn' },
      {
        type: 'list',
        items: [
          'Python programming fundamentals',
          'Algorithms & problem-solving',
          'Practical coding skills',
          'Concepts from beginner to more advanced levels',
          'Insights from guest speakers',
        ],
      },
      { type: 'h', text: 'What you’ll gain' },
      {
        type: 'list',
        items: [
          'Joint certificate from HAS Coders & Kotebe University STEM Center',
          'Hands-on coding experience',
          'Strong programming & problem-solving foundation',
          'Opportunity to learn alongside other young tech enthusiasts',
        ],
      },
      { type: 'h', text: 'Who could apply' },
      {
        type: 'list',
        items: [
          'Students starting from Grade 9',
          'Grade 8 students entering Grade 9',
          'No prior coding experience required',
          'Kotebe University staff were also invited',
        ],
      },
      { type: 'h', text: 'Program details' },
      {
        type: 'facts',
        items: [
          { label: 'Starting date', value: 'August 31, 2026' },
          { label: 'Duration', value: '2 weeks' },
          { label: 'Schedule', value: '5 days / week' },
          { label: 'Session', value: '3 hours / day' },
          { label: 'Location', value: 'Kotebe University STEM Center, Addis Ababa' },
          { label: 'Fee', value: 'FREE' },
          { label: 'Application deadline', value: 'August 29, 2026' },
        ],
      },
    ],
  },
]

/** Day-by-day diary used on the home page ("Inside Cohort 1"). Mirrors the Days 1–3 recap. */
export const cohortDiary = [
  {
    day: 'Day 1',
    title: 'Meet Python',
    text: 'We officially kicked off and introduced the students to Python and programming fundamentals.',
  },
  {
    day: 'Day 2',
    title: 'Building on the basics',
    text: 'We continued on those foundations with more concepts and practical exercises.',
  },
  {
    day: 'Day 3',
    title: 'Review & practice',
    text: 'We took a step back to review, then practised on a range of problems. Students asked questions and grew more confident on their own.',
  },
]
