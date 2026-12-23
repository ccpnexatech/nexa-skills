import { checkFields, parseLocalDateTime } from './model'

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

it('names the problem of each field', () => {
  expect(checkFields(' ', '31/02/2031', '9h')).toEqual({
    customerName: 'booking.nameMissing',
    date: 'booking.dateInvalid',
    time: 'booking.timeInvalid',
  })
  expect(checkFields('Ana', '10/01/2031', '09:00')).toEqual({})
})
