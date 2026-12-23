import type { Appointment } from '../entity/appointment.js'

export interface AppointmentRepository {
  nextId(): string
  /** Rejects with SlotAlreadyTaken when another appointment holds the same start time. */
  add(appointment: Appointment): Promise<void>
  /** Ordered by start time. */
  all(): Promise<Appointment[]>
}
