import { Moon, Sun } from 'lucide-react'
import { useTheme } from '@/hooks/useTheme'

export default function ThemeToggle() {
  const { dark, toggle } = useTheme()
  return (
    <button
      onClick={toggle}
      aria-label="Toggle dark mode"
      title={dark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
      className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-medium text-neutral-400 transition-all duration-300 hover:bg-white/15 hover:text-white"
    >
      {dark ? (
        <>
          <Sun className="h-3.5 w-3.5 text-secondary" /> <span>Light Mode</span>
        </>
      ) : (
        <>
          <Moon className="h-3.5 w-3.5" /> <span>Dark Mode</span>
        </>
      )}
    </button>
  )
}
