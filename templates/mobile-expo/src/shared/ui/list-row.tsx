import type { ReactNode } from 'react'
import { Pressable, Text, View } from 'react-native'
import { Icon } from './icon'

/** A thin line that starts where the text starts, as phones do. */
export const RowDivider = ({ inset = 20 }: { inset?: number }) => (
  <View style={{ marginLeft: inset }} className="h-px bg-line" />
)

export function ListGroup({ title, children }: { title: string; children: ReactNode }) {
  return (
    <View className="mb-8">
      <Text accessibilityRole="header" className="px-8 pb-2 text-muted text-sm">
        {title}
      </Text>
      <View className="mx-4 overflow-hidden rounded-2xl bg-surface">{children}</View>
    </View>
  )
}

interface ChoiceRowProps {
  label: string
  checked: boolean
  onPress: () => void
  leading?: ReactNode
}

/** One option of a group: the whole row can be touched, and the chosen one has a check. */
export function ChoiceRow({ label, checked, onPress, leading }: ChoiceRowProps) {
  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityLabel={label}
      accessibilityState={{ checked }}
      onPress={onPress}
      className="min-h-14 flex-row items-center gap-4 px-4 active:bg-soft"
    >
      {leading}
      <Text className="flex-1 text-base text-ink">{label}</Text>
      {checked ? <Icon name="check" className="text-action" /> : null}
    </Pressable>
  )
}

export function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <View className="min-h-14 flex-row items-center justify-between gap-4 px-5 py-3">
      <Text className="text-base text-muted">{label}</Text>
      <Text className="shrink text-right font-semibold text-base text-ink">{value}</Text>
    </View>
  )
}
