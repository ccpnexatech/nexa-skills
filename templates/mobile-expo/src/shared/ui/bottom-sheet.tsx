import { type ReactNode, useCallback, useEffect } from 'react'
import { KeyboardAvoidingView, Modal, Platform, Pressable, View } from 'react-native'
import { Gesture, GestureDetector, GestureHandlerRootView } from 'react-native-gesture-handler'
import Animated, {
  Easing,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { scheduleOnRN } from 'react-native-worklets'
import { ThemeScope, useText } from '../preferences/preferences-provider'

const HIDDEN = 900
/** Leaving is faster than arriving. */
const LEAVING = { duration: 180, easing: Easing.in(Easing.cubic) }
const SLOW = { duration: 240, easing: Easing.out(Easing.cubic) }

interface Props {
  onClose: () => void
  children: ReactNode
}

/** Comes up from the bottom, near the thumb. Goes away by dragging, touching outside or going back. */
export function BottomSheet({ onClose, children }: Props) {
  const { t } = useText()
  const { bottom } = useSafeAreaInsets()
  const position = useSharedValue(HIDDEN)

  useEffect(() => position.set(withTiming(0, SLOW)), [position])

  const close = useCallback(() => {
    position.set(
      withTiming(HIDDEN, LEAVING, () => {
        scheduleOnRN(onClose)
      }),
    )
  }, [position, onClose])

  const drag = Gesture.Pan()
    .activeOffsetY(8)
    .onUpdate(({ translationY }) => {
      position.set(Math.max(0, translationY))
    })
    .onEnd(({ translationY, velocityY }) => {
      if (translationY > 120 || velocityY > 900) scheduleOnRN(close)
      else position.set(withTiming(0, SLOW))
    })

  const sheet = useAnimatedStyle(() => ({ transform: [{ translateY: position.get() }] }))
  const shade = useAnimatedStyle(() => ({
    opacity: interpolate(position.get(), [0, HIDDEN / 2], [1, 0], 'clamp'),
  }))

  return (
    <Modal transparent statusBarTranslucent animationType="none" onRequestClose={close}>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <ThemeScope>
          <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={{ flex: 1, justifyContent: 'flex-end' }}
          >
            <Animated.View style={[{ position: 'absolute', inset: 0 }, shade]}>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={t('action.close')}
                onPress={close}
                className="flex-1 bg-hero-soft/70"
              />
            </Animated.View>
            <Animated.View style={[{ maxHeight: '92%' }, sheet]}>
              <View
                style={{ paddingBottom: Math.max(bottom, 16) }}
                className="rounded-t-3xl bg-surface"
              >
                <GestureDetector gesture={drag}>
                  <View className="h-8 items-center justify-center">
                    <View className="h-1.5 w-10 rounded-full bg-line" />
                  </View>
                </GestureDetector>
                {children}
              </View>
            </Animated.View>
          </KeyboardAvoidingView>
        </ThemeScope>
      </GestureHandlerRootView>
    </Modal>
  )
}
