import { chooseTheme } from '../theme/actions'

const look =
  'min-h-11 rounded-control px-2 text-muted text-sm transition-colors hover:bg-soft hover:text-ink active:bg-line lg:px-4'

/** A form, so it also works before the page's JavaScript loads. */
export function ThemeSwitch() {
  return (
    <form action={chooseTheme} className="ml-auto lg:ml-0">
      <button type="submit" name="theme" value="dark" className={`${look} is-dark:hidden`}>
        Tema escuro
      </button>
      <button type="submit" name="theme" value="light" className={`${look} hidden is-dark:block`}>
        Tema claro
      </button>
    </form>
  )
}
