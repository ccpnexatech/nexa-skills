import { formatDelta, percentDelta } from '../model'

interface Props {
  label: string
  value: string
  goal: string
  current: number
  previous: number
  /** For measures where a drop is good, such as missed appointments. */
  lowerIsBetter?: boolean
}

/** Number, comparison and goal. Good or bad is written, so it never depends on color. */
export function KpiCard({ label, value, goal, current, previous, lowerIsBetter = false }: Props) {
  const delta = percentDelta(current, previous)
  const better = delta ? delta > 0 !== lowerIsBetter : null

  return (
    <article className="grid grid-cols-[1fr_auto] items-center gap-x-4 rounded-card bg-surface p-5 shadow-card sm:block sm:p-6">
      <h2 className="font-medium font-sans text-base text-muted tracking-normal">{label}</h2>
      <p className="col-start-2 row-span-2 font-display font-semibold text-2xl tabular-nums leading-tight tracking-tight sm:mt-1 sm:text-3xl">
        {value}
      </p>
      <p className="col-start-1 row-start-2 text-sm sm:mt-4 leading-relaxed">
        <span className="font-semibold">{formatDelta(delta)}</span> vs. semana anterior
        {better === null ? '' : better ? ', melhorou' : ', piorou'}
        <span className="block text-muted">{goal}</span>
      </p>
    </article>
  )
}
