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
        className="flex w-fit gap-1 rounded-full bg-soft p-1"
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
            className="flex min-h-11 items-center gap-2 rounded-full px-5 text-muted transition-[background-color,color,box-shadow] hover:text-ink aria-selected:bg-raised aria-selected:font-semibold aria-selected:text-ink aria-selected:shadow-card not-aria-selected:active:bg-line"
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
          className="pt-6"
        >
          {content}
        </div>
      ))}
    </>
  )
}

function Badge({ count, meaning }: { count: number; meaning: string }) {
  return (
    <span className="grid h-6 min-w-6 place-items-center rounded-full bg-accent px-2 font-semibold text-on-accent text-xs">
      {count}
      <span className="sr-only"> {meaning}</span>
    </span>
  )
}
