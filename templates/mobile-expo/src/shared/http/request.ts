import type { z } from 'zod'
import { parseApiError } from './api-error'

const TIMEOUT_MS = 8_000

/** The API refused the request, or could not be reached. The screen picks the text from `code`. */
export class ApiError extends Error {
  constructor(readonly code: string) {
    super(code)
  }
}

export async function request<Schema extends z.ZodType>(
  path: string,
  schema: Schema,
  init: { method?: 'GET' | 'POST'; body?: unknown } = {},
): Promise<z.output<Schema>> {
  const { status, payload } = await send(path, init)
  if (status >= 400) throw new ApiError(parseApiError(payload))

  const parsed = schema.safeParse(payload)
  if (!parsed.success) throw new ApiError('UNEXPECTED_RESPONSE')
  return parsed.data
}

async function send(path: string, init: { method?: string; body?: unknown }) {
  const baseUrl = process.env.EXPO_PUBLIC_API_URL
  if (!baseUrl) throw new Error('EXPO_PUBLIC_API_URL is not set. Copy .env.example to .env.')

  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS)
  try {
    const response = await fetch(`${baseUrl}${path}`, {
      method: init.method ?? 'GET',
      headers: { accept: 'application/json', 'content-type': 'application/json' },
      body: init.body === undefined ? undefined : JSON.stringify(init.body),
      signal: controller.signal,
    })
    return { status: response.status, payload: (await response.json()) as unknown }
  } catch {
    throw new ApiError('API_UNAVAILABLE')
  } finally {
    clearTimeout(timer)
  }
}
