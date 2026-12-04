import { useEffect, useState } from 'react'
import { navLinks } from '../data'

type HeaderProps = {
  activeSection: string
  dark: boolean
  onToggleTheme: () => void
  onOpenPalette: () => void
}

export function Header({
  activeSection,
  dark,
  onToggleTheme,
  onOpenPalette,
}: HeaderProps) {
  const [scrollProgress, setScrollProgress] = useState(0)
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const updateProgress = () => {
      const { scrollTop, scrollHeight, clientHeight } = document.documentElement
      const total = scrollHeight - clientHeight
      setScrollProgress(total > 0 ? Math.min(1, Math.max(0, scrollTop / total)) : 0)
      setScrolled(scrollTop > 8)
    }

    updateProgress()
    window.addEventListener('scroll', updateProgress, { passive: true })
    return () => window.removeEventListener('scroll', updateProgress)
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-300 ${
        scrolled
          ? 'border-stone-200/80 bg-stone-50/80 backdrop-blur-xl dark:border-stone-800/80 dark:bg-stone-950/80'
          : 'border-transparent bg-stone-50/40 backdrop-blur-sm dark:bg-stone-950/40'
      }`}
    >
      {/* Hairline reading progress bar */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-teal-500 via-teal-400 to-teal-600 transition-transform duration-150 ease-out dark:from-teal-400 dark:via-teal-300 dark:to-teal-500"
        style={{
          transform: `scaleX(${scrollProgress})`,
          transformOrigin: 'left',
        }}
      />

      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 sm:px-8">
        <a
          href="#top"
          className="group flex items-center gap-2.5 font-serif text-lg tracking-tight text-stone-900 dark:text-stone-50"
        >
          <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal-500 opacity-50" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-teal-600 ring-4 ring-teal-600/10 dark:bg-teal-400 dark:ring-teal-400/10" />
          </span>
          <span className="transition-opacity group-hover:opacity-70">Shubham</span>
        </a>

        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {navLinks.map(({ href, label }) => {
            const id = href.slice(1)
            const isActive = activeSection === id
            return (
              <a
                key={href}
                href={href}
                aria-current={isActive ? 'true' : undefined}
                className={`relative rounded-full px-3.5 py-1.5 text-sm transition-colors duration-200 ${
                  isActive
                    ? 'font-medium text-stone-900 dark:text-stone-50'
                    : 'text-stone-500 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-50'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute inset-0 -z-10 rounded-full bg-stone-200/70 ring-1 ring-stone-300/50 transition-opacity duration-200 dark:bg-stone-800/90 dark:ring-stone-700/60 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />
                {label}
              </a>
            )
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenPalette}
            aria-label="Open quick navigation (Ctrl+K or /)"
            className="hidden items-center gap-2 rounded-full border border-stone-200 bg-white/70 px-3 py-1.5 text-xs text-stone-500 shadow-xs transition-all hover:border-stone-300 hover:text-stone-900 sm:inline-flex dark:border-stone-800 dark:bg-stone-900/70 dark:text-stone-400 dark:hover:border-stone-700 dark:hover:text-stone-100"
          >
            <span>Jump</span>
            <kbd className="rounded bg-stone-100 px-1.5 py-0.5 font-mono text-[10px] text-stone-500 dark:bg-stone-800 dark:text-stone-400">
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
            className="rounded-full border border-stone-200 p-2 text-stone-500 transition-all hover:border-stone-400 hover:text-stone-900 active:scale-95 dark:border-stone-800 dark:text-stone-400 dark:hover:border-stone-600 dark:hover:text-stone-50"
          >
            {dark ? (
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                className="h-4 w-4"
              >
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
              </svg>
            ) : (
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                className="h-4 w-4"
              >
                <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" />
              </svg>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
            className="rounded-full border border-stone-200 p-2 text-stone-500 transition-colors hover:border-stone-400 hover:text-stone-900 md:hidden dark:border-stone-800 dark:text-stone-400 dark:hover:border-stone-600 dark:hover:text-stone-50"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              className="h-4 w-4"
            >
              {mobileOpen ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile"
          className="animate-fade-up border-t border-stone-200/80 bg-stone-50/95 px-6 py-4 md:hidden dark:border-stone-800/80 dark:bg-stone-950/95"
        >
          <div className="flex flex-col gap-1">
            {navLinks.map(({ href, label }) => {
              const isActive = activeSection === href.slice(1)
              return (
                <a
                  key={href}
                  href={href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center justify-between rounded-xl px-3 py-2.5 text-sm transition-colors ${
                    isActive
                      ? 'bg-stone-200/70 font-medium text-stone-900 dark:bg-stone-800 dark:text-stone-50'
                      : 'text-stone-600 hover:bg-stone-100 dark:text-stone-400 dark:hover:bg-stone-900'
                  }`}
                >
                  <span>{label}</span>
                  {isActive && (
                    <span className="h-1.5 w-1.5 rounded-full bg-teal-600 dark:bg-teal-400" />
                  )}
                </a>
              )
            })}
          </div>
        </nav>
      )}
    </header>
  )
}
