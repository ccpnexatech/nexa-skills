'use client'

import { type FormEvent, startTransition, useActionState, useRef } from 'react'
import type { ScheduleState } from '../actions'

interface Props {
  action: (previous: ScheduleState, form: FormData) => Promise<ScheduleState>
}

const IDLE: ScheduleState = { status: 'idle', message: '' }

const field = 'mt-2 min-h-12 w-full rounded-control bg-page px-4 ring-1 ring-muted/60 ring-inset'

/** datetime-local has no timezone, so the browser's own timezone is applied here. */
function readForm(element: HTMLFormElement): FormData {
  const form = new FormData(element)
  const local = new Date(String(form.get('startsAt')))
  form.set('startsAt', Number.isNaN(local.getTime()) ? '' : local.toISOString())
  return form
}

export function AppointmentForm({ action }: Props) {
  const formRef = useRef<HTMLFormElement>(null)
  const [state, dispatch, pending] = useActionState(
    async (previous: ScheduleState, form: FormData) => {
      const next = await action(previous, form)
      if (next.status === 'success') formRef.current?.reset()
      return next
    },
    IDLE,
  )

  // onSubmit instead of action={}: React would clear the fields even when the API refuses.
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = readForm(event.currentTarget)
    startTransition(() => dispatch(form))
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} className="space-y-5">
      <label className="block font-medium">
        Nome
        <input name="customerName" required maxLength={120} autoComplete="name" className={field} />
      </label>
      <label className="block font-medium">
        Data e horário
        <input name="startsAt" type="datetime-local" required className={field} />
      </label>
      <button
        type="submit"
        disabled={pending}
        className="min-h-12 w-full rounded-control bg-action px-6 font-semibold text-on-action disabled:opacity-60"
      >
        {pending ? 'Reservando…' : 'Reservar horário'}
      </button>
      <p role="status" className={state.status === 'error' ? 'font-semibold' : 'text-muted'}>
        {state.message}
      </p>
    </form>
  )
}
