import { useState } from 'react'
import { ApiError } from '@/shared/http/request'
import { messageFor } from '../model'
import { useAppointments, useScheduleAppointment } from '../queries'
import { AgendaScreen } from '../screens/agenda-screen'

const textFor = (error: unknown) => messageFor(error instanceof ApiError ? error.code : 'UNKNOWN')

/** Connects data to the screen. The screen itself knows nothing about the API. */
export function AgendaContainer() {
  const appointments = useAppointments()
  const schedule = useScheduleAppointment()
  const [formKey, setFormKey] = useState(0)

  return (
    <AgendaScreen
      appointments={appointments.data ?? []}
      loading={appointments.isPending}
      refreshing={appointments.isRefetching}
      loadError={appointments.isError ? textFor(appointments.error) : null}
      onRefresh={() => void appointments.refetch()}
      formKey={formKey}
      scheduling={schedule.isPending}
      scheduleError={schedule.isError ? textFor(schedule.error) : null}
      onSchedule={(input) =>
        schedule.mutate(input, { onSuccess: () => setFormKey((key) => key + 1) })
      }
    />
  )
}
