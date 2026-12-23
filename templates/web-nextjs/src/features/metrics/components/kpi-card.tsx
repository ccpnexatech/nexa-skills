import { readText } from '@/shared/text/server'
import { Icon } from '@/shared/ui/icon'
import { formatDelta, goalState, type Kpi, percentDelta } from '../model'

/** Number, comparison and goal. The state has an icon and words, never color alone. */
export async function KpiCard({ kpi }: { kpi: Kpi }) {
  const text = await readText()
  const { met, text: state } = goalState(kpi, text)
  const delta = formatDelta(percentDelta(kpi.current, kpi.previous), text)

  return (
    <article className="rounded-card border border-line bg-surface p-5 sm:p-6">
      <h2 className="font-medium font-sans text-base text-muted tracking-normal">{kpi.label}</h2>
      <p className="mt-2 font-display font-semibold text-2xl tabular-nums tracking-tight">
        {text.short(kpi.current, kpi.unit)}
      </p>
      <p className="mt-2 text-muted text-sm">{text.t('metrics.change', { delta })}</p>
      <p
        className={`mt-4 flex items-start gap-2 font-semibold text-sm ${met ? 'text-action' : 'text-danger'}`}
      >
        <Icon name={met ? 'check' : 'alert'} />
        {state}
      </p>
    </article>
  )
}
