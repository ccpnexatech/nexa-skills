import { Text, View } from 'react-native'
import { touch } from '@/shared/feedback/touch'
import { useText } from '@/shared/preferences/preferences-provider'
import { PressScale } from '@/shared/ui/press-scale'
import { formatTime, isMorning } from '../model'

interface Props {
  slots: Date[]
  chosen: Date | null
  onChoose: (slot: Date) => void
}

export function SlotGrid({ slots, chosen, onChoose }: Props) {
  const { t } = useText()
  const parts = [
    { label: t('booking.morning'), slots: slots.filter(isMorning) },
    { label: t('booking.afternoon'), slots: slots.filter((slot) => !isMorning(slot)) },
  ].filter((part) => part.slots.length > 0)

  if (parts.length === 0) {
    return <Text className="px-5 py-8 text-base text-muted">{t('booking.full')}</Text>
  }
  return parts.map((part) => (
    <View key={part.label} className="gap-3 px-5">
      <Text className="font-semibold text-base text-ink">{part.label}</Text>
      <View className="-m-1 flex-row flex-wrap">
        {part.slots.map((slot) => (
          <Slot
            key={slot.getTime()}
            slot={slot}
            selected={slot.getTime() === chosen?.getTime()}
            onPress={() => {
              touch.select()
              onChoose(slot)
            }}
          />
        ))}
      </View>
    </View>
  ))
}

interface SlotProps {
  slot: Date
  selected: boolean
  onPress: () => void
}

function Slot({ slot, selected, onPress }: SlotProps) {
  const text = useText()
  return (
    <View className="w-1/4 p-1">
      <PressScale
        accessibilityLabel={formatTime(slot, text)}
        accessibilityState={{ selected }}
        onPress={onPress}
      >
        <View
          className={`min-h-12 items-center justify-center rounded-xl ${selected ? 'bg-action' : 'bg-soft'}`}
        >
          <Text className={`text-base ${selected ? 'font-semibold text-on-action' : 'text-ink'}`}>
            {formatTime(slot, text)}
          </Text>
        </View>
      </PressScale>
    </View>
  )
}
