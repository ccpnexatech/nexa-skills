import { useState } from 'react'
import { View } from 'react-native'
import { useText } from '@/shared/preferences/preferences-provider'
import { Button } from '@/shared/ui/button'
import { CARD } from '@/shared/ui/card'
import { Field } from '@/shared/ui/field'
import { ProblemNotice } from '@/shared/ui/notice'
import { checkFields, type FieldErrors, parseLocalDateTime, type ScheduleInput } from '../model'

interface Props {
  busy: boolean
  error: string | null
  onSubmit: (input: ScheduleInput) => void
}

export function ScheduleForm({ busy, error, onSubmit }: Props) {
  const { t } = useText()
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
    <View className={`gap-6 ${CARD}`}>
      <Field
        label={t('booking.name')}
        error={errors.customerName && t(errors.customerName)}
        value={customerName}
        onChangeText={setCustomerName}
        maxLength={120}
        autoComplete="name"
      />
      <Field
        label={t('booking.dateLabel')}
        error={errors.date && t(errors.date, { example: '10/01/2031' })}
        value={date}
        onChangeText={setDate}
        keyboardType="numbers-and-punctuation"
      />
      <Field
        label={t('booking.timeLabel')}
        error={errors.time && t(errors.time)}
        value={time}
        onChangeText={setTime}
        keyboardType="numbers-and-punctuation"
      />
      <Button label={t(busy ? 'booking.sending' : 'booking.submit')} busy={busy} onPress={submit} />
      {error ? <ProblemNotice message={error} /> : null}
    </View>
  )
}
