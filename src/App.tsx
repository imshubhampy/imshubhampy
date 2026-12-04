import { useEffect, useState, type ReactNode } from 'react'
import { CommandPalette } from './components/CommandPalette'
import { InterestBento } from './components/InterestBento'
import { ProjectCards } from './components/ProjectCards'
import { QuestionDeck } from './components/QuestionDeck'
import { Reveal } from './components/Reveal'
import { SocialLinks } from './components/SocialLinks'
import { focusAreas, nowItems } from './data'

type SectionProps = {
  id: string
  number: string
  title: string
  children: ReactNode
}

function Section({ id, number, title, children }: SectionProps) {
  return (
    <section
      id={id}
      className="scroll-mt-16 border-t border-stone-200/80 dark:border-stone-800/80"
    >
      <div className="mx-auto grid max-w-6xl gap-8 px-6 py-16 sm:px-8 sm:py-24 md:grid-cols-[12rem_1fr] md:gap-16">
        <Reveal className="md:sticky md:top-24 md:self-start">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs tracking-widest text-ember-700 dark:text-ember-400">
              {number}
            </span>
            <span
              aria-hidden="true"
              className="h-px w-8 bg-gradient-to-r from-ember-600/50 to-transparent dark:from-ember-400/50"
            />
          </div>
          <h2 className="mt-2.5 font-serif text-3xl tracking-tight text-stone-900 dark:text-stone-50">
            {title}
          </h2>
        </Reveal>
        <Reveal delay={80} className="max-w-3xl space-y-6 text-[15px] leading-relaxed text-stone-600 sm:text-base dark:text-stone-400">
          {children}
        </Reveal>
      </div>
    </section>
  )
}

function FocusList() {
  const [expanded, setExpanded] = useState<string | null>(focusAreas[0].code)

  return (
    <dl className="divide-y divide-stone-200/80 border-y border-stone-200/80 dark:divide-stone-800/80 dark:border-stone-800/80">
      {focusAreas.map(({ code, title, description, detail }) => {
        const isOpen = expanded === code
        return (
          <div key={code} className="group/item py-4">
            <dt>
              <button
                type="button"
                onClick={() => setExpanded(isOpen ? null : code)}
                aria-expanded={isOpen}
                className="grid w-full items-baseline gap-2 rounded-lg text-left transition-colors sm:grid-cols-[13rem_1fr_auto] sm:gap-6"
              >
                <span className="flex items-center gap-2.5 font-medium text-stone-900 transition-colors group-hover/item:text-ember-700 dark:text-stone-100 dark:group-hover/item:text-ember-300">
                  <span
                    className={`font-mono text-[11px] transition-colors ${
                      isOpen
                        ? 'text-ember-600 dark:text-ember-400'
                        : 'text-stone-400 dark:text-stone-500'
                    }`}
                  >
                    {code}
                  </span>
                  <span>{title}</span>
                </span>
                <span className="text-sm text-stone-600 sm:text-[15px] dark:text-stone-400">
                  {description}
                </span>
                <span
                  aria-hidden="true"
                  className={`hidden h-5 w-5 items-center justify-center rounded-full border font-mono text-xs transition-all duration-300 sm:inline-flex ${
                    isOpen
                      ? 'rotate-45 border-ember-600/30 bg-ember-600/10 text-ember-600 dark:border-ember-400/30 dark:bg-ember-400/10 dark:text-ember-400'
                      : 'border-stone-200 text-stone-400 group-hover/item:border-stone-300 dark:border-stone-800'
                  }`}
                >
                  +
                </span>
              </button>
            </dt>
            <div
              className={`grid transition-all duration-300 ease-out ${
                isOpen
                  ? 'mt-3 grid-rows-[1fr] opacity-100'
                  : 'grid-rows-[0fr] opacity-0'
              }`}
            >
              <div className="overflow-hidden">
                <p className="rounded-lg border border-ember-600/15 bg-ember-50/50 px-3.5 py-2.5 font-mono text-xs leading-relaxed text-ember-900 sm:ml-[14.5rem] dark:border-ember-400/15 dark:bg-ember-950/30 dark:text-ember-200">
                  ↳ {detail}
                </p>
              </div>
            </div>
          </div>
        )
      })}
    </dl>
  )
}

function GlanceRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-stone-200/60 pb-2.5 last:border-0 last:pb-0 dark:border-stone-800/60">
      <dt className="font-mono text-[10px] uppercase tracking-widest text-stone-400">
        {label}
      </dt>
      <dd className="text-right text-[13px] font-medium text-stone-700 dark:text-stone-200">
        {value}
      </dd>
    </div>
  )
}

function Hero({ onOpenPalette }: { onOpenPalette: () => void }) {
  return (
    <section id="top" className="relative overflow-hidden">
      {/* Subtle atmospheric dot grid + soft radial glow */}
      <div
        aria-hidden="true"
        className="bg-dot-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_35%,#000_35%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-96 w-[44rem] -translate-x-1/2 rounded-full bg-ember-500/10 blur-3xl dark:bg-ember-400/10"
      />

      <div className="relative mx-auto grid min-h-[82vh] max-w-6xl items-center gap-12 px-6 py-20 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        <div>
          <div className="animate-fade-up flex flex-wrap items-center gap-4">
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -inset-1 rounded-full bg-gradient-to-tr from-ember-500/30 to-transparent opacity-70 blur-md"
              />
              <img
                src="/logo.png"
                alt="Personal site logo"
                width={88}
                height={88}
                className="relative h-20 w-20 rounded-full border border-stone-200 bg-white object-cover shadow-md transition-transform duration-300 hover:scale-105 sm:h-22 sm:w-22 dark:border-stone-700"
              />
              <span
                aria-hidden="true"
                className="absolute bottom-1 right-1 h-3.5 w-3.5 rounded-full border-2 border-stone-50 bg-ember-500 dark:border-stone-950 dark:bg-ember-400"
              />
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-stone-200/90 bg-white/80 px-3.5 py-1.5 text-xs text-stone-600 shadow-xs backdrop-blur-sm dark:border-stone-800 dark:bg-stone-900/70 dark:text-stone-300">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ember-500 opacity-60" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-ember-600 dark:bg-ember-400" />
              </span>
              <span>Learning &amp; building</span>
            </div>
          </div>

          <p
            className="animate-fade-up mt-8 font-mono text-xs uppercase tracking-[0.26em] text-ember-700 dark:text-ember-400"
            style={{ animationDelay: '60ms' }}
          >
            Student · Programmer · Curious Mind
          </p>

          <h1
            className="animate-fade-up mt-4 font-serif text-5xl leading-[1.04] tracking-tight text-stone-900 sm:text-6xl lg:text-7xl dark:text-stone-50"
            style={{ animationDelay: '120ms' }}
          >
            Hi, I&apos;m Shubham.
          </h1>

          <p
            className="animate-fade-up mt-7 max-w-2xl text-xl leading-relaxed text-stone-700 sm:text-2xl dark:text-stone-300"
            style={{ animationDelay: '180ms' }}
          >
            I&apos;m a student, an aspiring programmer, and someone fascinated by
            how things work beneath the surface.
          </p>

          <p
            className="animate-fade-up mt-4 max-w-2xl text-[15px] leading-relaxed text-stone-600 sm:text-base dark:text-stone-400"
            style={{ animationDelay: '240ms' }}
          >
            I like exploring ideas across computer science, mathematics, and
            artificial intelligence — understanding systems from first principles,
            questioning existing approaches, and building things along the way.
          </p>

          <div
            className="animate-fade-up mt-10 flex flex-wrap items-center gap-3"
            style={{ animationDelay: '300ms' }}
          >
            <a
              href="#about"
              className="group inline-flex items-center gap-2 rounded-full bg-stone-900 px-5 py-2.5 text-sm font-medium text-stone-50 shadow-sm transition-all hover:bg-stone-800 hover:shadow-md active:scale-[0.98] dark:bg-stone-100 dark:text-stone-900 dark:hover:bg-white"
            >
              <span>About me</span>
              <span
                aria-hidden="true"
                className="transition-transform group-hover:translate-y-0.5"
              >
                ↓
              </span>
            </a>
            <a
              href="#interests"
              className="rounded-full border border-stone-200 bg-white/70 px-5 py-2.5 text-sm font-medium text-stone-700 shadow-xs transition-all hover:border-stone-300 hover:text-stone-900 active:scale-[0.98] dark:border-stone-800 dark:bg-stone-900/50 dark:text-stone-300 dark:hover:border-stone-700 dark:hover:text-stone-50"
            >
              Curiosities
            </a>
            <button
              type="button"
              onClick={onOpenPalette}
              className="hidden items-center gap-1.5 rounded-full px-2 py-1 text-xs text-stone-400 transition-colors hover:text-stone-700 sm:inline-flex dark:hover:text-stone-200"
            >
              <span>or press</span>
              <kbd className="rounded border border-stone-200 bg-white px-1.5 py-0.5 font-mono text-[10px] text-stone-500 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-400">
                /
              </kbd>
            </button>
          </div>
        </div>

        <aside
          className="animate-fade-up relative hidden lg:block"
          style={{ animationDelay: '360ms' }}
          aria-label="At a glance"
        >
          <div className="absolute -inset-4 -z-10 rounded-3xl bg-gradient-to-br from-ember-500/10 via-transparent to-transparent blur-2xl" />
          <div className="relative overflow-hidden rounded-2xl border border-stone-200/90 bg-white/70 p-5 shadow-lg shadow-stone-200/40 backdrop-blur-md dark:border-stone-800/90 dark:bg-stone-900/60 dark:shadow-black/20">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-ember-700 dark:text-ember-400">
                <span className="h-1.5 w-1.5 rounded-full bg-ember-600 dark:bg-ember-400" />
                At a glance
              </span>
              <div className="flex gap-1" aria-hidden="true">
                <span className="h-1.5 w-1.5 rounded-full bg-stone-300 dark:bg-stone-700" />
                <span className="h-1.5 w-1.5 rounded-full bg-stone-300 dark:bg-stone-700" />
                <span className="h-1.5 w-1.5 rounded-full bg-ember-500/60" />
              </div>
            </div>

            <dl className="mt-5 space-y-3">
              <GlanceRow label="Focus" value="CS · AI · Systems" />
              <GlanceRow label="Reading" value="Riemann Hypothesis" />
              <GlanceRow label="Building" value="Small useful tools" />
              <GlanceRow label="Learning" value="First principles" />
            </dl>

            <div className="mt-5 flex items-center justify-between border-t border-stone-200/70 pt-4 dark:border-stone-800/70">
              <span className="font-mono text-[10px] uppercase tracking-widest text-stone-400">
                Status
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-ember-600/10 px-2.5 py-1 text-[11px] font-medium text-ember-700 dark:bg-ember-400/10 dark:text-ember-300">
                <span className="h-1.5 w-1.5 rounded-full bg-ember-600 dark:bg-ember-400" />
                Open to ideas
              </span>
            </div>
          </div>
        </aside>
      </div>

      <a
        href="#about"
        aria-label="Scroll down to the about section"
        className="group absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-stone-400 transition-colors hover:text-ember-700 sm:flex dark:hover:text-ember-400"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.2em]">
          Scroll
        </span>
        <span className="flex h-8 w-5 items-start justify-center rounded-full border border-stone-300 p-1 transition-colors group-hover:border-ember-600/50 dark:border-stone-700 dark:group-hover:border-ember-400/50">
          <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-ember-600 dark:bg-ember-400" />
        </span>
      </a>
    </section>
  )
}

function ScrollProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const update = () => {
      const { scrollTop, scrollHeight, clientHeight } = document.documentElement
      const total = scrollHeight - clientHeight
      setProgress(total > 0 ? Math.min(1, Math.max(0, scrollTop / total)) : 0)
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  return (
    <div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-gradient-to-r from-ember-500 via-ember-400 to-ember-600 transition-transform duration-150 ease-out dark:from-ember-400 dark:via-ember-300 dark:to-ember-500"
      style={{ transform: `scaleX(${progress})` }}
    />
  )
}

type FloatingControlsProps = {
  dark: boolean
  onToggleTheme: () => void
  onOpenPalette: () => void
}

function FloatingControls({
  dark,
  onToggleTheme,
  onOpenPalette,
}: FloatingControlsProps) {
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2.5">
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
        className={`flex h-9 w-9 items-center justify-center rounded-full border border-stone-200 bg-white/85 text-stone-600 shadow-md shadow-stone-200/40 backdrop-blur-sm transition-all duration-300 hover:border-ember-600/40 hover:text-ember-700 active:scale-95 dark:border-stone-800 dark:bg-stone-900/85 dark:text-stone-300 dark:shadow-black/20 dark:hover:border-ember-400/40 dark:hover:text-ember-300 ${
          showTop
            ? 'translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-2 opacity-0'
        }`}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-4 w-4"
        >
          <path d="M12 19V5M5 12l7-7 7 7" />
        </svg>
      </button>

      <button
        type="button"
        onClick={onToggleTheme}
        aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
        className="flex h-9 w-9 items-center justify-center rounded-full border border-stone-200 bg-white/85 text-stone-600 shadow-md shadow-stone-200/40 backdrop-blur-sm transition-all hover:border-stone-400 hover:text-stone-900 active:scale-95 dark:border-stone-800 dark:bg-stone-900/85 dark:text-stone-300 dark:shadow-black/20 dark:hover:border-stone-600 dark:hover:text-stone-50"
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
        onClick={onOpenPalette}
        aria-label="Open quick navigation (press / or Ctrl+K)"
        className="group flex items-center gap-1.5 rounded-full border border-stone-200 bg-white/85 px-3 py-1.5 font-mono text-[11px] text-stone-500 shadow-md shadow-stone-200/40 backdrop-blur-sm transition-all hover:border-ember-600/40 hover:text-ember-700 active:scale-95 dark:border-stone-800 dark:bg-stone-900/85 dark:text-stone-400 dark:shadow-black/20 dark:hover:border-ember-400/40 dark:hover:text-ember-300"
      >
        <span className="hidden sm:inline">press</span>
        <kbd className="rounded border border-stone-200 bg-stone-100 px-1.5 py-0.5 text-[10px] text-stone-600 transition-colors group-hover:border-ember-600/30 group-hover:text-ember-700 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-300 dark:group-hover:text-ember-300">
          /
        </kbd>
        <span className="hidden sm:inline">to jump</span>
      </button>
    </div>
  )
}

