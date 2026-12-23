'use server'

import { refresh } from 'next/cache'
import { createAppointment } from './api'
import { checkFields, refused, type ScheduleState, scheduleSchema } from './model'

export async function scheduleAppointment(
  _previous: ScheduleState,
  form: FormData,
): Promise<ScheduleState> {
  const fields = Object.fromEntries(form)
  const input = scheduleSchema.safeParse(fields)
  if (!input.success) return { status: 'error', message: '', errors: checkFields(fields) }

  const result = await createAppointment(input.data)
  if (!result.ok) return refused(result.code)

  refresh()
  return { status: 'success', message: 'Horário reservado. Ele já aparece na lista.', errors: {} }
}
