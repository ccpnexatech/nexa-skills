import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { fireEvent, render, screen } from '@testing-library/react-native'
import { AgendaContainer } from './agenda-container'

const respond = (status: number, payload: unknown) =>
  ({ status, json: async () => payload }) as Response

const fetchMock = jest.fn<Promise<Response>, [string, RequestInit]>()
let queryClient: QueryClient

beforeEach(async () => {
  process.env.EXPO_PUBLIC_API_URL = 'http://api.test'
  globalThis.fetch = fetchMock as unknown as typeof fetch
  queryClient = new QueryClient({ defaultOptions: { queries: { retry: false, gcTime: 0 } } })
  fetchMock.mockReset().mockResolvedValue(respond(200, { data: [] }))
  await render(
    <QueryClientProvider client={queryClient}>
      <AgendaContainer />
    </QueryClientProvider>,
  )
  await screen.findByText('Nenhum horário reservado ainda.')
})

afterEach(() => queryClient.clear())

async function book(date: string) {
  await fireEvent.changeText(screen.getByLabelText('Nome'), 'Ana')
  await fireEvent.changeText(screen.getByLabelText('Data'), date)
  await fireEvent.changeText(screen.getByLabelText('Hora'), '09:00')
  await fireEvent.press(screen.getByRole('button', { name: 'Reservar horário' }))
}

it('sends the appointment, reloads the list and clears the form', async () => {
  const startsAt = new Date(2031, 0, 10, 9).toISOString()
  const appointment = { id: '1', customerName: 'Ana', startsAt }
  fetchMock
    .mockResolvedValueOnce(respond(201, { data: appointment }))
    .mockResolvedValueOnce(respond(200, { data: [appointment] }))

  await book('10/01/2031')

  expect(await screen.findByText('10/01/2031 às 09:00')).toBeTruthy()
  expect(JSON.parse(String(fetchMock.mock.calls[1]?.[1].body))).toEqual({
    customerName: 'Ana',
    startsAt,
  })
  expect(screen.getByLabelText('Nome').props.value).toBe('')
})

it('explains a refused slot and keeps what was typed', async () => {
  fetchMock.mockResolvedValueOnce(
    respond(409, { error: { code: 'SLOT_ALREADY_TAKEN', message: '' } }),
  )

  await book('10/01/2031')

  expect(await screen.findByText(/já foi reservado/)).toBeTruthy()
  expect(screen.getByLabelText('Nome').props.value).toBe('Ana')
})

it('does not call the API with a date that does not exist', async () => {
  await book('31/02/2031')

  expect(await screen.findByText('Confira o nome, a data e a hora.')).toBeTruthy()
  expect(fetchMock).toHaveBeenCalledTimes(1)
})
