import { useState } from 'react'
import { Pressable, Share, Text, TextInput, View } from 'react-native'
import { useText } from '@/shared/preferences/preferences-provider'
import { Avatar } from '@/shared/ui/avatar'
import { BottomSheet } from '@/shared/ui/bottom-sheet'
import { Button } from '@/shared/ui/button'
import { EmptyState } from '@/shared/ui/card'
import { FilterBar } from '@/shared/ui/filter-bar'
import { Icon } from '@/shared/ui/icon'
import { LargeTitleList } from '@/shared/ui/large-title-list'
import { InfoRow, RowDivider } from '@/shared/ui/list-row'
import { Status } from '@/shared/ui/status'
import { formatField, type RecordRow, type Records, searchRows } from '../model'

/** Search, filter and open. The same rules of the web, in rows made for the thumb. */
export function RecordsScreen({ records }: { records: Records }) {
  const { t } = useText()
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('all')
  const [open, setOpen] = useState<RecordRow | null>(null)
  const found = searchRows(records.rows, search)
  const rows = status === 'all' ? found : found.filter((row) => row.status === status)

  return (
    <>
      <LargeTitleList
        title={records.title}
        data={rows}
        keyOf={({ id }) => id}
        renderItem={({ item }) => (
          <Row records={records} row={item} onPress={() => setOpen(item)} />
        )}
        header={
          <View className="gap-4">
            <View className="mx-5 min-h-12 flex-row items-center gap-3 rounded-2xl bg-soft px-4">
              <Icon name="search" className="text-muted" />
              <TextInput
                accessibilityLabel={records.searchLabel}
                placeholder={records.searchLabel}
                value={search}
                onChangeText={setSearch}
                returnKeyType="search"
                clearButtonMode="while-editing"
                className="min-h-12 flex-1 text-base text-ink placeholder:text-muted"
              />
            </View>
            <FilterBar
              label={t('records.filter')}
              chosen={status}
              onChoose={setStatus}
              filters={[
                { id: 'all', label: t('records.all'), count: found.length },
                ...records.statuses.map(({ id, plural }) => ({
                  id,
                  label: plural,
                  count: found.filter((row) => row.status === id).length,
                })),
              ]}
            />
          </View>
        }
        empty={
          <EmptyState icon="search" title={t('records.empty')} hint={t('records.emptyHint')} />
        }
      />
      {open ? (
        <BottomSheet onClose={() => setOpen(null)}>
          <Details records={records} row={open} />
        </BottomSheet>
      ) : null}
    </>
  )
}

interface RowProps {
  records: Records
  row: RecordRow
  onPress: () => void
}

function Row({ records, row, onPress }: RowProps) {
  const text = useText()
  const status = records.statuses.find(({ id }) => id === row.status)
  // The last field is the one people look for: price, total, progress.
  const main = records.fields.at(-1)

  return (
    <>
      <Pressable
        accessibilityRole="button"
        onPress={onPress}
        className="min-h-20 flex-row items-center gap-4 px-5 py-3 active:bg-soft"
      >
        <Avatar name={row.name} />
        <View className="flex-1 gap-0.5">
          <Text numberOfLines={2} className="font-semibold text-base text-ink">
            {row.name}
          </Text>
          <Text numberOfLines={1} className="text-muted text-sm">
            {row.detail}
          </Text>
        </View>
        <View className="items-end gap-1">
          {main ? (
            <Text className="font-semibold text-base text-ink">{formatField(main, row, text)}</Text>
          ) : null}
          {status ? <Status tone={status.tone} label={status.label} /> : null}
        </View>
      </Pressable>
      <RowDivider inset={84} />
    </>
  )
}

function Details({ records, row }: { records: Records; row: RecordRow }) {
  const text = useText()
  const status = records.statuses.find(({ id }) => id === row.status)
  const fields = records.fields.map((field) => ({
    ...field,
    value: formatField(field, row, text),
  }))

  function share() {
    const lines = fields.map(({ label, value }) => `${label}: ${value}`)
    // Closing the system's window without choosing is not a problem to report.
    Share.share({ message: [row.name, row.detail, ...lines].join('\n') }).catch(() => undefined)
  }

  return (
    <View>
      <View className="items-center gap-2 px-5 pt-2 pb-6">
        <Avatar name={row.name} />
        <Text accessibilityRole="header" className="text-center font-display text-ink text-xl">
          {row.name}
        </Text>
        <Text className="text-base text-muted">{row.detail}</Text>
        {status ? <Status tone={status.tone} label={status.label} /> : null}
      </View>
      {fields.map(({ key, label, value }) => (
        <View key={key}>
          <RowDivider />
          <InfoRow label={label} value={value} />
        </View>
      ))}
      <View className="p-5">
        <Button label={text.t('action.share')} icon="share" look="quiet" onPress={share} />
      </View>
    </View>
  )
}
