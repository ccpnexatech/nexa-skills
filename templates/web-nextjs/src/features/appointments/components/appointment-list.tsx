import { LocalTime } from '@/shared/ui/local-time'
import type { Appointment } from '../model'

export function AppointmentList({ appointments }: { appointments: Appointment[] }) {
  if (appointments.length === 0) {
    return <p className="text-muted">Nenhum horário reservado ainda.</p>
  }

  return (
    <ul className="divide-y divide-line border-y border-line">
      {appointments.map(({ id, customerName, startsAt }) => (
        <li key={id} className="flex justify-between gap-4 py-3">
          <span className="min-w-0 break-words">{customerName}</span>
          <span className="shrink-0 text-muted">
            <LocalTime value={startsAt} />
          </span>
        </li>
      ))}
    </ul>
  )
}
