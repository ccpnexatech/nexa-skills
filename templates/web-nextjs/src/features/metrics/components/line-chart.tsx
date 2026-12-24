'use client'

import { type PointerEvent, useState } from 'react'
import { useText } from '@/shared/text/text-provider'
import { CARD } from '@/shared/ui/card'
import { type Anchor, Tooltip } from '@/shared/ui/tooltip'
import {
  axisTicks,
  formatDelta,
  peakHeadline,
  percentDelta,
  smoothPath,
  type Trend,
} from '../model'

export function LineChart({ trend }: { trend: Trend }) {
  const { subject, unit, periods, points } = trend
  const text = useText()
  const { t, short } = text
  const [hover, setHover] = useState<{ index: number; anchor: Anchor } | null>(null)
  const ticks = axisTicks(
    points.flatMap(({ current, previous }) => [current, previous]),
    2,
  )
  const top = ticks.at(-1) ?? 1
  const peak = Math.max(...points.flatMap(({ current, previous }) => [current, previous]))
  const x = (index: number) => ((index + 0.5) / points.length) * 100
  const y = (value: number) => 100 - (value / top) * 100
  const path = (key: 'current' | 'previous') =>
    smoothPath(points.map((point, index) => [x(index), y(point[key])]))
  const active = hover ? points[hover.index] : undefined

  function handleMove(event: PointerEvent<HTMLDivElement>) {
    const box = event.currentTarget.getBoundingClientRect()
    const column = Math.floor(((event.clientX - box.left) / box.width) * points.length)
    const index = Math.min(points.length - 1, Math.max(0, column))
    setHover({
      index,
      anchor: {
        x: box.left + (x(index) / 100) * box.width,
        // Above the whole line, so it never covers what it explains.
        y: box.top + (y(peak) / 100) * box.height,
        centered: true,
      },
    })
  }

  return (
    <figure data-tour="trend" className={CARD}>
      <figcaption>
        <h2 className="font-semibold text-lg">{peakHeadline(trend, text)}</h2>
        <p className="mt-1 text-muted">{subject}</p>
      </figcaption>

      <div
        role="img"
        aria-label={`${subject}. ${t('metrics.chartHint')}`}
        className="mt-16 grid grid-cols-[auto_1fr] gap-x-4 text-muted text-sm"
      >
        <div className="relative h-64">
          {/* Gives the column the width of its longest label. */}
          <span className="invisible whitespace-nowrap">{short(top, unit)}</span>
          {ticks.map((tick) => (
            <span
              key={tick}
              style={{ bottom: `${(tick / top) * 100}%` }}
              className="absolute right-0 translate-y-1/2 whitespace-nowrap"
            >
              {short(tick, unit)}
            </span>
          ))}
        </div>
        <div
          className="relative h-64 touch-pan-y"
          onPointerMove={handleMove}
          onPointerDown={handleMove}
          onPointerLeave={() => setHover(null)}
        >
          {ticks.map((tick) => (
            <span
              key={tick}
              style={{ bottom: `${(tick / top) * 100}%` }}
              className="absolute inset-x-0 h-px bg-line"
            />
          ))}
          {hover ? (
            <span
              style={{
                left: `${(hover.index / points.length) * 100}%`,
                width: `${100 / points.length}%`,
              }}
              className="absolute inset-y-0 rounded-control bg-page"
            />
          ) : null}
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="absolute inset-0 size-full overflow-visible fill-none"
          >
            <path d={path('previous')} className="stroke-edge" {...STROKE} strokeDasharray="1 7" />
            <path d={path('current')} className="stroke-action" {...STROKE} strokeWidth={3.5} />
          </svg>
          {points.map((point, index) => (
            <Dot
              key={point.label}
              left={x(index)}
              top={y(point.current)}
              active={hover?.index === index}
            />
          ))}
        </div>
        <span />
        <div className="flex pt-4">
          {points.map(({ label }) => (
            <span key={label} className="flex-1 truncate text-center">
              {/* The full names are in the table below. */}
              <span className="sm:hidden">{label.slice(0, 3)}</span>
              <span className="hidden sm:inline">{label}</span>
            </span>
          ))}
        </div>
      </div>

      <Legend periods={periods} />
      {hover && active ? (
        <Tooltip anchor={hover.anchor}>
          <strong className="block font-semibold">
            {active.label}: {short(active.current, unit)}
          </strong>
          {t('metrics.over', {
            delta: formatDelta(percentDelta(active.current, active.previous), text),
            value: short(active.previous, unit),
          })}
        </Tooltip>
      ) : null}
      <ValuesTable trend={trend} />
    </figure>
  )
}

const STROKE = {
  strokeWidth: 2.5,
  vectorEffect: 'non-scaling-stroke',
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const

function Dot({ left, top, active }: { left: number; top: number; active: boolean }) {
  return (
    <span
      style={{ left: `${left}%`, top: `${top}%` }}
      className={`absolute size-3 -translate-1/2 rounded-full bg-action ring-3 ring-surface transition-transform ${
        active ? 'scale-150' : ''
      }`}
    />
  )
}

function Legend({ periods }: Pick<Trend, 'periods'>) {
  return (
    <p className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-sm">
      <span className="flex items-center gap-2">
        <span className="h-1 w-6 rounded-full bg-action" />
        {periods.current}
      </span>
      <span className="flex items-center gap-2 text-muted">
        <span className="w-6 border-edge border-t-3 border-dotted" />
        {periods.previous}
      </span>
    </p>
  )
}

function ValuesTable({ trend: { periods, points, unit } }: { trend: Trend }) {
  const { t, short } = useText()
  return (
    <details className="mt-4">
      <summary className="min-h-11 w-fit cursor-pointer content-center rounded-control text-muted hover:text-ink">
        {t('metrics.table')}
      </summary>
      <table className="mt-4 w-full text-left">
        <thead className="text-muted text-sm">
          <tr>
            {[t('metrics.period'), periods.current, periods.previous].map((title) => (
              <th key={title} scope="col" className="pb-2 font-normal">
                {title}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {points.map(({ label, current, previous }) => (
            <tr key={label}>
              <th scope="row" className="py-2 font-normal">
                {label}
              </th>
              <td className="tabular-nums">{short(current, unit)}</td>
              <td className="tabular-nums">{short(previous, unit)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </details>
  )
}
