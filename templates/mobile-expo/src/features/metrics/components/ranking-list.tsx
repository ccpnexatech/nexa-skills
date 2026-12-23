import { Text, View } from 'react-native'
import { useText } from '@/shared/preferences/preferences-provider'
import { type Ranking, rankingHeadline } from '../model'

export function RankingList({ ranking }: { ranking: Ranking }) {
  const text = useText()
  const ordered = [...ranking.bars].sort((one, other) => other.value - one.value)
  const top = Math.max(ordered[0]?.value ?? 0, 1)

  return (
    <View className="bg-surface px-5 py-6">
      <Text accessibilityRole="header" className="font-display text-ink text-lg">
        {rankingHeadline(ranking, text)}
      </Text>
      <Text className="mt-1 mb-5 text-base text-muted">{ranking.subject}</Text>
      {ordered.map(({ label, value }) => (
        <View key={label} accessible className="mb-5 gap-2">
          <View className="flex-row justify-between">
            <Text className="text-base text-ink">{label}</Text>
            <Text className="font-semibold text-base text-ink">
              {text.short(value, ranking.unit)}
            </Text>
          </View>
          <View className="h-2 rounded-full bg-soft">
            <View
              style={{ width: `${(value / top) * 100}%` }}
              className="h-2 rounded-full bg-quiet"
            />
          </View>
        </View>
      ))}
    </View>
  )
}
