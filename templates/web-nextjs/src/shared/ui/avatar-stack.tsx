export interface Person {
  id: string
  name: string
}

export const initials = (name: string) =>
  name
    .split(' ')
    .slice(0, 2)
    .map((part) => part[0])
    .join('')

export function Avatar({ person, active = false }: { person: Person; active?: boolean }) {
  const tone = active ? 'bg-action text-on-action' : 'bg-soft text-ink'
  return (
    <span
      aria-hidden="true"
      className={`grid size-8 shrink-0 place-items-center rounded-full font-semibold text-xs ring-2 ring-surface ${tone}`}
    >
      {initials(person.name)}
    </span>
  )
}

export function AvatarStack({ people }: { people: Person[] }) {
  return (
    <span className="flex -space-x-1.5">
      {people.map((person) => (
        <Avatar key={person.id} person={person} />
      ))}
      <span className="sr-only">{people.map(({ name }) => name).join(', ')}</span>
    </span>
  )
}
