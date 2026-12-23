import { useIsFocused, useRouter } from 'expo-router'
import { StatusBar } from 'expo-status-bar'
import { ScrollView, Text, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { SwipeDeck } from '@/features/attention/components/swipe-deck'
import { type AttentionItem, attentionHeadline } from '@/features/attention/model'
import { KpiStrip } from '@/features/metrics/components/kpi-strip'
import { RankingList } from '@/features/metrics/components/ranking-list'
import { TouchChart } from '@/features/metrics/components/touch-chart'
import { touch } from '@/shared/feedback/touch'
import { useUndoable } from '@/shared/history/use-undoable'
import { useText } from '@/shared/preferences/preferences-provider'
import { Icon } from '@/shared/ui/icon'
import { IconButton } from '@/shared/ui/icon-button'
import { UndoSnackbar } from '@/shared/ui/snackbar'
import { useSystem } from '@/system'

/** What needs the person comes first, under the thumb. The numbers wait below. */
export default function HomeRoute() {
  const router = useRouter()
  const { t } = useText()
  const { top } = useSafeAreaInsets()
  const { name, dashboard } = useSystem()
  const { attention, kpis, trend, ranking } = dashboard
  // Only the ids are kept, so the texts follow the language when it changes.
  const history = useUndoable(attention.items.map(({ id }) => id))
  const items = history.state.flatMap((id) => attention.items.find((item) => item.id === id) ?? [])

  function finish(item: AttentionItem) {
    touch.success()
    history.apply(
      history.state.filter((id) => id !== item.id),
      `${item.title}: ${attention.solved}.`,
    )
  }
  function leaveForLast(item: AttentionItem) {
    history.apply(
      [...history.state.filter((id) => id !== item.id), item.id],
      t('deck.moved', { title: item.title }),
    )
  }

  return (
    <View className="flex-1 bg-page">
      {useIsFocused() ? <StatusBar style="light" /> : null}
      {/* Behind the scroll, so pulling down shows the same color and not a gap. */}
      <View className="absolute inset-x-0 top-0 h-1/2 bg-hero" />
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <View style={{ paddingTop: top }} className="bg-hero pb-14">
          <View className="h-14 flex-row items-center justify-between pr-2 pl-5">
            <Text className="font-semibold text-base text-on-hero">{name}</Text>
            <IconButton
              name="settings"
              label={t('nav.settings')}
              className="text-on-hero"
              onPress={() => router.push('/preferencias')}
            />
          </View>
          <Text
            accessibilityRole="header"
            className="px-5 pt-2 pb-6 font-display text-2xl text-on-hero"
          >
            {attentionHeadline(attention, items.length)}
          </Text>
          <View className="px-5">
            {items.length > 0 ? (
              <SwipeDeck
                items={items}
                action={attention.action}
                onDone={finish}
                onLater={leaveForLast}
              />
            ) : (
              <View className="flex-row items-center gap-4 rounded-3xl bg-hero-soft p-5">
                <Icon name="check" size={32} className="text-on-hero" />
                <Text className="flex-1 text-base text-on-hero">{attention.done}</Text>
              </View>
            )}
          </View>
          {items.length > 1 ? (
            <Text className="px-5 pt-9 text-on-hero text-sm">{t('deck.hint')}</Text>
          ) : null}
        </View>
        <View className="-mt-6 flex-1 gap-3 rounded-t-3xl bg-page pt-5 pb-6">
          <KpiStrip kpis={kpis} />
          <TouchChart trend={trend} />
          <RankingList ranking={ranking} />
        </View>
      </ScrollView>
      <UndoSnackbar history={history} />
    </View>
  )
}
