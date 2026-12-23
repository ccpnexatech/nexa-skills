import { describe, expect, it } from 'vitest'
import { chainOf, describeMove, formatRange, moveChain, pendingHeadline, type Task } from './model'

const task = (id: string, start: number, hours: number, after: string | null = null): Task => ({
  id,
  title: id,
  client: '',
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

it('keeps an end of day on the same day', () => {
  expect(formatRange({ start: 6, hours: 4 })).toBe('Seg 14h – Seg 18h')
  expect(formatRange({ start: 8, hours: 4 })).toBe('Seg 16h – Ter 10h')
})

it('describes the move', () => {
  expect(describeMove(moveChain(tasks, 'a', 5))).toBe(
    'Bloco e 2 dependentes movidos 5h para frente.',
  )
  expect(describeMove(moveChain(tasks, 'c', -2))).toBe('Bloco movido 2h para trás.')
})

it('says what is left to confirm', () => {
  const [first, ...rest] = tasks as [Task, ...Task[]]
  const open = { ...first, title: 'Entrega', client: 'Lia', confirmed: false }

  expect(pendingHeadline(tasks)).toBe('Tudo confirmado para esta semana')
  expect(pendingHeadline([open, ...rest])).toBe('Falta confirmar Entrega, de Lia')
  expect(pendingHeadline([open, { ...open, id: 'x' }])).toBe('Faltam 2 confirmações nesta semana')
})
