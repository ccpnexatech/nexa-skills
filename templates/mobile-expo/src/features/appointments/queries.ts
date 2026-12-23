import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useText } from '@/shared/preferences/preferences-provider'
import { createAppointment, fetchAppointments } from './api'
import type { ScheduleInput } from './model'

const appointmentsKey = ['appointments'] as const

export function useAppointments() {
  const { locale } = useText()
  return useQuery({ queryKey: appointmentsKey, queryFn: () => fetchAppointments(locale) })
}

export function useScheduleAppointment() {
  const { locale } = useText()
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (input: ScheduleInput) => createAppointment(input, locale),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: appointmentsKey }),
  })
}
