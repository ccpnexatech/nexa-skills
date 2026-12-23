import { useEffect } from 'react'
import { View } from 'react-native'
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated'

interface Props {
  label: string
  rows?: number
}

/** Rows in the shape of the list. One animation moves them all, and only the opacity changes. */
export function Skeleton({ label, rows = 3 }: Props) {
  const opacity = useSharedValue(1)
  const style = useAnimatedStyle(() => ({ opacity: opacity.value }))

  useEffect(() => {
    opacity.set(withRepeat(withTiming(0.45, { duration: 1_400 }), -1, true))
  }, [opacity])

  return (
    <View accessible accessibilityLabel={label}>
      <Animated.View style={style}>
        {Array.from({ length: rows }, (_, index) => `row-${index}`).map((row) => (
          <View key={row} className="mb-3 h-20 rounded-control bg-soft" />
        ))}
      </Animated.View>
    </View>
  )
}
