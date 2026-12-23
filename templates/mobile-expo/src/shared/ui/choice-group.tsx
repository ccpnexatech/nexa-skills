import { vars } from 'nativewind'
import { Text, View } from 'react-native'
import { PressScale } from './press-scale'

export interface Choice<Id extends string> {
  id: Id
  label: string
  /** Colors shown beside the label, to preview a theme. */
  colors?: Record<string, string>
}

interface Props<Id extends string> {
  label: string
  choices: Choice<Id>[]
  chosen: Id
  onChoose: (id: Id) => void
}

/** A few options, all visible. For more than seven, use a list. */
export function ChoiceGroup<Id extends string>({ label, choices, chosen, onChoose }: Props<Id>) {
  return (
    <View accessibilityRole="radiogroup" accessibilityLabel={label} className="gap-3">
      <Text className="font-semibold text-base text-ink">{label}</Text>
      <View className="flex-row flex-wrap gap-2">
        {choices.map((choice) => {
          const checked = choice.id === chosen
          return (
            <PressScale
              key={choice.id}
              accessibilityRole="radio"
              accessibilityLabel={choice.label}
              accessibilityState={{ checked }}
              onPress={() => onChoose(choice.id)}
            >
              <View
                className={`min-h-12 flex-row items-center gap-2 rounded-control border px-4 ${
                  checked ? 'border-action bg-soft' : 'border-line bg-surface'
                }`}
              >
                {choice.colors ? (
                  <View style={vars(choice.colors)}>
                    <View className="size-4 rounded-full bg-action" />
                  </View>
                ) : null}
                <Text className={`text-base text-ink ${checked ? 'font-semibold' : ''}`}>
                  {choice.label}
                </Text>
              </View>
            </PressScale>
          )
        })}
      </View>
    </View>
  )
}
