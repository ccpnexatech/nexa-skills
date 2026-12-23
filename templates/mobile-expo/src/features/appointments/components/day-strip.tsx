import { ScrollView, Text, View } from 'react-native'
import { touch } from '@/shared/feedback/touch'
import { useText } from '@/shared/preferences/preferences-provider'
import { PressScale } from '@/shared/ui/press-scale'
import { formatDay } from '../model'

interface Props {
  days: Date[]
  chosen: Date
  now: Date
  onChoose: (day: Date) => void
}

/** The next days, to touch. Nobody types a date on a phone. */
export function DayStrip({ days, chosen, now, onChoose }: Props) {
  const text = useText()
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ paddingHorizontal: 20, gap: 8 }}
    >
      {days.map((day) => {
        const selected = day.getTime() === chosen.getTime()
        const tone = selected ? 'text-on-action' : 'text-ink'
        return (
          <PressScale
            key={day.getTime()}
            accessibilityLabel={formatDay(day, now, text)}
            accessibilityState={{ selected }}
            onPress={() => {
              touch.select()
              onChoose(day)
            }}
          >
            <View
              className={`h-20 w-16 items-center justify-center gap-0.5 rounded-2xl ${selected ? 'bg-action' : 'bg-soft'}`}
            >
              <Text className={`text-sm ${tone}`}>
                {text.date(day, { weekday: 'short' }).replace('.', '')}
              </Text>
              <Text className={`font-display text-lg ${tone}`}>{day.getDate()}</Text>
            </View>
          </PressScale>
        )
      })}
    </ScrollView>
  )
}
