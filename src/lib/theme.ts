export type Theme = 'light' | 'dark'

/** Stored as JSON by Mantine's useLocalStorage; mirrored in the boot script of index.html. */
export const THEME_STORAGE_KEY = 'alanify:theme'
export const DEFAULT_THEME: Theme = 'dark'

const THEME_COLORS: Record<Theme, string> = { light: '#fafafa', dark: '#151515' }

export function isTheme(value: unknown): value is Theme {
  return value === 'light' || value === 'dark'
}

export function applyTheme(theme: Theme): void {
  const root = document.documentElement
  root.classList.toggle('dark', theme === 'dark')
  root.style.colorScheme = theme
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLORS[theme])
}
