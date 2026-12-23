import { AppointmentInThePast } from '../exception/appointment-in-the-past.js'

export interface AppointmentData {
  id: string
  customerName: string
  startsAt: Date
}

export class Appointment {
  private constructor(
    readonly id: string,
    readonly customerName: string,
    readonly startsAt: Date,
  ) {}

  static schedule({ id, customerName, startsAt }: AppointmentData, now: Date): Appointment {
    if (startsAt <= now) throw new AppointmentInThePast()
    return new Appointment(id, customerName, startsAt)
  }

  /** Rebuilds a stored appointment, which may already be in the past. */
  static restore({ id, customerName, startsAt }: AppointmentData): Appointment {
    return new Appointment(id, customerName, startsAt)
  }
}
