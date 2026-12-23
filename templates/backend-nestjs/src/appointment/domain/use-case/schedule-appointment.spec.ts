import { beforeEach, describe, expect, it } from 'vitest'
import { AppointmentRepositoryMemory } from '../../infrastructure/repository/appointment.repository.memory.js'
import { AppointmentInThePast } from '../exception/appointment-in-the-past.js'
import { SlotAlreadyTaken } from '../exception/slot-already-taken.js'
import { ScheduleAppointment } from './schedule-appointment.js'

const now = new Date('2030-01-10T12:00:00Z')

describe('ScheduleAppointment', () => {
  let appointments: AppointmentRepositoryMemory
  let schedule: (startsAt: string) => Promise<unknown>

  beforeEach(() => {
    appointments = new AppointmentRepositoryMemory()
    const useCase = new ScheduleAppointment(appointments, { now: () => now })
    schedule = (startsAt) => useCase.execute({ customerName: 'Ana', startsAt: new Date(startsAt) })
  })

  it('stores a future appointment', async () => {
    const appointment = await schedule('2030-01-10T12:00:01Z')

    expect(await appointments.all()).toEqual([appointment])
  })

  it('rejects the current instant', async () => {
    await expect(schedule('2030-01-10T12:00:00Z')).rejects.toBeInstanceOf(AppointmentInThePast)
  })

  it('rejects the same slot written in another timezone', async () => {
    await schedule('2030-01-11T12:00:00Z')

    await expect(schedule('2030-01-11T09:00:00-03:00')).rejects.toBeInstanceOf(SlotAlreadyTaken)
  })
})
