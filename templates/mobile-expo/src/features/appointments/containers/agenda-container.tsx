import { useState } from 'react'
import { touch } from '@/shared/feedback/touch'
import { ApiError } from '@/shared/http/request'
import { useText } from '@/shared/preferences/preferences-provider'
import { BookingSheet } from '../components/booking-sheet'
import type { Appointment } from '../model'
import { useAppointments, useScheduleAppointment } from '../queries'
import { AgendaScreen } from '../screens/agenda-screen'

/** Connects data to the screen. The screen itself knows nothing about the API. */
export function AgendaContainer({ title }: { title: string }) {
  const text = useText()
  const textFor = (error: unknown) => text.error(error instanceof ApiError ? error.code : 'UNKNOWN')
  const appointments = useAppointments()
  const schedule = useScheduleAppointment()
  const [adding, setAdding] = useState(false)
  const [booked, setBooked] = useState<Appointment | null>(null)

  function close() {
    setAdding(false)
    setBooked(null)
    schedule.reset()
  }

  return (
    <>
      <AgendaScreen
        title={title}
        appointments={appointments.data ?? []}
        loading={appointments.isPending}
        refreshing={appointments.isRefetching}
        loadError={appointments.isError ? textFor(appointments.error) : null}
        onRefresh={() => void appointments.refetch()}
        onAdd={() => setAdding(true)}
      />
      {adding ? (
        <BookingSheet
          appointments={appointments.data ?? []}
          busy={schedule.isPending}
          error={schedule.isError ? textFor(schedule.error) : null}
          booked={booked}
          onClose={close}
          onSubmit={(input) =>
            schedule.mutate(input, {
              onSuccess: (appointment) => {
                setBooked(appointment)
                touch.success()
              },
            })
          }
        />
      ) : null}
    </>
  )
}
