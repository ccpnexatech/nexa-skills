export type DomainErrorKind = 'invalid' | 'conflict'

/** Business rule broken by the request. Turned into JSON by DomainErrorFilter. */
export abstract class DomainError extends Error {
  abstract readonly code: string
  readonly kind: DomainErrorKind = 'invalid'
}
