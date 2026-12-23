import { readText } from '@/shared/text/server'
import { LocalTime } from '@/shared/ui/local-time'
import type { Appointment } from '../model'

export async function AppointmentList({ appointments }: { appointments: Appointment[] }) {
  const { t } = await readText()
  if (appointments.length === 0) {
    return (
      <div className="rounded-control bg-page p-6">
        <p className="font-semibold">{t('booking.empty')}</p>
        <p className="mt-1 text-muted">{t('booking.emptyHint')}</p>
      </div>
    )
  }

  return (
    <ul className="space-y-2">
      {appointments.map(({ id, customerName, startsAt }) => (
        <li key={id} className="flex items-center gap-4 rounded-control bg-page p-3">
          <span className="grid size-14 shrink-0 place-content-center rounded-chip bg-surface text-center">
            <span className="font-display font-semibold text-lg leading-none">
              <LocalTime value={startsAt} part="day" />
            </span>
            <span className="text-muted text-xs">
              <LocalTime value={startsAt} part="month" />
            </span>
          </span>
          <span className="min-w-0">
            <strong className="block break-words font-semibold">{customerName}</strong>
            <span className="block text-muted text-sm first-letter:uppercase">
              <LocalTime value={startsAt} part="time" />
            </span>
          </span>
        </li>
      ))}
    </ul>
  )
}

/** Same shape as the list, so nothing jumps when the data arrives. */
export async function AppointmentListSkeleton() {
  const { t } = await readText()
  return (
    <div role="status" className="space-y-2">
      <span className="sr-only">{t('booking.loading')}</span>
      {['first', 'second', 'third'].map((row) => (
        <span key={row} className="skeleton block h-20 rounded-control" />
      ))}
    </div>
  )
}
