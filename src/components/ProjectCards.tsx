import type { MouseEvent } from 'react'
import { projects, type ProjectKind } from '../data'

function handleSpotlightMove(event: MouseEvent<HTMLDivElement>) {
  const rect = event.currentTarget.getBoundingClientRect()
  const x = event.clientX - rect.left
  const y = event.clientY - rect.top
  event.currentTarget.style.setProperty('--mouse-x', `${x}px`)
  event.currentTarget.style.setProperty('--mouse-y', `${y}px`)
}

function ProjectIcon({ kind }: { kind: ProjectKind }) {
  const common = 'h-4 w-4 text-ember-700 dark:text-ember-400'
  switch (kind) {
    case 'chess':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={common}>
          <path d="M7 20h10M8 20l1-5-3-2 2-5 4-2 2 2-1 3 3 2-1 7" />
        </svg>
      )
    case 'terminal':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={common}>
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <path d="m7 9 3 3-3 3M13 15h4" />
        </svg>
      )
    case 'image':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={common}>
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <circle cx="9" cy="10" r="1.5" />
          <path d="m5 18 5-5 3 3 3-3 3 3" />
        </svg>
      )
  }
}

export function ProjectCards() {
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {projects.map(({ slug, title, description, tags, href, kind }) => (
        <div
          key={slug}
          onMouseMove={handleSpotlightMove}
          className="spotlight-card hairline-accent group flex flex-col rounded-2xl border border-stone-200/90 bg-white/60 p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-stone-300 hover:shadow-lg hover:shadow-stone-200/50 dark:border-stone-800/90 dark:bg-stone-900/40 dark:hover:border-stone-700 dark:hover:shadow-black/20"
        >
          <div className="flex items-start justify-between gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-stone-200/80 bg-stone-50 shadow-xs transition-colors group-hover:border-ember-500/30 dark:border-stone-800 dark:bg-stone-900">
              <ProjectIcon kind={kind} />
            </div>
            <a
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={`Open ${title} on GitHub`}
              className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-stone-200 text-stone-400 transition-all group-hover:border-ember-600/40 group-hover:text-ember-700 dark:border-stone-800 dark:group-hover:border-ember-400/40 dark:group-hover:text-ember-300"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                <path d="M7 17 17 7M9 7h8v8" />
              </svg>
            </a>
          </div>

          <h3 className="mt-4 font-serif text-xl text-stone-900 dark:text-stone-50">
            {title}
          </h3>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
            {description}
          </p>

          <div className="mt-5 flex flex-wrap gap-1.5 border-t border-stone-200/70 pt-4 dark:border-stone-800/80">
            {tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-stone-100 px-2 py-0.5 font-mono text-[10px] text-stone-500 dark:bg-stone-800 dark:text-stone-400"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
