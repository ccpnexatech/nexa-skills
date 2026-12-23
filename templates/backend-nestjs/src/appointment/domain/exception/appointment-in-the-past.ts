import { DomainError } from '../../../shared/domain/domain-error.js'

export class AppointmentInThePast extends DomainError {
  override readonly code = 'APPOINTMENT_IN_THE_PAST'

  constructor() {
    super('Appointments must start in the future.')
  }
}
