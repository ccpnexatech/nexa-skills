import { describe, expect, it } from 'vitest'
import { refused, scheduleSchema } from './model'

describe('scheduleSchema', () => {
  it.each([
    ['blank name', { customerName: '  ', startsAt: '2999-01-10T12:00:00Z' }],
    ['time without timezone', { customerName: 'Ana', startsAt: '2999-01-10T12:00' }],
  ])('rejects a %s', (_case, input) => {
    expect(scheduleSchema.safeParse(input).success).toBe(false)
  })
})

describe('refused', () => {
  it('puts problems with the time beside the time', () => {
    expect(refused('SLOT_ALREADY_TAKEN').errors.startsAt).toBe('error.SLOT_ALREADY_TAKEN')
    expect(refused('API_UNAVAILABLE')).toEqual({
      status: 'error',
      code: 'API_UNAVAILABLE',
      errors: {},
    })
  })
})
