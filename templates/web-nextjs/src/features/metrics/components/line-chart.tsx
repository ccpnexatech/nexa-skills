'use client'

import { type PointerEvent, useState } from 'react'
import { type Anchor, Tooltip } from '@/shared/ui/tooltip'
import { axisTicks, formatDelta, type Point, percentDelta } from '../model'
import { ChartFrame } from './chart-frame'

export function LineChart({ title, points }: { title: string; points: Point[] }) {
  const [hover, setHover] = useState<{ index: number; anchor: Anchor } | null>(null)
  const ticks = axisTicks(points.flatMap(({ current, previous }) => [current, previous]))
  const top = ticks.at(-1) ?? 1
  const x = (index: number) => ((index + 0.5) / points.length) * 100
  const y = (value: number) => 100 - (value / top) * 100
  const path = (key: 'current' | 'previous') =>
    points.map((point, index) => `${index ? 'L' : 'M'}${x(index)} ${y(point[key])}`).join('')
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
    <ChartFrame
      title={title}
      description={`${title}. Os valores estão na tabela abaixo.`}
      ticks={ticks}
      labels={points.map(({ label }) => label)}
      legend={<Legend />}
      table={{
        head: ['Dia', 'Esta semana', 'Semana anterior'],
        rows: points.map(({ label, current, previous }) => [label, current, previous]),
      }}
    >
      <div
        className="absolute inset-0 touch-pan-y"
        onPointerMove={handleMove}
        onPointerDown={handleMove}
        onPointerLeave={() => setHover(null)}
      >
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="size-full overflow-visible fill-none"
        >
          <path d={path('previous')} className="stroke-muted" {...DASHED} />
          <path d={path('current')} className="stroke-accent" {...SOLID} />
        </svg>
        {hover && active ? (
          <>
            <span
              style={{ left: `${x(hover.index)}%` }}
              className="absolute inset-y-0 border-muted border-l"
            />
            <Dot left={x(hover.index)} top={y(active.previous)} className="bg-muted" />
            <Dot left={x(hover.index)} top={y(active.current)} className="bg-accent" />
            <Tooltip anchor={hover.anchor}>
              <strong className="block font-semibold text-ink">{active.label}</strong>
              <span className="block text-ink">{active.current} esta semana</span>
              <span className="block text-muted">{active.previous} na anterior</span>
              <span className="block text-ink">
                {formatDelta(percentDelta(active.current, active.previous))}
              </span>
            </Tooltip>
          </>
        ) : null}
      </div>
    </ChartFrame>
  )
}

const SOLID = {
  strokeWidth: 2,
  vectorEffect: 'non-scaling-stroke',
  strokeLinejoin: 'round',
} as const
const DASHED = { ...SOLID, strokeDasharray: '5 5' } as const

function Dot({ left, top, className }: { left: number; top: number; className: string }) {
  return (
    <span
      style={{ left: `${left}%`, top: `${top}%` }}
      className={`absolute size-2.5 -translate-1/2 rounded-full ring-2 ring-surface ${className}`}
    />
  )
}

function Legend() {
  return (
    <span className="flex gap-4 text-muted text-xs">
      <span className="flex items-center gap-2">
        <span className="w-5 border-accent border-t-2" />
        Esta semana
      </span>
      <span className="flex items-center gap-2">
        <span className="w-5 border-muted border-t-2 border-dashed" />
        Semana anterior
      </span>
    </span>
  )
}
