import type { ReactNode } from 'react'
import { Pressable, type PressableProps } from 'react-native'
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'

const FAST = { duration: 120 }

interface Props extends PressableProps {
  children: ReactNode
}

/**
 * Answers the finger at once. It changes only the scale and runs outside JavaScript, so it stays
 * smooth while the app works. Reanimated turns it off when the phone asks for less motion.
 */
export function PressScale({ children, ...pressable }: Props) {
  const scale = useSharedValue(1)
  const style = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }))

  return (
    <Pressable
      accessibilityRole="button"
      {...pressable}
      onPressIn={() => scale.set(withTiming(0.97, FAST))}
      onPressOut={() => scale.set(withTiming(1, FAST))}
    >
      <Animated.View style={style}>{children}</Animated.View>
    </Pressable>
  )
}
