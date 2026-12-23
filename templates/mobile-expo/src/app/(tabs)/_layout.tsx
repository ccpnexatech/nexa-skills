import { Tabs } from 'expo-router'
import type { ColorValue } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { THEMES, tokensOf } from '@/design/palette'
import { touch } from '@/shared/feedback/touch'
import { usePreferences } from '@/shared/preferences/preferences-provider'
import { Icon, type IconName } from '@/shared/ui/icon'
import { useSystem } from '@/system'

/** The bar shows only the screens this system has. */
export default function TabsLayout() {
  const { theme, shown, text } = usePreferences()
  const { records, board, bookings } = useSystem()
  const { bottom } = useSafeAreaInsets()
  // The tab bar takes colors, not classes. They come from the same tokens.
  const tokens = tokensOf(THEMES[theme])[shown]
  const color = (name: keyof typeof tokens) => `rgb(${tokens[name].join(', ')})`

  const tab = (icon: IconName, title: string | undefined) => ({
    title: title ?? '',
    // A screen this system does not have leaves the bar.
    ...(title ? {} : { href: null }),
    tabBarIcon: ({ color: tint }: { color: ColorValue }) => (
      <Icon name={icon} color={tint} size={26} />
    ),
  })

  return (
    <Tabs
      screenListeners={{ tabPress: touch.select }}
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: color('action'),
        tabBarInactiveTintColor: color('muted'),
        tabBarStyle: {
          height: 64 + bottom,
          paddingTop: 6,
          backgroundColor: color('surface'),
          borderTopColor: color('line'),
        },
        tabBarLabelStyle: { fontSize: 12, fontWeight: '600' },
        sceneStyle: { backgroundColor: color('surface') },
      }}
    >
      <Tabs.Screen name="index" options={tab('panel', text.t('nav.dashboard'))} />
      <Tabs.Screen name="cadastros" options={tab('records', records?.label)} />
      <Tabs.Screen name="quadro" options={tab('board', board?.label)} />
      <Tabs.Screen name="agenda" options={tab('calendar', bookings?.label)} />
    </Tabs>
  )
}
