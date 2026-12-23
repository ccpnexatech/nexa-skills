import type { Text } from '@/design/text'
import type { Person } from '@/shared/ui/avatar-stack'

/** Monday to Friday. */
export const DAYS = [0, 1, 2, 3, 4] as const
export const FIRST_HOUR = 8
export const HOURS_PER_DAY = 10
export const WEEK_HOURS = DAYS.length * HOURS_PER_DAY

export interface Task {
  id: string
  title: string
  group: string
  /** Working hour of the week: 0 is Monday 8:00, 10 is Tuesday 8:00. */
  start: number
  hours: number
  /** The task that must end before this one starts. */
  after: string | null
  team: string[]
  confirmed: boolean
}

export interface Plan {
  /** Name in the menu. */
  label: string
  previousHours: number
  people: Person[]
  tasks: Task[]
}

export interface Move {
  tasks: Task[]
  /** Hours actually moved, after respecting the limits. */
  hours: number
  moved: number
}

/** The task and everything that depends on it, directly or not. */
export function chainOf(tasks: Task[], id: string): Set<string> {
  const chain = new Set([id])
  let grew = true
  while (grew) {
    const followers = tasks.filter(
      ({ id: own, after }) => after && chain.has(after) && !chain.has(own),
    )
    for (const { id: follower } of followers) chain.add(follower)
    grew = followers.length > 0
  }
  return chain
}

/** Moves a task with its followers. Never before the previous task ends, never out of the week. */
export function moveChain(tasks: Task[], id: string, hours: number): Move {
  const task = tasks.find((candidate) => candidate.id === id)
  if (!task) return { tasks, hours: 0, moved: 0 }

  const chain = chainOf(tasks, id)
  const previous = tasks.find((candidate) => candidate.id === task.after)
  const earliest = previous ? previous.start + previous.hours : 0
  const lastEnd = Math.max(...tasks.filter((t) => chain.has(t.id)).map((t) => t.start + t.hours))
  const allowed = Math.min(Math.max(hours, earliest - task.start), WEEK_HOURS - lastEnd)
  if (allowed === 0) return { tasks, hours: 0, moved: 0 }

  return {
    tasks: tasks.map((t) => (chain.has(t.id) ? { ...t, start: t.start + allowed } : t)),
    hours: allowed,
    moved: chain.size,
  }
}

export const dayOf = (hour: number) => Math.floor(hour / HOURS_PER_DAY)

const MONDAY = Date.UTC(2024, 0, 1)
const ONE_DAY = 86_400_000

/** "seg" or "segunda-feira", in the language of the person. */
export function dayName(day: number, weekday: 'short' | 'long', { date }: Text): string {
  const name = date(new Date(MONDAY + day * ONE_DAY), { weekday, timeZone: 'UTC' })
  return name.charAt(0).toUpperCase() + name.slice(1).replace('.', '')
}

const clock = (hour: number, day: number) => hour - day * HOURS_PER_DAY + FIRST_HOUR

/** An end at 18:00 belongs to the day that ends, not to the next morning. */
export function formatRange(task: Pick<Task, 'start' | 'hours'>, text: Text): string {
  const finish = task.start + task.hours
  const [first, last] = [dayOf(task.start), dayOf(finish - 1)]
  const values = {
    day: dayName(first, 'short', text),
    start: clock(task.start, first),
    endDay: dayName(last, 'short', text),
    end: clock(finish, last),
  }
  return text.t(first === last ? 'plan.sameDay' : 'plan.manyDays', values)
}

export function pendingHeadline(tasks: Task[], { t }: Text): string {
  const n = tasks.filter(({ confirmed }) => !confirmed).length
  return n === 0 ? t('plan.done') : t('plan.pending', { n })
}

/** The planned hours and how they changed. */
export function hoursHeadline(hours: number, previous: number, { t }: Text): string {
  const change = Math.abs(hours - previous)
  if (change === 0) return t('plan.hoursSame', { hours })
  return t(hours > previous ? 'plan.hoursMore' : 'plan.hoursLess', { hours, change })
}

export const totalHours = (tasks: Task[]) => tasks.reduce((sum, { hours }) => sum + hours, 0)
