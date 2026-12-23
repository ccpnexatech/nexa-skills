'use client'

import { BarChart } from '@/features/metrics/components/bar-chart'
import { KpiCard } from '@/features/metrics/components/kpi-card'
import { LineChart } from '@/features/metrics/components/line-chart'
import { BOOKINGS } from '@/features/metrics/sample'
import { PlannerBoard } from '@/features/planner/components/planner-board'
import { totalHours } from '@/features/planner/model'
import { PEOPLE, TASKS } from '@/features/planner/sample'
import { usePlanner } from '@/features/planner/use-planner'
import { Tabs } from '@/shared/ui/tabs'
import { UndoToast } from '@/shared/ui/toast'

const PREVIOUS = { hours: 46, confirmed: 6, missed: 5 }

export function Dashboard() {
  const planner = usePlanner(TASKS)
  const { tasks, notice } = planner
  const pending = tasks.filter(({ confirmed }) => !confirmed).length
  const confirmed = tasks.length - pending
  const bookings = BOOKINGS.reduce((sum, { current }) => sum + current, 0)
  const previousBookings = BOOKINGS.reduce((sum, { previous }) => sum + previous, 0)
  const hours = totalHours(tasks)
  const load = PEOPLE.map(({ id, name }) => ({
    label: name.split(' ')[0] ?? name,
    value: totalHours(tasks.filter(({ team }) => team.includes(id))),
  }))

  return (
    <>
      <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
        <h1 className="font-bold text-2xl tracking-tight">Semana da oficina</h1>
        <p className="text-muted text-sm">Dados de exemplo</p>
      </div>

      <section aria-label="Resumo" className="mb-6 grid grid-cols-2 gap-3 xl:grid-cols-4">
        <KpiCard
          label="Reservas"
          value={`${bookings}`}
          current={bookings}
          previous={previousBookings}
        />
        <KpiCard
          label="Horas planejadas"
          value={`${hours}h`}
          current={hours}
          previous={PREVIOUS.hours}
        />
        <KpiCard
          label="Blocos confirmados"
          value={`${confirmed} de ${tasks.length}`}
          current={confirmed}
          previous={PREVIOUS.confirmed}
        />
        <KpiCard label="Faltas" value="4" current={4} previous={PREVIOUS.missed} lowerIsBetter />
      </section>

      <Tabs
        label="Visões da semana"
        tabs={[
          {
            id: 'plan',
            label: 'Planejamento',
            badge: { count: pending, meaning: 'a confirmar' },
            content: <PlannerBoard planner={planner} people={PEOPLE} />,
          },
          {
            id: 'metrics',
            label: 'Indicadores',
            content: (
              <div className="grid items-start gap-4 pt-5 xl:grid-cols-[3fr_2fr]">
                <LineChart title="Reservas por dia" points={BOOKINGS} />
                <BarChart title="Horas por pessoa" unit="h" bars={load} />
              </div>
            ),
          },
        ]}
      />

      {notice ? (
        <UndoToast
          key={notice.id}
          message={notice.message}
          onUndo={planner.undo}
          onClose={planner.closeNotice}
        />
      ) : null}
    </>
  )
}
