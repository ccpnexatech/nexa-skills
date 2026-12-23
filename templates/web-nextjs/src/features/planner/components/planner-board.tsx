'use client'

import { useState } from 'react'
import { AvatarStack, type Person } from '@/shared/ui/avatar-stack'
import { keepSelection } from '@/shared/ui/keep-selection'
import { type Anchor, Tooltip } from '@/shared/ui/tooltip'
import {
  chainOf,
  DAYS,
  formatRange,
  HOURS_PER_DAY,
  type Move,
  type Task,
  WEEK_HOURS,
} from '../model'
import type { Planner } from '../use-planner'
import { Links } from './links'
import { TaskBar } from './task-bar'
import { TeamFilter } from './team-filter'

const ROW = 'h-14'

export function PlannerBoard({ planner, people }: { planner: Planner; people: Person[] }) {
  const [drag, setDrag] = useState<{ id: string; move: Move } | null>(null)
  const [hint, setHint] = useState<{ id: string; anchor: Anchor } | null>(null)
  const [person, setPerson] = useState<string | null>(null)

  const all = drag?.move.tasks ?? planner.tasks
  const tasks = person ? all.filter(({ team }) => team.includes(person)) : all
  const linked = drag ? chainOf(all, drag.id) : null
  const hinted = drag ? undefined : tasks.find(({ id }) => id === hint?.id)

  function drop() {
    if (drag) planner.commitMove(drag.move)
    setDrag(null)
  }

  return (
    <section aria-label="Planejamento da semana" className="pt-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <p className="max-w-prose text-muted text-sm">
          Arraste um bloco e os dependentes vão junto. No teclado, use as setas para mover 1 hora e
          Shift + setas para mover 1 dia.
        </p>
        <TeamFilter people={people} selected={person} onSelect={setPerson} />
      </div>

      <div className="overflow-x-auto rounded-md border border-line bg-surface">
        <div className="grid min-w-[60rem] grid-cols-[15rem_1fr]">
          <div className="border-line border-r">
            <div className="h-10 border-line border-b" />
            {tasks.map((task) => (
              <TaskLabel
                key={task.id}
                task={task}
                people={people}
                onToggle={planner.toggleConfirmed}
              />
            ))}
          </div>

          <div>
            <div className="grid h-10 grid-cols-5 border-line border-b text-muted text-sm">
              {DAYS.map((day) => (
                <span key={day} className="self-center border-line px-3 not-first:border-l">
                  {day}
                </span>
              ))}
            </div>
            <div data-track className="relative">
              <DayLines />
              <Links tasks={tasks} />
              {tasks.map((task) => (
                <div key={task.id} className={`relative ${ROW}`}>
                  <TaskBar
                    task={task}
                    dragging={linked?.has(task.id) ?? false}
                    dimmed={linked ? !linked.has(task.id) : false}
                    tasks={planner.tasks}
                    onDrag={(move) => setDrag({ id: task.id, move })}
                    onDrop={drop}
                    onCancel={() => setDrag(null)}
                    onNudge={(hours) => planner.moveBy(task.id, hours)}
                    onHint={(anchor) => setHint(anchor && { id: task.id, anchor })}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {hinted && hint ? (
        <Tooltip anchor={hint.anchor}>
          <TaskSummary task={hinted} followers={chainOf(all, hinted.id).size - 1} />
        </Tooltip>
      ) : null}
    </section>
  )
}

interface LabelProps {
  task: Task
  people: Person[]
  onToggle: (id: string) => void
}

function TaskLabel({ task, people, onToggle }: LabelProps) {
  return (
    <div className={`flex items-center gap-3 border-line px-3 not-last:border-b ${ROW}`}>
      <button
        type="button"
        aria-pressed={task.confirmed}
        aria-label={`${task.title} confirmada`}
        onMouseDown={keepSelection}
        onClick={() => onToggle(task.id)}
        className="grid size-5 shrink-0 place-items-center rounded-sm border border-muted text-night aria-pressed:border-accent aria-pressed:bg-accent"
      >
        <svg viewBox="0 0 12 12" className="size-3 fill-none stroke-current" aria-hidden="true">
          {task.confirmed ? <path d="m2 6.5 2.5 2.5L10 3" strokeWidth="2" /> : null}
        </svg>
      </button>
      <span className="min-w-0 flex-1 leading-tight">
        <span className="block truncate font-medium text-sm">{task.title}</span>
        <span className="block truncate text-muted text-xs">{task.client}</span>
      </span>
      <AvatarStack people={people.filter(({ id }) => task.team.includes(id))} />
    </div>
  )
}

function TaskSummary({ task, followers }: { task: Task; followers: number }) {
  return (
    <>
      <strong className="block font-semibold">{task.title}</strong>
      <span className="block text-muted">{task.client}</span>
      <span className="block">{formatRange(task)}</span>
      {task.confirmed ? null : <span className="block text-accent">A confirmar</span>}
      {followers > 0 ? (
        <span className="block text-muted">
          {followers === 1 ? '1 bloco depende deste' : `${followers} blocos dependem deste`}
        </span>
      ) : null}
    </>
  )
}

function DayLines() {
  return (
    <div aria-hidden="true" className="absolute inset-0">
      {DAYS.slice(1).map((day, index) => (
        <span
          key={day}
          style={{ left: `${(((index + 1) * HOURS_PER_DAY) / WEEK_HOURS) * 100}%` }}
          className="absolute inset-y-0 border-line border-l"
        />
      ))}
    </div>
  )
}
