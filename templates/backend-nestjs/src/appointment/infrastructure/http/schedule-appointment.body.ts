import { z } from 'zod'

export const scheduleAppointmentBody = z.object({
  customerName: z.string().trim().min(1).max(120),
  startsAt: z.iso.datetime({ offset: true }).transform((value) => new Date(value)),
})

export type ScheduleAppointmentBody = z.output<typeof scheduleAppointmentBody>
