import { useState } from 'react'
import { Text, View } from 'react-native'
import { Button } from '@/shared/ui/button'
import { TextField } from '@/shared/ui/text-field'
import { checkFields, type FieldErrors, parseLocalDateTime, type ScheduleInput } from '../model'

interface Props {
  busy: boolean
  error: string | null
  onSubmit: (input: ScheduleInput) => void
}

export function ScheduleForm({ busy, error, onSubmit }: Props) {
  const [customerName, setCustomerName] = useState('')
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [errors, setErrors] = useState<FieldErrors>({})

  function submit() {
    const startsAt = parseLocalDateTime(date, time)
    const problems = checkFields(customerName, date, time)
    setErrors(problems)
    if (startsAt && !problems.customerName) {
      onSubmit({ customerName: customerName.trim(), startsAt: startsAt.toISOString() })
    }
  }

  return (
    <View className="gap-5 rounded-card bg-surface p-6">
      <TextField
        label="Nome"
        error={errors.customerName}
        value={customerName}
        onChangeText={setCustomerName}
        maxLength={120}
        autoComplete="name"
      />
      <TextField
        label="Data"
        error={errors.date}
        value={date}
        onChangeText={setDate}
        placeholder="DD/MM/AAAA"
        keyboardType="numbers-and-punctuation"
      />
      <TextField
        label="Hora"
        error={errors.time}
        value={time}
        onChangeText={setTime}
        placeholder="HH:MM"
        keyboardType="numbers-and-punctuation"
      />
      <Button label={busy ? 'Reservando…' : 'Reservar horário'} busy={busy} onPress={submit} />
      {error ? (
        <Text
          accessibilityRole="alert"
          className="rounded-control bg-accent-soft p-4 text-base text-ink"
        >
          {error}
        </Text>
      ) : null}
    </View>
  )
}
