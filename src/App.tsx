import { useEffect, useState, type ReactNode } from 'react'
import { CommandPalette } from './components/CommandPalette'
import { InterestBento } from './components/InterestBento'
import { ProjectCards } from './components/ProjectCards'
import { QuestionDeck } from './components/QuestionDeck'
import { SiteHeader } from './components/SiteHeader'
import { SocialLinks } from './components/SocialLinks'
import { focusAreas, nowItems } from './data'

const scrollBehavior = (): ScrollBehavior =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'

type SectionProps = {
  id: string
  title: string
  wide?: boolean
  children: ReactNode
}

function Section({ id, title, wide = false, children }: SectionProps) {
  return (
    <section
      id={id}
      className="scroll-mt-24 border-t border-stone-200/70 dark:border-stone-800/70"
    >
      <div className="mx-auto grid max-w-[76rem] gap-8 px-6 py-16 sm:px-8 sm:py-24 md:grid-cols-[10rem_minmax(0,1fr)] md:gap-14">
        <div className="md:sticky md:top-24 md:self-start">
          <h2 className="flex items-center gap-2.5 font-sans text-[15px] font-medium text-stone-900 dark:text-stone-100">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-[1px] bg-rust-600 dark:bg-rust-400"
            />
            {title}
          </h2>
        </div>
        <div
          className={`space-y-6 font-serif text-[17px] leading-[1.7] text-stone-600 dark:text-stone-400 ${
            wide ? '' : 'max-w-[39rem]'
          }`}
        >
          {children}
        </div>
      </div>
    </section>
  )
}

function FocusList() {
  const [expanded, setExpanded] = useState<string | null>(focusAreas[0].code)

  return (
    <dl className="border-y border-stone-200/80 dark:border-stone-800/80">
      {focusAreas.map(({ code, title, description, detail }) => {
        const isOpen = expanded === code
        return (
          <div
            key={code}
            className="border-b border-stone-200/80 last:border-0 dark:border-stone-800/80"
          >
            <dt>
              <button
                type="button"
                onClick={() => setExpanded(isOpen ? null : code)}
                aria-expanded={isOpen}
                className="group grid w-full grid-cols-[auto_1fr_auto] items-baseline gap-x-4 gap-y-1.5 py-4 text-left sm:grid-cols-[14rem_1fr_auto] sm:gap-x-8"
              >
                <span className="flex items-baseline gap-3">
                  <span className="font-mono text-[11px] tracking-wide text-rust-600 dark:text-rust-400">
                    {code}
                  </span>
                  <span className="font-sans text-[16px] font-medium text-stone-900 transition-colors group-hover:text-rust-700 dark:text-stone-100 dark:group-hover:text-rust-300">
                    {title}
                  </span>
                </span>
                <span className="col-span-3 text-[15px] leading-relaxed text-stone-600 sm:col-span-1 dark:text-stone-400">
                  {description}
                </span>
                <span
                  aria-hidden="true"
                  className="col-start-3 row-start-1 justify-self-end font-sans text-lg leading-none text-stone-400 transition-colors group-hover:text-rust-600 dark:group-hover:text-rust-300"
                >
                  {isOpen ? '−' : '+'}
                </span>
              </button>
            </dt>
            <div
              className={`grid transition-all duration-300 ease-out ${
                isOpen
                  ? 'grid-rows-[1fr] opacity-100'
                  : 'grid-rows-[0fr] opacity-0'
              }`}
            >
              <div className="overflow-hidden">
                <p className="mb-4 border-l-2 border-rust-600/40 pl-4 font-serif text-[15px] leading-relaxed text-stone-600 sm:ml-[16rem] dark:border-rust-400/40 dark:text-stone-400">
                  {detail}
                </p>
              </div>
            </div>
          </div>
        )
      })}
    </dl>
  )
}

function PlateRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4 py-2.5">
      <dt className="font-sans text-[12px] text-stone-500 dark:text-stone-500">
        {label}
      </dt>
      <dd className="text-right font-sans text-[13px] font-medium text-stone-800 dark:text-stone-200">
        {value}
      </dd>
    </div>
  )
}

function CornerMarks() {
  return (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -left-px -top-px h-3 w-3 border-l-2 border-t-2 border-rust-600/70 dark:border-rust-400/70"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-px -top-px h-3 w-3 border-r-2 border-t-2 border-rust-600/70 dark:border-rust-400/70"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-px -left-px h-3 w-3 border-b-2 border-l-2 border-rust-600/70 dark:border-rust-400/70"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-px -right-px h-3 w-3 border-b-2 border-r-2 border-rust-600/70 dark:border-rust-400/70"
      />
    </>
  )
}

