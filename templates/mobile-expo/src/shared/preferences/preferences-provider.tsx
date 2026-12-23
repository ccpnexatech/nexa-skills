import AsyncStorage from '@react-native-async-storage/async-storage'
import { getLocales } from 'expo-localization'
import { StatusBar } from 'expo-status-bar'
import { vars } from 'nativewind'
import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'
import { useColorScheme, View } from 'react-native'
import english from '@/design/locales/en.json'
import spanish from '@/design/locales/es.json'
import portuguese from '@/design/locales/pt-BR.json'
import { type Mode, type Theme, variables } from '@/design/palette'
import { createText, type Locale, type Messages, pickLocale, type Text } from '@/design/text'
import { type Preferences, parsePreferences } from './options'

const KEY = 'preferences'
const MESSAGES: Record<Locale, Messages> = { 'pt-BR': portuguese, en: english, es: spanish }

interface Value extends Preferences {
  /** The mode on screen, after following the phone. */
  shown: Mode
  text: Text
  choose: (change: Partial<Preferences>) => void
}

const PreferencesContext = createContext<Value | null>(null)

const fromPhone = (theme: Theme): Preferences => ({
  locale: pickLocale(getLocales().map(({ languageTag }) => languageTag)),
  theme,
  mode: 'system',
})

interface ProviderProps {
  /** The color of this system, until the person chooses another. */
  defaultTheme: Theme
  children: ReactNode
}

/** Language, color and appearance for the whole app. Every color class reads the variables here. */
export function PreferencesProvider({ defaultTheme, children }: ProviderProps) {
  const [preferences, setPreferences] = useState<Preferences | null>(null)
  const phone = useColorScheme()

  useEffect(() => {
    const start = (saved: string | null) =>
      setPreferences(parsePreferences(saved, fromPhone(defaultTheme)))
    AsyncStorage.getItem(KEY).then(start, () => start(null))
  }, [defaultTheme])

  const choose = useCallback(
    (change: Partial<Preferences>) => {
      setPreferences((current) => {
        const next = { ...(current ?? fromPhone(defaultTheme)), ...change }
        // The choice already works on screen. If saving fails, it is only asked again next time.
        AsyncStorage.setItem(KEY, JSON.stringify(next)).catch(() => undefined)
        return next
      })
    },
    [defaultTheme],
  )

  const value = useMemo<Value | null>(() => {
    if (!preferences) return null
    const { locale, mode } = preferences
    const shown = mode === 'system' ? (phone === 'dark' ? 'dark' : 'light') : mode
    return { ...preferences, shown, choose, text: createText(locale, MESSAGES[locale]) }
  }, [preferences, phone, choose])

  // Nothing is painted in the wrong color first: the splash screen stays until it is known.
  if (!value) return null
  return (
    <PreferencesContext value={value}>
      <StatusBar style={value.shown === 'dark' ? 'light' : 'dark'} />
      <ThemeScope>
        <View className="flex-1 bg-page">{children}</View>
      </ThemeScope>
    </PreferencesContext>
  )
}

/** Gives the color variables to what is inside. A modal opens outside the app, so it needs its own. */
export function ThemeScope({ children }: { children: ReactNode }) {
  const { theme, shown } = usePreferences()
  return <View style={[{ flex: 1 }, vars(variables(theme, shown))]}>{children}</View>
}

export function usePreferences(): Value {
  const value = useContext(PreferencesContext)
  if (!value) throw new Error('usePreferences needs a PreferencesProvider above it.')
  return value
}

export const useText = () => usePreferences().text
