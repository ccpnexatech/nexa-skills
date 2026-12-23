import type { Metadata } from 'next'
import { scheduleAppointment } from '@/features/appointments/actions'
import { fetchAppointments } from '@/features/appointments/api'
import { AppointmentForm } from '@/features/appointments/components/appointment-form'
import { AppointmentList } from '@/features/appointments/components/appointment-list'
import { messageFor } from '@/features/appointments/model'

export const metadata: Metadata = { title: 'Reservas' }
export const dynamic = 'force-dynamic'

export default async function BookingsPage() {
  const appointments = await fetchAppointments()

  return (
    <>
      <h1 className="mb-8 font-semibold text-3xl tracking-tight">Reservas</h1>
      <div className="grid items-start gap-6 md:grid-cols-[2fr_3fr]">
        <section
          aria-labelledby="schedule"
          className="rounded-card bg-surface p-6 shadow-card sm:p-8"
        >
          <h2 id="schedule" className="mb-6 font-semibold text-xl">
            Reserve um horário
          </h2>
          <AppointmentForm action={scheduleAppointment} />
        </section>
        <section
          aria-labelledby="agenda"
          className="rounded-card bg-surface p-6 shadow-card sm:p-8"
        >
          <h2 id="agenda" className="mb-4 font-semibold text-xl">
            Próximos horários
          </h2>
          {appointments.ok ? (
            <AppointmentList appointments={appointments.data.data} />
          ) : (
            <p role="alert">{messageFor(appointments.code)}</p>
          )}
        </section>
      </div>
    </>
  )
}
