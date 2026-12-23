import { useRouter } from 'expo-router'
import { vars } from 'nativewind'
import { Fragment } from 'react'
import { ScrollView, Text, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { variables } from '@/design/palette'
import { LOCALE_NAMES, LOCALES } from '@/design/text'
import { touch } from '../feedback/touch'
import { IconButton } from '../ui/icon-button'
import { ChoiceRow, ListGroup, RowDivider } from '../ui/list-row'
import { MODES, type Preferences, THEME_IDS } from './options'
import { usePreferences } from './preferences-provider'

/** Grouped rows, like the settings of the phone itself. */
export function PreferencesScreen() {
  const router = useRouter()
  const { top, bottom } = useSafeAreaInsets()
  const preferences = usePreferences()
  const { locale, theme, mode, shown, text } = preferences
  const { t } = text

  function choose(change: Partial<Preferences>) {
    touch.select()
    preferences.choose(change)
  }

  return (
    <View style={{ paddingTop: top }} className="flex-1 bg-page">
      <View className="h-12 justify-center px-2">
        <IconButton
          name="back"
          label={t('action.back')}
          onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))}
        />
      </View>
      <ScrollView contentContainerStyle={{ paddingBottom: bottom + 24 }}>
        <Text accessibilityRole="header" className="px-5 pb-6 font-display text-2xl text-ink">
          {t('nav.settings')}
        </Text>
        <ListGroup title={t('settings.language')}>
          {LOCALES.map((id, index) => (
            <Fragment key={id}>
              {index > 0 ? <RowDivider inset={16} /> : null}
              <ChoiceRow
                label={LOCALE_NAMES[id]}
                checked={id === locale}
                onPress={() => choose({ locale: id })}
              />
            </Fragment>
          ))}
        </ListGroup>
        <ListGroup title={t('settings.mode')}>
          {MODES.map((id, index) => (
            <Fragment key={id}>
              {index > 0 ? <RowDivider inset={16} /> : null}
              <ChoiceRow
                label={t(`mode.${id}`)}
                checked={id === mode}
                onPress={() => choose({ mode: id })}
              />
            </Fragment>
          ))}
        </ListGroup>
        <ListGroup title={t('settings.theme')}>
          {THEME_IDS.map((id, index) => (
            <Fragment key={id}>
              {index > 0 ? <RowDivider inset={56} /> : null}
              <ChoiceRow
                label={t(`theme.${id}`)}
                checked={id === theme}
                onPress={() => choose({ theme: id })}
                leading={
                  <View style={vars(variables(id, shown))}>
                    <View className="size-6 rounded-full bg-action" />
                  </View>
                }
              />
            </Fragment>
          ))}
        </ListGroup>
        <Text className="px-8 text-muted text-sm">{t('settings.hint')}</Text>
      </ScrollView>
    </View>
  )
}
