import { z } from 'zod'

export const appointmentSchema = z.object({
  id: z.string(),
  customerName: z.string(),
  startsAt: z.iso.datetime({ offset: true }),
})

export type Appointment = z.output<typeof appointmentSchema>

export const scheduleSchema = z.object({
  customerName: z.string().trim().min(1).max(120),
  startsAt: z.iso.datetime({ offset: true }),
})

export type ScheduleInput = z.output<typeof scheduleSchema>

const MESSAGES: Record<string, string> = {
  APPOINTMENT_IN_THE_PAST: 'Escolha um horário no futuro.',
  SLOT_ALREADY_TAKEN: 'Esse horário já foi reservado. Escolha outro.',
  VALIDATION_FAILED: 'Confira o nome e o horário.',
  API_UNAVAILABLE: 'Não conseguimos falar com o servidor. Tente de novo.',
}

export function messageFor(code: string): string {
  return MESSAGES[code] ?? 'Algo deu errado. Tente de novo.'
}
