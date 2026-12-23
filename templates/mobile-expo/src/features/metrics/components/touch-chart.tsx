import { useState } from 'react'
import { Pressable, Text, View } from 'react-native'
import { touch } from '@/shared/feedback/touch'
import { useText } from '@/shared/preferences/preferences-provider'
import { formatDelta, peakHeadline, percentDelta, type Trend } from '../model'

/** Bars wide enough for a finger. Touching one shows its value, so nothing depends on hover. */
export function TouchChart({ trend }: { trend: Trend }) {
  const text = useText()
  const { points, unit, periods } = trend
  const top = Math.max(...points.flatMap(({ current, previous }) => [current, previous]), 1)
  const best = points.findIndex(
    ({ current }) => current === Math.max(...points.map((p) => p.current)),
  )
  const [chosen, setChosen] = useState(best)
  const point = points[chosen]

  return (
    <View className="gap-6 bg-surface px-5 py-6">
      <View className="gap-1">
        <Text accessibilityRole="header" className="font-display text-ink text-lg">
          {peakHeadline(trend, text)}
        </Text>
        <Text className="text-base text-muted">{trend.subject}</Text>
      </View>
      {point ? (
        <View accessibilityLiveRegion="polite">
          <Text className="font-display text-ink text-xl">{text.short(point.current, unit)}</Text>
          <Text className="text-muted text-sm">
            {point.label}, {formatDelta(percentDelta(point.current, point.previous), text)} (
            {periods.previous}: {text.short(point.previous, unit)})
          </Text>
        </View>
      ) : null}
      <View className="h-44 flex-row gap-2">
        {points.map(({ label, current, previous }, index) => (
          <Pressable
            key={label}
            accessibilityRole="button"
            accessibilityLabel={`${label}: ${text.short(current, unit)}`}
            accessibilityState={{ selected: index === chosen }}
            onPress={() => {
              touch.select()
              setChosen(index)
            }}
            className="flex-1 gap-2"
          >
            <View className="flex-1 justify-end">
              <View
                style={{ height: `${(current / top) * 100}%` }}
                className={`rounded-xl ${index === chosen ? 'bg-action' : 'bg-line'}`}
              />
              <View
                style={{ bottom: `${(previous / top) * 100}%` }}
                className="absolute inset-x-1 h-0.5 rounded-full bg-ink"
              />
            </View>
            <Text
              className={`text-center text-sm ${index === chosen ? 'font-semibold text-ink' : 'text-muted'}`}
            >
              {label.slice(0, 3)}
            </Text>
          </Pressable>
        ))}
      </View>
    </View>
  )
}
