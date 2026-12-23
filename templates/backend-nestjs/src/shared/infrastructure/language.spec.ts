import { expect, it } from 'vitest'
import { messageFor, pickLocale } from './language.js'

it.each([
  ['es-MX,es;q=0.9', 'es'],
  ['fr, en;q=0.8, es;q=0.9', 'es'],
  ['pt-PT', 'pt-BR'],
  ['ja', 'pt-BR'],
  ['', 'pt-BR'],
  [undefined, 'pt-BR'],
])('reads %j as %s', (header, expected) => {
  expect(pickLocale(header)).toBe(expected)
})

it('has a sentence even for a code without one', () => {
  expect(messageFor('SOMETHING_NEW', 'en')).toBe('Something went wrong. Try again.')
})
