import { describe, expect, it } from 'vitest'
import { messageFor, scheduleSchema } from './model'

describe('scheduleSchema', () => {
  it.each([
    ['blank name', { customerName: '  ', startsAt: '2999-01-10T12:00:00Z' }],
    ['time without timezone', { customerName: 'Ana', startsAt: '2999-01-10T12:00' }],
  ])('rejects a %s', (_case, input) => {
    expect(scheduleSchema.safeParse(input).success).toBe(false)
  })
})

describe('messageFor', () => {
  it('never shows a raw code to the visitor', () => {
    expect(messageFor('SOMETHING_NEW')).not.toContain('SOMETHING_NEW')
  })
})
