import { Text, TextInput, type TextInputProps, View } from 'react-native'
import { Icon } from './icon'

interface Props extends TextInputProps {
  label: string
  error?: string | undefined
}

/** Label always visible, and the problem right under the field that has it. */
export function Field({ label, error, ...input }: Props) {
  return (
    <View className="gap-2">
      <Text className="font-medium text-base text-ink">{label}</Text>
      <TextInput
        accessibilityLabel={label}
        accessibilityHint={error}
        className={`min-h-14 rounded-control border px-4 text-base text-ink ${
          error ? 'border-danger bg-danger-soft' : 'border-edge bg-page focus:border-action'
        }`}
        {...input}
      />
      {error ? (
        <View className="flex-row gap-2">
          <Icon name="alert" className="text-danger" />
          <Text accessibilityRole="alert" className="flex-1 text-danger text-sm">
            {error}
          </Text>
        </View>
      ) : null}
    </View>
  )
}
