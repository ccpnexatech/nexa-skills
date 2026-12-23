import { useText } from '@/shared/text/text-provider'
import { Icon } from '@/shared/ui/icon'
import { DAYS, dayName, dayOf, formatRange, type Task } from '../model'
import type { Planner } from '../use-planner'
import { ConfirmToggle } from './confirm-toggle'

const nudge =
  'grid size-11 place-items-center rounded-control bg-soft transition-[background-color,scale] hover:bg-line active:scale-95'

/** The same week for narrow screens: one list per day, with buttons instead of dragging. */
export function DayList({ tasks, planner }: { tasks: Task[]; planner: Planner }) {
  const text = useText()
  const { t } = text
  const days = DAYS.map((day) => ({
    name: dayName(day, 'long', text),
    tasks: tasks
      .filter(({ start }) => dayOf(start) === day)
      .toSorted((one, other) => one.start - other.start),
  })).filter((day) => day.tasks.length > 0)

  return (
    <div className="space-y-6">
      {days.map((day) => (
        <section key={day.name} aria-label={day.name}>
          <h3 className="mb-2 font-semibold text-muted text-sm">{day.name}</h3>
          <ul className="space-y-2">
            {day.tasks.map((task) => (
              <li
                key={task.id}
                className={`flex items-center gap-2 rounded-control py-3 pr-2 pl-4 ${
                  task.confirmed ? 'bg-page' : 'bg-accent-soft'
                }`}
              >
                <ConfirmToggle task={task} onToggle={planner.toggleConfirmed} />
                <span className="min-w-0 flex-1 text-sm">
                  <strong className="block font-semibold text-base">{task.title}</strong>
                  <span className="block text-muted">{task.group}</span>
                  <span className="block whitespace-nowrap tabular-nums">
                    {formatRange(task, text)}
                  </span>
                </span>
                <span className="flex gap-1">
                  <button
                    type="button"
                    aria-label={t('plan.earlier', { title: task.title })}
                    onClick={() => planner.moveBy(task.id, -1)}
                    className={nudge}
                  >
                    <Icon name="earlier" />
                  </button>
                  <button
                    type="button"
                    aria-label={t('plan.later', { title: task.title })}
                    onClick={() => planner.moveBy(task.id, 1)}
                    className={nudge}
                  >
                    <Icon name="later" />
                  </button>
                </span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
