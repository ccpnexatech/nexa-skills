import { Text, View } from 'react-native'
import { Icon, type IconName } from './icon'
import { PressScale } from './press-scale'

/** One "action" per section. Everything else is quiet. */
const LOOKS = {
  action: { box: 'bg-action', text: 'text-on-action' },
  quiet: { box: 'bg-soft', text: 'text-ink' },
} as const

interface Props {
  label: string
  onPress: () => void
  look?: keyof typeof LOOKS
  icon?: IconName
  busy?: boolean
}

export function Button({ label, onPress, look = 'action', icon, busy = false }: Props) {
  const { box, text } = LOOKS[look]
  return (
    <PressScale
      accessibilityLabel={label}
      accessibilityState={{ busy, disabled: busy }}
      disabled={busy}
      onPress={onPress}
    >
      <View
        className={`min-h-14 flex-row items-center justify-center gap-2 rounded-control px-5 ${box} ${busy ? 'opacity-60' : ''}`}
      >
        {icon ? <Icon name={icon} className={text} /> : null}
        <Text className={`font-semibold text-base ${text}`}>{label}</Text>
      </View>
    </PressScale>
  )
}
