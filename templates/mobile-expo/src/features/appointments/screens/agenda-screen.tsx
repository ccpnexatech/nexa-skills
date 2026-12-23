import { ActivityIndicator, FlatList, Text, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { ScheduleForm } from '../components/schedule-form'
import { type Appointment, formatLocalDateTime, type ScheduleInput } from '../model'

interface Props {
  appointments: Appointment[]
  loading: boolean
  refreshing: boolean
  loadError: string | null
  onRefresh: () => void
  formKey: number
  scheduling: boolean
  scheduleError: string | null
  onSchedule: (input: ScheduleInput) => void
}

export function AgendaScreen(props: Props) {
  return (
    <SafeAreaView className="flex-1 bg-page">
      <FlatList
        data={props.appointments}
        keyExtractor={({ id }) => id}
        renderItem={({ item }) => <AppointmentRow appointment={item} />}
        ListHeaderComponent={
          <View className="gap-7 pb-5">
            <Text accessibilityRole="header" className="font-semibold text-3xl text-ink">
              Reserve um horário
            </Text>
            <ScheduleForm
              key={props.formKey}
              busy={props.scheduling}
              error={props.scheduleError}
              onSubmit={props.onSchedule}
            />
            <Text accessibilityRole="header" className="font-semibold text-ink text-xl">
              Agenda
            </Text>
          </View>
        }
        ListEmptyComponent={<EmptyAgenda loading={props.loading} error={props.loadError} />}
        refreshing={props.refreshing}
        onRefresh={props.onRefresh}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ padding: 24 }}
      />
    </SafeAreaView>
  )
}

function AppointmentRow({ appointment }: { appointment: Appointment }) {
  return (
    <View className="mb-3 gap-1 rounded-control bg-surface px-5 py-4">
      <Text className="font-semibold text-base text-ink">{appointment.customerName}</Text>
      <Text className="text-base text-muted">{formatLocalDateTime(appointment.startsAt)}</Text>
    </View>
  )
}

function EmptyAgenda({ loading, error }: { loading: boolean; error: string | null }) {
  if (loading)
    return <ActivityIndicator className="text-action" accessibilityLabel="Carregando agenda" />
  if (error) {
    return (
      <Text accessibilityRole="alert" className="font-semibold text-ink">
        {error}
      </Text>
    )
  }
  return (
    <Text className="rounded-control bg-surface p-5 text-base text-muted">
      A lista começa aqui. Preencha o formulário e a reserva aparece neste espaço.
    </Text>
  )
}
