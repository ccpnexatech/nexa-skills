export const DAYS = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex'] as const
export const FIRST_HOUR = 8
export const HOURS_PER_DAY = 10
export const WEEK_HOURS = DAYS.length * HOURS_PER_DAY

export interface Task {
  id: string
  title: string
  client: string
  /** Working hour of the week: 0 is Monday 8:00, 10 is Tuesday 8:00. */
  start: number
  hours: number
  /** The task that must end before this one starts. */
  after: string | null
  team: string[]
  confirmed: boolean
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

function moment(hour: number, day: number): string {
  return `${DAYS[day]} ${hour - day * HOURS_PER_DAY + FIRST_HOUR}h`
}

/** An end at 18:00 belongs to the day that ends, not to the next morning. */
export function formatRange({ start, hours }: Pick<Task, 'start' | 'hours'>): string {
  const end = start + hours
  return `${moment(start, Math.floor(start / HOURS_PER_DAY))} – ${moment(end, Math.floor((end - 1) / HOURS_PER_DAY))}`
}

export function describeMove({ hours, moved }: Move): string {
  const amount = `${Math.abs(hours)}h ${hours > 0 ? 'para frente' : 'para trás'}`
  if (moved === 1) return `Bloco movido ${amount}.`
  return `Bloco e ${moved - 1} ${moved === 2 ? 'dependente movidos' : 'dependentes movidos'} ${amount}.`
}

export function pendingHeadline(tasks: Task[]): string {
  const pending = tasks.filter(({ confirmed }) => !confirmed)
  const [first] = pending
  if (!first) return 'Tudo confirmado para esta semana'
  if (pending.length === 1) return `Falta confirmar ${first.title}, de ${first.client}`
  return `Faltam ${pending.length} confirmações nesta semana`
}

export const totalHours = (tasks: Task[]) => tasks.reduce((sum, { hours }) => sum + hours, 0)
