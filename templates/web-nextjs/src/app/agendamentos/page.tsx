import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Suspense } from 'react'
import { scheduleAppointment } from '@/features/appointments/actions'
import { fetchAppointments } from '@/features/appointments/api'
import { AppointmentForm } from '@/features/appointments/components/appointment-form'
import {
  AppointmentList,
  AppointmentListSkeleton,
} from '@/features/appointments/components/appointment-list'
import { readText } from '@/shared/text/server'
import { CARD } from '@/shared/ui/card'
import { ProblemNotice } from '@/shared/ui/notice'
import { PageTitle } from '@/shared/ui/page-title'
import { readSystem } from '@/system'

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await readSystem()).bookings?.label }
}
export const dynamic = 'force-dynamic'

/** The form is ready at once. Only the list waits for the API. */
export default async function BookingsPage() {
  const [{ bookings }, { t }] = await Promise.all([readSystem(), readText()])
  if (!bookings) notFound()

  return (
    <>
      <PageTitle title={bookings.title} hint={bookings.hint} />
      <div className="grid items-start gap-4 md:grid-cols-12">
        <section data-tour="form" aria-label={t('booking.new')} className={`${CARD} md:col-span-5`}>
          <AppointmentForm action={scheduleAppointment} />
        </section>
        <section data-tour="list" aria-labelledby="agenda" className={`${CARD} md:col-span-7`}>
          <h2 id="agenda" className="mb-6 font-semibold text-lg">
            {t('booking.list')}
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
  const { t, error } = await readText()
  const appointments = await fetchAppointments()
  if (appointments.ok) return <AppointmentList appointments={appointments.data.data} />

  return (
    <ProblemNotice>
      <p>{error(appointments.code)}</p>
      <a
        href="/agendamentos"
        className="inline-flex min-h-11 items-center rounded-control font-semibold underline underline-offset-4"
      >
        {t('action.retry')}
      </a>
    </ProblemNotice>
  )
}
