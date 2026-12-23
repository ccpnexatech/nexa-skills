import messages from '@/design/locales/pt-BR.json'
import { createText } from '@/design/text'
import { type Appointment, formatDay, freeSlots, groupByDay, nextDays } from './model'

const now = new Date(2031, 0, 31, 16, 40)
const text = createText('pt-BR', messages)
const booked = (id: string, startsAt: Date): Appointment => ({
  id,
  customerName: id,
  startsAt: startsAt.toISOString(),
})

it('offers the next days, also across a month', () => {
  expect(nextDays(now, 2)).toEqual([new Date(2031, 0, 31), new Date(2031, 1, 1)])
})

it('offers only times that are free and in the future', () => {
  const taken = [booked('a', new Date(2031, 0, 31, 17, 0))]

  expect(freeSlots(new Date(2031, 0, 31), now, taken)).toEqual([new Date(2031, 0, 31, 17, 30)])
  expect(freeSlots(new Date(2031, 1, 1), now, taken)).toHaveLength(20)
})

it('groups by day, in order', () => {
  const groups = groupByDay([
    booked('late', new Date(2031, 1, 2, 9)),
    booked('second', new Date(2031, 1, 1, 15)),
    booked('first', new Date(2031, 1, 1, 9)),
  ])

  expect(groups.map(({ appointments }) => appointments.map(({ id }) => id))).toEqual([
    ['first', 'second'],
    ['late'],
  ])
})

it('names the closest days', () => {
  expect(formatDay(new Date(2031, 0, 31, 9), now, text)).toBe('Hoje')
  expect(formatDay(new Date(2031, 1, 1, 9), now, text)).toBe('Amanhã')
  expect(formatDay(new Date(2031, 1, 2, 9), now, text)).toBe('Domingo, 2 de fevereiro')
})
