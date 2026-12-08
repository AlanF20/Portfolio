import { useLocalStorage } from '@mantine/hooks'
import { IconDownload, IconMenu, IconMoon, IconSun, IconX } from '@tabler/icons-react'
import { useState, type KeyboardEvent } from 'react'

import { useLocale } from '../../hooks/useLocale'
import { LOCALE_LABELS, type Locale } from '../../lib/locale-context'
import { applyTheme, DEFAULT_THEME, isTheme, THEME_STORAGE_KEY, type Theme } from '../../lib/theme'
import { useActiveSection } from '../hooks/useActiveSection'
import { useContent } from '../hooks/useContent'
import { BUTTON_QUIET_CLASS, BUTTON_SECONDARY_COMPACT_CLASS, CONTAINER_CLASS } from '../utils'

type NavKey = 'achievements' | 'experience' | 'projects' | 'skills' | 'contact'

/** Anchor ids stay Spanish in both languages so links never change. */
const NAV_ITEMS: readonly { id: string; key: NavKey }[] = [
  { id: 'logros', key: 'achievements' },
  { id: 'experiencia', key: 'experience' },
  { id: 'proyectos', key: 'projects' },
  { id: 'habilidades', key: 'skills' },
  { id: 'contacto', key: 'contact' },
]

const NAV_IDS: readonly string[] = NAV_ITEMS.map((item) => item.id)
const LOCALE_ORDER: readonly Locale[] = ['es', 'en']

function readTheme(raw: string | undefined): Theme {
  if (!raw) return DEFAULT_THEME
  try {
    const parsed: unknown = JSON.parse(raw)
    return isTheme(parsed) ? parsed : DEFAULT_THEME
  } catch {
    return isTheme(raw) ? raw : DEFAULT_THEME
  }
}

export function Navbar() {
  const { ui, profile } = useContent()
  const { locale, setLocale } = useLocale()
  const [open, setOpen] = useState(false)
  const active = useActiveSection(NAV_IDS)
  const [theme, setTheme] = useLocalStorage<Theme>({
    key: THEME_STORAGE_KEY,
    defaultValue: DEFAULT_THEME,
    deserialize: readTheme,
  })

  const toggleTheme = () => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    applyTheme(next)
  }

  const closeOnEscape = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === 'Escape') setOpen(false)
  }

  const navLinks = (
    <ul className="flex flex-col gap-1 lg:flex-row lg:items-center lg:gap-7">
      {NAV_ITEMS.map((item) => {
        const isActive = active === item.id
        return (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              aria-current={isActive ? 'location' : undefined}
              onClick={() => setOpen(false)}
              className={`block rounded-ui px-3 py-3 text-sm font-medium transition-colors duration-200 hover:text-ink lg:p-0 ${
                isActive
                  ? 'text-ink underline decoration-accent decoration-1 underline-offset-[1.35rem]'
                  : 'text-ink-2'
              }`}
            >
              {ui.nav[item.key]}
            </a>
          </li>
        )
      })}
    </ul>
  )

  return (
    <header
      onKeyDown={closeOnEscape}
      className="fixed inset-x-0 top-0 z-50 border-b border-line bg-paper print:hidden"
    >
      <div className={`${CONTAINER_CLASS} flex h-16 items-center justify-between gap-6`}>
        <a href="#inicio" className="whitespace-nowrap font-semibold tracking-[-0.01em] text-ink">
          {profile.name}
        </a>

        <nav aria-label={ui.nav.label} className="hidden lg:block">
          {navLinks}
        </nav>

        <div className="flex items-center gap-2">
          <div
            role="group"
            aria-label={ui.actions.languageLabel}
            className="flex h-10 items-center rounded-ui border border-line-strong p-0.5 text-xs font-medium"
          >
            {LOCALE_ORDER.map((code) => (
              <button
                key={code}
                type="button"
                lang={code}
                aria-pressed={locale === code}
                onClick={() => setLocale(code)}
                className={`h-full rounded-[3px] px-2.5 transition-colors duration-200 ${
                  locale === code ? 'bg-ink text-paper' : 'text-ink-2 hover:text-ink'
                }`}
              >
                {LOCALE_LABELS[code]}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? ui.actions.toLightTheme : ui.actions.toDarkTheme}
            title={theme === 'dark' ? ui.actions.toLightTheme : ui.actions.toDarkTheme}
            className={BUTTON_QUIET_CLASS}
          >
            {theme === 'dark' ? (
              <IconSun size={18} stroke={1.75} aria-hidden="true" />
            ) : (
              <IconMoon size={18} stroke={1.75} aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            title={ui.actions.downloadCvHint}
            className={`hidden sm:inline-flex ${BUTTON_SECONDARY_COMPACT_CLASS}`}
          >
            <IconDownload size={16} stroke={1.75} aria-hidden="true" />
            {ui.actions.downloadCv}
          </button>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="menu-movil"
            aria-label={open ? ui.actions.closeMenu : ui.actions.openMenu}
            className={`${BUTTON_QUIET_CLASS} lg:hidden`}
          >
            {open ? (
              <IconX size={20} stroke={1.75} aria-hidden="true" />
            ) : (
              <IconMenu size={20} stroke={1.75} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <div id="menu-movil" hidden={!open} className="border-t border-line bg-paper lg:hidden">
        <nav aria-label={ui.nav.label} className={`${CONTAINER_CLASS} py-3`}>
          {navLinks}
          <button
            type="button"
            onClick={() => {
              setOpen(false)
              window.print()
            }}
            title={ui.actions.downloadCvHint}
            className={`inline-flex w-full sm:hidden ${BUTTON_SECONDARY_COMPACT_CLASS}`}
          >
            <IconDownload size={16} stroke={1.75} aria-hidden="true" />
            {ui.actions.downloadCv}
          </button>
        </nav>
      </div>
    </header>
  )
}
