import type { Clock } from '../../../shared/domain/clock.js'
import { Appointment, type AppointmentData } from '../entity/appointment.js'
import type { AppointmentRepository } from '../repository/appointment.repository.js'

export type ScheduleAppointmentInput = Omit<AppointmentData, 'id'>

export class ScheduleAppointment {
  constructor(
    private readonly appointments: AppointmentRepository,
    private readonly clock: Clock,
  ) {}

  async execute(input: ScheduleAppointmentInput): Promise<Appointment> {
    const id = this.appointments.nextId()
    const appointment = Appointment.schedule({ ...input, id }, this.clock.now())
    await this.appointments.add(appointment)
    return appointment
  }
}
