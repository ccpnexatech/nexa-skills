import { DomainError } from '../../../shared/domain/domain-error.js'

export class SlotAlreadyTaken extends DomainError {
  override readonly code = 'SLOT_ALREADY_TAKEN'
  override readonly kind = 'conflict'

  constructor() {
    super('This time slot is already taken.')
  }
}
