import { useEffect, useMemo, useRef, useState } from 'react'
import { navLinks, socialLinks } from '../data'

type CommandKind = 'top' | 'section' | 'theme' | 'copy' | 'social'

type CommandAction = {
  id: string
  label: string
  hint: string
  kind: CommandKind
  perform: () => void
}

type CommandPaletteProps = {
  open: boolean
  dark: boolean
  onClose: () => void
  onToggleTheme: () => void
}

function PaletteIcon({ kind }: { kind: CommandKind }) {
  const common =
    'h-4 w-4 text-stone-400 transition-colors group-aria-selected:text-teal-700 dark:group-aria-selected:text-teal-300'
  switch (kind) {
    case 'top':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={common}>
          <path d="M12 19V5M5 12l7-7 7 7" />
        </svg>
      )
    case 'section':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={common}>
          <path d="M5 7h14M5 12h14M5 17h9" />
        </svg>
      )
    case 'theme':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={common}>
          <circle cx="12" cy="12" r="4" />
          <path d="M12 3v1.5M12 19.5V21M3 12h1.5M19.5 12H21M5.6 5.6l1.1 1.1M17.3 17.3l1.1 1.1M18.4 5.6l-1.1 1.1M6.7 17.3l-1.1 1.1" />
        </svg>
      )
    case 'copy':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={common}>
          <rect x="9" y="9" width="11" height="11" rx="2" />
          <path d="M5 15V5a2 2 0 0 1 2-2h8" />
        </svg>
      )
    case 'social':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={common}>
          <circle cx="12" cy="12" r="9" />
          <path d="M3.5 9h17M3.5 15h17M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
        </svg>
      )
  }
}

