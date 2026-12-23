import { formatDelta, percentDelta } from '../model'

interface Props {
  label: string
  value: string
  current: number
  previous: number
  /** For measures where a drop is good, such as missed appointments. */
  lowerIsBetter?: boolean
}

/** Good or bad is written, not colored: the palette has only three colors. */
export function KpiCard({ label, value, current, previous, lowerIsBetter = false }: Props) {
  const delta = percentDelta(current, previous)
  const better = delta ? delta > 0 !== lowerIsBetter : null

  return (
    <article className="rounded-md border border-line bg-surface p-4">
      <h3 className="text-muted text-sm">{label}</h3>
      <p className="mt-1 font-semibold text-2xl tracking-tight sm:text-3xl">{value}</p>
      <p className="mt-2 text-sm">
        <span className="font-semibold">
          <span aria-hidden="true">{delta ? (delta > 0 ? '▲ ' : '▼ ') : ''}</span>
          {formatDelta(delta)}
        </span>
        <span className="text-muted">
          {' '}
          vs. semana anterior{better === null ? '' : better ? ', melhor' : ', pior'}
        </span>
      </p>
    </article>
  )
}
