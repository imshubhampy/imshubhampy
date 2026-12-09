import { useEffect, useState } from 'react'
import { navLinks } from '../data'

const sectionIds = ['top', ...navLinks.map((link) => link.href.slice(1))]

function useActiveSection() {
  const [active, setActive] = useState('top')

  useEffect(() => {
    let frame = 0

    const update = () => {
      const marker = Math.max(96, window.innerHeight * 0.3)
      let current = sectionIds[0]

      for (const id of sectionIds) {
        const element = document.getElementById(id)
        if (element && element.getBoundingClientRect().top <= marker) {
          current = id
        }
      }

      setActive(current)
      frame = 0
    }

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      if (frame) window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return active
}

type SiteHeaderProps = {
  onOpenPalette: () => void
}

export function SiteHeader({ onOpenPalette }: SiteHeaderProps) {
  const active = useActiveSection()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  const linkClass = (id: string) =>
    `relative py-1 font-sans text-[14px] transition-colors ${
      active === id
        ? 'text-stone-900 dark:text-stone-50'
        : 'text-stone-500 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100'
    }`

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b transition-colors duration-300 ${
        scrolled || menuOpen
          ? 'border-stone-200/80 bg-stone-50/85 backdrop-blur-md dark:border-stone-800/80 dark:bg-stone-950/85'
          : 'border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[76rem] items-center justify-between gap-4 px-6 sm:px-8">
        <a
          href="#top"
          onClick={() => setMenuOpen(false)}
          className="flex shrink-0 items-center gap-2.5"
        >
          <img
            src="/logo.png"
            alt=""
            width={30}
            height={30}
            className="h-[30px] w-[30px] rounded-[3px] object-cover [image-rendering:pixelated]"
          />
          <span className="font-sans text-[17px] font-semibold tracking-[-0.02em] text-stone-900 dark:text-stone-50">
            Shubham
          </span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-6 md:flex">
          {navLinks.map(({ href, label }) => {
            const id = href.slice(1)
            return (
              <a
                key={href}
                href={href}
                aria-current={active === id ? 'location' : undefined}
                className={linkClass(id)}
              >
                {label}
                {active === id && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-px bg-rust-600 dark:bg-rust-400"
                  />
                )}
              </a>
            )
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenPalette}
            aria-label="Open quick navigation"
            className="inline-flex items-center gap-1.5 rounded-md border border-stone-300 px-2.5 py-1.5 font-sans text-[12px] text-stone-500 transition-colors hover:border-stone-400 hover:text-stone-900 dark:border-stone-700 dark:text-stone-400 dark:hover:border-stone-600 dark:hover:text-stone-100"
          >
            <span className="hidden sm:inline">Jump to</span>
            <kbd className="rounded border border-stone-300 bg-stone-100 px-1 py-0.5 font-mono text-[10px] text-stone-600 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-300">
              /
            </kbd>
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-stone-300 text-stone-600 transition-colors hover:border-stone-400 hover:text-stone-900 md:hidden dark:border-stone-700 dark:text-stone-300 dark:hover:border-stone-600 dark:hover:text-stone-50"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              className="h-4 w-4"
            >
              {menuOpen ? (
                <path d="M6 6l12 12M18 6 6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="border-t border-stone-200/70 bg-stone-50/95 px-6 py-3 backdrop-blur-md md:hidden dark:border-stone-800/70 dark:bg-stone-950/95"
        >
          <div className="mx-auto grid max-w-[76rem] grid-cols-2 gap-1 sm:grid-cols-3">
            {navLinks.map(({ href, label }) => {
              const id = href.slice(1)
              return (
                <a
                  key={href}
                  href={href}
                  onClick={() => setMenuOpen(false)}
                  aria-current={active === id ? 'location' : undefined}
                  className={`rounded-md px-3 py-2 font-sans text-sm transition-colors ${
                    active === id
                      ? 'bg-rust-600/10 text-rust-700 dark:bg-rust-400/10 dark:text-rust-300'
                      : 'text-stone-600 hover:bg-stone-100 dark:text-stone-300 dark:hover:bg-stone-800/60'
                  }`}
                >
                  {label}
                </a>
              )
            })}
          </div>
        </nav>
      )}
    </header>
  )
}
