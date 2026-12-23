import { Text, View } from 'react-native'
import { Icon, type IconName } from './icon'

export type Tone = 'good' | 'waiting' | 'bad' | 'quiet'

const LOOKS: Record<Tone, { icon: IconName; text: string }> = {
  good: { icon: 'check', text: 'text-action' },
  waiting: { icon: 'clock', text: 'text-ink' },
  bad: { icon: 'alert', text: 'text-danger' },
  quiet: { icon: 'dot', text: 'text-muted' },
}

/** Icon and word, so the meaning never depends on color. */
export function Status({ tone, label }: { tone: Tone; label: string }) {
  const { icon, text } = LOOKS[tone]
  return (
    <View className="flex-row items-center gap-1">
      <Icon name={icon} size={14} className={text} />
      <Text className={`text-sm ${text}`}>{label}</Text>
    </View>
  )
}
