import { useState } from 'react'
import { confirmByTouch } from '@/shared/feedback/touch'
import { ApiError } from '@/shared/http/request'
import { useText } from '@/shared/preferences/preferences-provider'
import type { Appointment } from '../model'
import { useAppointments, useScheduleAppointment } from '../queries'
import { AgendaScreen } from '../screens/agenda-screen'

/** Connects data to the screen. The screen itself knows nothing about the API. */
export function AgendaContainer() {
  const text = useText()
  const textFor = (error: unknown) => text.error(error instanceof ApiError ? error.code : 'UNKNOWN')
  const appointments = useAppointments()
  const schedule = useScheduleAppointment()
  const [booked, setBooked] = useState<Appointment | null>(null)

  return (
    <AgendaScreen
      appointments={appointments.data ?? []}
      loading={appointments.isPending}
      refreshing={appointments.isRefetching}
      loadError={appointments.isError ? textFor(appointments.error) : null}
      onRefresh={() => void appointments.refetch()}
      booked={booked}
      onAgain={() => setBooked(null)}
      scheduling={schedule.isPending}
      scheduleError={schedule.isError ? textFor(schedule.error) : null}
      onSchedule={(input) =>
        schedule.mutate(input, {
          onSuccess: (appointment) => {
            setBooked(appointment)
            confirmByTouch()
          },
        })
      }
    />
  )
}
