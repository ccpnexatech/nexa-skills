import 'server-only'
import type { z } from 'zod'
import { readPreferences } from '../preferences/read'
import { parseApiError } from './api-error'

export type Result<Data> = { ok: true; data: Data } | { ok: false; code: string }

const TIMEOUT_MS = 8_000

function apiUrl(path: string): string {
  const base = process.env.API_URL
  if (!base) throw new Error('API_URL is not set. Copy .env.example to .env.local.')
  return `${base}${path}`
}

/** Calls the API and validates the answer. Expected failures come back as a code, not an exception. */
export async function request<Schema extends z.ZodType>(
  path: string,
  schema: Schema,
  init: { method?: 'GET' | 'POST'; body?: unknown } = {},
): Promise<Result<z.output<Schema>>> {
  const url = apiUrl(path)
  const { locale } = await readPreferences()
  let response: Response
  let payload: unknown

  try {
    response = await fetch(url, {
      method: init.method ?? 'GET',
      headers: {
        accept: 'application/json',
        'content-type': 'application/json',
        'accept-language': locale,
      },
      ...(init.body === undefined ? {} : { body: JSON.stringify(init.body) }),
      cache: 'no-store',
      signal: AbortSignal.timeout(TIMEOUT_MS),
    })
    payload = await response.json()
  } catch {
    return { ok: false, code: 'API_UNAVAILABLE' }
  }

  if (!response.ok) return { ok: false, code: parseApiError(payload) }

  const parsed = schema.safeParse(payload)
  return parsed.success
    ? { ok: true, data: parsed.data }
    : { ok: false, code: 'UNEXPECTED_RESPONSE' }
}
