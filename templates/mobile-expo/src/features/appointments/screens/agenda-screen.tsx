import { Text, View } from 'react-native'
import { useText } from '@/shared/preferences/preferences-provider'
import { Button } from '@/shared/ui/button'
import { EmptyState } from '@/shared/ui/card'
import { Icon } from '@/shared/ui/icon'
import { LargeTitleList } from '@/shared/ui/large-title-list'
import { RowDivider } from '@/shared/ui/list-row'
import { ProblemNotice } from '@/shared/ui/notice'
import { PressScale } from '@/shared/ui/press-scale'
import { Skeleton } from '@/shared/ui/skeleton'
import { type AgendaDay, type Appointment, formatDay, formatTime, groupByDay } from '../model'

interface Props {
  title: string
  appointments: Appointment[]
  loading: boolean
  refreshing: boolean
  loadError: string | null
  onRefresh: () => void
  onAdd: () => void
}

export function AgendaScreen(props: Props) {
  const { t } = useText()
  return (
    <View className="flex-1">
      <LargeTitleList
        title={props.title}
        data={groupByDay(props.appointments)}
        keyOf={({ key }) => key}
        renderItem={({ item }) => <Day group={item} />}
        empty={<Empty {...props} />}
        refreshing={props.refreshing}
        onRefresh={props.onRefresh}
        bottomSpace={104}
      />
      <View className="absolute right-5 bottom-5">
        <PressScale accessibilityLabel={t('booking.add')} onPress={props.onAdd}>
          <View className="h-16 flex-row items-center gap-2 rounded-full bg-action pr-6 pl-5 shadow-lg">
            <Icon name="plus" size={24} className="text-on-action" />
            <Text className="font-semibold text-base text-on-action">{t('booking.add')}</Text>
          </View>
        </PressScale>
      </View>
    </View>
  )
}

function Day({ group }: { group: AgendaDay }) {
  const text = useText()
  return (
    <View className="pt-4">
      <Text accessibilityRole="header" className="px-5 pb-1 font-semibold text-action text-base">
        {formatDay(group.day, new Date(), text)}
      </Text>
      {group.appointments.map(({ id, customerName, startsAt }) => (
        <View key={id} accessible>
          <View className="min-h-16 flex-row items-center gap-4 px-5">
            <Text className="w-20 text-base text-muted">{formatTime(startsAt, text)}</Text>
            <View className="h-9 w-1 rounded-full bg-action" />
            <Text numberOfLines={1} className="flex-1 font-semibold text-base text-ink">
              {customerName}
            </Text>
          </View>
          <RowDivider inset={120} />
        </View>
      ))}
    </View>
  )
}

function Empty({ loading, loadError, onRefresh }: Props) {
  const { t } = useText()
  if (loading) return <Skeleton label={t('booking.loading')} />
  if (loadError) {
    return (
      <View className="p-5">
        <ProblemNotice message={loadError}>
          <Button label={t('action.retry')} look="quiet" onPress={onRefresh} />
        </ProblemNotice>
      </View>
    )
  }
  return <EmptyState icon="calendar" title={t('booking.empty')} hint={t('booking.emptyApp')} />
}
