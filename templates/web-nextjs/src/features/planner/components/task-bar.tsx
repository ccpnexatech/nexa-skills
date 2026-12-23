'use client'

import { type KeyboardEvent, type PointerEvent, useRef } from 'react'
import type { Anchor } from '@/shared/ui/tooltip'
import { formatRange, HOURS_PER_DAY, type Move, moveChain, type Task, WEEK_HOURS } from '../model'

interface Props {
  task: Task
  /** The week before the drag, so the preview never accumulates rounding. */
  tasks: Task[]
  dragging: boolean
  dimmed: boolean
  onDrag: (move: Move) => void
  onDrop: () => void
  onCancel: () => void
  onNudge: (hours: number) => void
  onHint: (anchor: Anchor | null) => void
}

const percent = (hours: number) => `${(hours / WEEK_HOURS) * 100}%`

export function TaskBar({ task, tasks, dragging, dimmed, ...on }: Props) {
  const grab = useRef<{ x: number; hourWidth: number } | null>(null)

  function handlePointerDown(event: PointerEvent<HTMLButtonElement>) {
    if (event.button !== 0) return
    const track = event.currentTarget.closest('[data-track]')
    if (!track) return
    event.currentTarget.setPointerCapture(event.pointerId)
    grab.current = { x: event.clientX, hourWidth: track.clientWidth / WEEK_HOURS }
  }

  function handlePointerMove(event: PointerEvent<HTMLButtonElement>) {
    if (!grab.current) return
    const hours = Math.round((event.clientX - grab.current.x) / grab.current.hourWidth)
    on.onDrag(moveChain(tasks, task.id, hours))
  }

  function release(finish: () => void) {
    if (!grab.current) return
    grab.current = null
    finish()
  }

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.key === 'Escape') {
      on.onHint(null)
      return release(on.onCancel)
    }
    const direction = { ArrowRight: 1, ArrowLeft: -1 }[event.key]
    if (!direction || grab.current) return
    event.preventDefault()
    on.onNudge(direction * (event.shiftKey ? HOURS_PER_DAY : 1))
  }

  function showHint(element: HTMLElement) {
    const { left, top } = element.getBoundingClientRect()
    on.onHint({ x: Math.max(left, 8), y: top })
  }

  const look = task.confirmed
    ? 'border-accent bg-accent text-night'
    : 'border-accent border-dashed bg-surface text-accent'

  return (
    <button
      type="button"
      aria-label={`${task.title}, ${task.client}, ${formatRange(task)}`}
      aria-roledescription="bloco móvel"
      style={{ left: percent(task.start), width: percent(task.hours) }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={() => release(on.onDrop)}
      onPointerCancel={() => release(on.onCancel)}
      onPointerEnter={(event) => showHint(event.currentTarget)}
      onPointerLeave={() => on.onHint(null)}
      onFocus={(event) => showHint(event.currentTarget)}
      onBlur={() => on.onHint(null)}
      onKeyDown={handleKeyDown}
      className={`absolute inset-y-2.5 touch-none select-none truncate rounded-sm border-2 px-2 text-left font-semibold text-xs transition-[left,opacity] duration-150 ${look} ${
        dragging ? 'z-10 cursor-grabbing shadow-xl' : 'cursor-grab'
      } ${dimmed ? 'opacity-35' : ''}`}
    >
      {task.hours}h
    </button>
  )
}
