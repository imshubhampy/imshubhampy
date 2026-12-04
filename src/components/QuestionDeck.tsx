import { useState, type KeyboardEvent } from 'react'
import { guidingQuestions } from '../data'

export function QuestionDeck() {
  const [index, setIndex] = useState(0)

  const next = () => {
    setIndex((prev) => (prev + 1) % guidingQuestions.length)
  }

  const prev = () => {
    setIndex((prev) => (prev - 1 + guidingQuestions.length) % guidingQuestions.length)
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      next()
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault()
      prev()
    }
  }

  return (
    <div
      onKeyDown={handleKeyDown}
      className="relative overflow-hidden rounded-2xl border border-stone-200/90 bg-white/70 p-6 backdrop-blur-sm sm:p-7 dark:border-stone-800/90 dark:bg-stone-900/50"
    >
      <div className="relative flex items-center justify-between gap-4">
        <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-ember-700 dark:text-ember-400">
          <span className="h-1 w-1 rounded-full bg-ember-600 dark:bg-ember-400" />
          Questions I like asking
        </span>
        <span className="font-mono text-xs tabular-nums text-stone-400">
          {String(index + 1).padStart(2, '0')} /{' '}
          {String(guidingQuestions.length).padStart(2, '0')}
        </span>
      </div>

      <div className="relative mt-4 min-h-[4.5rem] sm:min-h-[4rem]">
        <p
          key={index}
          aria-live="polite"
          className="animate-fade-up font-serif text-xl italic leading-snug text-stone-900 sm:text-2xl dark:text-stone-100"
        >
          &ldquo;{guidingQuestions[index]}&rdquo;
        </p>
      </div>

      <div className="relative mt-5 flex items-center justify-between gap-4 border-t border-stone-200/70 pt-4 dark:border-stone-800/80">
        <div
          className="flex items-center gap-1.5"
          role="group"
          aria-label="Choose a question"
        >
          {guidingQuestions.map((_, dot) => (
            <button
              key={dot}
              type="button"
              onClick={() => setIndex(dot)}
              aria-label={`Show question ${dot + 1}`}
              aria-current={dot === index ? 'true' : undefined}
              className="group/dot flex h-5 items-center justify-center rounded-full"
            >
              <span
                className={`block rounded-full transition-all duration-300 ${
                  dot === index
                    ? 'h-1.5 w-5 bg-ember-600 dark:bg-ember-400'
                    : 'h-1.5 w-1.5 bg-stone-300 group-hover/dot:bg-stone-400 dark:bg-stone-700 dark:group-hover/dot:bg-stone-600'
                }`}
              />
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous question"
            className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-stone-200 bg-stone-50 text-stone-600 transition-all hover:border-ember-600/40 hover:text-ember-700 active:scale-95 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-300 dark:hover:border-ember-400/40 dark:hover:text-ember-300"
          >
            <span aria-hidden="true">←</span>
          </button>
          <button
            type="button"
            onClick={next}
            className="inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-stone-50 px-3 py-1 text-xs font-medium text-stone-700 transition-all hover:border-ember-600/40 hover:text-ember-700 active:scale-95 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200 dark:hover:border-ember-400/40 dark:hover:text-ember-300"
          >
            <span>Next</span>
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </div>
  )
}
