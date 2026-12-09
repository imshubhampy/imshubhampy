import { useEffect, useMemo, useRef, useState } from 'react'
import { navLinks, socialLinks } from '../data'

const scrollBehavior = (): ScrollBehavior =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'

type CommandKind = 'top' | 'section' | 'copy' | 'social'

type CommandAction = {
  id: string
  label: string
  hint: string
  kind: CommandKind
  perform: () => void
}

type CommandPaletteProps = {
  open: boolean
  onClose: () => void
}

function PaletteIcon({ kind }: { kind: CommandKind }) {
  const common =
    'h-4 w-4 text-stone-400 transition-colors group-aria-selected:text-rust-700 dark:group-aria-selected:text-rust-300'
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

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const [query, setQuery] = useState('')
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [copiedLabel, setCopiedLabel] = useState<string | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const previouslyFocused = useRef<HTMLElement | null>(null)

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
        target?.scrollIntoView({ behavior: scrollBehavior() })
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
          window.scrollTo({ top: 0, behavior: scrollBehavior() })
        },
      },
      ...sectionActions,
      {
        id: 'copy-url',
        label: copiedLabel === 'url' ? 'Copied page URL' : 'Copy page URL',
        hint: 'Share',
        kind: 'copy',
        perform: () => copyValue(window.location.href, 'url'),
      },
      ...socialLinks.map(({ id, label, handle, href }) => ({
        id: `social-${id}`,
        label: id === 'email' ? `Email ${handle}` : `Open ${label} profile`,
        hint: 'Connect',
        kind: 'social' as const,
        perform: () => {
          onClose()
          if (href?.startsWith('mailto:')) {
            window.location.href = href
          } else if (href) {
            window.open(href, '_blank', 'noopener,noreferrer')
          }
        },
      })),
    ]
  }, [copiedLabel, onClose])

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
    if (!open) return

    previouslyFocused.current = document.activeElement as HTMLElement | null
    setQuery('')
    setSelectedIndex(0)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const frame = requestAnimationFrame(() => inputRef.current?.focus())

    return () => {
      cancelAnimationFrame(frame)
      document.body.style.overflow = previousOverflow
      previouslyFocused.current?.focus()
    }
  }, [open])

  useEffect(() => {
    setSelectedIndex(0)
  }, [query])

  useEffect(() => {
    if (!open) return
    document
      .getElementById(`command-option-${selectedIndex}`)
      ?.scrollIntoView({ block: 'nearest' })
  }, [open, selectedIndex])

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
    } else if (event.key === 'Tab') {
      const focusables = panelRef.current?.querySelectorAll<HTMLElement>(
        'button, input, [href], [tabindex]:not([tabindex="-1"])',
      )
      if (!focusables?.length) return
      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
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
        ref={panelRef}
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
        className="anim-rise w-full max-w-md overflow-hidden rounded-lg border border-stone-300/90 bg-stone-50/95 shadow-2xl shadow-stone-950/20 backdrop-blur-xl dark:border-stone-700 dark:bg-stone-900/95"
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
            role="combobox"
            aria-expanded
            aria-controls="command-list"
            aria-autocomplete="list"
            aria-activedescendant={
              filtered[selectedIndex]
                ? `command-option-${selectedIndex}`
                : undefined
            }
            autoComplete="off"
            spellCheck={false}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to a section or action…"
            className="w-full bg-transparent font-sans text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none dark:text-stone-100"
          />
          <kbd className="rounded border border-stone-300 px-1.5 py-0.5 font-mono text-[10px] text-stone-500 dark:border-stone-700 dark:text-stone-400">
            ESC
          </kbd>
        </div>

        <ul
          id="command-list"
          role="listbox"
          aria-label="Commands"
          className="max-h-72 overflow-y-auto p-2"
        >
          {filtered.length === 0 ? (
            <li role="presentation" className="px-3 py-8 text-center font-sans text-sm text-stone-400">
              No matching commands.
            </li>
          ) : (
            filtered.map((action, index) => {
              const active = index === selectedIndex
              const showHeader = index === 0 || filtered[index - 1].hint !== action.hint
              return (
                <li key={action.id} role="presentation">
                  {showHeader && (
                    <p
                      aria-hidden="true"
                      className={`px-3 pb-1 font-sans text-[11px] text-stone-400 ${
                        index === 0 ? 'pt-1' : 'pt-3'
                      }`}
                    >
                      {action.hint}
                    </p>
                  )}
                  <button
                    type="button"
                    id={`command-option-${index}`}
                    role="option"
                    aria-selected={active}
                    onMouseEnter={() => setSelectedIndex(index)}
                    onClick={action.perform}
                    className={`group flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-left font-sans text-sm transition-colors ${
                      active
                        ? 'bg-rust-600/10 text-rust-800 dark:bg-rust-400/15 dark:text-rust-300'
                        : 'text-stone-700 hover:bg-stone-100 dark:text-stone-300 dark:hover:bg-stone-800/60'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md border transition-colors ${
                        active
                          ? 'border-rust-600/25 bg-rust-600/10 dark:border-rust-400/25 dark:bg-rust-400/10'
                          : 'border-stone-200 bg-stone-100/60 dark:border-stone-800 dark:bg-stone-800/60'
                      }`}
                    >
                      <PaletteIcon kind={action.kind} />
                    </span>
                    <span className="flex-1 font-medium">{action.label}</span>
                    <span aria-hidden="true" className="font-mono text-[11px] text-stone-400">
                      {active ? '↵' : ''}
                    </span>
                  </button>
                </li>
              )
            })
          )}
        </ul>

        <div className="flex items-center justify-between border-t border-stone-200 px-4 py-2.5 font-sans text-[11px] text-stone-400 dark:border-stone-800">
          <span className="flex items-center gap-1.5">
            <kbd className="rounded border border-stone-300 px-1 py-0.5 font-mono text-[10px] dark:border-stone-700">↑</kbd>
            <kbd className="rounded border border-stone-300 px-1 py-0.5 font-mono text-[10px] dark:border-stone-700">↓</kbd>
            to navigate
          </span>
          <span className="flex items-center gap-1.5">
            <kbd className="rounded border border-stone-300 px-1 py-0.5 font-mono text-[10px] dark:border-stone-700">↵</kbd>
            to select
          </span>
        </div>
      </div>
    </div>
  )
}
