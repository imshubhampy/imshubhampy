import { projects, type ProjectKind } from '../data'

function ProjectIcon({ kind }: { kind: ProjectKind }) {
  const common = 'h-4 w-4 shrink-0 text-rust-600 dark:text-rust-400'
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
    <ul className="border-t border-stone-200/80 dark:border-stone-800/80">
      {projects.map(({ slug, title, description, tags, href, kind }) => (
        <li
          key={slug}
          className="border-b border-stone-200/80 dark:border-stone-800/80"
        >
          <a
            href={href}
            target="_blank"
            rel="noreferrer"
            aria-label={`View ${title} on GitHub`}
            className="group grid gap-x-10 gap-y-3 py-7 sm:grid-cols-[minmax(0,0.9fr)_minmax(0,1.5fr)] sm:items-start"
          >
            <div>
              <div className="flex items-center gap-2.5">
                <ProjectIcon kind={kind} />
                <h3 className="font-sans text-xl font-medium tracking-[-0.01em] text-stone-900 transition-colors group-hover:text-rust-700 dark:text-stone-50 dark:group-hover:text-rust-300">
                  {title}
                </h3>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-3.5 w-3.5 text-stone-400 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-rust-600 dark:group-hover:text-rust-400"
                >
                  <path d="M7 17 17 7M9 7h8v8" />
                </svg>
              </div>
              <p className="mt-2 font-sans text-[12px] tracking-wide text-stone-500 dark:text-stone-500">
                {tags.join(' / ')}
              </p>
            </div>
            <p className="font-serif text-[15.5px] leading-relaxed text-stone-600 dark:text-stone-400">
              {description}
            </p>
          </a>
        </li>
      ))}
    </ul>
  )
}
