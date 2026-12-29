---
name: mobile-expo-feature
description: "Add or change a feature in an Expo and React Native app that follows the mobile-expo template: route, container, screen, queries, model and tests. Use for a new screen, form or list (\"nova tela no app\")."
license: MIT
metadata:
  category: build
  templates: mobile-expo
---

# Feature in the Expo app

Expo changes with every SDK. Read the version in `package.json` and that version's documentation before using an Expo API.

## Where things go

```
src/app/                       routes only: parameters and navigation
src/features/<name>/
  model.ts                     types, schemas and pure rules
  api.ts                       HTTP calls
  queries.ts                   React Query hooks and keys
  containers/<name>-container  connects data to a screen
  screens/<name>-screen        layout, receives everything by props
  components/                  parts used only by this feature
src/shared/                    what two or more features need
```

A feature never imports another feature. What both need moves to `shared`. `npm run architecture` enforces this.

## Steps

1. Search `shared` and the feature for something that already does the job.
2. `model.ts`: zod schema for what the API returns, and pure rules with tests.
3. `api.ts` and `queries.ts`. A mutation invalidates the keys it changed.
4. Screen by props. For the gesture, sheet and confirmation, follow `mobile-app-ui`. Use the patterns of a phone and not of a web page: list from edge to edge, bottom sheet, swipe, action near the thumb. Design loading, empty, error, refreshing and offline, not only the filled state.
5. Container, then a thin route.
6. Test the container with a fake `fetch`: success, an API refusal, and invalid input.

## Rules

- Server data lives in React Query, not in `useState` or a global store.
- `useEffect` is for syncing with something outside React. Derived values are calculated during render, and reactions to a tap go in the handler.
- Long or growing lists use `FlatList` with a stable key.
- Interface comes from the shared components, tokens and sentences, as `shared-components` says.
- Every touchable has a role, a label and at least 44 by 44 points. Color is never the only signal.
- Tokens belong in `expo-secure-store`. `EXPO_PUBLIC_` values are visible to anyone with the app.
- Errors appear beside the field, or in the list, and say how to fix them. No empty `catch`.

## Example

Request: "open one appointment". The query lives beside the others, with its own key under the same prefix, so scheduling refreshes both:

```ts
// src/features/appointments/queries.ts
export function useAppointment(id: string) {
  const { locale } = useText()
  return useQuery({
    queryKey: [...appointmentsKey, id],
    queryFn: () => fetchAppointment(id, locale),
  })
}
```

```tsx
// src/app/agendamento/[id].tsx: the route only reads the parameter
import { useLocalSearchParams } from 'expo-router'
import { AppointmentContainer } from '@/features/appointments/containers/appointment-container'

export default function AppointmentRoute() {
  const { id } = useLocalSearchParams<{ id: string }>()
  return <AppointmentContainer id={id} />
}
```

## Done

`npm run check` passes, and the flow was opened on a device or emulator with large text and without network. If you could not run a device, say so.
