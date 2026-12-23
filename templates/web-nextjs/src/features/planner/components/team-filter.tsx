import { useText } from '@/shared/text/text-provider'
import { Avatar, type Person } from '@/shared/ui/avatar-stack'
import { keepSelection } from '@/shared/ui/keep-selection'

interface Props {
  people: Person[]
  selected: string | null
  onSelect: (id: string | null) => void
}

export function TeamFilter({ people, selected, onSelect }: Props) {
  const { t } = useText()
  return (
    <fieldset className="flex -space-x-1">
      <legend className="sr-only">{t('plan.filter')}</legend>
      {people.map((person) => (
        <button
          key={person.id}
          type="button"
          aria-pressed={selected === person.id}
          aria-label={person.name}
          title={person.name}
          onMouseDown={keepSelection}
          onClick={() => onSelect(selected === person.id ? null : person.id)}
          className="grid size-11 place-items-center rounded-full transition-transform hover:z-10 hover:-translate-y-1 active:translate-y-0"
        >
          <Avatar person={person} active={selected === person.id} />
        </button>
      ))}
    </fieldset>
  )
}
