'use client'

import { type PointerEvent, useState } from 'react'
import { type Anchor, Tooltip } from '@/shared/ui/tooltip'
import {
  axisTicks,
  formatDelta,
  type Point,
  peakHeadline,
  percentDelta,
  smoothPath,
} from '../model'

export function LineChart({ subject, points }: { subject: string; points: Point[] }) {
  const [hover, setHover] = useState<{ index: number; anchor: Anchor } | null>(null)
  const ticks = axisTicks(
    points.flatMap(({ current, previous }) => [current, previous]),
    2,
  )
  const top = ticks.at(-1) ?? 1
  const x = (index: number) => ((index + 0.5) / points.length) * 100
  const y = (value: number) => 100 - (value / top) * 100
  const path = (key: 'current' | 'previous') =>
    smoothPath(points.map((point, index) => [x(index), y(point[key])]))
  const active = hover ? points[hover.index] : undefined

  function handleMove(event: PointerEvent<HTMLDivElement>) {
    const box = event.currentTarget.getBoundingClientRect()
    const column = Math.floor(((event.clientX - box.left) / box.width) * points.length)
    const index = Math.min(points.length - 1, Math.max(0, column))
    const highest = Math.max(points[index]?.current ?? 0, points[index]?.previous ?? 0)
    setHover({
      index,
      anchor: {
        x: box.left + (x(index) / 100) * box.width,
        y: box.top + (y(highest) / 100) * box.height,
      },
    })
  }

  return (
    <figure className="rounded-card bg-surface p-6 shadow-card sm:p-8">
      <figcaption>
        <h2 className="font-semibold text-lg">{peakHeadline(points)}</h2>
        <p className="mt-1 text-muted">{subject}</p>
        <Legend />
      </figcaption>

      <div
        role="img"
        aria-label={`${subject}. Os valores estão na tabela abaixo.`}
        className="mt-8 grid grid-cols-[2rem_1fr] text-muted text-sm"
      >
        <div className="relative h-64">
          {ticks.map((tick) => (
            <span
              key={tick}
              style={{ bottom: `${(tick / top) * 100}%` }}
              className="absolute left-0 translate-y-1/2"
            >
              {tick}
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
              className="absolute inset-x-0 h-px bg-soft"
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
            <path
              d={path('previous')}
              className="stroke-muted/60"
              {...STROKE}
              strokeDasharray="2 8"
            />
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
              {label}
            </span>
          ))}
        </div>
      </div>

      {hover && active ? (
        <Tooltip anchor={hover.anchor}>
          <strong className="block font-semibold">{active.label}</strong>
          <span className="block">{active.current} nesta semana</span>
          <span className="block text-muted">
            {active.previous} na anterior (
            {formatDelta(percentDelta(active.current, active.previous))})
          </span>
        </Tooltip>
      ) : null}
      <ValuesTable points={points} />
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
      className={`absolute size-3 -translate-1/2 rounded-full bg-action ring-4 ring-surface transition-transform ${
        active ? 'scale-150' : ''
      }`}
    />
  )
}

function Legend() {
  return (
    <p className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-sm">
      <span className="flex items-center gap-2">
        <span className="h-1 w-6 rounded-full bg-action" />
        Esta semana
      </span>
      <span className="flex items-center gap-2 text-muted">
        <span className="w-6 border-current border-t-3 border-dotted" />
        Semana anterior
      </span>
    </p>
  )
}

function ValuesTable({ points }: { points: Point[] }) {
  return (
    <details className="mt-4">
      <summary className="min-h-11 w-fit cursor-pointer content-center rounded-control text-muted hover:text-ink">
        Ver os números
      </summary>
      <table className="mt-4 w-full text-left">
        <thead className="text-muted text-sm">
          <tr>
            {['Dia', 'Esta semana', 'Semana anterior'].map((title) => (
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
              <td className="tabular-nums">{current}</td>
              <td className="tabular-nums">{previous}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </details>
  )
}
