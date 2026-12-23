import { useEffect } from 'react'
import { Text, View } from 'react-native'
import Animated, { FadeInDown, FadeOutDown } from 'react-native-reanimated'
import { useText } from '../preferences/preferences-provider'
import { PressScale } from './press-scale'

const DURATION_MS = 6_000

interface Props {
  history: {
    notice: { id: number; message: string } | null
    undo: () => void
    closeNotice: () => void
  }
}

/** Says what changed, near the thumb, and offers to undo it. */
export function UndoSnackbar({ history: { notice, undo, closeNotice } }: Props) {
  const { t } = useText()
  const id = notice?.id

  useEffect(() => {
    if (!id) return
    const timer = setTimeout(closeNotice, DURATION_MS)
    return () => clearTimeout(timer)
  }, [id, closeNotice])

  if (!notice) return null
  return (
    <Animated.View
      key={notice.id}
      entering={FadeInDown.duration(180)}
      exiting={FadeOutDown.duration(120)}
      style={{ position: 'absolute', left: 12, right: 12, bottom: 12 }}
    >
      <View className="min-h-14 flex-row items-center gap-3 rounded-2xl bg-ink pr-1 pl-5">
        <Text accessibilityLiveRegion="polite" className="flex-1 py-3 text-base text-page">
          {notice.message}
        </Text>
        <PressScale onPress={undo} accessibilityLabel={t('action.undo')}>
          <View className="min-h-12 justify-center px-4">
            <Text className="font-semibold text-base text-page underline">{t('action.undo')}</Text>
          </View>
        </PressScale>
      </View>
    </Animated.View>
  )
}
