import type { JSX, ReactNode } from 'react'
import { type ListRenderItem, Text, View } from 'react-native'
import Animated, {
  interpolate,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useSharedValue,
} from 'react-native-reanimated'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

const BAR = 48

interface Props<Item> {
  title: string
  data: Item[]
  keyOf: (item: Item) => string
  renderItem: ListRenderItem<Item>
  /** Below the title, and scrolls away with it: search, filters, a hint. */
  header?: ReactNode
  /** On the left of the bar, such as a button to go back. */
  left?: ReactNode
  empty?: JSX.Element
  /** Space at the end, so the last row is not behind a floating button. */
  bottomSpace?: number
  refreshing?: boolean
  onRefresh?: () => void
}

/**
 * The screen of a list on a phone: a large title that shrinks into the bar while the list moves.
 * The rows go from edge to edge, and only opacity and position are animated.
 */
export function LargeTitleList<Item>(props: Props<Item>) {
  const { top } = useSafeAreaInsets()
  const offset = useSharedValue(0)
  const onScroll = useAnimatedScrollHandler((event) => {
    offset.set(event.contentOffset.y)
  })
  const small = useAnimatedStyle(() => ({
    opacity: interpolate(offset.get(), [28, 48], [0, 1], 'clamp'),
    transform: [{ translateY: interpolate(offset.get(), [28, 48], [8, 0], 'clamp') }],
  }))
  const line = useAnimatedStyle(() => ({
    opacity: interpolate(offset.get(), [28, 48], [0, 1], 'clamp'),
  }))

  return (
    <View className="flex-1 bg-surface">
      <View style={{ paddingTop: top }} className="z-10 bg-surface">
        <View style={{ height: BAR }} className="justify-center">
          <Animated.View style={small}>
            <Text numberOfLines={1} className="px-16 text-center font-semibold text-base text-ink">
              {props.title}
            </Text>
          </Animated.View>
          <View className="absolute left-2">{props.left}</View>
        </View>
        <Animated.View style={line}>
          <View className="h-px bg-line" />
        </Animated.View>
      </View>
      <Animated.FlatList
        data={props.data}
        keyExtractor={props.keyOf}
        renderItem={props.renderItem}
        onScroll={onScroll}
        scrollEventThrottle={16}
        ListHeaderComponent={
          <View className="pb-2">
            <Text accessibilityRole="header" className="px-5 pb-3 font-display text-2xl text-ink">
              {props.title}
            </Text>
            {props.header}
          </View>
        }
        ListEmptyComponent={props.empty ?? <View />}
        refreshing={props.refreshing ?? false}
        {...(props.onRefresh ? { onRefresh: props.onRefresh } : {})}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        contentContainerStyle={{ paddingBottom: props.bottomSpace ?? 24, flexGrow: 1 }}
      />
    </View>
  )
}
