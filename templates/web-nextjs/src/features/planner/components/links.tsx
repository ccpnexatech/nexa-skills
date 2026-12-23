import { type Task, WEEK_HOURS } from '../model'

const BAR_TOP = 0.2
const BEND = 0.28

/** Lines from the end of a task to the start of the one that depends on it. */
export function Links({ tasks }: { tasks: Task[] }) {
  const row = new Map(tasks.map((task, index) => [task.id, { task, index }]))

  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${WEEK_HOURS} ${tasks.length}`}
      preserveAspectRatio="none"
      className="absolute inset-0 size-full fill-none stroke-action/45"
    >
      {tasks.map((task, index) => {
        const previous = task.after ? row.get(task.after) : undefined
        if (!previous) return null
        const end = previous.task.start + previous.task.hours
        return (
          <path
            key={task.id}
            d={curve(end, previous.index + 0.5, task.start + 0.6, index + BAR_TOP)}
            strokeWidth="2"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
        )
      })}
    </svg>
  )
}

/** Leaves to the right and turns down with a soft corner. */
function curve(fromX: number, fromY: number, toX: number, toY: number): string {
  const turn = Math.max(fromX, toX - 0.9)
  return `M${fromX} ${fromY}H${turn}Q${toX} ${fromY} ${toX} ${fromY + BEND}V${toY}`
}
