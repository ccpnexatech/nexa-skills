import 'server-only'
import { cookies } from 'next/headers'
import { SEEN_COOKIE, seenFrom } from './seen-cookie'

/**
 * Kept in this device while the template has no accounts. When yours has, keep the list in the account
 * of the person: whoever changes from the computer to the phone does not see everything again.
 */
export async function readSeenTours(): Promise<string[]> {
  return seenFrom((await cookies()).get(SEEN_COOKIE)?.value)
}
