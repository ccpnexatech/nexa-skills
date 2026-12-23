import { z } from 'zod'
import type { MessageKey, Text } from '@/design/text'

export const appointmentSchema = z.object({
  id: z.string(),
  customerName: z.string(),
  startsAt: z.iso.datetime({ offset: true }),
})

export type Appointment = z.output<typeof appointmentSchema>

export interface ScheduleInput {
  customerName: string
  startsAt: string
}

/** Keys of the sentences, so the person reads them in the chosen language. */
export interface FieldErrors {
  customerName?: MessageKey
  date?: MessageKey
  time?: MessageKey
}

/** Says beside each field what is missing. Empty when the form can be sent. */
export function checkFields(customerName: string, date: string, time: string): FieldErrors {
  return {
    ...(customerName.trim() ? {} : { customerName: 'booking.nameMissing' as const }),
    ...(parseLocalDateTime(date, '00:00') ? {} : { date: 'booking.dateInvalid' as const }),
    ...(parseLocalDateTime('01/01/2031', time) ? {} : { time: 'booking.timeInvalid' as const }),
  }
}

/** Reads "10/01/2031" and "09:00" in the device timezone. Null when the date does not exist. */
export function parseLocalDateTime(date: string, time: string): Date | null {
  const dateParts = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(date.trim())
  const timeParts = /^(\d{2}):(\d{2})$/.exec(time.trim())
  if (!dateParts || !timeParts) return null

  const [day, month, year] = dateParts.slice(1).map(Number) as [number, number, number]
  const [hour, minute] = timeParts.slice(1).map(Number) as [number, number]
  const parsed = new Date(year, month - 1, day, hour, minute)
  const rolledOver =
    parsed.getMonth() !== month - 1 || parsed.getDate() !== day || hour > 23 || minute > 59
  return rolledOver ? null : parsed
}

/** An instant in the device timezone and in the language of the person. */
export function formatWhen(value: string, { date }: Text): string {
  return date(value, {
    weekday: 'short',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}
