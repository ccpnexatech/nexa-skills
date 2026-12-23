import { Text, View } from 'react-native'
import { Icon, type IconName } from './icon'

/** What the list says before it has rows: what goes here and how to start. */
export function EmptyState({ icon, title, hint }: { icon: IconName; title: string; hint: string }) {
  return (
    <View className="flex-1 items-center justify-center px-10 py-16">
      <View className="mb-5 size-20 items-center justify-center rounded-full bg-soft">
        <Icon name={icon} size={36} className="text-action" />
      </View>
      <Text className="text-center font-display text-ink text-lg">{title}</Text>
      <Text className="mt-2 text-center text-base text-muted">{hint}</Text>
    </View>
  )
}
