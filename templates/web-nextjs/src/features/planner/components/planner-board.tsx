'use client'

import { useState } from 'react'
import { AvatarStack, type Person } from '@/shared/ui/avatar-stack'
import { keepSelection } from '@/shared/ui/keep-selection'
import { type Anchor, Tooltip } from '@/shared/ui/tooltip'
import { chainOf, DAYS, formatRange, type Move, pendingHeadline, type Task } from '../model'
import type { Planner } from '../use-planner'
import { Links } from './links'
import { TaskBar } from './task-bar'
import { TeamFilter } from './team-filter'

const ROW = 'h-18'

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
    <section aria-label="Planejamento da semana" className="rounded-card bg-surface shadow-card">
      <div className="flex flex-wrap items-center justify-between gap-4 px-6 pt-6 sm:px-8 sm:pt-8">
        <div>
          <h2 className="font-semibold text-lg">{pendingHeadline(planner.tasks)}</h2>
          <p className="mt-1 text-muted">Arraste um bloco e os que dependem dele vão junto.</p>
        </div>
        <TeamFilter people={people} selected={person} onSelect={setPerson} />
      </div>

      <div className="mt-6 overflow-x-auto pb-6 sm:px-8 sm:pb-8">
        <div className="grid min-w-[46rem] grid-cols-[11rem_1fr] sm:grid-cols-[17rem_1fr]">
          <div className="sticky left-0 z-20 bg-surface pl-6 sm:pl-0">
            <div className="h-10" />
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
            <div className="grid h-10 grid-cols-5 text-muted text-sm">
              {DAYS.map((day) => (
                <span key={day} className="self-center text-center">
                  {day}
                </span>
              ))}
            </div>
            <div data-track className="relative">
              <DayColumns />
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
        <p className="mt-6 px-6 text-muted text-sm sm:px-0">
          No teclado: setas movem 1 hora, Shift + setas movem 1 dia e Ctrl + Z desfaz.
        </p>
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
    <div className={`flex items-center gap-3 pr-4 ${ROW}`}>
      <button
        type="button"
        aria-pressed={task.confirmed}
        aria-label={`${task.title} confirmada`}
        onMouseDown={keepSelection}
        onClick={() => onToggle(task.id)}
        className="group -mx-2 grid size-11 shrink-0 place-items-center rounded-full"
      >
        <span className="grid size-6 place-items-center rounded-full border-2 border-muted/70 text-on-action transition-[background-color,border-color,scale] group-hover:border-action group-active:scale-90 group-aria-pressed:border-action group-aria-pressed:bg-action">
          {task.confirmed ? (
            <svg viewBox="0 0 12 12" className="size-3 fill-none stroke-current" aria-hidden="true">
              <path
                d="m2.5 6.5 2.5 2.5 4.5-5"
                pathLength="1"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="draw-check"
              />
            </svg>
          ) : null}
        </span>
      </button>
      <span className="min-w-0 flex-1 leading-snug">
        <span className="block truncate font-semibold">{task.title}</span>
        <span className="block truncate text-muted text-sm">{task.client}</span>
      </span>
      <span className="hidden sm:block">
        <AvatarStack people={people.filter(({ id }) => task.team.includes(id))} />
      </span>
    </div>
  )
}

function TaskSummary({ task, followers }: { task: Task; followers: number }) {
  return (
    <>
      <strong className="block font-semibold">{task.title}</strong>
      <span className="block text-muted">{task.client}</span>
      <span className="block">{formatRange(task)}</span>
      {task.confirmed ? null : <span className="block font-semibold">A confirmar</span>}
      {followers > 0 ? (
        <span className="block text-muted">
          {followers === 1 ? '1 bloco depende deste' : `${followers} blocos dependem deste`}
        </span>
      ) : null}
    </>
  )
}

/** Soft columns instead of grid lines. */
function DayColumns() {
  return (
    <div aria-hidden="true" className="absolute inset-0 grid grid-cols-5 gap-1">
      {DAYS.map((day) => (
        <span key={day} className="rounded-control bg-page" />
      ))}
    </div>
  )
}
