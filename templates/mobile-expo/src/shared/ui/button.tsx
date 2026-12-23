import { Pressable, Text } from 'react-native'

interface Props {
  label: string
  onPress: () => void
  busy?: boolean
}

export function Button({ label, onPress, busy = false }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ busy, disabled: busy }}
      disabled={busy}
      onPress={onPress}
      className={`min-h-14 items-center justify-center rounded-control bg-action px-4 active:opacity-80 ${busy ? 'opacity-60' : ''}`}
    >
      <Text className="font-semibold text-base text-on-action">{label}</Text>
    </Pressable>
  )
}
