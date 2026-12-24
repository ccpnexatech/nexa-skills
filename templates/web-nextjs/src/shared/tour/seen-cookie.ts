export const SEEN_COOKIE = 'tours'
const ID = /^[a-z0-9-]{1,50}$/

/** "dashboard.records" becomes a list. Whatever does not look like the name of a tour is left out. */
export const seenFrom = (saved: string | undefined): string[] => [
  ...new Set((saved ?? '').split('.').filter((id) => ID.test(id))),
]

export const withSeen = (saved: string | undefined, id: string): string =>
  seenFrom(`${saved ?? ''}.${id}`)
    .slice(-50)
    .join('.')
