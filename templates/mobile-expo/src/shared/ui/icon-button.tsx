import { View } from 'react-native'
import { Icon, type IconName } from './icon'
import { PressScale } from './press-scale'

interface Props {
  name: IconName
  label: string
  onPress: () => void
  className?: string
}

/** Only for bars, where the place already explains it: back, close, preferences. */
export function IconButton({ name, label, onPress, className = 'text-ink' }: Props) {
  return (
    <PressScale accessibilityLabel={label} onPress={onPress} style={{ alignSelf: 'flex-start' }}>
      <View className="size-12 items-center justify-center rounded-full">
        <Icon name={name} size={24} className={className} />
      </View>
    </PressScale>
  )
}
