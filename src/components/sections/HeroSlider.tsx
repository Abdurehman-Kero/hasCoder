import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { cn } from '@/lib/cn'
import WaveDivider from '@/components/ui/WaveDivider'

interface Slide {
  id: number
  hashtag: string
  description: string
  btnText: string
  btnLink: string
  image: string
  /** CSS object-position, to keep the interesting part of each photo in frame */
  position: string
}

/** Three slides, three real photos from Cohort 1 at the Kotebe University STEM Center. */
const slides: Slide[] = [
  {
    id: 1,
    hashtag: '#StudentsTeachingStudents',
    description: 'A free Python & algorithms bootcamp, started by high schoolers, for high schoolers in Addis Ababa.',
    btnText: 'Our Story',
    btnLink: '/about',
    image: '/images/class-hands-on.webp',
    position: 'center 60%',
  },
  {
    id: 2,
    hashtag: '#LearnPythonFree',
    description: 'Two weeks. Hands-on. No coding experience needed — start from the basics and grow into real problem-solving.',
    btnText: 'Join the 2027 List',
    btnLink: '/apply',
    image: '/images/class-teaching.webp',
    position: 'center 55%',
  },
  {
    id: 3,
    hashtag: '#CodeTheFuture',
    description: 'Cohort 1 filled the lab at Kotebe University STEM Center. See how our first batch learned, asked and built.',
    btnText: 'Read the Updates',
    btnLink: '/updates',
    image: '/images/class-lab.webp',
    position: 'center 50%',
  },
]

const variants = {
  enter: (dir: number) => ({ x: dir > 0 ? '100%' : '-100%', opacity: 1 }),
  center: { x: '0%', opacity: 1 },
  exit: (dir: number) => ({ x: dir < 0 ? '100%' : '-100%', opacity: 1 }),
}

export default function HeroSlider() {
  const [index, setIndex] = useState(0)
  const [dir, setDir] = useState(1)
  const [first, setFirst] = useState(true)

  const go = useCallback((d: number) => {
    setFirst(false)
    setDir(d)
    setIndex((i) => (i + d + slides.length) % slides.length)
  }, [])
  const jump = (i: number) => {
    setFirst(false)
    setDir(i > index ? 1 : -1)
    setIndex(i)
  }

  useEffect(() => {
    const id = setInterval(() => go(1), 6000)
    return () => clearInterval(id)
  }, [go, index])

  const s = slides[index]

  return (
    <section
      className="relative flex min-h-[90vh] items-center justify-center overflow-hidden bg-navy-dark select-none md:min-h-screen"
      aria-roledescription="carousel"
      aria-label="Highlights"
    >
      <AnimatePresence custom={dir} mode="popLayout">
        <motion.div
          key={s.id}
          custom={dir}
          variants={variants}
          initial={first ? { opacity: 0 } : 'enter'}
          animate={first ? { opacity: 1 } : 'center'}
          exit="exit"
          transition={{ duration: 0.75, ease: [0.25, 1, 0.5, 1] }}
          className="absolute inset-0 flex h-full w-full items-center justify-center"
        >
          <div className="absolute inset-0 h-full w-full overflow-hidden">
            <motion.img
              initial={{ scale: 1 }}
              animate={{ scale: 1.15 }}
              transition={{ duration: 6, ease: 'easeOut' }}
              src={s.image}
              alt=""
              fetchPriority={s.id === 1 ? 'high' : 'auto'}
              className="h-full min-h-full w-full object-cover"
              style={{ objectPosition: s.position }}
            />
            {/* soft navy wash instead of black, with a hint of ember at the corner */}
            <div className="absolute inset-0 bg-navy-dark/60" />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/50 via-transparent to-navy/20" />
            <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-primary/20" />
          </div>

          <div className="relative z-10 flex w-full max-w-4xl flex-col items-center justify-start px-5 pt-24 pb-8 text-center sm:justify-center sm:px-10 sm:py-32">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.215, 0.61, 0.355, 1] }}
              className="mb-3 font-heading text-[1.3rem] font-bold tracking-tight text-white drop-shadow-md min-[420px]:text-3xl sm:mb-6 sm:text-5xl md:text-6xl lg:text-7xl"
            >
              {s.hashtag}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.38, ease: [0.215, 0.61, 0.355, 1] }}
              className="text-balance mx-auto max-w-3xl text-sm leading-relaxed font-normal text-white/95 sm:text-xl md:text-2xl"
            >
              {s.description}
            </motion.p>
            <div className="h-[30px] w-full" aria-hidden="true" />
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.55, ease: [0.215, 0.61, 0.355, 1] }}
            >
              <Link
                to={s.btnLink}
                className="gradient-cta inline-block rounded-full px-6 py-2.5 text-xs font-medium text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:brightness-105 sm:px-8 sm:py-3 sm:text-sm"
              >
                {s.btnText}
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </AnimatePresence>

      <button
        onClick={() => go(-1)}
        aria-label="Previous slide"
        className="absolute top-1/2 left-3 z-20 -translate-y-1/2 cursor-pointer p-2 text-white/60 transition-opacity hover:text-white sm:left-8"
      >
        <svg className="h-6 w-6 sm:h-9 sm:w-9" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <button
        onClick={() => go(1)}
        aria-label="Next slide"
        className="absolute top-1/2 right-3 z-20 -translate-y-1/2 cursor-pointer p-2 text-white/60 transition-opacity hover:text-white sm:right-8"
      >
        <svg className="h-6 w-6 sm:h-9 sm:w-9" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" d="M9 5l7 7-7 7" />
        </svg>
      </button>

      <div className="absolute bottom-20 left-1/2 z-20 flex sm:bottom-28 md:bottom-32 -translate-x-1/2 items-center gap-2" role="tablist" aria-label="Choose slide">
        {slides.map((sl, i) => (
          <button
            key={sl.id}
            role="tab"
            aria-selected={i === index}
            aria-label={`Slide ${i + 1}`}
            onClick={() => jump(i)}
            className={cn('h-1.5 cursor-pointer rounded-full transition-all', i === index ? 'w-7 bg-secondary' : 'w-1.5 bg-white/50 hover:bg-white/80')}
          />
        ))}
      </div>
      <WaveDivider className="z-10" />
    </section>
  )
}
