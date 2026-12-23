import { ScrollView, Text, View } from 'react-native'
import { useText } from '@/shared/preferences/preferences-provider'
import { Status } from '@/shared/ui/status'
import { formatDelta, goalState, type Kpi, percentDelta } from '../model'

const WIDTH = 232

/** Slides from edge to edge, and the next card shows that there is more. */
export function KpiStrip({ kpis }: { kpis: Kpi[] }) {
  const text = useText()
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      snapToInterval={WIDTH + 12}
      decelerationRate="fast"
      contentContainerStyle={{ paddingHorizontal: 20, gap: 12 }}
    >
      {kpis.map((kpi) => {
        const { met, text: state } = goalState(kpi, text)
        const delta = formatDelta(percentDelta(kpi.current, kpi.previous), text)
        return (
          <View
            key={kpi.label}
            accessible
            style={{ width: WIDTH }}
            className="gap-1 rounded-3xl bg-surface p-5"
          >
            <Text className="text-base text-muted">{kpi.label}</Text>
            <View className="mb-1 flex-row items-baseline gap-2">
              <Text className="font-display text-2xl text-ink">
                {text.short(kpi.current, kpi.unit)}
              </Text>
              <Text className="text-muted text-sm">{delta}</Text>
            </View>
            <Status tone={met ? 'good' : 'bad'} label={state} />
          </View>
        )
      })}
    </ScrollView>
  )
}
