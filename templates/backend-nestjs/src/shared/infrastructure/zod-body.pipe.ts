import { type PipeTransform, UnprocessableEntityException } from '@nestjs/common'
import { type ZodType, z } from 'zod'

export class ZodBodyPipe<Output> implements PipeTransform<unknown, Output> {
  constructor(private readonly schema: ZodType<Output>) {}

  transform(value: unknown): Output {
    const result = this.schema.safeParse(value)
    if (result.success) return result.data

    throw new UnprocessableEntityException({
      error: {
        code: 'VALIDATION_FAILED',
        message: 'The request is invalid.',
        fields: z.flattenError(result.error).fieldErrors,
      },
    })
  }
}
