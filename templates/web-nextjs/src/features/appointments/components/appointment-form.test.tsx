import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import messages from '@/design/locales/pt-BR.json'
import { TextProvider } from '@/shared/text/text-provider'
import { refused, type ScheduleState } from '../model'
import { AppointmentForm } from './appointment-form'

const BOOKED: ScheduleState = { status: 'success', code: null, errors: {} }
const name = () => screen.getByLabelText<HTMLInputElement>('Nome')
const time = () => screen.getByLabelText<HTMLInputElement>('Data e horário')
const send = () => fireEvent.click(screen.getByRole('button', { name: 'Reservar horário' }))

function show(result: ScheduleState) {
  const action = vi.fn(async (_previous: ScheduleState, _form: FormData) => result)
  render(
    <TextProvider locale="pt-BR" messages={messages}>
      <AppointmentForm action={action} />
    </TextProvider>,
  )
  return action
}

function fill() {
  fireEvent.change(name(), { target: { value: 'Ana' } })
  fireEvent.change(time(), { target: { value: '2999-01-10T09:00' } })
}

describe('AppointmentForm', () => {
  it('sends the chosen time as an instant in the browser timezone', async () => {
    const action = show(BOOKED)
    fill()
    send()

    expect(await screen.findByRole('heading', { name: 'Horário reservado' })).toBeTruthy()
    expect(action.mock.calls[0]?.[1].get('startsAt')).toBe(
      new Date('2999-01-10T09:00').toISOString(),
    )
    fireEvent.click(screen.getByRole('button', { name: 'Fazer outra reserva' }))
    expect(name().value).toBe('')
  })

  it('explains a refused time beside its field and keeps what was typed', async () => {
    show(refused('SLOT_ALREADY_TAKEN'))
    fill()
    send()

    const problem = await screen.findByText(/já foi reservado/)
    expect(time().getAttribute('aria-describedby')).toBe(problem.id)
    await waitFor(() => expect(document.activeElement).toBe(time()))
    expect(name().value).toBe('Ana')
  })

  it('points to each empty field without calling the server', async () => {
    const action = show(BOOKED)
    send()

    expect(await screen.findByText('Escreva o nome de quem vem.')).toBeTruthy()
    expect(screen.getByText('Escolha o dia e a hora.')).toBeTruthy()
    await waitFor(() => expect(document.activeElement).toBe(name()))
    expect(action).not.toHaveBeenCalled()
  })
})
