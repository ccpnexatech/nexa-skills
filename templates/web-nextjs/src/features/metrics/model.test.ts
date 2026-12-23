import { expect, it } from 'vitest'
import { axisTicks, formatDelta, percentDelta } from './model'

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
