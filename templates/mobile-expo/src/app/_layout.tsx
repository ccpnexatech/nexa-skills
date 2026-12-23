import '../global.css'
import { PlusJakartaSans_600SemiBold } from '@expo-google-fonts/plus-jakarta-sans/600SemiBold'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { useFonts } from 'expo-font'
import { Tabs } from 'expo-router'
import { useState } from 'react'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { THEMES, tokensOf } from '@/design/palette'
import { PreferencesProvider, usePreferences } from '@/shared/preferences/preferences-provider'
import { Icon } from '@/shared/ui/icon'

export default function RootLayout() {
  const [queryClient] = useState(() => new QueryClient())
  const [loaded, failed] = useFonts({ PlusJakartaSans_600SemiBold })

  // Without the font the app still opens, with the system's own.
  if (!loaded && !failed) return null

  return (
    <QueryClientProvider client={queryClient}>
      <PreferencesProvider>
        <Navigation />
      </PreferencesProvider>
    </QueryClientProvider>
  )
}

function Navigation() {
  const { theme, shown, text } = usePreferences()
  const { bottom } = useSafeAreaInsets()
  // The tab bar takes colors, not classes. They come from the same tokens.
  const tokens = tokensOf(THEMES[theme])[shown]
  const color = (name: keyof typeof tokens) => `rgb(${tokens[name].join(', ')})`

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: color('action'),
        tabBarInactiveTintColor: color('muted'),
        tabBarStyle: {
          height: 60 + bottom,
          paddingTop: 4,
          backgroundColor: color('surface'),
          borderTopColor: color('line'),
        },
        tabBarLabelStyle: { fontSize: 12 },
        sceneStyle: { backgroundColor: color('page') },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: text.t('booking.tab'),
          tabBarIcon: ({ color: tint }) => <Icon name="calendar" color={tint} size={24} />,
        }}
      />
      <Tabs.Screen
        name="preferencias"
        options={{
          title: text.t('nav.settings'),
          tabBarIcon: ({ color: tint }) => <Icon name="settings" color={tint} size={24} />,
        }}
      />
    </Tabs>
  )
}
