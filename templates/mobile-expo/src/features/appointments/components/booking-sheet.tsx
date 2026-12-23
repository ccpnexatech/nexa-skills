import { useState } from 'react'
import { ScrollView, Share, Text, View } from 'react-native'
import Animated, { FadeInRight, ZoomIn } from 'react-native-reanimated'
import { useText } from '@/shared/preferences/preferences-provider'
import { BottomSheet } from '@/shared/ui/bottom-sheet'
import { Button } from '@/shared/ui/button'
import { Field } from '@/shared/ui/field'
import { Icon } from '@/shared/ui/icon'
import { IconButton } from '@/shared/ui/icon-button'
import { ProblemNotice } from '@/shared/ui/notice'
import {
  type Appointment,
  formatDay,
  formatTime,
  freeSlots,
  nextDays,
  type ScheduleInput,
} from '../model'
import { DayStrip } from './day-strip'
import { SlotGrid } from './slot-grid'

const DAYS = 14

interface Props {
  appointments: Appointment[]
  busy: boolean
  error: string | null
  /** The booking just made. It takes the place of the questions. */
  booked: Appointment | null
  onSubmit: (input: ScheduleInput) => void
  onClose: () => void
}

/** One question at a time: when, then who. The main button is always near the thumb. */
export function BookingSheet({ appointments, busy, error, booked, onSubmit, onClose }: Props) {
  const text = useText()
  const { t } = text
  const [now] = useState(() => new Date())
  const [days] = useState(() => nextDays(now, DAYS))
  const [day, setDay] = useState(
    () => days.find((date) => freeSlots(date, now, appointments).length > 0) ?? now,
  )
  const [slot, setSlot] = useState<Date | null>(null)
  const [asksName, setAsksName] = useState(false)
  const [name, setName] = useState('')
  const [missing, setMissing] = useState(false)

  function submit() {
    setMissing(!name.trim())
    if (slot && name.trim()) {
      onSubmit({ customerName: name.trim(), startsAt: slot.toISOString() })
    }
  }

  if (booked) {
    return (
      <BottomSheet onClose={onClose}>
        <Done appointment={booked} now={now} onClose={onClose} />
      </BottomSheet>
    )
  }

  if (asksName && slot) {
    return (
      <BottomSheet onClose={onClose}>
        <Animated.View entering={FadeInRight.duration(180)}>
          <View className="flex-row items-center px-2">
            <IconButton name="back" label={t('action.back')} onPress={() => setAsksName(false)} />
            <Text accessibilityRole="header" className="font-display text-ink text-xl">
              {t('booking.who')}
            </Text>
          </View>
          <View className="gap-5 px-5 pt-3 pb-2">
            <Text className="text-base text-muted">
              {formatDay(slot, now, text)}, {formatTime(slot, text)}
            </Text>
            <Field
              autoFocus
              label={t('booking.name')}
              value={name}
              onChangeText={setName}
              onSubmitEditing={submit}
              maxLength={120}
              autoComplete="name"
              autoCapitalize="words"
              returnKeyType="done"
              error={missing ? t('booking.nameMissing') : undefined}
            />
            {error ? <ProblemNotice message={error} /> : null}
            <Button
              label={t(busy ? 'booking.sending' : 'booking.submit')}
              busy={busy}
              onPress={submit}
            />
          </View>
        </Animated.View>
      </BottomSheet>
    )
  }

  return (
    <BottomSheet onClose={onClose}>
      <Text accessibilityRole="header" className="px-5 pb-4 font-display text-ink text-xl">
        {t('booking.pick')}
      </Text>
      <DayStrip
        days={days}
        chosen={day}
        now={now}
        onChoose={(date) => {
          setDay(date)
          setSlot(null)
        }}
      />
      <ScrollView
        style={{ maxHeight: 340 }}
        contentContainerStyle={{ gap: 20, paddingTop: 20, paddingBottom: 12 }}
      >
        <SlotGrid slots={freeSlots(day, now, appointments)} chosen={slot} onChoose={setSlot} />
      </ScrollView>
      <View className="px-5 pt-2">
        <Button
          label={
            slot
              ? `${t('action.next')}: ${formatDay(slot, now, text)}, ${formatTime(slot, text)}`
              : t('action.next')
          }
          disabled={!slot}
          onPress={() => setAsksName(true)}
        />
      </View>
    </BottomSheet>
  )
}

interface DoneProps {
  appointment: Appointment
  now: Date
  onClose: () => void
}

/** People remember the end: say what was done, then offer the next step. */
function Done({ appointment, now, onClose }: DoneProps) {
  const text = useText()
  const { t } = text
  const when = `${formatDay(new Date(appointment.startsAt), now, text)}, ${formatTime(appointment.startsAt, text)}`

  function share() {
    const message = `${t('booking.done')}: ${appointment.customerName}, ${when}`
    // Closing the system's window without choosing is not a problem to report.
    Share.share({ message }).catch(() => undefined)
  }

  return (
    <View className="items-center px-5 pt-6">
      <Animated.View entering={ZoomIn.duration(240)}>
        <View className="size-24 items-center justify-center rounded-full bg-action">
          <Icon name="check" size={52} className="text-on-action" />
        </View>
      </Animated.View>
      <Text
        accessibilityRole="header"
        accessibilityLiveRegion="polite"
        className="mt-6 font-display text-ink text-xl"
      >
        {t('booking.done')}
      </Text>
      <Text className="mt-2 mb-8 text-center text-base text-muted">
        {appointment.customerName}
        {'\n'}
        {when}
      </Text>
      <View className="w-full gap-3">
        <Button label={t('action.share')} icon="share" look="quiet" onPress={share} />
        <Button label={t('action.finish')} onPress={onClose} />
      </View>
    </View>
  )
}
