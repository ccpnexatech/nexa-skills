import 'server-only'
import { z } from 'zod'
import { request } from '@/shared/http/request'
import { appointmentSchema, type ScheduleInput } from './model'

export const fetchAppointments = () =>
  request('/appointments', z.object({ data: z.array(appointmentSchema) }))

export const createAppointment = (body: ScheduleInput) =>
  request('/appointments', z.object({ data: appointmentSchema }), { method: 'POST', body })
