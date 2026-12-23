import { cssInterop } from 'nativewind'
import type { ColorValue } from 'react-native'
import Svg, { Path } from 'react-native-svg'
import PATHS from '@/design/icons.json'

export type IconName = keyof typeof PATHS

// Lets the color come from a class, such as "text-action".
const StyledSvg = cssInterop(Svg, {
  className: { target: 'style', nativeStyleToProp: { color: true } },
})

interface Props {
  name: IconName
  className?: string
  /** For the few places that receive a color and not a class, such as the tab bar. */
  color?: ColorValue
  size?: number
}

/** The same drawings of the web. Always beside text, so screen readers skip it. */
export function Icon({ name, className, color, size = 20 }: Props) {
  return (
    <StyledSvg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className ?? ''}
      {...(color ? { color } : {})}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      <Path
        d={PATHS[name]}
        stroke="currentColor"
        strokeWidth={name === 'check' ? 2.5 : 1.75}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </StyledSvg>
  )
}
