import { expect, it } from 'vitest'
import { type Attention, attentionHeadline } from './model'

const attention: Attention = {
  headline: { many: 'Faltam {n} retornos', one: 'Falta 1 retorno', none: 'Tudo respondido' },
  done: '',
  action: '',
  solved: '',
  items: [],
}

it.each([
  [3, 'Faltam 3 retornos'],
  [1, 'Falta 1 retorno'],
  [0, 'Tudo respondido'],
])('says what is left with %d', (left, expected) => {
  expect(attentionHeadline(attention, left)).toBe(expected)
})
