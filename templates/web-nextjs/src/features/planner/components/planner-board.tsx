'use client'

import { useState } from 'react'
import { useText } from '@/shared/text/text-provider'
import { AvatarStack, type Person } from '@/shared/ui/avatar-stack'
import { PageTitle } from '@/shared/ui/page-title'
import { UndoNotice } from '@/shared/ui/toast'
import { type Anchor, Tooltip } from '@/shared/ui/tooltip'
import {
  chainOf,
  DAYS,
  dayName,
  formatRange,
  hoursHeadline,
  type Move,
  type Plan,
  pendingHeadline,
  type Task,
  totalHours,
} from '../model'
import { usePlanner } from '../use-planner'
import { ConfirmToggle } from './confirm-toggle'
import { DayList } from './day-list'
import { Links } from './links'
import { TaskBar } from './task-bar'
import { TeamFilter } from './team-filter'

const ROW = 'h-18'

export function PlannerBoard({ plan }: { plan: Plan }) {
  const planner = usePlanner(plan.tasks)
  const text = useText()
  const { t } = text
  const { people } = plan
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
    <>
      <PageTitle title={pendingHeadline(planner.tasks, text)} hint={t('plan.hint')} />
      <section
        aria-label={t('plan.section')}
        data-tour="week"
        className="rounded-card border border-line bg-surface"
      >
        <div className="flex flex-wrap items-center justify-between gap-4 px-6 pt-6 sm:px-8 sm:pt-8">
          <h2 className="font-semibold text-lg">
            {hoursHeadline(totalHours(planner.tasks), plan.previousHours, text)}
          </h2>
          <TeamFilter people={people} selected={person} onSelect={setPerson} />
        </div>

        <div className="p-6 md:hidden">
          <DayList tasks={tasks} planner={planner} />
        </div>

        <div className="mt-6 hidden overflow-x-auto px-8 pb-8 md:block">
          <div className="grid min-w-[44rem] grid-cols-[19rem_1fr]">
            <div className="sticky left-0 z-20 bg-surface">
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
                    {dayName(day, 'short', text)}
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
          <p className="mt-6 text-muted text-sm">{t('plan.keys')}</p>
        </div>

        {hinted && hint ? (
          <Tooltip anchor={hint.anchor}>
            <TaskSummary task={hinted} followers={chainOf(all, hinted.id).size - 1} />
          </Tooltip>
        ) : null}
      </section>
      <UndoNotice history={planner.history} />
    </>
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
      <ConfirmToggle task={task} onToggle={onToggle} />
      <span className="min-w-0 flex-1 leading-snug">
        <span className="block truncate font-semibold">{task.title}</span>
        <span className="block truncate text-muted text-sm">{task.group}</span>
      </span>
      <span>
        <AvatarStack people={people.filter(({ id }) => task.team.includes(id))} />
      </span>
    </div>
  )
}

function TaskSummary({ task, followers }: { task: Task; followers: number }) {
  const text = useText()
  return (
    <>
      <strong className="block font-semibold">{task.title}</strong>
      <span className="block opacity-80">{task.group}</span>
      <span className="block">{formatRange(task, text)}</span>
      {task.confirmed ? null : (
        <span className="block font-semibold">{text.t('plan.toConfirm')}</span>
      )}
      {followers > 0 ? (
        <span className="block opacity-80">{text.t('plan.followers', { n: followers })}</span>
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
