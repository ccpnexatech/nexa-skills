import { describe, expect, it } from 'vitest'
import english from '@/design/locales/en.json'
import messages from '@/design/locales/pt-BR.json'
import { createText } from '@/design/text'
import { chainOf, formatRange, hoursHeadline, moveChain, pendingHeadline, type Task } from './model'

const task = (id: string, start: number, hours: number, after: string | null = null): Task => ({
  id,
  title: id,
  group: '',
  start,
  hours,
  after,
  team: [],
  confirmed: true,
})

const tasks = [task('a', 2, 4), task('b', 8, 3, 'a'), task('c', 20, 5, 'b'), task('free', 0, 2)]
const starts = (list: Task[]) => list.map(({ start }) => start)

describe('moveChain', () => {
  it('moves the followers by the same amount and leaves the rest', () => {
    const move = moveChain(tasks, 'a', 5)

    expect(starts(move.tasks)).toEqual([7, 13, 25, 0])
    expect([move.hours, move.moved]).toEqual([5, 3])
  })

  it('does not start before the previous task ends', () => {
    expect(starts(moveChain(tasks, 'b', -9).tasks)).toEqual([2, 6, 18, 0])
  })

  it('stops when the last follower reaches the end of the week', () => {
    expect(moveChain(tasks, 'a', 99).hours).toBe(25)
  })

  it('reports nothing moved when there is no room', () => {
    expect(moveChain(tasks, 'free', -3)).toEqual({ tasks, hours: 0, moved: 0 })
  })
})

it('finds indirect followers', () => {
  expect([...chainOf(tasks, 'a')]).toEqual(['a', 'b', 'c'])
})

const text = createText('pt-BR', messages)

it('keeps an end of day on the same day', () => {
  expect(formatRange({ start: 6, hours: 4 }, text)).toBe('Seg 14h às 18h')
  expect(formatRange({ start: 8, hours: 4 }, text)).toBe('Seg 16h até Ter 10h')
})

it('writes the days in the chosen language', () => {
  expect(formatRange({ start: 8, hours: 4 }, createText('en', english))).toBe('Mon 16h to Tue 10h')
})

it('says what is left to confirm', () => {
  const [first, ...rest] = tasks as [Task, ...Task[]]
  const open = { ...first, confirmed: false }

  expect(pendingHeadline(tasks, text)).toBe('Semana toda confirmada')
  expect(pendingHeadline([open, ...rest], text)).toBe('Falta 1 confirmação nesta semana')
  expect(pendingHeadline([open, open], text)).toBe('Faltam 2 confirmações nesta semana')
})

it('says how the planned hours changed', () => {
  expect(hoursHeadline(52, 46, text)).toBe('52h planejadas, 6h a mais que na semana anterior')
  expect(hoursHeadline(46, 46, text)).toBe('46h planejadas, como na semana anterior')
})
