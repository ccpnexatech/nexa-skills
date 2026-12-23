import { Text, View } from 'react-native'

const initials = (name: string) =>
  name
    .split(' ')
    .filter((part) => /^\p{Lu}|^\d/u.test(part))
    .slice(0, 2)
    .map((part) => part[0])
    .join('')

/** Gives each row a face, so the eye finds it again. The name is always beside it. */
export function Avatar({ name }: { name: string }) {
  return (
    <View
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      className="size-12 items-center justify-center rounded-full bg-soft"
    >
      <Text className="font-semibold text-action text-base">{initials(name) || name[0]}</Text>
    </View>
  )
}
