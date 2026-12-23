import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import type { ScheduleState } from '../actions'
import { AppointmentForm } from './appointment-form'

function submit(result: ScheduleState) {
  const action = vi.fn(async (_previous: ScheduleState, _form: FormData) => result)
  render(<AppointmentForm action={action} />)
  fireEvent.change(screen.getByLabelText('Nome'), { target: { value: 'Ana' } })
  fireEvent.change(screen.getByLabelText('Data e horário'), {
    target: { value: '2999-01-10T09:00' },
  })
  fireEvent.click(screen.getByRole('button', { name: 'Reservar horário' }))
  return action
}

describe('AppointmentForm', () => {
  it('sends the chosen time as an instant in the browser timezone', async () => {
    const action = submit({ status: 'success', message: 'Horário reservado.' })

    expect(await screen.findByText('Horário reservado.')).toBeTruthy()
    expect(action.mock.calls[0]?.[1].get('startsAt')).toBe(
      new Date('2999-01-10T09:00').toISOString(),
    )
  })

  it('shows why the reservation was refused and keeps what was typed', async () => {
    submit({ status: 'error', message: 'Esse horário já foi reservado. Escolha outro.' })

    expect(await screen.findByText(/já foi reservado/)).toBeTruthy()
    expect(screen.getByLabelText<HTMLInputElement>('Nome').value).toBe('Ana')
  })
})
