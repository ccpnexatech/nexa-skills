import { expect, it } from 'vitest'
import {
  axisTicks,
  formatDelta,
  loadHeadline,
  peakHeadline,
  percentDelta,
  smoothPath,
} from './model'

it.each([
  [112, 100, '+12%'],
  [85, 100, '−15%'],
  [100, 100, '0%'],
  [5, 0, 'sem comparação'],
])('compares %d with %d', (current, previous, expected) => {
  expect(formatDelta(percentDelta(current, previous))).toBe(expected)
})

it.each([
  [
    [34, 12],
    [0, 10, 20, 30, 40],
  ],
  [[8], [0, 2, 4, 6, 8]],
  [[0], [0, 0.5, 1]],
])('covers %j with even ticks', (values, ticks) => {
  expect(axisTicks(values)).toEqual(ticks)
})

it('says what the charts show', () => {
  const point = (label: string, current: number) => ({ label, current, previous: 0 })
  expect(peakHeadline([point('Quinta', 30), point('Sexta', 70)])).toBe(
    'Sexta foi o dia mais cheio, com 70% das reservas',
  )
  expect(peakHeadline([point('Quinta', 0)])).toBe('Nenhuma reserva nesta semana')

  const lia = { label: 'Lia', value: 9 }
  const ivo = { label: 'Ivo', value: 9 }
  expect(loadHeadline([lia, { label: 'Davi', value: 4 }])).toBe('Lia tem a maior carga: 9h')
  expect(loadHeadline([lia, ivo, { label: 'Davi', value: 4 }])).toBe(
    'Lia e Ivo têm a maior carga: 9h',
  )
  expect(loadHeadline([lia, ivo])).toBe('A carga está igual para todos')
})

it('keeps the curve flat at a peak, so it never passes the data', () => {
  expect(
    smoothPath([
      [0, 10],
      [3, 0],
      [6, 10],
    ]),
  ).toBe('M0 10C1 10 2 0 3 0C4 0 5 10 6 10')
})
