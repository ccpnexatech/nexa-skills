import type { Appointment } from '../entity/appointment.js'
import type { AppointmentRepository } from '../repository/appointment.repository.js'

export class ListAppointments {
  constructor(private readonly appointments: AppointmentRepository) {}

  execute(): Promise<Appointment[]> {
    return this.appointments.all()
  }
}
