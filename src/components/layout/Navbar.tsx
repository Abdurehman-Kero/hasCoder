import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, Heart, Menu, X } from 'lucide-react'
import Logo from '@/components/ui/Logo'
import { navItems, type NavItem } from './navItems'
import { cn } from '@/lib/cn'

function isActive(item: NavItem, path: string) {
  const match = (to?: string) => !!to && (to === '/' ? path === '/' : path === to || path.startsWith(to + '/'))
  return match(item.to) || !!item.children?.some((c) => match(c.to))
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 30)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const solid = scrolled || open

  return (
    <>
      <nav
        className={cn(
          'fixed top-0 right-0 left-0 z-50 transition-all duration-300',
          solid ? 'glass py-1 shadow-lg' : 'bg-transparent py-1 md:py-2',
        )}
      >
        <div className="flex w-full items-center justify-between px-3 lg:px-10">
          <Logo solid={solid} />

          {/* desktop links */}
          <div className="hidden items-center gap-0.5 lg:flex xl:gap-1.5">
            {navItems.map((item) => {
              const active = isActive(item, pathname)
              const linkCls = cn(
                'flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-semibold transition-all duration-200 xl:px-4 xl:text-[0.95rem]',
                active
                  ? 'font-bold text-secondary'
                  : solid
                    ? 'text-neutral-700 hover:text-primary dark:text-neutral-200 dark:hover:text-secondary'
                    : 'text-white [text-shadow:0_1px_3px_rgba(0,0,0,0.6)] hover:text-secondary',
              )
              return (
                <div key={item.label} className="group relative">
                  {item.to ? (
                    <Link to={item.to} className={linkCls}>
                      {item.label}
                      {item.children && <ChevronDown className="h-3.5 w-3.5 transition-transform group-hover:rotate-180 group-focus-within:rotate-180" />}
                    </Link>
                  ) : (
                    <button type="button" className={cn(linkCls, 'cursor-pointer')} aria-haspopup="true">
                      {item.label}
                      <ChevronDown className="h-3.5 w-3.5 transition-transform group-hover:rotate-180 group-focus-within:rotate-180" />
                    </button>
                  )}
                  {item.children && (
                    <div className="invisible absolute top-full left-1/2 z-50 w-64 -translate-x-1/2 pt-2 opacity-0 transition-all duration-200 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                      <div className="overflow-hidden rounded-2xl border border-neutral-100 bg-white p-2 shadow-2xl dark:border-neutral-800 dark:bg-dark-card">
                        {item.children.map((c) => (
                          <Link
                            key={c.label}
                            to={c.to}
                            className="block rounded-xl px-4 py-2.5 transition-colors hover:bg-primary/8 dark:hover:bg-white/5"
                          >
                            <span className="block text-sm font-semibold text-neutral-900 dark:text-white">{c.label}</span>
                            {c.desc && <span className="block text-xs text-neutral-500">{c.desc}</span>}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/apply"
              className="hidden items-center gap-2 rounded-full bg-secondary px-5 py-2 text-sm font-bold text-neutral-900 shadow-xl transition-all duration-300 hover:-translate-y-0.5 hover:bg-secondary-light hover:shadow-secondary/20 sm:inline-flex"
            >
              <Heart className="h-3.5 w-3.5 fill-accent text-accent" />
              Apply
            </Link>
            <button
              onClick={() => setOpen((o) => !o)}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              className={cn(
                'cursor-pointer rounded-lg p-2 transition-colors lg:hidden',
                solid ? 'text-neutral-900 dark:text-white' : 'text-white',
              )}
            >
              {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 overflow-y-auto bg-white px-5 pt-20 pb-10 lg:hidden dark:bg-dark-bg"
          >
            <ul className="mx-auto max-w-md space-y-1">
              {navItems.map((item) => (
                <li key={item.label}>
                  {item.to ? (
                    <Link
                      to={item.to}
                      className={cn(
                        'block rounded-xl px-4 py-3 font-heading text-lg font-semibold',
                        isActive(item, pathname) ? 'bg-secondary/15 text-secondary-dark dark:text-secondary' : 'text-neutral-800 dark:text-neutral-100',
                      )}
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <p className="px-4 pt-3 pb-1 font-heading text-lg font-semibold text-neutral-800 dark:text-neutral-100">{item.label}</p>
                  )}
                  {item.children && (
                    <ul className="mb-1 ml-4 border-l-2 border-primary/20 pl-3">
                      {item.children
                        .filter((c) => c.to !== item.to)
                        .map((c) => (
                          <li key={c.label}>
                            <Link to={c.to} className="block rounded-lg px-3 py-2 text-[15px] text-neutral-600 dark:text-neutral-400">
                              {c.label}
                            </Link>
                          </li>
                        ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
            <div className="mx-auto mt-6 max-w-md">
              <Link
                to="/apply"
                className="flex items-center justify-center gap-2 rounded-full bg-secondary py-3 font-bold text-neutral-900 shadow-lg"
              >
                <Heart className="h-4 w-4 fill-accent text-accent" />
                Apply for the next cohort
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
