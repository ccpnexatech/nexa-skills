import { Text, View } from 'react-native'

/** The base of every block of content. One level only: a card never goes inside another. */
export const CARD = 'rounded-card border border-line bg-surface p-6'

export function EmptyState({ title, hint }: { title: string; hint: string }) {
  return (
    <View className={`gap-1 ${CARD}`}>
      <Text className="font-semibold text-base text-ink">{title}</Text>
      <Text className="text-base text-muted">{hint}</Text>
    </View>
  )
}
