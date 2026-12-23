# Design system

*[Português](README.md)*

One base for the website, the app and the APIs. Change it here and it changes everywhere.

| File | What it holds | Who uses it |
|---|---|---|
| `themes.json` | six main colors, in HSB | website and app |
| `palette.js` | calculates the 16 tones of each theme, light and dark | website and app |
| `tailwind-preset.js` | colors, type sizes, corners and motion times | website and app |
| `icons.json` | one set of icons with one stroke | website and app |
| `locales/*.json` | every sentence, in Portuguese, English and Spanish | website, app and APIs (the error ones) |
| `text.ts` | sentences, plurals, numbers, money and dates in each language | website and app |

After a change: `node scripts/sync-design-system.mjs`. CI fails when the copies differ.

## Components

The name and the role are the same on the website and in the app.

| Component | Use it to | Not to |
|---|---|---|
| `Button` | do something. One `look="action"` per section; the rest is `quiet` | move between pages (use a link) |
| `Field` | ask for one thing, with a visible label and the problem below | hide the instruction inside the field |
| `EmptyState` | teach the first step when there is nothing | only say "empty" |
| `ProblemNotice` | say something failed, with the way out beside it | say that something worked |
| `Icon` | support a word | replace the word |

Website only:

| Component | Use it for |
|---|---|
| `Status` | the state of a record: always an icon and a word |
| `Tabs` | views of the same subject, up to five |
| `UndoNotice` with `useUndoable` | every change that can be undone. No "are you sure?" needed |
| `Tooltip` | an extra detail. Never the only way to read the data |
| `AvatarStack` | who takes part |

App only:

| Component | Use it for |
|---|---|
| `LargeTitleList` | every list screen: the large title shrinks into the bar on scroll |
| `BottomSheet` | details, choices and short forms. Closes by dragging |
| `SwipeRow` | the most common action of a row. Touching the row offers the same action |
| `SwipeDeck` | what is waiting, one at a time |
| `FilterBar` | filtering a list, sliding sideways |
| `ListGroup`, `ChoiceRow`, `InfoRow` | preferences and details, in rows |
| `UndoSnackbar` | undoing, near the thumb |

Need a new component? Create it only when a second screen asks for the same thing. It is born with every state: normal, focus, pressed, busy, empty and error.

## Behavior

**Website**
- Language, color and appearance are kept in cookies and read on the server. The page arrives ready, without a flash.
- Everything works by keyboard. What can be dragged also has arrows.
- The table becomes cards on a phone, and the planner becomes a list per day.
- The form keeps what was typed when something fails, and the focus goes to the first problem.

**App**
- It is not the website on a small screen. Lists go from edge to edge, without bordered cards, and the main action is at the bottom.
- Nobody types a date: day and time are buttons. One question at a time.
- Every gesture has an equivalent touch and an action for screen readers.
- The phone vibrates lightly when letting go will do something.
- Choices are saved on the device. The first time, they follow the phone's language and theme.
- A touch is answered at once.
- Pulling the list refreshes it. The keyboard does not cover the field and leaves on scroll.
- Navigation is in the bottom bar, near the thumb.

**APIs**
- Every error has the same shape: `{ "error": { "code", "message" } }`. Validation adds `fields`, in English, for whoever integrates.
- The `code` never changes; the `message` follows the `Accept-Language` header. The screen picks the sentence by the `code`.
- Dates leave as instants and money as cents. The screen formats them, in the person's language and timezone.
- Details of an internal error stay in the log and never reach the client.

## Themes

Each theme is one main color. The accent, light and dark versions come from the golden ratio (when the accent lands on green, which reads as "done", the angle goes to the other side), and backgrounds are mixes of them. Red exists only for what went wrong, always with an icon and a word.

To create a theme: add the color to `themes.json`, its name to `palette.d.ts` and the sentence `theme.<name>` in the three languages. Tests measure the contrast of every theme in both modes.

## Languages

No sentence lives inside a component; a test enforces it. Use `t('key', { values })`. For plurals, create `key.one` and `key.other` and pass `n`.

For a new language: create the file in `locales/`, add it to `LOCALES` and `LOCALE_NAMES` in `text.ts`, to `MESSAGES` in the app, to `LOCALES` in the sync script and to the list in `ChooseLanguage.php`. The sample texts of each system are in `src/system/presets`.

## Motion

- Only `transform` and `opacity`, because they do not make the screen calculate the layout again. In the app, Reanimated runs outside JavaScript.
- Three times: `fast` (120 ms), `base` (180 ms) and `slow` (240 ms), always slowing down at the end.
- Animate to answer an action or to show where something came from. Repeated actions and keyboard shortcuts are immediate.
- Whoever asked the device for less motion gets almost none.
