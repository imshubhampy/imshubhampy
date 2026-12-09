import { socialLinks, type SocialLink } from '../data'

function SocialIcon({ id }: { id: SocialLink['id'] }) {
  const common = 'h-4 w-4'
  switch (id) {
    case 'github':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className={common}>
          <path d="M12 .5C5.37.5 0 5.87 0 12.5c0 5.3 3.44 9.8 8.2 11.39.6.11.82-.26.82-.58v-2.03c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.8 1.3 3.49.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.34-5.47-5.94 0-1.31.47-2.39 1.24-3.23-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.24 2.88.12 3.18.77.84 1.24 1.92 1.24 3.23 0 4.61-2.81 5.63-5.49 5.93.43.37.82 1.1.82 2.22v3.29c0 .32.22.69.83.57A12.5 12.5 0 0 0 24 12.5C24 5.87 18.63.5 12 .5Z" />
        </svg>
      )
    case 'email':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={common}>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m4 7 8 6 8-6" />
        </svg>
      )
    case 'x':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" className={common}>
          <path d="M4 4h3.3L20 20h-3.3L4 4Z" />
          <path d="M20 4 4 20" />
        </svg>
      )
  }
}

export function SocialLinks() {
  return (
    <ul className="flex flex-col gap-2.5">
      {socialLinks.map(({ id, label, handle, href }) => (
        <li key={id}>
          <a
            href={href}
            target="_blank"
            rel="noreferrer"
            aria-label={`Visit ${label} profile`}
            className="group inline-flex items-center gap-2.5 font-sans text-[15px] text-stone-700 transition-colors hover:text-rust-700 dark:text-stone-300 dark:hover:text-rust-300"
          >
            <span className="text-stone-400 transition-colors group-hover:text-rust-600 dark:text-stone-500 dark:group-hover:text-rust-400">
              <SocialIcon id={id} />
            </span>
            <span className="underline decoration-stone-300 decoration-1 underline-offset-4 transition-colors group-hover:decoration-rust-500/60 dark:decoration-stone-700">
              {label}
            </span>
            {id !== 'email' && (
              <span className="text-[13px] text-stone-400 dark:text-stone-500">
                {handle}
              </span>
            )}
          </a>
        </li>
      ))}
    </ul>
  )
}
