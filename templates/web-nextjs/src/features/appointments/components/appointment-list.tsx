import { LocalTime } from '@/shared/ui/local-time'
import type { Appointment } from '../model'

export function AppointmentList({ appointments }: { appointments: Appointment[] }) {
  if (appointments.length === 0) {
    return (
      <p className="rounded-control bg-page p-6 text-muted">
        <strong className="block font-semibold text-ink">A lista começa aqui</strong>
        Preencha o nome e o horário no formulário. A reserva aparece neste espaço.
      </p>
    )
  }

  return (
    <ul className="space-y-2">
      {appointments.map(({ id, customerName, startsAt }) => (
        <li key={id} className="flex justify-between gap-4 rounded-control bg-page p-4">
          <span className="min-w-0 break-words">{customerName}</span>
          <span className="shrink-0 text-muted">
            <LocalTime value={startsAt} />
          </span>
        </li>
      ))}
    </ul>
  )
}

/** Same shape as the list, so nothing jumps when the data arrives. */
export function AppointmentListSkeleton() {
  return (
    <div role="status" className="space-y-2">
      <span className="sr-only">Carregando os horários</span>
      {['first', 'second', 'third'].map((row) => (
        <span key={row} className="skeleton block h-14 rounded-control" />
      ))}
    </div>
  )
}
