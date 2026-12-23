import type { ReactNode } from 'react'
import { Text, View } from 'react-native'
import { Icon } from './icon'

interface Props {
  message: string
  /** The way out, such as a button to try again. */
  children?: ReactNode
}

export function ProblemNotice({ message, children }: Props) {
  return (
    <View className="gap-4 rounded-control bg-danger-soft p-4">
      <View className="flex-row gap-3">
        <Icon name="alert" className="text-danger" />
        <Text accessibilityRole="alert" className="flex-1 text-base text-ink">
          {message}
        </Text>
      </View>
      {children}
    </View>
  )
}
