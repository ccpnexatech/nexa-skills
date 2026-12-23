import { Text, View } from 'react-native'
import Animated, { ZoomIn } from 'react-native-reanimated'
import { useText } from '@/shared/preferences/preferences-provider'
import { Button } from '@/shared/ui/button'
import { CARD } from '@/shared/ui/card'
import { Icon } from '@/shared/ui/icon'
import { type Appointment, formatWhen } from '../model'

interface Props {
  appointment: Appointment
  onAgain: () => void
}

/** People remember the end: say what was done, then offer the next step. */
export function BookedCard({ appointment, onAgain }: Props) {
  const text = useText()
  return (
    <View className={`gap-6 ${CARD}`}>
      <Animated.View entering={ZoomIn.duration(240)} className="self-start">
        <View className="size-14 items-center justify-center rounded-control bg-action">
          <Icon name="check" size={32} className="text-on-action" />
        </View>
      </Animated.View>
      <View accessibilityLiveRegion="polite" className="gap-2">
        <Text accessibilityRole="header" className="font-display text-ink text-xl">
          {text.t('booking.done')}
        </Text>
        <Text className="text-base text-muted">
          {appointment.customerName}, {formatWhen(appointment.startsAt, text)}
        </Text>
      </View>
      <Button label={text.t('booking.again')} look="quiet" onPress={onAgain} />
    </View>
  )
}
