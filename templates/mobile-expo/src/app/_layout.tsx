import '../global.css'
import { PlusJakartaSans_600SemiBold } from '@expo-google-fonts/plus-jakarta-sans/600SemiBold'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { useFonts } from 'expo-font'
import { Stack } from 'expo-router'
import { useState } from 'react'
import { GestureHandlerRootView } from 'react-native-gesture-handler'
import { PreferencesProvider } from '@/shared/preferences/preferences-provider'
import { DEFAULT_THEME } from '@/system'

export default function RootLayout() {
  const [queryClient] = useState(() => new QueryClient())
  const [loaded, failed] = useFonts({ PlusJakartaSans_600SemiBold })

  // Without the font the app still opens, with the system's own.
  if (!loaded && !failed) return null

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <QueryClientProvider client={queryClient}>
        <PreferencesProvider defaultTheme={DEFAULT_THEME}>
          <Stack screenOptions={{ headerShown: false }} />
        </PreferencesProvider>
      </QueryClientProvider>
    </GestureHandlerRootView>
  )
}
