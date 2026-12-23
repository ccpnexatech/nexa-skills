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
  disabled?: boolean
}

export function Button({
  label,
  onPress,
  look = 'action',
  icon,
  busy = false,
  disabled = false,
}: Props) {
  const blocked = busy || disabled
  const { box, text } = LOOKS[look]
  return (
    <PressScale
      accessibilityLabel={label}
      accessibilityState={{ busy, disabled: blocked }}
      disabled={blocked}
      onPress={onPress}
    >
      <View
        className={`min-h-14 flex-row items-center justify-center gap-2 rounded-2xl px-5 ${box} ${blocked ? 'opacity-50' : ''}`}
      >
        {icon ? <Icon name={icon} className={text} /> : null}
        <Text className={`font-semibold text-base ${text}`}>{label}</Text>
      </View>
    </PressScale>
  )
}
