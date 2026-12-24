import { AttentionCard } from '@/features/attention/components/attention-card'
import { BarChart } from '@/features/metrics/components/bar-chart'
import { KpiCard } from '@/features/metrics/components/kpi-card'
import { LineChart } from '@/features/metrics/components/line-chart'
import { readText } from '@/shared/text/server'
import { readSystem } from '@/system'

export default async function DashboardPage() {
  const { attention, kpis, trend, ranking } = (await readSystem()).dashboard
  const { t } = await readText()

  return (
    <div className="grid gap-4">
      <AttentionCard attention={attention} />
      <section
        data-tour="kpis"
        aria-label={t('metrics.section')}
        className="grid gap-4 md:grid-cols-3"
      >
        {kpis.map((kpi) => (
          <KpiCard key={kpi.label} kpi={kpi} />
        ))}
      </section>
      <div className="grid gap-4 xl:grid-cols-[3fr_2fr]">
        <LineChart trend={trend} />
        <BarChart ranking={ranking} />
      </div>
    </div>
  )
}
