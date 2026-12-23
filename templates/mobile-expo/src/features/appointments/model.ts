import { z } from 'zod'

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

const MESSAGES: Record<string, string> = {
  APPOINTMENT_IN_THE_PAST: 'Escolha um horário no futuro.',
  SLOT_ALREADY_TAKEN: 'Esse horário já foi reservado. Escolha outro.',
  VALIDATION_FAILED: 'Confira o nome, a data e a hora.',
  API_UNAVAILABLE: 'Não conseguimos falar com o servidor. Tente de novo.',
}

export function messageFor(code: string): string {
  return MESSAGES[code] ?? 'Algo deu errado. Tente de novo.'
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

const twoDigits = (value: number) => String(value).padStart(2, '0')

export function formatLocalDateTime(value: string): string {
  const date = new Date(value)
  const day = `${twoDigits(date.getDate())}/${twoDigits(date.getMonth() + 1)}/${date.getFullYear()}`
  return `${day} às ${twoDigits(date.getHours())}:${twoDigits(date.getMinutes())}`
}
