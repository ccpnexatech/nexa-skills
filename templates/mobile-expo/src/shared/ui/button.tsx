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
      className={`min-h-14 items-center justify-center rounded-control bg-action px-4 ${busy ? 'opacity-60' : ''}`}
    >
      <Text className="font-semibold text-base text-surface">{label}</Text>
    </Pressable>
  )
}