function Hero({ onOpenPalette }: { onOpenPalette: () => void }) {
  return (
    <section id="top" className="relative">
      <div className="mx-auto grid max-w-[76rem] items-center gap-14 px-6 pt-28 pb-16 sm:px-8 sm:pt-36 sm:pb-24 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16 lg:pt-40">
        <div className="max-w-xl">
          <h1
            className="anim-rise text-balance font-sans text-[clamp(2.55rem,6.2vw,4.8rem)] font-semibold leading-[0.98] tracking-[-0.035em] text-stone-900 dark:text-stone-50"
            style={{ animationDelay: '0ms' }}
          >
            I&rsquo;m Shubham. I take things apart to see how they work.
          </h1>

          <p
            className="anim-rise mt-7 max-w-[34rem] font-serif text-[19px] leading-[1.6] text-stone-600 sm:text-[21px] dark:text-stone-400"
            style={{ animationDelay: '90ms' }}
          >
            A student and programmer exploring computer science, mathematics, and
            AI — starting from first principles and asking what happens one layer
            down.
          </p>

          <div
            className="anim-rise mt-9 flex flex-wrap items-center gap-3"
            style={{ animationDelay: '150ms' }}
          >
            <a
              href="#about"
              className="inline-flex items-center rounded-md bg-stone-900 px-5 py-2.5 font-sans text-sm font-medium text-stone-50 transition-colors hover:bg-stone-800 active:scale-[0.99] dark:bg-stone-100 dark:text-stone-900 dark:hover:bg-white"
            >
              Read about me
            </a>
            <a
              href="#projects"
              className="inline-flex items-center rounded-md border border-stone-300 px-5 py-2.5 font-sans text-sm font-medium text-stone-700 transition-colors hover:border-stone-400 hover:text-stone-900 active:scale-[0.99] dark:border-stone-700 dark:text-stone-300 dark:hover:border-stone-600 dark:hover:text-stone-50"
            >
              See projects
            </a>
            <button
              type="button"
              onClick={onOpenPalette}
              className="hidden items-center gap-1.5 font-sans text-[13px] text-stone-500 transition-colors hover:text-stone-800 sm:inline-flex dark:hover:text-stone-200"
            >
              or press
              <kbd className="rounded border border-stone-300 bg-stone-100 px-1.5 py-0.5 font-mono text-[10px] text-stone-600 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-300">
                /
              </kbd>
              to jump
            </button>
          </div>
        </div>

        <figure
          className="anim-plate w-full max-w-md justify-self-center lg:justify-self-end"
          style={{ animationDelay: '160ms' }}
          aria-label="A specimen plate: the pixel-art red panda logo, with quick facts about Shubham"
        >
          <div className="pixel-grid relative border border-stone-300/80 bg-stone-100/70 p-3 dark:border-stone-700/80 dark:bg-stone-900/60">
            <CornerMarks />
            <div className="relative overflow-hidden border border-stone-300/70 dark:border-stone-700/70">
              <img
                src="/logo.png"
                alt="Pixel-art red panda working on a laptop in a forest"
                width={480}
                height={480}
                className="aspect-square w-full object-cover [image-rendering:pixelated]"
              />
            </div>
          </div>

          <figcaption className="mt-3 flex items-baseline justify-between gap-4">
            <span className="font-serif text-[15px] italic text-stone-600 dark:text-stone-400">
              Figure 1. A red panda, at work.
            </span>
            <span className="font-sans text-[12px] text-stone-400">2026</span>
          </figcaption>

          <dl className="mt-7 divide-y divide-stone-200/70 border-y border-stone-200/70 dark:divide-stone-800/70 dark:border-stone-800/70">
            <PlateRow label="Focus" value="CS, AI, systems" />
            <PlateRow label="Building" value="Small, useful tools" />
            <PlateRow label="Learning" value="Linear algebra" />
          </dl>

          <p className="mt-4 flex items-center gap-2 font-sans text-[13px] text-stone-500 dark:text-stone-400">
            <span className="h-1.5 w-1.5 rounded-full bg-moss-500 dark:bg-moss-400" />
            Open to ideas and collaborations
          </p>
        </figure>
      </div>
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
      className="fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-rust-600 transition-transform duration-150 ease-out dark:bg-rust-400"
      style={{ transform: `scaleX(${progress})` }}
    />
  )
}

