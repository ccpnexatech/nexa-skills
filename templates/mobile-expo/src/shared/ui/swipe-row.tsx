import type { ReactNode } from 'react'
import { Pressable, Text, useWindowDimensions, View } from 'react-native'
import { Gesture, GestureDetector } from 'react-native-gesture-handler'
import Animated, {
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated'
import { scheduleOnRN } from 'react-native-worklets'
import { touch } from '../feedback/touch'
import { Icon } from './icon'

const THRESHOLD = 96
const BASE = { duration: 180 }

export interface SwipeAction {
  label: string
  run: () => void
}

interface Props {
  /** Read by screen readers, which get the same actions without the gesture. */
  label: string
  /** Swiping to the right. */
  forward?: SwipeAction | undefined
  /** Swiping to the left. */
  back?: SwipeAction | undefined
  onPress: () => void
  children: ReactNode
}

/** A row that moves with the finger. The phone vibrates when letting go will do something. */
export function SwipeRow({ label, forward, back, onPress, children }: Props) {
  const { width } = useWindowDimensions()
  const x = useSharedValue(0)
  const armed = useSharedValue(false)
  // Letting go of a row that moved is not a touch on it.
  const moved = useSharedValue(false)
  const [canForward, canBack] = [Boolean(forward), Boolean(back)]

  const finish = (toRight: boolean) => (toRight ? forward : back)?.run()

  const pan = Gesture.Pan()
    .activeOffsetX([-12, 12])
    .failOffsetY([-12, 12])
    .onBegin(() => {
      moved.set(false)
    })
    .onStart(() => {
      moved.set(true)
    })
    .onUpdate(({ translationX }) => {
      const allowed = translationX > 0 ? canForward : canBack
      // Without an action on that side, the row resists instead of staying still.
      x.set(allowed ? translationX : translationX / 6)
      const passed = allowed && Math.abs(translationX) > THRESHOLD
      if (passed !== armed.get()) {
        armed.set(passed)
        if (passed) scheduleOnRN(touch.threshold)
      }
    })
    .onEnd(() => {
      if (!armed.get()) {
        x.set(withTiming(0, BASE))
        return
      }
      const toRight = x.get() > 0
      armed.set(false)
      x.set(
        withTiming(toRight ? width : -width, BASE, () => {
          scheduleOnRN(finish, toRight)
        }),
      )
    })

  const row = useAnimatedStyle(() => ({ transform: [{ translateX: x.get() }] }))
  const forwardStyle = useAnimatedStyle(() => ({ opacity: x.get() > 0 ? 1 : 0 }))
  const backStyle = useAnimatedStyle(() => ({ opacity: x.get() < 0 ? 1 : 0 }))
  // The icon grows with the distance and is whole when letting go will do something.
  const icon = useAnimatedStyle(() => ({
    transform: [{ scale: interpolate(Math.abs(x.get()), [0, THRESHOLD], [0.6, 1], 'clamp') }],
  }))
  const actions = [
    ...(forward ? [{ name: 'forward', label: forward.label }] : []),
    ...(back ? [{ name: 'back', label: back.label }] : []),
  ]

  return (
    <View className="overflow-hidden">
      <Animated.View style={[{ position: 'absolute', inset: 0 }, forwardStyle]}>
        <View className="flex-1 flex-row items-center gap-2 bg-action px-5">
          <Animated.View style={icon}>
            <Icon name="later" className="text-on-action" />
          </Animated.View>
          <Text className="font-semibold text-base text-on-action">{forward?.label}</Text>
        </View>
      </Animated.View>
      <Animated.View style={[{ position: 'absolute', inset: 0 }, backStyle]}>
        <View className="flex-1 flex-row items-center justify-end gap-2 bg-soft px-5">
          <Text className="font-semibold text-base text-ink">{back?.label}</Text>
          <Animated.View style={icon}>
            <Icon name="earlier" className="text-ink" />
          </Animated.View>
        </View>
      </Animated.View>
      <GestureDetector gesture={pan}>
        <Animated.View style={row}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={label}
            accessibilityActions={actions}
            onAccessibilityAction={({ nativeEvent }) =>
              finish(nativeEvent.actionName === 'forward')
            }
            onPress={() => {
              if (!moved.get()) onPress()
            }}
            className="bg-surface active:bg-soft"
          >
            {children}
          </Pressable>
        </Animated.View>
      </GestureDetector>
    </View>
  )
}
