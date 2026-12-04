import { useState, type MouseEvent } from 'react'
import { curiosities, type CuriosityKind } from '../data'

function handleSpotlightMove(event: MouseEvent<HTMLDivElement>) {
  const rect = event.currentTarget.getBoundingClientRect()
  const x = event.clientX - rect.left
  const y = event.clientY - rect.top
  event.currentTarget.style.setProperty('--mouse-x', `${x}px`)
  event.currentTarget.style.setProperty('--mouse-y', `${y}px`)
}

function MiniKnightBoard() {
  const [knight, setKnight] = useState<[number, number]>([1, 1])

  const isKnightMove = (r: number, c: number) => {
    const dr = Math.abs(r - knight[0])
    const dc = Math.abs(c - knight[1])
    return (dr === 2 && dc === 1) || (dr === 1 && dc === 2)
  }

  return (
    <div className="mt-5 flex items-center justify-between gap-4 border-t border-stone-200/70 pt-4 dark:border-stone-800/80">
      <div
        role="grid"
        aria-label="Interactive 4 by 4 knight moves board"
        className="grid grid-cols-4 gap-0.5 rounded-lg border border-stone-200 bg-stone-200/60 p-1 shadow-xs dark:border-stone-800 dark:bg-stone-800/60"
      >
        {Array.from({ length: 16 }, (_, idx) => {
          const r = Math.floor(idx / 4)
          const c = idx % 4
          const isDarkSquare = (r + c) % 2 === 1
          const isCurrent = knight[0] === r && knight[1] === c
          const reachable = isKnightMove(r, c)

          return (
            <button
              key={idx}
              type="button"
              onClick={() => setKnight([r, c])}
              aria-label={`Square ${String.fromCharCode(97 + c)}${4 - r}${
                isCurrent ? ', knight here' : reachable ? ', legal knight move' : ''
              }`}
              className={`flex h-6 w-6 items-center justify-center rounded-[4px] text-xs transition-all duration-150 sm:h-7 sm:w-7 ${
                isCurrent
                  ? 'scale-105 bg-ember-600 text-white shadow-sm dark:bg-ember-500 dark:text-stone-950'
                  : reachable
                    ? 'bg-ember-500/20 text-ember-700 hover:bg-ember-500/35 dark:bg-ember-400/20 dark:text-ember-300 dark:hover:bg-ember-400/35'
                    : isDarkSquare
                      ? 'bg-stone-300/60 hover:bg-stone-300 dark:bg-stone-800 dark:hover:bg-stone-700'
                      : 'bg-stone-50 hover:bg-stone-100 dark:bg-stone-900 dark:hover:bg-stone-800'
              }`}
            >
              {isCurrent ? '♞' : reachable ? '·' : ''}
            </button>
          )
        })}
      </div>
      <span className="max-w-[6rem] font-mono text-[11px] leading-relaxed text-stone-400">
        Click a square to move
      </span>
    </div>
  )
}

function ZetaToggle() {
  const [eulerForm, setEulerForm] = useState(false)

  return (
    <div className="mt-5 flex items-center justify-between gap-3 border-t border-stone-200/70 pt-4 dark:border-stone-800/80">
      <button
        type="button"
        onClick={() => setEulerForm((v) => !v)}
        className="group flex items-center gap-2 rounded-lg border border-stone-200 bg-stone-100/70 px-3 py-1.5 font-mono text-xs text-stone-700 transition-colors hover:border-ember-500/50 hover:text-ember-700 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-300 dark:hover:border-ember-400/50 dark:hover:text-ember-300"
      >
        <span>
          {eulerForm ? 'ζ(s) = ∏ (1 − p⁻ˢ)⁻¹' : 'ζ(s) = ∑ n⁻ˢ'}
        </span>
      </button>
      <span className="font-mono text-[11px] text-stone-400">
        {eulerForm ? 'Euler product' : 'Dirichlet series'}
      </span>
    </div>
  )
}

function CuriosityIcon({ kind }: { kind: CuriosityKind }) {
  const common = 'h-4 w-4 text-ember-700 dark:text-ember-400'
  switch (kind) {
    case 'math':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={common}>
          <path d="M5 17c3-9 6-9 9 0s6 0 5-10" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    case 'chess':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={common}>
          <path d="M7 20h10M8 20l1-5-3-2 2-5 4-2 2 2-1 3 3 2-1 7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    case 'tech':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={common}>
          <rect x="7" y="7" width="10" height="10" rx="2" />
          <path d="M10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4" strokeLinecap="round" />
        </svg>
      )
    case 'science':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={common}>
          <circle cx="12" cy="12" r="2" />
          <ellipse cx="12" cy="12" rx="9" ry="4" transform="rotate(35 12 12)" />
          <ellipse cx="12" cy="12" rx="9" ry="4" transform="rotate(-35 12 12)" />
        </svg>
      )
    case 'exploration':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={common}>
          <circle cx="12" cy="12" r="9" />
          <path d="m15.5 8.5-2 5-5 2 2-5 5-2Z" strokeLinejoin="round" />
        </svg>
      )
  }
}

export function InterestBento() {
  return (
    <div className="grid gap-4 sm:grid-cols-6">
      {curiosities.map(({ kind, title, subtitle, description }, index) => {
        const isFeatured = index < 2
        return (
          <div
            key={title}
            onMouseMove={handleSpotlightMove}
            className={`spotlight-card hairline-accent group flex flex-col justify-between rounded-2xl border border-stone-200/90 p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-stone-300 hover:shadow-lg hover:shadow-stone-200/50 dark:border-stone-800/90 dark:hover:border-stone-700 dark:hover:shadow-black/20 ${
              isFeatured
                ? 'bg-gradient-to-br from-white/80 to-ember-50/40 sm:col-span-3 dark:from-stone-900/60 dark:to-ember-950/20'
                : 'bg-white/60 sm:col-span-2 dark:bg-stone-900/40'
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-stone-200/80 bg-stone-50 shadow-xs transition-colors group-hover:border-ember-500/30 dark:border-stone-800 dark:bg-stone-900">
                  <CuriosityIcon kind={kind} />
                </div>
                <span className="font-mono text-[11px] tracking-wide text-stone-400">
                  {subtitle}
                </span>
              </div>
              <h3 className="mt-4 font-serif text-xl text-stone-900 dark:text-stone-50">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
                {description}
              </p>
            </div>

            {kind === 'math' && <ZetaToggle />}
            {kind === 'chess' && <MiniKnightBoard />}
          </div>
        )
      })}
    </div>
  )
}
