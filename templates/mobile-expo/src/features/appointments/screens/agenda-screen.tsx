import { FlatList, Text, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useText } from '@/shared/preferences/preferences-provider'
import { Button } from '@/shared/ui/button'
import { EmptyState } from '@/shared/ui/card'
import { ProblemNotice } from '@/shared/ui/notice'
import { Skeleton } from '@/shared/ui/skeleton'
import { BookedCard } from '../components/booked-card'
import { ScheduleForm } from '../components/schedule-form'
import { type Appointment, formatWhen, type ScheduleInput } from '../model'

interface Props {
  appointments: Appointment[]
  loading: boolean
  refreshing: boolean
  loadError: string | null
  onRefresh: () => void
  /** The booking just made. It takes the place of the form until the person goes on. */
  booked: Appointment | null
  onAgain: () => void
  scheduling: boolean
  scheduleError: string | null
  onSchedule: (input: ScheduleInput) => void
}

export function AgendaScreen(props: Props) {
  const { t } = useText()
  return (
    <SafeAreaView edges={['top']} className="flex-1 bg-page">
      <FlatList
        data={props.appointments}
        keyExtractor={({ id }) => id}
        renderItem={({ item }) => <AppointmentRow appointment={item} />}
        ListHeaderComponent={
          <View className="gap-8 pb-4">
            <Text accessibilityRole="header" className="font-display text-2xl text-ink">
              {t('booking.new')}
            </Text>
            {props.booked ? (
              <BookedCard appointment={props.booked} onAgain={props.onAgain} />
            ) : (
              <ScheduleForm
                busy={props.scheduling}
                error={props.scheduleError}
                onSubmit={props.onSchedule}
              />
            )}
            <Text accessibilityRole="header" className="font-display text-ink text-lg">
              {t('booking.list')}
            </Text>
          </View>
        }
        ListEmptyComponent={
          <EmptyAgenda loading={props.loading} error={props.loadError} onRetry={props.onRefresh} />
        }
        refreshing={props.refreshing}
        onRefresh={props.onRefresh}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        automaticallyAdjustKeyboardInsets
        contentContainerStyle={{ padding: 24 }}
      />
    </SafeAreaView>
  )
}

function AppointmentRow({ appointment }: { appointment: Appointment }) {
  const text = useText()
  return (
    <View className="mb-3 gap-1 rounded-control border border-line bg-surface px-5 py-4">
      <Text className="font-semibold text-base text-ink">{appointment.customerName}</Text>
      <Text className="text-base text-muted">{formatWhen(appointment.startsAt, text)}</Text>
    </View>
  )
}

interface EmptyProps {
  loading: boolean
  error: string | null
  onRetry: () => void
}

function EmptyAgenda({ loading, error, onRetry }: EmptyProps) {
  const { t } = useText()
  if (loading) return <Skeleton label={t('booking.loading')} />
  if (error) {
    return (
      <ProblemNotice message={error}>
        <Button label={t('action.retry')} look="quiet" onPress={onRetry} />
      </ProblemNotice>
    )
  }
  return <EmptyState title={t('booking.empty')} hint={t('booking.emptyHint')} />
}
