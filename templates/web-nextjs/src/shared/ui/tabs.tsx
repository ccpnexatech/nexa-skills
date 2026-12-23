'use client'

import { type KeyboardEvent, type ReactNode, useId, useState } from 'react'

interface Tab {
  id: string
  label: string
  badge?: { count: number; meaning: string }
  content: ReactNode
}

export function Tabs({ label, tabs }: { label: string; tabs: Tab[] }) {
  const prefix = useId()
  const [active, setActive] = useState(0)

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key]
    if (!step) return
    const next = (active + step + tabs.length) % tabs.length
    setActive(next)
    event.currentTarget.querySelectorAll<HTMLElement>('[role=tab]')[next]?.focus()
  }

  return (
    <>
      <div
        role="tablist"
        aria-label={label}
        onKeyDown={handleKeyDown}
        className="flex gap-6 border-line border-b"
      >
        {tabs.map(({ id, label: text, badge }, index) => (
          <button
            key={id}
            type="button"
            role="tab"
            id={`${prefix}-${id}`}
            aria-selected={index === active}
            aria-controls={`${prefix}-${id}-panel`}
            tabIndex={index === active ? 0 : -1}
            onClick={() => setActive(index)}
            className="relative flex min-h-11 items-center gap-2 font-medium text-muted transition-colors after:absolute after:inset-x-0 after:-bottom-px after:h-0.5 after:origin-left after:scale-x-0 after:bg-accent after:transition-transform after:duration-200 hover:text-ink aria-selected:text-ink aria-selected:after:scale-x-100"
          >
            {text}
            {badge && badge.count > 0 ? <Badge {...badge} /> : null}
          </button>
        ))}
      </div>
      {tabs.map(({ id, content }, index) => (
        <div
          key={id}
          role="tabpanel"
          id={`${prefix}-${id}-panel`}
          aria-labelledby={`${prefix}-${id}`}
          hidden={index !== active}
        >
          {content}
        </div>
      ))}
    </>
  )
}

function Badge({ count, meaning }: { count: number; meaning: string }) {
  return (
    <span className="grid h-5 min-w-5 place-items-center rounded-full bg-accent px-1.5 font-bold text-night text-xs">
      {count}
      <span className="sr-only"> {meaning}</span>
    </span>
  )
}
