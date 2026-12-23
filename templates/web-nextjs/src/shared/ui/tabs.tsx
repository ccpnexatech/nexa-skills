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
      <div className="-mx-5 overflow-x-auto px-5 py-1 sm:mx-0 sm:px-1">
        <div
          role="tablist"
          aria-label={label}
          onKeyDown={handleKeyDown}
          className="relative grid w-max auto-cols-fr grid-flow-col rounded-group bg-soft p-1"
        >
          <span
            aria-hidden="true"
            style={{
              width: `calc((100% - 0.5rem) / ${tabs.length})`,
              translate: `${active * 100}%`,
            }}
            className="absolute inset-y-1 left-1 rounded-control bg-action transition-[translate] duration-base"
          />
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
              className="relative flex min-h-11 items-center justify-center gap-2 whitespace-nowrap rounded-control px-4 font-semibold text-muted transition-colors hover:text-ink aria-selected:text-on-action"
            >
              {text}
              {badge && badge.count > 0 ? <Badge {...badge} /> : null}
            </button>
          ))}
        </div>
      </div>
      {tabs.map(({ id, content }, index) => (
        <div
          key={id}
          role="tabpanel"
          id={`${prefix}-${id}-panel`}
          aria-labelledby={`${prefix}-${id}`}
          hidden={index !== active}
          className="pt-4"
        >
          {content}
        </div>
      ))}
    </>
  )
}

function Badge({ count, meaning }: { count: number; meaning: string }) {
  return (
    <span className="grid h-6 min-w-6 place-items-center rounded-chip bg-accent px-2 font-semibold text-on-accent text-xs">
      {count}
      <span className="sr-only"> {meaning}</span>
    </span>
  )
}
