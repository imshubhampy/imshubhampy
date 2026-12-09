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
      className="border-l-2 border-rust-600/50 pl-5 sm:pl-6 dark:border-rust-400/50"
    >
      <div className="flex items-center justify-between gap-4">
        <span className="font-sans text-[13px] text-stone-500 dark:text-stone-400">
          Questions I like asking
        </span>
        <span className="font-mono text-[11px] tabular-nums text-stone-400 dark:text-stone-500">
          {String(index + 1).padStart(2, '0')} /{' '}
          {String(guidingQuestions.length).padStart(2, '0')}
        </span>
      </div>

      <div className="mt-4 min-h-[4.5rem] sm:min-h-[4rem]">
        <p
          key={index}
          aria-live="polite"
          className="text-balance font-serif text-[22px] italic leading-snug text-stone-900 sm:text-[26px] dark:text-stone-100"
        >
          &ldquo;{guidingQuestions[index]}&rdquo;
        </p>
      </div>

      <div className="mt-5 flex items-center justify-between gap-4 border-t border-stone-200/70 pt-4 dark:border-stone-800/80">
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
              className="group/dot flex h-5 items-center justify-center"
            >
              <span
                className={`block rounded-full transition-all duration-300 ${
                  dot === index
                    ? 'h-1.5 w-4 bg-rust-600 dark:bg-rust-400'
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
            className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-stone-300 text-stone-600 transition-colors hover:border-stone-400 hover:text-stone-900 active:scale-95 dark:border-stone-700 dark:text-stone-300 dark:hover:border-stone-600 dark:hover:text-stone-50"
          >
            <span aria-hidden="true">←</span>
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next question"
            className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-stone-300 text-stone-600 transition-colors hover:border-stone-400 hover:text-stone-900 active:scale-95 dark:border-stone-700 dark:text-stone-300 dark:hover:border-stone-600 dark:hover:text-stone-50"
          >
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </div>
  )
}
