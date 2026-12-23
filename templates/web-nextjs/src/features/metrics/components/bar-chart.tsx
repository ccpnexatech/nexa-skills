'use client'

import { useState } from 'react'
import { useText } from '@/shared/text/text-provider'
import { CARD } from '@/shared/ui/card'
import { type Anchor, Tooltip } from '@/shared/ui/tooltip'
import { type Bar, type Ranking, rankingHeadline } from '../model'

/** Ordered bars with the value beside each one, so no axis is needed. */
export function BarChart({ ranking }: { ranking: Ranking }) {
  const { subject, unit, bars } = ranking
  const text = useText()
  const [hover, setHover] = useState<{ bar: Bar; anchor: Anchor } | null>(null)
  const ordered = bars.toSorted((one, other) => other.value - one.value)
  const top = Math.max(ordered[0]?.value ?? 0, 1)
  const total = bars.reduce((sum, { value }) => sum + value, 0)

  return (
    <figure className={`flex flex-col ${CARD}`}>
      <figcaption>
        <h2 className="font-semibold text-lg">{rankingHeadline(ranking, text)}</h2>
        <p className="mt-1 text-muted">{subject}</p>
      </figcaption>
      <ul className="mt-8 flex flex-1 flex-col justify-evenly gap-6">
        {ordered.map((bar) => (
          <li
            key={bar.label}
            onPointerEnter={(event) => {
              const box = event.currentTarget.getBoundingClientRect()
              setHover({ bar, anchor: { x: box.left + box.width / 2, y: box.top, centered: true } })
            }}
            onPointerLeave={() => setHover(null)}
          >
            <span className="flex justify-between">
              {bar.label}
              <span className="font-semibold tabular-nums">{text.short(bar.value, unit)}</span>
            </span>
            <span className="mt-2 block h-5 rounded-chip bg-page">
              <span
                style={{ width: `${(bar.value / top) * 100}%` }}
                className={`block h-full rounded-chip ${
                  bar.value === top ? 'bg-action' : 'bg-quiet'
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
            {text.t('metrics.share', {
              share: total ? Math.round((hover.bar.value / total) * 100) : 0,
            })}
          </span>
        </Tooltip>
      ) : null}
    </figure>
  )
}
