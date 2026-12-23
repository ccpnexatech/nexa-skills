import { z } from 'zod'
import type { MessageKey } from '@/design/text'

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

/** Keys of the sentences, so the person reads them in the chosen language. */
export interface FieldErrors {
  customerName?: MessageKey
  startsAt?: MessageKey
}

export interface ScheduleState {
  status: 'idle' | 'success' | 'error'
  /** Answer of the API about the whole form. Problems with one field go in `errors`. */
  code: string | null
  errors: FieldErrors
}

/** Says beside each field what is missing. Empty when the form can be sent. */
export function checkFields(input: Record<string, unknown>): FieldErrors {
  const { customerName, startsAt } = scheduleSchema.shape
  return {
    ...(customerName.safeParse(input.customerName).success
      ? {}
      : { customerName: 'booking.nameMissing' as const }),
    ...(startsAt.safeParse(input.startsAt).success
      ? {}
      : { startsAt: 'booking.whenMissing' as const }),
  }
}

/** Puts the API's refusal where the visitor can fix it. */
export function refused(code: string): ScheduleState {
  if (code === 'APPOINTMENT_IN_THE_PAST' || code === 'SLOT_ALREADY_TAKEN') {
    return { status: 'error', code: null, errors: { startsAt: `error.${code}` } }
  }
  return { status: 'error', code, errors: {} }
}
