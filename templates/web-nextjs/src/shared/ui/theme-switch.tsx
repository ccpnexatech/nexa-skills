import { toggleTheme } from '../theme/actions'
import type { Theme } from '../theme/theme'

/** A form, so it also works before the page's JavaScript loads. */
export function ThemeSwitch({ theme }: { theme: Theme }) {
  return (
    <form action={toggleTheme} className="ml-auto lg:ml-0">
      <button
        type="submit"
        className="min-h-11 rounded-control px-2 lg:px-4 text-muted text-sm transition-colors hover:bg-soft hover:text-ink"
      >
        {theme === 'dark' ? 'Tema claro' : 'Tema escuro'}
      </button>
    </form>
  )
}
