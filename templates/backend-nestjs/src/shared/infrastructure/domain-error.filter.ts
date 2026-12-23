import { type ArgumentsHost, Catch, type ExceptionFilter } from '@nestjs/common'
import type { Response } from 'express'
import { DomainError, type DomainErrorKind } from '../domain/domain-error.js'

const STATUS_BY_KIND: Record<DomainErrorKind, number> = { invalid: 422, conflict: 409 }

@Catch(DomainError)
export class DomainErrorFilter implements ExceptionFilter<DomainError> {
  catch(error: DomainError, host: ArgumentsHost): void {
    host
      .switchToHttp()
      .getResponse<Response>()
      .status(STATUS_BY_KIND[error.kind])
      .json({ error: { code: error.code, message: error.message } })
  }
}
