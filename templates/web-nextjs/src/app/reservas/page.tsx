import type { Metadata } from 'next'
import { Suspense } from 'react'
import { scheduleAppointment } from '@/features/appointments/actions'
import { fetchAppointments } from '@/features/appointments/api'
import { AppointmentForm } from '@/features/appointments/components/appointment-form'
import {
  AppointmentList,
  AppointmentListSkeleton,
} from '@/features/appointments/components/appointment-list'
import { messageFor } from '@/features/appointments/model'

export const metadata: Metadata = { title: 'Reservas' }
export const dynamic = 'force-dynamic'

const card = 'rounded-card bg-surface p-6 shadow-card sm:p-8'

/** The form is ready at once. Only the list waits for the API. */
export default function BookingsPage() {
  return (
    <>
      <h1 className="mb-8 font-semibold text-2xl sm:text-3xl">Reservas</h1>
      <div className="grid items-start gap-6 md:grid-cols-[2fr_3fr]">
        <section aria-labelledby="schedule" className={card}>
          <h2 id="schedule" className="mb-6 font-semibold text-lg">
            Reserve um horário
          </h2>
          <AppointmentForm action={scheduleAppointment} />
        </section>
        <section aria-labelledby="agenda" className={card}>
          <h2 id="agenda" className="mb-6 font-semibold text-lg">
            Próximos horários
          </h2>
          <Suspense fallback={<AppointmentListSkeleton />}>
            <Bookings />
          </Suspense>
        </section>
      </div>
    </>
  )
}

async function Bookings() {
  const appointments = await fetchAppointments()
  if (appointments.ok) return <AppointmentList appointments={appointments.data.data} />

  return (
    <div role="alert" className="rounded-control bg-accent-soft p-6">
      <p>{messageFor(appointments.code)}</p>
      <a
        href="/reservas"
        className="mt-2 inline-flex min-h-11 items-center font-semibold underline"
      >
        Tentar de novo
      </a>
    </div>
  )
}