function App() {
  const [dark, setDark] = useState(() => {
    const stored = window.localStorage.getItem('theme')
    if (stored) return stored === 'dark'
    return window.matchMedia('(prefers-color-scheme: dark)').matches
  })
  const [paletteOpen, setPaletteOpen] = useState(false)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    window.localStorage.setItem('theme', dark ? 'dark' : 'light')
  }, [dark])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null
      const isInput =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.isContentEditable

      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setPaletteOpen((open) => !open)
      } else if (!isInput && event.key === '/') {
        event.preventDefault()
        setPaletteOpen(true)
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <div className="min-h-screen">
      <ScrollProgress />

      <main>
        <Hero onOpenPalette={() => setPaletteOpen(true)} />

        <Section id="about" number="01" title="About">
          <p>
            I&apos;m a student driven by curiosity — spending my time exploring
            programming, experimenting with technology, playing games, and
            travelling.
          </p>
          <p>
            I have a particular fondness for mathematics. Unsolved problems like
            the Riemann Hypothesis fascinate me not just for their difficulty,
            but for the depth of thinking behind them. Across everything I
            learn, I care most about understanding how things work beneath the
            surface rather than simply knowing how to use them.
          </p>
          <div className="pt-2">
            <QuestionDeck />
          </div>
        </Section>

        <Section id="focus" number="02" title="What I focus on">
          <p>
            Programming is one of my biggest interests. I&apos;ve worked with
            Python, built small projects, and enjoy reading code to trace how
            the different pieces of a system fit together. Click any area below
            to peek beneath the surface.
          </p>
          <FocusList />
        </Section>

        <Section id="interests" number="03" title="Interests">
          <p>
            I don&apos;t like restricting myself to a single lane. Connecting
            ideas from seemingly unrelated places is half the fun.
          </p>
          <InterestBento />
        </Section>

        <Section id="projects" number="04" title="Projects">
          <p>
            Things I&apos;ve built to learn by shipping — small, focused tools
            that go a little deeper than the surface. Click through to the
            source on GitHub.
          </p>
          <ProjectCards />
        </Section>

        <Section id="now" number="05" title="Now">
          <p>
            I&apos;m still learning, experimenting, and figuring things out —
            and I don&apos;t think everything needs to be mapped out in advance.
            Right now, I&apos;m spending my energy on:
          </p>
          <ol className="relative space-y-7 border-l border-stone-200/80 pl-8 dark:border-stone-800/80">
            {nowItems.map(({ label, text }, index) => (
              <li key={label} className="group relative">
                <span className="absolute -left-[2.75rem] top-0 flex h-6 w-6 items-center justify-center rounded-full border border-stone-200/90 bg-stone-50 font-mono text-[10px] text-ember-700 shadow-xs transition-colors group-hover:border-ember-600/40 dark:border-stone-800 dark:bg-stone-950 dark:text-ember-400">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="text-sm font-medium text-stone-900 dark:text-stone-100">
                  {label}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed sm:text-[15px]">
                  {text}
                </p>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="website" number="06" title="This website">
          <p>
            A quiet little corner of the internet for things I&apos;m building,
            ideas I&apos;m exploring, interesting things I&apos;ve learned, and
            occasional experiments.
          </p>
          <p className="text-sm text-stone-500 dark:text-stone-400">
            Built with restraint — clean typography, fast static pages, and a
            few small interactive details tucked in.
          </p>
        </Section>
      </main>

      <footer className="relative overflow-hidden border-t border-stone-200/80 bg-white/40 dark:border-stone-800/80 dark:bg-stone-900/20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-1/2 h-64 w-[40rem] -translate-x-1/2 rounded-full bg-ember-500/10 blur-3xl dark:bg-ember-400/10"
        />
        <div className="relative mx-auto max-w-6xl px-6 py-16 sm:px-8">
          <div className="grid gap-10 sm:grid-cols-[1fr_auto] sm:items-end">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-widest text-ember-700 dark:text-ember-400">
                Find the code
              </p>
              <p className="mt-3 max-w-xl font-serif text-2xl leading-snug text-stone-800 sm:text-3xl dark:text-stone-200">
                Currently learning. Constantly exploring. Building along the way.
              </p>
              <div className="mt-6">
                <SocialLinks />
              </div>
            </div>
            <a
              href="https://github.com/imshubhampy"
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 self-start rounded-full bg-stone-900 px-5 py-2.5 text-sm font-medium text-stone-50 shadow-sm transition-all hover:bg-stone-800 hover:shadow-md active:scale-[0.98] sm:self-auto dark:bg-stone-100 dark:text-stone-900 dark:hover:bg-white"
            >
              <span>Visit GitHub</span>
              <span
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-0.5"
              >
                →
              </span>
            </a>
          </div>

          <div className="mt-12 flex flex-col gap-4 border-t border-stone-200/80 pt-6 text-sm text-stone-400 sm:flex-row sm:items-center sm:justify-between dark:border-stone-800/80">
            <p className="font-mono text-xs">
              Press{' '}
              <kbd className="rounded border border-stone-200 px-1 py-0.5 dark:border-stone-800">
                ⌘K
              </kbd>{' '}
              or{' '}
              <kbd className="rounded border border-stone-200 px-1 py-0.5 dark:border-stone-800">
                /
              </kbd>{' '}
              to jump anywhere
            </p>
            <div className="flex items-center gap-6">
              <a
                href="#top"
                className="transition-colors hover:text-stone-900 dark:hover:text-stone-100"
              >
                Back to top ↑
              </a>
              <span>© {new Date().getFullYear()} Shubham</span>
            </div>
          </div>
        </div>
      </footer>

      <FloatingControls
        dark={dark}
        onToggleTheme={() => setDark((value) => !value)}
        onOpenPalette={() => setPaletteOpen(true)}
      />

      <CommandPalette
        open={paletteOpen}
        dark={dark}
        onClose={() => setPaletteOpen(false)}
        onToggleTheme={() => setDark((value) => !value)}
      />
    </div>
  )
}

export default App
