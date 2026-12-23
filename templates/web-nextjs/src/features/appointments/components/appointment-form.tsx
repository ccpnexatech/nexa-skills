'use client'

import { type FormEvent, startTransition, useActionState, useEffect, useRef, useState } from 'react'
import { useText } from '@/shared/text/text-provider'
import { Button } from '@/shared/ui/button'
import { Field } from '@/shared/ui/field'
import { Icon } from '@/shared/ui/icon'
import { LocalTime } from '@/shared/ui/local-time'
import { ProblemNotice } from '@/shared/ui/notice'
import { checkFields, type ScheduleInput, type ScheduleState } from '../model'

interface Props {
  action: (previous: ScheduleState, form: FormData) => Promise<ScheduleState>
}

interface FormState extends ScheduleState {
  booked?: ScheduleInput
}

const IDLE: FormState = { status: 'idle', code: null, errors: {} }

/** datetime-local has no timezone, so the browser's own timezone is applied here. */
function readForm(element: HTMLFormElement): FormData {
  const form = new FormData(element)
  const local = new Date(String(form.get('startsAt')))
  form.set('startsAt', Number.isNaN(local.getTime()) ? '' : local.toISOString())
  return form
}

/** The form, and then a screen of its own for the booking that was just made. */
export function AppointmentForm({ action }: Props) {
  const [round, setRound] = useState(0)
  return <BookingRound key={round} action={action} onAgain={() => setRound(round + 1)} />
}

function BookingRound({ action, onAgain }: Props & { onAgain: () => void }) {
  const { t, error } = useText()
  const formRef = useRef<HTMLFormElement>(null)
  const [state, dispatch, pending] = useActionState(
    async (previous: FormState, form: FormData): Promise<FormState> => {
      const errors = checkFields(Object.fromEntries(form))
      if (Object.keys(errors).length > 0) return { status: 'error', code: null, errors }
      const next = await action(previous, form)
      if (next.status !== 'success') return next
      const booked = {
        customerName: String(form.get('customerName')).trim(),
        startsAt: String(form.get('startsAt')),
      }
      return { ...next, booked }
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

  if (state.booked) return <Booked booking={state.booked} onAgain={onAgain} />

  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate className="space-y-5">
      <Field
        label={t('booking.name')}
        name="customerName"
        required
        maxLength={120}
        autoComplete="name"
        error={state.errors.customerName && t(state.errors.customerName)}
      />
      <Field
        label={t('booking.when')}
        name="startsAt"
        type="datetime-local"
        required
        error={state.errors.startsAt && t(state.errors.startsAt)}
      />
      <Button type="submit" disabled={pending} className="w-full">
        {t(pending ? 'booking.sending' : 'booking.submit')}
      </Button>
      {state.code ? <ProblemNotice>{error(state.code)}</ProblemNotice> : null}
    </form>
  )
}

/** People remember the end: say what was done, then offer the next step. */
function Booked({ booking, onAgain }: { booking: ScheduleInput; onAgain: () => void }) {
  const { t } = useText()
  const title = useRef<HTMLHeadingElement>(null)

  useEffect(() => title.current?.focus(), [])

  return (
    <div>
      <span className="grid size-14 place-items-center rounded-control bg-action text-on-action">
        <Icon name="check" drawn className="size-8" />
      </span>
      <h2 ref={title} tabIndex={-1} className="mt-6 font-semibold text-xl outline-none">
        {t('booking.done')}
      </h2>
      <p className="mt-2 mb-6 text-muted">
        {booking.customerName}, <LocalTime value={booking.startsAt} />.
      </p>
      <Button look="quiet" onClick={onAgain} className="w-full">
        {t('booking.again')}
      </Button>
    </div>
  )
}
