import type { PipeTransform } from '@nestjs/common'
import { type ZodType, z } from 'zod'
import { ValidationFailed } from './validation-failed.js'

export class ZodBodyPipe<Output> implements PipeTransform<unknown, Output> {
  constructor(private readonly schema: ZodType<Output>) {}

  transform(value: unknown): Output {
    const result = this.schema.safeParse(value)
    if (result.success) return result.data
    throw new ValidationFailed(z.flattenError(result.error).fieldErrors)
  }
}
