import { z } from 'zod'

const apiError = z.object({ error: z.object({ code: z.string() }) })

export function parseApiError(payload: unknown): string {
  const parsed = apiError.safeParse(payload)
  return parsed.success ? parsed.data.error.code : 'UNKNOWN_ERROR'
}
