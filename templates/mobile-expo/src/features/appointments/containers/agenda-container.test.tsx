import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { fireEvent, render, screen } from '@testing-library/react-native'
import { PreferencesProvider } from '@/shared/preferences/preferences-provider'
import { AgendaContainer } from './agenda-container'

const respond = (status: number, payload: unknown) =>
  ({ status, json: async () => payload }) as Response

const fetchMock = jest.fn<Promise<Response>, [string, RequestInit]>()
const nine = new Date(2031, 0, 11, 9).toISOString()
let queryClient: QueryClient

beforeEach(async () => {
  jest.useFakeTimers({ now: new Date(2031, 0, 10, 20), advanceTimers: true })
  process.env.EXPO_PUBLIC_API_URL = 'http://api.test'
  globalThis.fetch = fetchMock as unknown as typeof fetch
  queryClient = new QueryClient({ defaultOptions: { queries: { retry: false, gcTime: 0 } } })
  fetchMock.mockReset().mockResolvedValue(respond(200, { data: [] }))
  await render(
    <QueryClientProvider client={queryClient}>
      <PreferencesProvider defaultTheme="blue">
        <AgendaContainer title="Visitas" />
      </PreferencesProvider>
    </QueryClientProvider>,
  )
  await screen.findByText('A lista começa aqui')
})

afterEach(() => {
  queryClient.clear()
  jest.useRealTimers()
})

const press = async (name: string | RegExp) =>
  fireEvent.press(await screen.findByRole('button', { name }))

/** Today is over at 20:00, so the sheet opens on tomorrow. */
async function book() {
  await press('Agendar')
  await press('09:00')
  await press(/^Continuar/)
  await fireEvent.changeText(screen.getByLabelText('Nome'), 'Ana')
  await press('Reservar horário')
}

it('books by touching the day and the time, and confirms', async () => {
  const appointment = { id: '1', customerName: 'Ana', startsAt: nine }
  fetchMock
    .mockResolvedValueOnce(respond(201, { data: appointment }))
    .mockResolvedValueOnce(respond(200, { data: [appointment] }))

  await book()

  expect(await screen.findByText('Horário reservado')).toBeTruthy()
  expect(JSON.parse(String(fetchMock.mock.calls[1]?.[1].body))).toEqual({
    customerName: 'Ana',
    startsAt: nine,
  })
  expect(await screen.findByText('Amanhã')).toBeTruthy()
})

it('explains a refused time and keeps the name', async () => {
  fetchMock.mockResolvedValueOnce(
    respond(409, { error: { code: 'SLOT_ALREADY_TAKEN', message: '' } }),
  )

  await book()

  expect(await screen.findByText(/já foi reservado/)).toBeTruthy()
  expect(screen.getByLabelText('Nome').props.value).toBe('Ana')
})

it('asks for the name before calling the API', async () => {
  await press('Agendar')
  await press('09:00')
  await press(/^Continuar/)
  await press('Reservar horário')

  expect(await screen.findByText('Escreva o nome de quem vem.')).toBeTruthy()
  expect(fetchMock).toHaveBeenCalledTimes(1)
})

it('offers a way out when the list does not load', async () => {
  fetchMock.mockResolvedValueOnce(respond(500, { error: { code: 'X', message: '' } }))
  await queryClient.resetQueries()

  await press('Tentar de novo')

  expect(await screen.findByText('A lista começa aqui')).toBeTruthy()
})
