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

export interface FieldErrors {
  customerName?: string
  startsAt?: string
}

export interface ScheduleState {
  status: 'idle' | 'success' | 'error'
  /** What concerns the whole form. Problems with one field go in `errors`. */
  message: string
  errors: FieldErrors
}

/** Says beside each field what is missing. Empty when the form can be sent. */
export function checkFields(input: Record<string, unknown>): FieldErrors {
  const { customerName, startsAt } = scheduleSchema.shape
  return {
    ...(customerName.safeParse(input.customerName).success
      ? {}
      : { customerName: 'Escreva o nome de quem vem.' }),
    ...(startsAt.safeParse(input.startsAt).success ? {} : { startsAt: 'Escolha o dia e a hora.' }),
  }
}

const TIME_PROBLEMS = new Set(['APPOINTMENT_IN_THE_PAST', 'SLOT_ALREADY_TAKEN'])

/** Puts the API's refusal where the visitor can fix it. */
export function refused(code: string): ScheduleState {
  const message = messageFor(code)
  return TIME_PROBLEMS.has(code)
    ? { status: 'error', message: '', errors: { startsAt: message } }
    : { status: 'error', message, errors: {} }
}

const MESSAGES: Record<string, string> = {
  APPOINTMENT_IN_THE_PAST: 'Esse horário já passou. Escolha um no futuro.',
  SLOT_ALREADY_TAKEN: 'Esse horário já foi reservado. Escolha outro.',
  VALIDATION_FAILED: 'Confira o nome e o horário.',
  API_UNAVAILABLE: 'Não conseguimos falar com o servidor. Tente de novo.',
}

export function messageFor(code: string): string {
  return MESSAGES[code] ?? 'Algo deu errado. Tente de novo.'
}
