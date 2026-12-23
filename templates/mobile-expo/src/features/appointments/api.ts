import { z } from 'zod'
import { request } from '@/shared/http/request'
import { appointmentSchema, type ScheduleInput } from './model'

export async function fetchAppointments() {
  return (await request('/appointments', z.object({ data: z.array(appointmentSchema) }))).data
}

export async function createAppointment(body: ScheduleInput) {
  const schema = z.object({ data: appointmentSchema })
  return (await request('/appointments', schema, { method: 'POST', body })).data
}
