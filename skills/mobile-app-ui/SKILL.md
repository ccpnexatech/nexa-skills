---
name: mobile-app-ui
description: "Design the interface and gestures of a phone app: what each screen answers, thumb reach, swipe, drag, hold and slide, sheets, confirmation, haptics and motion. Use when a screen feels like a website on a phone, or to choose a gesture (\"parece site\", \"cara de app\", \"arrastar\", \"segurar para excluir\"). To build the route, data and tests in Expo, use mobile-expo-feature."
license: MIT
metadata:
  category: polish
  templates: mobile-expo
---

# Mobile app interface

An app is used standing up, with one hand, in short looks. Each screen answers one question of that moment, and every touch answers back.

## 1. Name the moment

Write who holds the phone, where, and what they need in the next minute. It decides the first screen.

| Moment | The first screen shows | It leaves out |
|---|---|---|
| Before | what exists, when, what it asks of me | account, settings |
| During | now, next, and the one action | discovery, promotion |
| After | what was done, what is left for me | the whole history |

When time matters, draw time: a "now" mark on a line reads faster than a list of hours. Things that happen together share one scale.

## 2. Compose

- One question, one large answer, one main action near the thumb. The rest is small.
- Lists go from edge to edge, with a thin line. A card is for something that can be picked up, opened or moved alone.
- Three to five tabs. A tab shows places, never actions. Icon and word by default. Icons alone only for shapes everyone knows, with a name for the screen reader and a label while holding.
- Details of an item open in a sheet, and the list stays where it was. A new task opens a screen.
- Sheet: content first, grabber visible, closes by dragging, by touching outside and by going back.
- A long choice becomes a sentence with replaceable parts ("Remind me **10 minutes** before **every session**"), one part at a time.
- What goes on while the app is closed (a ride, a queue, a session) fits in one line: state, time left, place. That line also serves the lock screen.

## 3. Choose the gesture by its cost

| The action | Use | Not |
|---|---|---|
| Can be undone | one tap, then Undo for 6 s | "Are you sure?" |
| Changes something else too | show the result first ("5 min go to the review"), then Apply | applying while the finger moves |
| Cannot be undone | a confirmation that says what is lost, with the verb on the button | "Are you sure?" with Yes and No |
| Cannot be undone, and repeated by trained staff | hold for 1 to 1.5 s, with the hint in view | a dialog at every item |
| Spends money or sends to others | slide, with amount and recipient in view | a swipe hidden in a list |
| Repeated on many rows | swipe the row | opening each one |
| Picks a time or an amount | drag a ruler that snaps to steps | the keyboard |

One uncommon gesture per screen. A hidden gesture is a shortcut: the same action is also visible as a touch.

## 4. Make the gesture honest

1. **Follow:** the object moves exactly with the finger, from the first pixel.
2. **Announce:** the result appears in proportion to the distance, with a word and not only an icon.
3. **Arm:** at the threshold it changes shape or color once, and the phone vibrates once.
4. **Allow regret:** going back before letting go disarms it.
5. **Finish:** past the threshold, the app completes the way by itself. Before it, the object returns.
6. **Confirm:** the result stays on screen, with Undo when it applies.

## 5. Move with a reason

| What happens | Motion | Time |
|---|---|---|
| Press | scale to 0.97 | 120 ms |
| Selection changes (tab, day) | one highlight glides to the new item | 180 to 220 ms |
| Sheet or screen enters | from where it belongs | 240 to 320 ms |
| The same thing leaves | same way back, faster | two thirds of the entrance |
| Something was chosen or finished | small overshoot, on that object only | 220 ms |
| Data loads | gray shapes with the final size | until it arrives |

- Overshoot is for a small object that stays in place. Something that crosses the screen does not bounce.
- One moving thing per response. If two move, one explains the other.
- Reduced motion keeps the change of state and removes the way. A timer that depends on an animation ending breaks here: time the action itself.
- Sound and vibration repeat what is on screen. Never the only sign.

## 6. Leave out

- Greeting with name and photo at the top, in the place of the answer.
- A floating bar over the last row of the list. Leave space under the list, or fade it.
- Text below 14 px, and status in uppercase of 9 or 10 px.
- A colored block for each number, all with the same weight.
- Phone frames tilted and cut in the presentation: they hide whether the screen works.
- Permission requests before the person sees why.

[references/patterns.md](references/patterns.md) has observed patterns, good and bad, with the reason for each.

## Example

Request: "remove a badge at the gate, hundreds a day, without a dialog". Holding shows the cost of the action, and a short touch explains itself:

```tsx
import { useState } from 'react'
import { Pressable, Text, View } from 'react-native'
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'

const HOLD_MS = 1_200

interface Props {
  label: string
  /** Shown after a short touch: "Keep holding to delete". */
  hint: string
  onConfirm: () => void
}

export function HoldButton({ label, hint, onConfirm }: Props) {
  const filled = useSharedValue(0)
  const [early, setEarly] = useState(false)
  const fill = useAnimatedStyle(() => ({ transform: [{ scaleX: filled.get() }] }))

  return (
    <View className="gap-2">
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={label}
        accessibilityActions={[{ name: 'activate' }]}
        onAccessibilityAction={onConfirm}
        delayLongPress={HOLD_MS}
        onPressIn={() => {
          setEarly(false)
          filled.set(withTiming(1, { duration: HOLD_MS }))
        }}
        onPressOut={() => filled.set(withTiming(0, { duration: 180 }))}
        onPress={() => setEarly(true)}
        onLongPress={onConfirm}
        className="min-h-14 justify-center overflow-hidden rounded-control bg-danger-soft px-5"
      >
        <Animated.View
          style={[{ position: 'absolute', inset: 0, transformOrigin: 'left' }, fill]}
          className="bg-danger/25"
        />
        <Text className="text-center font-semibold text-base text-danger">{label}</Text>
      </Pressable>
      <Text accessibilityLiveRegion="polite" className="min-h-6 text-center text-muted text-sm">
        {early ? hint : ''}
      </Text>
    </View>
  )
}
```

`onLongPress` confirms, not the end of the animation. With reduced motion the bar fills at once, and the person still has to hold. A screen reader confirms with its own activation, so the label must say what is lost: "Remove the badge of Ana". To delete an account, which a person does once, use the confirmation instead.

## Check

On a real phone, or say you could not:

1. Hold it in one hand. Is the main action reachable without changing grip?
2. Look for two seconds and look away. What was the answer of the screen?
3. Start each gesture and give up halfway. Did anything happen?
4. Do each action without its gesture, then with the screen reader.
5. Turn on reduced motion, the largest text and airplane mode, one at a time.
6. Read the smallest text at arm's length, in the sun.