export function CommandPalette({
  open,
  dark,
  onClose,
  onToggleTheme,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('')
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [copiedLabel, setCopiedLabel] = useState<string | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const copyValue = (text: string, label: string) => {
    navigator.clipboard?.writeText(text)
    setCopiedLabel(label)
    window.setTimeout(() => {
      setCopiedLabel(null)
      onClose()
    }, 600)
  }

  const actions = useMemo<CommandAction[]>(() => {
    const sectionActions: CommandAction[] = navLinks.map(({ href, label }) => ({
      id: href,
      label: `Go to ${label}`,
      hint: 'Sections',
      kind: 'section',
      perform: () => {
        onClose()
        const target = document.querySelector(href)
        target?.scrollIntoView({ behavior: 'smooth' })
      },
    }))

    return [
      {
        id: 'top',
        label: 'Back to top',
        hint: 'Navigate',
        kind: 'top',
        perform: () => {
          onClose()
          window.scrollTo({ top: 0, behavior: 'smooth' })
        },
      },
      ...sectionActions,
      {
        id: 'theme',
        label: dark ? 'Switch to light theme' : 'Switch to dark theme',
        hint: 'Appearance',
        kind: 'theme',
        perform: () => {
          onToggleTheme()
          onClose()
        },
      },
      {
        id: 'copy-url',
        label: copiedLabel === 'url' ? 'Copied page URL!' : 'Copy page URL',
        hint: 'Share',
        kind: 'copy',
        perform: () => copyValue(window.location.href, 'url'),
      },
      ...socialLinks.map(({ id, label, handle, href }) => ({
        id: `social-${id}`,
        label:
          copiedLabel === id
            ? `Copied ${label}!`
            : id === 'discord'
              ? `Copy Discord handle (${handle})`
              : id === 'email'
                ? `Copy email (${handle})`
                : `Open ${label} (${handle})`,
        hint: 'Connect',
        kind: 'social' as const,
        perform: () => {
          if (id === 'discord' || id === 'email') {
            copyValue(handle, id)
          } else {
            onClose()
            window.open(href, '_blank', 'noopener,noreferrer')
          }
        },
      })),
    ]
  }, [copiedLabel, dark, onClose, onToggleTheme])

  const filtered = useMemo(() => {
    const trimmed = query.trim().toLowerCase()
    if (!trimmed) return actions
    return actions.filter(
      (item) =>
        item.label.toLowerCase().includes(trimmed) ||
        item.hint.toLowerCase().includes(trimmed),
    )
  }, [actions, query])

  useEffect(() => {
    if (open) {
      setQuery('')
      setSelectedIndex(0)
      requestAnimationFrame(() => inputRef.current?.focus())
    }
  }, [open])

  useEffect(() => {
    setSelectedIndex(0)
  }, [query])

  if (!open) return null

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'Escape') {
      event.preventDefault()
      onClose()
    } else if (event.key === 'ArrowDown') {
      event.preventDefault()
      setSelectedIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0))
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      setSelectedIndex((prev) =>
        filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0,
      )
    } else if (event.key === 'Enter' && filtered[selectedIndex]) {
      event.preventDefault()
      filtered[selectedIndex].perform()
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Quick navigation"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-start justify-center bg-stone-950/35 px-4 pt-[16vh] backdrop-blur-sm dark:bg-stone-950/70"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
        className="animate-fade-up w-full max-w-md overflow-hidden rounded-2xl border border-stone-200/90 bg-stone-50/95 shadow-2xl shadow-stone-900/20 ring-1 ring-black/5 backdrop-blur-xl dark:border-stone-800 dark:bg-stone-900/95 dark:ring-white/5"
      >
        <div className="flex items-center gap-3 border-b border-stone-200 px-4 py-3.5 dark:border-stone-800">
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            className="h-4 w-4 text-stone-400"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" strokeLinecap="round" />
          </svg>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to section or action..."
            className="w-full bg-transparent text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none dark:text-stone-100"
          />
          <kbd className="rounded-md bg-stone-200/70 px-1.5 py-0.5 font-mono text-[10px] text-stone-500 dark:bg-stone-800 dark:text-stone-400">
            ESC
          </kbd>
        </div>

        <ul className="max-h-72 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <li className="px-3 py-8 text-center text-sm text-stone-400">
              No matching commands.
            </li>
          ) : (
            filtered.map((action, index) => {
              const active = index === selectedIndex
              const showHeader = index === 0 || filtered[index - 1].hint !== action.hint
              return (
                <li key={action.id}>
                  {showHeader && (
                    <p
                      className={`px-3 pb-1 font-mono text-[10px] uppercase tracking-widest text-stone-400 ${
                        index === 0 ? 'pt-1' : 'pt-3'
                      }`}
                    >
                      {action.hint}
                    </p>
                  )}
                  <button
                    type="button"
                    onMouseEnter={() => setSelectedIndex(index)}
                    onClick={action.perform}
                    aria-selected={active}
                    className={`group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors ${
                      active
                        ? 'bg-teal-600/10 text-teal-800 dark:bg-teal-400/15 dark:text-teal-300'
                        : 'text-stone-700 hover:bg-stone-100 dark:text-stone-300 dark:hover:bg-stone-800/60'
                    }`}
                  >
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                        active
                          ? 'border-teal-600/25 bg-teal-600/10 dark:border-teal-400/25 dark:bg-teal-400/10'
                          : 'border-stone-200 bg-white/60 dark:border-stone-800 dark:bg-stone-800/60'
                      }`}
                    >
                      <PaletteIcon kind={action.kind} />
                    </span>
                    <span className="flex-1 font-medium">{action.label}</span>
                    <span className="font-mono text-[11px] text-stone-400">
                      {active ? '↵' : ''}
                    </span>
                  </button>
                </li>
              )
            })
          )}
        </ul>

        <div className="flex items-center justify-between border-t border-stone-200 px-4 py-2.5 text-[11px] text-stone-400 dark:border-stone-800">
          <span className="flex items-center gap-1.5">
            <kbd className="rounded border border-stone-200 px-1 py-0.5 font-mono text-[10px] dark:border-stone-700">↑</kbd>
            <kbd className="rounded border border-stone-200 px-1 py-0.5 font-mono text-[10px] dark:border-stone-700">↓</kbd>
            to navigate
          </span>
          <span className="flex items-center gap-1.5">
            <kbd className="rounded border border-stone-200 px-1 py-0.5 font-mono text-[10px] dark:border-stone-700">↵</kbd>
            to select
          </span>
        </div>
      </div>
    </div>
  )
}
