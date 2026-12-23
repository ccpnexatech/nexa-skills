import { z } from 'zod'
import type { Locale } from '@/design/text'
import { request } from '@/shared/http/request'
import { appointmentSchema, type ScheduleInput } from './model'

export async function fetchAppointments(locale: Locale) {
  const schema = z.object({ data: z.array(appointmentSchema) })
  return (await request('/appointments', schema, { locale })).data
}

export async function createAppointment(body: ScheduleInput, locale: Locale) {
  const schema = z.object({ data: appointmentSchema })
  return (await request('/appointments', schema, { method: 'POST', body, locale })).data
}
