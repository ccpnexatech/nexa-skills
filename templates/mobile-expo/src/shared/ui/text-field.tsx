import { Text, TextInput, type TextInputProps, View } from 'react-native'

interface Props extends TextInputProps {
  label: string
  error?: string | undefined
}

/** Label always visible, and the problem right under the field that has it. */
export function TextField({ label, error, ...input }: Props) {
  return (
    <View className="gap-1">
      <Text className="font-medium text-base text-ink">{label}</Text>
      <TextInput
        accessibilityLabel={label}
        accessibilityHint={error}
        className={`min-h-14 rounded-control border px-4 text-base text-ink placeholder:text-muted ${
          error ? 'border-ink bg-accent-soft' : 'border-line bg-page'
        }`}
        {...input}
      />
      {error ? (
        <Text accessibilityRole="alert" className="text-ink text-sm">
          {error}
        </Text>
      ) : null}
    </View>
  )
}
