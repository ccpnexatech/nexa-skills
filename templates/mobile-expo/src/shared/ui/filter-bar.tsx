import { ScrollView, Text, View } from 'react-native'
import { touch } from '../feedback/touch'
import { PressScale } from './press-scale'

export interface Filter {
  id: string
  label: string
  count?: number
}

interface Props {
  label: string
  filters: Filter[]
  chosen: string
  onChoose: (id: string) => void
}

/** Slides sideways under the title. The first ones are always in reach. */
export function FilterBar({ label, filters, chosen, onChoose }: Props) {
  return (
    <ScrollView
      horizontal
      accessibilityRole="tablist"
      accessibilityLabel={label}
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ paddingHorizontal: 20, gap: 8 }}
    >
      {filters.map((filter) => {
        const selected = filter.id === chosen
        return (
          <PressScale
            key={filter.id}
            accessibilityRole="tab"
            accessibilityLabel={
              filter.count === undefined ? filter.label : `${filter.label}, ${filter.count}`
            }
            accessibilityState={{ selected }}
            onPress={() => {
              touch.select()
              onChoose(filter.id)
            }}
          >
            <View
              className={`min-h-11 flex-row items-center gap-2 rounded-full px-4 ${selected ? 'bg-ink' : 'bg-soft'}`}
            >
              <Text className={`font-semibold text-base ${selected ? 'text-page' : 'text-ink'}`}>
                {filter.label}
              </Text>
              {filter.count === undefined ? null : (
                <Text className={`text-sm ${selected ? 'text-page' : 'text-muted'}`}>
                  {filter.count}
                </Text>
              )}
            </View>
          </PressScale>
        )
      })}
    </ScrollView>
  )
}
