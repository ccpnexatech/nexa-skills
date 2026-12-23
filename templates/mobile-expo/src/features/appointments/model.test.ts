import { formatLocalDateTime, messageFor, parseLocalDateTime } from './model'

describe('parseLocalDateTime', () => {
  it('reads the date in the device timezone', () => {
    expect(parseLocalDateTime('10/01/2031', '09:05')).toEqual(new Date(2031, 0, 10, 9, 5))
  })

  it.each([
    ['31/02/2031', '09:00'],
    ['10/13/2031', '09:00'],
    ['10/01/2031', '24:00'],
    ['10/01/2031', '09:60'],
    ['2031-01-10', '09:00'],
    ['10/01/2031', ''],
  ])('refuses %s %s', (date, time) => {
    expect(parseLocalDateTime(date, time)).toBeNull()
  })
})

it('formats an instant in the device timezone', () => {
  expect(formatLocalDateTime(new Date(2031, 0, 10, 9, 5).toISOString())).toBe('10/01/2031 às 09:05')
})

it('never shows a raw code', () => {
  expect(messageFor('SOMETHING_NEW')).not.toContain('SOMETHING_NEW')
})
