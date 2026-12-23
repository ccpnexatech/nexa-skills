'use client'

import { useState } from 'react'
import { type Anchor, Tooltip } from '@/shared/ui/tooltip'
import { axisTicks, type Bar } from '../model'
import { ChartFrame } from './chart-frame'

interface Props {
  title: string
  unit: string
  bars: Bar[]
}

export function BarChart({ title, unit, bars }: Props) {
  const [hover, setHover] = useState<{ bar: Bar; anchor: Anchor } | null>(null)
  const ticks = axisTicks(bars.map(({ value }) => value))
  const top = ticks.at(-1) ?? 1
  const total = bars.reduce((sum, { value }) => sum + value, 0)

  return (
    <ChartFrame
      title={title}
      description={`${title}. Os valores estão na tabela abaixo.`}
      ticks={ticks}
      labels={bars.map(({ label }) => label)}
      table={{ head: ['Pessoa', title], rows: bars.map(({ label, value }) => [label, value]) }}
    >
      <div className="absolute inset-0 flex">
        {bars.map((bar) => (
          <div
            key={bar.label}
            className="flex flex-1 items-end justify-center"
            onPointerEnter={(event) => {
              const box = event.currentTarget.getBoundingClientRect()
              const height = (bar.value / top) * box.height
              setHover({ bar, anchor: { x: box.left + box.width / 2, y: box.bottom - height } })
            }}
            onPointerLeave={() => setHover(null)}
          >
            <span
              style={{ height: `${(bar.value / top) * 100}%` }}
              className={`w-1/2 max-w-12 rounded-t-sm bg-accent transition-[height,opacity] duration-200 ${
                hover && hover.bar.label !== bar.label ? 'opacity-45' : ''
              }`}
            />
          </div>
        ))}
      </div>
      {hover ? (
        <Tooltip anchor={hover.anchor}>
          <strong className="block font-semibold text-ink">{hover.bar.label}</strong>
          <span className="block text-ink">
            {hover.bar.value}
            {unit}
          </span>
          <span className="block text-muted">
            {total ? Math.round((hover.bar.value / total) * 100) : 0}% do total
          </span>
        </Tooltip>
      ) : null}
    </ChartFrame>
  )
}
