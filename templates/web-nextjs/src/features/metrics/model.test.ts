import { expect, it } from 'vitest'
import messages from '@/design/locales/pt-BR.json'
import { createText } from '@/design/text'
import {
  axisTicks,
  formatDelta,
  goalState,
  peakHeadline,
  percentDelta,
  rankingHeadline,
  smoothPath,
} from './model'

const text = createText('pt-BR', messages)

it.each([
  [112, 100, '+12%'],
  [85, 100, '−15%'],
  [100, 100, '0%'],
  [5, 0, 'sem comparação'],
])('compares %d with %d', (current, previous, expected) => {
  expect(formatDelta(percentDelta(current, previous), text)).toBe(expected)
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
  const trend = (values: [string, number][]) => ({
    subject: '',
    noun: 'das vendas',
    unit: 'count' as const,
    periods: { current: '', previous: '' },
    points: values.map(([label, current]) => ({ label, current, previous: 0 })),
  })
  expect(
    peakHeadline(
      trend([
        ['Quinta', 30],
        ['Sexta', 70],
      ]),
      text,
    ),
  ).toBe('Sexta concentrou 70% das vendas')
  expect(peakHeadline(trend([['Quinta', 0]]), text)).toBe('Ainda não há dados neste período')

  const lia = { label: 'Lia', value: 9 }
  const ivo = { label: 'Ivo', value: 9 }
  const davi = { label: 'Davi', value: 4 }
  const ranking = (...bars: (typeof lia)[]) =>
    rankingHeadline({ subject: '', unit: 'hours', bars }, text)
  expect(ranking(lia, davi)).toBe('Lia lidera, com 9h')
  expect(ranking(lia, ivo, davi)).toBe('Lia e Ivo lideram, com 9h')
  expect(ranking(lia, ivo)).toBe('Todos estão iguais')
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

it.each([
  [128, 120, false, true, 'Meta de 120 batida'],
  [90, 120, false, false, 'Abaixo da meta de 120'],
  [3, 3, true, true, 'Dentro da meta de até 3'],
  [4, 3, true, false, 'Acima da meta de até 3'],
])('compares %d with the goal of %d', (current, goal, lowerIsBetter, met, expected) => {
  const kpi = { label: '', unit: 'count' as const, current, previous: 0, goal, lowerIsBetter }
  expect(goalState(kpi, text)).toEqual({ met, text: expected })
})
