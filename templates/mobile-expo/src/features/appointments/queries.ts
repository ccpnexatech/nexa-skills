import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { createAppointment, fetchAppointments } from './api'

const appointmentsKey = ['appointments'] as const

export const useAppointments = () =>
  useQuery({ queryKey: appointmentsKey, queryFn: fetchAppointments })

export function useScheduleAppointment() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: createAppointment,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: appointmentsKey }),
  })
}
