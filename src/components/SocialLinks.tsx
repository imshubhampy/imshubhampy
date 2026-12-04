import { useState } from 'react'
import { socialLinks, type SocialLink } from '../data'

function SocialIcon({ id }: { id: SocialLink['id'] }) {
  const common = 'h-4 w-4 text-stone-500 dark:text-stone-400'
  switch (id) {
    case 'email':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={common}>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m3 7 9 6 9-6" />
        </svg>
      )
    case 'github':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className={common}>
          <path d="M12 .5C5.37.5 0 5.87 0 12.5c0 5.3 3.44 9.8 8.2 11.39.6.11.82-.26.82-.58v-2.03c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.8 1.3 3.49.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.34-5.47-5.94 0-1.31.47-2.39 1.24-3.23-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.24 2.88.12 3.18.77.84 1.24 1.92 1.24 3.23 0 4.61-2.81 5.63-5.49 5.93.43.37.82 1.1.82 2.22v3.29c0 .32.22.69.83.57A12.5 12.5 0 0 0 24 12.5C24 5.87 18.63.5 12 .5Z" />
        </svg>
      )
    case 'discord':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className={common}>
          <path d="M20.317 4.369a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128c.126-.094.252-.192.372-.291a.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.009c.12.099.246.198.373.292a.077.077 0 0 1-.006.127c-.598.35-1.22.645-1.873.892a.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.331c-1.183 0-2.157-1.085-2.157-2.42 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.095 2.157 2.42 0 1.334-.955 2.42-2.157 2.42zm7.975 0c-1.183 0-2.157-1.085-2.157-2.42 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.095 2.157 2.42 0 1.334-.946 2.42-2.157 2.42z" />
        </svg>
      )
    case 'x':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className={common}>
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      )
  }
}

export function SocialLinks() {
  const [copiedDiscord, setCopiedDiscord] = useState(false)

  const copyDiscord = () => {
    navigator.clipboard?.writeText('py.shubham')
    setCopiedDiscord(true)
    window.setTimeout(() => setCopiedDiscord(false), 1600)
  }

  const linkClass =
    'group inline-flex items-center gap-2 rounded-full border border-stone-200 bg-white/70 px-3 py-1.5 font-mono text-[11px] text-stone-500 shadow-xs transition-all hover:-translate-y-0.5 hover:border-teal-600/40 hover:text-teal-700 active:translate-y-0 active:scale-95 dark:border-stone-800 dark:bg-stone-900/50 dark:text-stone-400 dark:hover:border-teal-400/40 dark:hover:text-teal-300'

  return (
    <div className="flex flex-wrap items-center gap-2">
      {socialLinks.map(({ id, label, handle, href }) =>
        id === 'discord' ? (
          <button
            key={id}
            type="button"
            onClick={copyDiscord}
            aria-label="Copy Discord username py.shubham"
            title="Click to copy Discord username"
            className={linkClass}
          >
            <SocialIcon id={id} />
            <span>{copiedDiscord ? 'Copied!' : `@${handle}`}</span>
          </button>
        ) : (
          <a
            key={id}
            href={href}
            target={id === 'github' || id === 'x' ? '_blank' : undefined}
            rel={id === 'github' || id === 'x' ? 'noreferrer' : undefined}
            aria-label={`${label}: ${handle}`}
            className={linkClass}
          >
            <SocialIcon id={id} />
            <span>{id === 'email' ? handle : `@${handle}`}</span>
          </a>
        ),
      )}
    </div>
  )
}
