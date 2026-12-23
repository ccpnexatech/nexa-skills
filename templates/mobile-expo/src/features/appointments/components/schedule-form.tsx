import { useState } from 'react'
import { Text, View } from 'react-native'
import { Button } from '@/shared/ui/button'
import { TextField } from '@/shared/ui/text-field'
import { messageFor, parseLocalDateTime, type ScheduleInput } from '../model'

interface Props {
  busy: boolean
  error: string | null
  onSubmit: (input: ScheduleInput) => void
}

export function ScheduleForm({ busy, error, onSubmit }: Props) {
  const [customerName, setCustomerName] = useState('')
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [invalid, setInvalid] = useState(false)

  function submit() {
    const startsAt = parseLocalDateTime(date, time)
    const name = customerName.trim()
    setInvalid(!startsAt || !name)
    if (startsAt && name) onSubmit({ customerName: name, startsAt: startsAt.toISOString() })
  }

  const message = invalid ? messageFor('VALIDATION_FAILED') : error

  return (
    <View className="gap-5 rounded-card bg-surface p-6">
      <TextField
        label="Nome"
        value={customerName}
        onChangeText={setCustomerName}
        maxLength={120}
        autoComplete="name"
      />
      <TextField
        label="Data"
        value={date}
        onChangeText={setDate}
        placeholder="DD/MM/AAAA"
        keyboardType="numbers-and-punctuation"
      />
      <TextField
        label="Hora"
        value={time}
        onChangeText={setTime}
        placeholder="HH:MM"
        keyboardType="numbers-and-punctuation"
      />
      <Button label={busy ? 'Reservando…' : 'Reservar horário'} busy={busy} onPress={submit} />
      {message ? (
        <Text
          accessibilityRole="alert"
          className="rounded-control bg-accent-soft p-4 text-base text-ink"
        >
          {message}
        </Text>
      ) : null}
    </View>
  )
}
