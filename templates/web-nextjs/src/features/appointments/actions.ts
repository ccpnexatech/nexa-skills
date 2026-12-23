'use server'

import { refresh } from 'next/cache'
import { createAppointment } from './api'
import { messageFor, scheduleSchema } from './model'

export interface ScheduleState {
  status: 'idle' | 'success' | 'error'
  message: string
}

export async function scheduleAppointment(
  _previous: ScheduleState,
  form: FormData,
): Promise<ScheduleState> {
  const input = scheduleSchema.safeParse(Object.fromEntries(form))
  if (!input.success) return { status: 'error', message: messageFor('VALIDATION_FAILED') }

  const result = await createAppointment(input.data)
  if (!result.ok) return { status: 'error', message: messageFor(result.code) }

  refresh()
  return { status: 'success', message: 'Horário reservado.' }
}
