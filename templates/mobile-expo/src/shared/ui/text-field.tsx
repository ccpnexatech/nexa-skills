import { Text, TextInput, type TextInputProps, View } from 'react-native'

interface Props extends TextInputProps {
  label: string
}

export function TextField({ label, ...input }: Props) {
  return (
    <View className="gap-2">
      <Text className="font-medium text-base text-ink">{label}</Text>
      <TextInput
        accessibilityLabel={label}
        className="min-h-14 rounded-control border border-line bg-page px-4 text-base text-ink placeholder:text-muted"
        {...input}
      />
    </View>
  )
}
