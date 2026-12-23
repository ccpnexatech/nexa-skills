import { randomUUID } from 'node:crypto'
import type { Appointment } from '../../domain/entity/appointment.js'
import { SlotAlreadyTaken } from '../../domain/exception/slot-already-taken.js'
import type { AppointmentRepository } from '../../domain/repository/appointment.repository.js'

export class AppointmentRepositoryMemory implements AppointmentRepository {
  private readonly bySlot = new Map<number, Appointment>()

  nextId(): string {
    return randomUUID()
  }

  async add(appointment: Appointment): Promise<void> {
    const slot = appointment.startsAt.getTime()
    if (this.bySlot.has(slot)) throw new SlotAlreadyTaken()
    this.bySlot.set(slot, appointment)
  }

  async all(): Promise<Appointment[]> {
    return [...this.bySlot.values()].sort((a, b) => a.startsAt.getTime() - b.startsAt.getTime())
  }
}
