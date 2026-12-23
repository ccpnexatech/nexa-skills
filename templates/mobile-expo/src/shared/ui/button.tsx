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
      className={`min-h-12 items-center justify-center rounded-lg bg-accent px-4 ${busy ? 'opacity-60' : ''}`}
    >
      <Text className="font-semibold text-base text-night">{label}</Text>
    </Pressable>
  )
}
