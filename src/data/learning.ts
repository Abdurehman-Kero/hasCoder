import { Brain, Code2, Laptop, Mic2, TrendingUp, type LucideIcon } from 'lucide-react'

export interface LearningArea {
  id: string
  icon: LucideIcon
  title: string
  short: string
  description: string
  objectives: string[]
  benefits: string[]
  /** tailwind gradient used for the feature tile on the Program page */
  tone: string
}

/** The five things promised in the program announcement. */
export const learningAreas: LearningArea[] = [
  {
    id: 'python',
    icon: Code2,
    title: 'Python Programming Fundamentals',
    short: 'Start from zero: variables, decisions, loops and functions in Python.',
    description:
      'Python is one of the friendliest ways to start programming — and one of the most used in the real world. We begin with the very basics and build up, one idea per session.',
    objectives: [
      'Write and run your first programs',
      'Store and work with data using variables and types',
      'Make programs decide with conditions',
      'Repeat work with loops',
      'Organise code into reusable functions',
    ],
    benefits: ['Confidence reading and writing real code', 'A foundation for any future CS course', 'A language used from school projects to AI'],
    tone: 'from-primary-dark to-primary-light',
  },
  {
    id: 'algorithms',
    icon: Brain,
    title: 'Algorithms & Problem-Solving',
    short: 'Learn to break problems down and think in clear, step-by-step solutions.',
    description:
      'Coding is not about memorising syntax — it is about solving problems. We practise taking a messy question, splitting it into steps, and turning those steps into a program that works.',
    objectives: [
      'Break big problems into small steps',
      'Describe a solution before coding it',
      'Search and sort data',
      'Compare two solutions: which is faster?',
      'Debug when things do not work',
    ],
    benefits: ['Sharper logical thinking for maths and science', 'A head start for programming contests', 'Habits that last beyond any one language'],
    tone: 'from-secondary-dark to-secondary',
  },
  {
    id: 'practical',
    icon: Laptop,
    title: 'Practical Coding Skills',
    short: 'Every session is hands-on: you write code, run it, break it and fix it.',
    description:
      'Most of each session is practice. You work on exercises at your own computer while instructors — students who were in your seat not long ago — help you get unstuck.',
    objectives: [
      'Work comfortably in a code editor',
      'Read error messages and fix bugs',
      'Practise with exercises after every idea',
      'Pair up and learn from classmates',
    ],
    benefits: ['Real hands-on coding experience', 'Learning alongside other young tech enthusiasts', 'Projects you can be proud to show'],
    tone: 'from-[#c4520a] to-[#f7931e]',
  },
  {
    id: 'levels',
    icon: TrendingUp,
    title: 'Beginner to Advanced Concepts',
    short: 'The pace builds day by day, with stretch problems for those ready for more.',
    description:
      'No experience is needed on day one, but we do not stop at the basics. Each day builds on the last, and stronger students get extra challenges so everyone stays engaged.',
    objectives: [
      'Start with no prior knowledge',
      'Move steadily from basics to deeper ideas',
      'Take on optional stretch challenges',
      'Review and consolidate before moving on',
    ],
    benefits: ['A pace that fits first-timers', 'Room to grow for fast learners', 'A strong programming and problem-solving foundation'],
    tone: 'from-[#1b2438] to-[#2f3d5c]',
  },
  {
    id: 'speakers',
    icon: Mic2,
    title: 'Insights from Guest Speakers',
    short: 'Hear from people working and studying in tech about where coding can lead.',
    description:
      'Beyond the code, we invite guest speakers to share their journeys, so students can see what is possible and ask the questions they cannot ask anywhere else.',
    objectives: ['Hear real stories from tech and university life', 'Ask career and study-path questions', 'Discover fields you might not know exist'],
    benefits: ['Inspiration and direction', 'Connections to the wider tech community', 'A clearer picture of your own next steps'],
    tone: 'from-[#2f3d5c] to-[#e8650a]',
  },
]
