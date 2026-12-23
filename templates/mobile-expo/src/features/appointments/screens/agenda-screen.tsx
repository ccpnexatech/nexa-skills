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
    <SafeAreaView className="flex-1 bg-night">
      <FlatList
        data={props.appointments}
        keyExtractor={({ id }) => id}
        renderItem={({ item }) => <AppointmentRow appointment={item} />}
        ListHeaderComponent={
          <View className="gap-6 pb-6">
            <Text accessibilityRole="header" className="font-bold text-3xl text-ink">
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
    <View className="gap-1 border-ink/20 border-t py-3">
      <Text className="text-base text-ink">{appointment.customerName}</Text>
      <Text className="text-ink/70 text-sm">{formatLocalDateTime(appointment.startsAt)}</Text>
    </View>
  )
}

function EmptyAgenda({ loading, error }: { loading: boolean; error: string | null }) {
  if (loading)
    return <ActivityIndicator className="text-accent" accessibilityLabel="Carregando agenda" />
  if (error) {
    return (
      <Text accessibilityRole="alert" className="font-semibold text-ink">
        {error}
      </Text>
    )
  }
  return <Text className="text-ink/70">Nenhum horário reservado ainda.</Text>
}
