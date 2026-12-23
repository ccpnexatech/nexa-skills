'use client'

import { type FormEvent, startTransition, useActionState, useEffect, useRef } from 'react'
import { Field } from '@/shared/ui/field'
import { checkFields, type ScheduleState } from '../model'

interface Props {
  action: (previous: ScheduleState, form: FormData) => Promise<ScheduleState>
}

const IDLE: ScheduleState = { status: 'idle', message: '', errors: {} }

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
    async (previous: ScheduleState, form: FormData): Promise<ScheduleState> => {
      const errors = checkFields(Object.fromEntries(form))
      if (Object.keys(errors).length > 0) return { status: 'error', message: '', errors }
      const next = await action(previous, form)
      if (next.status === 'success') formRef.current?.reset()
      return next
    },
    IDLE,
  )

  useEffect(() => {
    if (state.status !== 'error') return
    formRef.current?.querySelector<HTMLInputElement>('[aria-invalid]')?.focus()
  }, [state])

  // onSubmit instead of action={}: React would clear the fields even when the API refuses.
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = readForm(event.currentTarget)
    startTransition(() => dispatch(form))
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate className="space-y-5">
      <Field
        label="Nome"
        name="customerName"
        required
        maxLength={120}
        autoComplete="name"
        error={state.errors.customerName}
      />
      <Field
        label="Data e horário"
        name="startsAt"
        type="datetime-local"
        required
        error={state.errors.startsAt}
      />
      <button
        type="submit"
        disabled={pending}
        className="min-h-12 w-full rounded-control bg-action px-6 font-semibold text-on-action transition-[scale,opacity] hover:opacity-90 active:scale-98 disabled:cursor-progress disabled:opacity-60"
      >
        {pending ? 'Reservando…' : 'Reservar horário'}
      </button>
      <p role="status" className={state.message ? 'rounded-control bg-soft px-4 py-3' : ''}>
        {state.message}
      </p>
    </form>
  )
}
