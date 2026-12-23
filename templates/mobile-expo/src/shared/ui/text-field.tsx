import { Text, TextInput, type TextInputProps, View } from 'react-native'

interface Props extends TextInputProps {
  label: string
}

export function TextField({ label, ...input }: Props) {
  return (
    <View className="gap-1">
      <Text className="font-medium text-ink text-sm">{label}</Text>
      <TextInput
        accessibilityLabel={label}
        className="min-h-12 rounded-lg border border-ink/25 bg-ink/5 px-3 text-base text-ink placeholder:text-ink/60"
        {...input}
      />
    </View>
  )
}
