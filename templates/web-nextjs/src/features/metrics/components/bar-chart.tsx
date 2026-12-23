'use client'

import { useState } from 'react'
import { type Anchor, Tooltip } from '@/shared/ui/tooltip'
import { type Bar, loadHeadline } from '../model'

/** Ordered bars with the value beside each one, so no axis is needed. */
export function BarChart({ subject, bars }: { subject: string; bars: Bar[] }) {
  const [hover, setHover] = useState<{ bar: Bar; anchor: Anchor } | null>(null)
  const ordered = bars.toSorted((one, other) => other.value - one.value)
  const top = Math.max(ordered[0]?.value ?? 0, 1)
  const total = bars.reduce((sum, { value }) => sum + value, 0)

  return (
    <figure className="rounded-card bg-surface p-6 shadow-card sm:p-8">
      <figcaption>
        <h2 className="font-semibold text-xl tracking-tight">{loadHeadline(bars)}</h2>
        <p className="text-muted">{subject}</p>
      </figcaption>
      <ul className="mt-8 space-y-6">
        {ordered.map((bar) => (
          <li
            key={bar.label}
            onPointerEnter={(event) => {
              const box = event.currentTarget.getBoundingClientRect()
              setHover({ bar, anchor: { x: box.left + box.width / 2, y: box.top } })
            }}
            onPointerLeave={() => setHover(null)}
          >
            <span className="flex justify-between">
              {bar.label}
              <span className="font-semibold">{bar.value}h</span>
            </span>
            <span className="mt-2 block h-4 rounded-full bg-page">
              <span
                style={{ width: `${(bar.value / top) * 100}%` }}
                className={`block h-full rounded-full transition-[width] duration-300 ${
                  bar.value === top ? 'bg-action' : 'bg-line'
                }`}
              />
            </span>
          </li>
        ))}
      </ul>
      {hover ? (
        <Tooltip anchor={hover.anchor}>
          <strong className="block font-semibold">{hover.bar.label}</strong>
          <span className="block">
            {total ? Math.round((hover.bar.value / total) * 100) : 0}% das horas da equipe
          </span>
        </Tooltip>
      ) : null}
    </figure>
  )
}
