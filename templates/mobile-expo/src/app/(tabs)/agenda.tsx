import { AgendaContainer } from '@/features/appointments/containers/agenda-container'
import { useSystem } from '@/system'

export default function AgendaRoute() {
  const { bookings } = useSystem()
  return bookings ? <AgendaContainer title={bookings.label} /> : null
}
