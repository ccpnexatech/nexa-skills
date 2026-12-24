'use server'

import { cookies } from 'next/headers'
import { SEEN_COOKIE, withSeen } from './seen-cookie'

const ONE_YEAR = 31_536_000

/** Finished or skipped, it does not open by itself again. */
export async function rememberTour(id: string): Promise<void> {
  const store = await cookies()
  store.set(SEEN_COOKIE, withSeen(store.get(SEEN_COOKIE)?.value, id), {
    maxAge: ONE_YEAR,
    sameSite: 'lax',
    httpOnly: true,
  })
}
