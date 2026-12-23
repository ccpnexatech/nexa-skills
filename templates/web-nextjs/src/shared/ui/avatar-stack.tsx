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
  const tone = active ? 'bg-accent text-night' : 'bg-raised text-ink'
  return (
    <span
      aria-hidden="true"
      className={`grid size-7 shrink-0 place-items-center rounded-full border-2 border-night font-semibold text-[0.6875rem] ${tone}`}
    >
      {initials(person.name)}
    </span>
  )
}

export function AvatarStack({ people }: { people: Person[] }) {
  return (
    <span className="flex -space-x-1">
      {people.map((person) => (
        <Avatar key={person.id} person={person} />
      ))}
      <span className="sr-only">{people.map(({ name }) => name).join(', ')}</span>
    </span>
  )
}
