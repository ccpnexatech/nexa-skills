import { useState } from 'react'
import { Text, View } from 'react-native'
import { touch } from '@/shared/feedback/touch'
import { useUndoable } from '@/shared/history/use-undoable'
import { useText } from '@/shared/preferences/preferences-provider'
import { BottomSheet } from '@/shared/ui/bottom-sheet'
import { EmptyState } from '@/shared/ui/card'
import { FilterBar } from '@/shared/ui/filter-bar'
import { LargeTitleList } from '@/shared/ui/large-title-list'
import { ChoiceRow, RowDivider } from '@/shared/ui/list-row'
import { UndoSnackbar } from '@/shared/ui/snackbar'
import { SwipeRow } from '@/shared/ui/swipe-row'
import { type Board, boardHeadline, type Card, moveCard, type Stage } from '../model'

/** One stage at a time. Columns side by side need a wide screen; on a phone, the row moves. */
export function BoardScreen({ board }: { board: Board }) {
  const text = useText()
  const { t, short } = text
  const history = useUndoable(board.cards)
  const [stageId, setStageId] = useState(board.stages[0]?.id ?? '')
  const [open, setOpen] = useState<Card | null>(null)
  const index = board.stages.findIndex(({ id }) => id === stageId)
  const [previous, next] = [board.stages[index - 1], board.stages[index + 1]]
  const cards = history.state

  function move(card: Card, stage: Stage) {
    touch.success()
    history.apply(
      moveCard(cards, card.id, stage.id),
      t('board.moved', { title: card.title, stage: stage.label }),
    )
  }
  const actionTo = (card: Card, stage: Stage | undefined) =>
    stage && { label: stage.label, run: () => move(card, stage) }

  return (
    <View className="flex-1">
      <LargeTitleList
        title={boardHeadline(board, cards, text)}
        data={cards.filter((card) => card.stage === stageId)}
        keyOf={({ id }) => `${id}-${stageId}`}
        bottomSpace={96}
        header={
          <View className="gap-3">
            <FilterBar
              label={board.label}
              chosen={stageId}
              onChoose={setStageId}
              filters={board.stages.map(({ id, label }) => ({
                id,
                label,
                count: cards.filter((card) => card.stage === id).length,
              }))}
            />
            <Text className="px-5 text-muted text-sm">{t('board.swipe')}</Text>
          </View>
        }
        renderItem={({ item }) => (
          <>
            <SwipeRow
              label={`${item.title}, ${item.detail}`}
              forward={actionTo(item, next)}
              back={actionTo(item, previous)}
              onPress={() => setOpen(item)}
            >
              <View className="min-h-20 flex-row items-center gap-4 px-5 py-3">
                <View className="flex-1 gap-0.5">
                  <Text className="font-semibold text-base text-ink">{item.title}</Text>
                  <Text className="text-muted text-sm">{item.detail}</Text>
                </View>
                {board.unit === 'count' ? null : (
                  <Text className="font-semibold text-base text-ink">
                    {short(item.value, board.unit)}
                  </Text>
                )}
              </View>
            </SwipeRow>
            <RowDivider />
          </>
        )}
        empty={<EmptyState icon="board" title={t('board.empty')} hint={t('board.emptyHint')} />}
      />
      <UndoSnackbar history={history} />
      {open ? (
        <BottomSheet onClose={() => setOpen(null)}>
          <Text accessibilityRole="header" className="px-5 pb-1 font-display text-ink text-lg">
            {open.title}
          </Text>
          <Text className="px-5 pb-3 text-base text-muted">{t('board.choose')}</Text>
          {board.stages.map((stage) => (
            <View key={stage.id}>
              <RowDivider />
              <ChoiceRow
                label={stage.label}
                checked={stage.id === open.stage}
                onPress={() => {
                  if (stage.id !== open.stage) move(open, stage)
                  setOpen(null)
                }}
              />
            </View>
          ))}
        </BottomSheet>
      ) : null}
    </View>
  )
}
