---
name: verify-mobile-release
description: "Check an app, its server and its database before and after a release: fresh install, old version still working, migrations, seeds, limits on a shared network, and what to say about what was not proven. Use before publishing an app or when a release broke in production (\"pode publicar?\", \"revalida tudo do zero\", \"funciona aqui e no celular não\"). To commit, open a pull request and merge, use workflow-ship-change."
license: MIT
metadata:
  category: deliver
  templates: mobile-expo backend-nestjs backend-laravel
---

# Verify a mobile release

An installed app cannot be recalled. People stay on the old version for weeks while the server and the database are already new. Check the three together.

## 1. Start from nothing

- Clone into an empty folder, install from the lockfile and run the whole check. A local folder hides uncommitted files and old caches.
- Install the release build on a phone or emulator **without data**. Open it signed out. The first screen must be the intended one: with protected routes, say where each group sends who cannot enter. In a browser the address hides this fault.
- Then the other start: update over the previous version, signed in, with data saved.
- Repeat the main path in airplane mode, with the largest letter and with the screen reader.

## 2. Database

| Rule | What breaks without it |
|---|---|
| A migration only adds. Removing is another release, later | the old app, still installed |
| Never edit one that already ran | the checksum, or two databases that differ |
| New column, new permission for the server role | the list fails while the health check says "ok" |
| Seeds run twice in a test that counts the rows left | copies at every deploy: a `before insert` trigger fires even with `on conflict do nothing` |
| A test database gets the same step as production | the feature works in one place only |

## 3. People in the same place

A request limit by address treats a whole venue, school or office as one person. Count by session, keep a high ceiling by address, and a low limit for routes that send messages. Test with several devices behind one network, and with many people **signing in** in the same minute.

```js
/** Who pays for this request: the session, as a digest, or the address of who has not signed in. */
import { createHash } from 'node:crypto'

export function whoAsks(address, authorization) {
  if (!authorization) return `address:${address}`
  return `person:${createHash('sha256').update(authorization).digest('hex')}`
}
```

An invented session gets a new quota, so the ceiling by address is what stops abuse.

## 4. Publish in order

1. Database and server. Confirm the migration in the deploy log, then read the data, not only the health route.
2. App, pointing to that server. Confirm that the file exists on the download page.
3. Look at the errors of the first minutes.

Write how to go back before starting: server to the previous version, database forward with a new migration, app with a higher version.

## 5. When the device test fails

Read the log before changing code. Make the test print what was on the screen at the moment of the failure: the download of artifacts may be blocked. Separate three causes: the product, the test, and the machine. "No runner available" is not a failure of the app, and it is not proof that it works either.

## Example

Weak: "Everything validated and published."

Better (invented numbers):

> Published: server and database, migration 22 applied, event list answering with 9 events.
> Proven on Android: open, join and ticket offline, 3 of 3.
> Not proven: iPhone. The queue gave no machine, so the last green run is of the previous version.
> Depends on you: store accounts.

## Check

1. Did the previous version of the app work against the new database?
2. Did you read one real record after the deploy?
3. Does every "works" in the report point to a run, a log or a picture of **this** version?
