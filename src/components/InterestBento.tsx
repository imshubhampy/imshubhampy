import { useState } from 'react'
import { curiosities, type CuriosityKind } from '../data'

function MiniKnightBoard() {
  const [knight, setKnight] = useState<[number, number]>([1, 1])

  const isKnightMove = (r: number, c: number) => {
    const dr = Math.abs(r - knight[0])
    const dc = Math.abs(c - knight[1])
    return (dr === 2 && dc === 1) || (dr === 1 && dc === 2)
  }

  return (
    <div className="mt-6 flex items-center justify-between gap-4 border-t border-stone-200/70 pt-4 dark:border-stone-800/80">
      <div
        role="grid"
        aria-label="Interactive 4 by 4 knight moves board"
        className="grid grid-cols-4 gap-0.5 rounded-md border border-stone-300/80 bg-stone-200/70 p-1 dark:border-stone-700 dark:bg-stone-800/70"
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
              className={`flex h-6 w-6 items-center justify-center rounded-[2px] text-xs transition-colors sm:h-7 sm:w-7 ${
                isCurrent
                  ? 'bg-rust-600 text-stone-50 dark:bg-rust-500 dark:text-stone-950'
                  : reachable
                    ? 'bg-rust-500/15 text-rust-700 hover:bg-rust-500/30 dark:bg-rust-400/15 dark:text-rust-300 dark:hover:bg-rust-400/30'
                    : isDarkSquare
                      ? 'bg-stone-200/70 hover:bg-stone-200 dark:bg-stone-800 dark:hover:bg-stone-700'
                      : 'bg-stone-100 hover:bg-stone-200/60 dark:bg-stone-900 dark:hover:bg-stone-800'
              }`}
            >
              {isCurrent ? '♞' : reachable ? '·' : ''}
            </button>
          )
        })}
      </div>
      <span className="max-w-[6.5rem] font-sans text-[12px] leading-snug text-stone-500 dark:text-stone-500">
        Click a square to move the knight
      </span>
    </div>
  )
}

function ZetaToggle() {
  const [eulerForm, setEulerForm] = useState(false)

  return (
    <div className="mt-6 flex items-center justify-between gap-3 border-t border-stone-200/70 pt-4 dark:border-stone-800/80">
      <button
        type="button"
        onClick={() => setEulerForm((v) => !v)}
        className="border-b border-dashed border-stone-300 pb-0.5 font-mono text-[13px] text-stone-700 transition-colors hover:border-rust-500 hover:text-rust-700 dark:border-stone-700 dark:text-stone-300 dark:hover:border-rust-400 dark:hover:text-rust-300"
      >
        {eulerForm ? 'ζ(s) = ∏ (1 − p⁻ˢ)⁻¹' : 'ζ(s) = ∑ n⁻ˢ'}
      </button>
      <span className="font-sans text-[12px] text-stone-500">
        {eulerForm ? 'Euler product' : 'Dirichlet series'}
      </span>
    </div>
  )
}

function CuriosityIcon({ kind }: { kind: CuriosityKind }) {
  const common = 'h-5 w-5 text-rust-600 dark:text-rust-400'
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
    <div className="grid gap-px overflow-hidden rounded-lg border border-stone-200/90 bg-stone-200/90 sm:grid-cols-6 dark:border-stone-800/90 dark:bg-stone-800/90">
      {curiosities.map(({ kind, title, subtitle, description }, index) => {
        const isFeatured = index < 2
        return (
          <div
            key={title}
            className={`group flex flex-col bg-stone-50 p-6 transition-colors hover:bg-stone-100/60 dark:bg-stone-950 dark:hover:bg-stone-900/40 ${
              isFeatured ? 'sm:col-span-3' : 'sm:col-span-2'
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <CuriosityIcon kind={kind} />
              <span className="font-mono text-[11px] text-rust-600 dark:text-rust-400">
                {subtitle}
              </span>
            </div>

            <h3 className="mt-5 font-sans text-xl font-medium tracking-[-0.01em] text-stone-900 transition-colors group-hover:text-rust-700 dark:text-stone-50 dark:group-hover:text-rust-300">
              {title}
            </h3>
            <p className="mt-2 font-serif text-[15.5px] leading-relaxed text-stone-600 dark:text-stone-400">
              {description}
            </p>

            <div className="mt-auto">
              {kind === 'math' && <ZetaToggle />}
              {kind === 'chess' && <MiniKnightBoard />}
            </div>
          </div>
        )
      })}
    </div>
  )
}
