import {
  type ArgumentsHost,
  Catch,
  type ExceptionFilter,
  HttpException,
  Logger,
} from '@nestjs/common'
import type { Request, Response } from 'express'
import { DomainError, type DomainErrorKind } from '../domain/domain-error.js'
import { messageFor, pickLocale } from './language.js'
import { ValidationFailed } from './validation-failed.js'

const STATUS_BY_KIND: Record<DomainErrorKind, number> = { invalid: 422, conflict: 409 }

interface Failure {
  status: number
  code: string
  fields?: ValidationFailed['fields']
}

/** Every failure leaves with the same shape, in the language the client asked for. */
@Catch()
export class ErrorFilter implements ExceptionFilter<unknown> {
  private readonly logger = new Logger(ErrorFilter.name)

  catch(error: unknown, host: ArgumentsHost): void {
    const http = host.switchToHttp()
    const { status, code, fields } = this.describe(error)
    const locale = pickLocale(http.getRequest<Request>().header('accept-language'))
    http
      .getResponse<Response>()
      .status(status)
      .vary('Accept-Language')
      .set('Content-Language', locale)
      .json({ error: { code, message: messageFor(code, locale), ...(fields ? { fields } : {}) } })
  }

  private describe(error: unknown): Failure {
    if (error instanceof DomainError) {
      return { status: STATUS_BY_KIND[error.kind], code: error.code }
    }
    if (error instanceof ValidationFailed) {
      return { status: 422, code: 'VALIDATION_FAILED', fields: error.fields }
    }
    if (error instanceof HttpException && error.getStatus() < 500) {
      const status = error.getStatus()
      return { status, code: status === 404 ? 'NOT_FOUND' : 'BAD_REQUEST' }
    }
    // The details stay in the log. The client never sees them.
    this.logger.error(error instanceof Error ? error.stack : error)
    return { status: 500, code: 'INTERNAL_ERROR' }
  }
}
