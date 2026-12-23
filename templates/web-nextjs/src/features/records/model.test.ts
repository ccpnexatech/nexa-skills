import { describe, expect, it } from 'vitest'
import messages from '@/design/locales/pt-BR.json'
import { createText } from '@/design/text'
import { formatField, type RecordRow, searchRows } from './model'

const row = (name: string, detail: string): RecordRow => ({
  id: name,
  name,
  detail,
  status: 'on',
  values: { total: 12_50, city: 'Natal', last: '2026-12-01' },
})
const rows = [row('Padaria São José', 'Fortaleza'), row('Estúdio Mar', 'Recife')]

describe('searchRows', () => {
  it.each([
    ['sao jose', ['Padaria São José']],
    ['RECIFE', ['Estúdio Mar']],
    ['  ', ['Padaria São José', 'Estúdio Mar']],
    ['nada', []],
  ])('finds by %j', (text, names) => {
    expect(searchRows(rows, text).map(({ name }) => name)).toEqual(names)
  })
})

it('formats numbers by unit and says when a value is missing', () => {
  const text = createText('pt-BR', messages)
  const [first] = rows as [RecordRow]
  expect(formatField({ key: 'total', label: '', unit: 'money' }, first, text)).toMatch(/12,50/)
  expect(formatField({ key: 'last', label: '', unit: 'date' }, first, text)).toBe('01/12/2026')
  expect(formatField({ key: 'city', label: '' }, first, text)).toBe('Natal')
  expect(formatField({ key: 'phone', label: '' }, first, text)).toBe('Não informado')
})
