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

const PREVIOUS = { hours: 46, missed: 5 }

export function Dashboard() {
  const planner = usePlanner(TASKS)
  const { tasks, notice } = planner
  const pending = tasks.filter(({ confirmed }) => !confirmed).length
  const bookings = BOOKINGS.reduce((sum, { current }) => sum + current, 0)
  const previousBookings = BOOKINGS.reduce((sum, { previous }) => sum + previous, 0)
  const hours = totalHours(tasks)
  const load = PEOPLE.map(({ id, name }) => ({
    label: name.split(' ')[0] ?? name,
    value: totalHours(tasks.filter(({ team }) => team.includes(id))),
  }))

  return (
    <>
      <h1 className="font-semibold text-3xl tracking-tight">Semana da oficina</h1>
      <p className="mt-1 text-muted">Segunda a sexta, com dados de exemplo</p>

      <section aria-label="Resumo" className="my-8 grid gap-4 sm:grid-cols-3 sm:gap-6">
        <KpiCard
          label="Reservas"
          value={`${bookings}`}
          goal="Meta: 120"
          current={bookings}
          previous={previousBookings}
        />
        <KpiCard
          label="Horas planejadas"
          value={`${hours}h`}
          goal="Meta: 50h"
          current={hours}
          previous={PREVIOUS.hours}
        />
        <KpiCard
          label="Faltas"
          value="4"
          goal="Meta: até 3"
          current={4}
          previous={PREVIOUS.missed}
          lowerIsBetter
        />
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
              <div className="grid items-start gap-6 xl:grid-cols-[3fr_2fr]">
                <LineChart
                  subject="Reservas por dia, comparadas com a semana anterior"
                  points={BOOKINGS}
                />
                <BarChart subject="Horas planejadas por pessoa nesta semana" bars={load} />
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
