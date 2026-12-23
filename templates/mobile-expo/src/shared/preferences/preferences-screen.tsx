import { ScrollView, Text } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { variables } from '@/design/palette'
import { LOCALE_NAMES, LOCALES } from '@/design/text'
import { ChoiceGroup } from '../ui/choice-group'
import { MODES, THEME_IDS } from './options'
import { usePreferences } from './preferences-provider'

export function PreferencesScreen() {
  const { locale, theme, mode, shown, choose, text } = usePreferences()
  const { t } = text

  return (
    <SafeAreaView edges={['top']} className="flex-1 bg-page">
      <ScrollView contentContainerStyle={{ padding: 24, gap: 32 }}>
        <Text accessibilityRole="header" className="font-display text-2xl text-ink">
          {t('nav.settings')}
        </Text>
        <ChoiceGroup
          label={t('settings.language')}
          choices={LOCALES.map((id) => ({ id, label: LOCALE_NAMES[id] }))}
          chosen={locale}
          onChoose={(id) => choose({ locale: id })}
        />
        <ChoiceGroup
          label={t('settings.mode')}
          choices={MODES.map((id) => ({ id, label: t(`mode.${id}`) }))}
          chosen={mode}
          onChoose={(id) => choose({ mode: id })}
        />
        <ChoiceGroup
          label={t('settings.theme')}
          choices={THEME_IDS.map((id) => ({
            id,
            label: t(`theme.${id}`),
            colors: variables(id, shown),
          }))}
          chosen={theme}
          onChoose={(id) => choose({ theme: id })}
        />
        <Text className="text-muted text-sm">{t('settings.hint')}</Text>
      </ScrollView>
    </SafeAreaView>
  )
}