function FloatingControls() {
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const buttonClass =
    'flex h-10 w-10 items-center justify-center rounded-md border border-stone-300 bg-stone-50/90 text-stone-600 shadow-sm backdrop-blur-sm transition-colors hover:border-stone-400 hover:text-stone-900 active:scale-95 dark:border-stone-700 dark:bg-stone-900/90 dark:text-stone-300 dark:hover:border-stone-600 dark:hover:text-stone-50'

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2.5">
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: scrollBehavior() })}
        aria-label="Back to top"
        className={`${buttonClass} transition-all duration-300 ${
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
    </div>
  )
}

function Footer() {
  return (
    <footer className="border-t border-stone-200/80 dark:border-stone-800/80">
      <div className="mx-auto max-w-[76rem] px-6 py-16 sm:px-8 sm:py-20">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr] md:items-end">
          <div>
            <p className="max-w-xl text-balance font-sans text-2xl font-medium leading-[1.12] tracking-[-0.02em] text-stone-900 sm:text-3xl dark:text-stone-50">
              Still learning. Still taking things apart.
            </p>
            <p className="mt-4 max-w-md font-serif text-[16px] leading-relaxed text-stone-600 dark:text-stone-400">
              This is a quiet corner for what I&rsquo;m building and exploring.
              The fastest way to reach me is email, or GitHub where most of the
              code lives.
            </p>
          </div>
          <div className="md:justify-self-end">
            <SocialLinks />
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-stone-200/80 pt-6 text-[13px] text-stone-500 sm:flex-row sm:items-center sm:justify-between dark:border-stone-800/80 dark:text-stone-500">
          <p className="flex items-center gap-1.5">
            Press
            <kbd className="rounded border border-stone-300 px-1.5 py-0.5 font-mono text-[11px] text-stone-600 dark:border-stone-700 dark:text-stone-300">
              /
            </kbd>
            to jump anywhere.
          </p>
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <a
              href="#top"
              className="transition-colors hover:text-stone-900 dark:hover:text-stone-100"
            >
              Back to top
            </a>
            <span aria-hidden="true" className="text-stone-300 dark:text-stone-700">
              /
            </span>
            <span>© {new Date().getFullYear()} Shubham</span>
          </p>
        </div>
      </div>
    </footer>
  )
}

function App() {
  const [paletteOpen, setPaletteOpen] = useState(false)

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

      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-md focus:bg-stone-900 focus:px-4 focus:py-2 focus:font-sans focus:text-sm focus:text-stone-50 dark:focus:bg-stone-100 dark:focus:text-stone-900"
      >
        Skip to content
      </a>

      <SiteHeader onOpenPalette={() => setPaletteOpen(true)} />

      <main id="main">
        <Hero onOpenPalette={() => setPaletteOpen(true)} />

        <Section id="about" title="About">
          <p>
            I&rsquo;m a student driven by curiosity, spending my time exploring
            programming, experimenting with technology, playing games, and
            travelling.
          </p>
          <p>
            I have a particular fondness for mathematics. Unsolved problems like
            the Riemann Hypothesis fascinate me not just for their difficulty, but
            for the depth of thinking behind them. Across everything I learn, I
            care most about understanding how things work beneath the surface
            rather than simply knowing how to use them.
          </p>
          <div className="pt-2">
            <QuestionDeck />
          </div>
        </Section>

        <Section id="focus" title="What I focus on" wide>
          <p className="max-w-[39rem]">
            Programming is one of my biggest interests. I&rsquo;ve worked with
            Python, built small projects, and enjoy reading code to trace how the
            different pieces of a system fit together. Open any area to peek
            beneath the surface.
          </p>
          <FocusList />
        </Section>

        <Section id="interests" title="Interests" wide>
          <p className="max-w-[39rem]">
            I don&rsquo;t like restricting myself to a single lane. Connecting
            ideas from seemingly unrelated places is half the fun.
          </p>
          <InterestBento />
        </Section>

        <Section id="projects" title="Projects" wide>
          <p className="max-w-[39rem]">
            Things I&rsquo;ve built to learn by shipping: small, focused tools
            that go a little deeper than the surface. Each links through to the
            source on GitHub.
          </p>
          <ProjectCards />
        </Section>

        <Section id="now" title="Now">
          <p>
            I&rsquo;m still learning, experimenting, and figuring things out, and
            I don&rsquo;t think everything needs to be mapped out in advance.
            Right now I&rsquo;m spending my energy on:
          </p>
          <ol className="space-y-7 border-l border-stone-300/70 pl-7 dark:border-stone-700/70">
            {nowItems.map(({ label, text }) => (
              <li key={label} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[1.82rem] top-[0.55rem] h-1.5 w-1.5 rounded-[1px] bg-rust-600 dark:bg-rust-400"
                />
                <h3 className="font-sans text-[17px] font-medium text-stone-900 dark:text-stone-100">
                  {label}
                </h3>
                <p className="mt-1.5 max-w-[37rem] text-[16px] leading-relaxed">
                  {text}
                </p>
              </li>
            ))}
          </ol>
        </Section>
      </main>

      <Footer />

      <FloatingControls />

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
      />
    </div>
  )
}

export default App
