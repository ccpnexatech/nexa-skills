import { useEffect } from 'react'
import { Text, useWindowDimensions, View } from 'react-native'
import { Gesture, GestureDetector } from 'react-native-gesture-handler'
import Animated, {
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated'
import { scheduleOnRN } from 'react-native-worklets'
import { touch } from '@/shared/feedback/touch'
import { useText } from '@/shared/preferences/preferences-provider'
import { Button } from '@/shared/ui/button'
import type { AttentionItem } from '../model'

const THRESHOLD = 110
const BASE = { duration: 180 }
/** Where the next card waits, and from where it comes forward. */
const BEHIND = { scale: 0.93, y: 18 }

interface Props {
  items: AttentionItem[]
  action: string
  onDone: (item: AttentionItem) => void
  onLater: (item: AttentionItem) => void
}

/** One thing at a time. The card leaves with the finger, and the next is already behind it. */
export function SwipeDeck({ items, action, onDone, onLater }: Props) {
  const [first, ...others] = items
  if (!first) return null

  const [second] = others

  return (
    <View>
      {second ? (
        <View
          accessibilityElementsHidden
          importantForAccessibility="no-hide-descendants"
          pointerEvents="none"
          style={{ transform: [{ translateY: BEHIND.y }, { scale: BEHIND.scale }] }}
          className="absolute inset-0 overflow-hidden rounded-3xl opacity-80"
        >
          <CardBody item={second} action={action} onDone={() => undefined} />
        </View>
      ) : null}
      <TopCard
        key={first.id}
        item={first}
        action={action}
        onDone={() => onDone(first)}
        onLater={others.length > 0 ? () => onLater(first) : null}
      />
    </View>
  )
}

interface CardProps {
  item: AttentionItem
  action: string
  onDone: () => void
  /** Null when it is the only one left. */
  onLater: (() => void) | null
}

function TopCard({ item, action, onDone, onLater }: CardProps) {
  const { t } = useText()
  const { width } = useWindowDimensions()
  const x = useSharedValue(0)
  const armed = useSharedValue(false)
  const front = useSharedValue(0)
  const canWait = onLater !== null

  const finish = (toRight: boolean) => (toRight ? onDone() : onLater?.())

  const pan = Gesture.Pan()
    .activeOffsetX([-10, 10])
    .failOffsetY([-14, 14])
    .onUpdate(({ translationX }) => {
      const allowed = translationX > 0 || canWait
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
      x.set(
        withTiming(toRight ? width * 1.2 : -width * 1.2, BASE, () => {
          scheduleOnRN(finish, toRight)
        }),
      )
    })

  useEffect(() => front.set(withTiming(1, BASE)), [front])

  const card = useAnimatedStyle(() => ({
    transform: [
      { translateY: interpolate(front.get(), [0, 1], [BEHIND.y, 0]) },
      { scale: interpolate(front.get(), [0, 1], [BEHIND.scale, 1]) },
      { translateX: x.get() },
      { rotate: `${interpolate(x.get(), [-width, width], [-10, 10])}deg` },
    ],
  }))

  return (
    <GestureDetector gesture={pan}>
      <Animated.View style={card}>
        <View
          accessibilityActions={canWait ? [{ name: 'later', label: t('deck.later') }] : []}
          onAccessibilityAction={() => onLater?.()}
        >
          <CardBody item={item} action={action} onDone={onDone} />
        </View>
      </Animated.View>
    </GestureDetector>
  )
}

function CardBody({ item, action, onDone }: Pick<CardProps, 'item' | 'action' | 'onDone'>) {
  return (
    <View className="gap-6 rounded-3xl bg-surface p-5">
      <View className="min-h-20 gap-1">
        <Text className="font-display text-ink text-lg">{item.title}</Text>
        <Text className="text-base text-muted">{item.detail}</Text>
      </View>
      <Button label={action} icon="check" onPress={onDone} />
    </View>
  )
}
