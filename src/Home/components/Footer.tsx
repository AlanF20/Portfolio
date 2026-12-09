import { IconArrowUp } from '@tabler/icons-react'

import { useContent } from '../hooks/useContent'
import { CONTAINER_CLASS } from '../utils'

export function Footer() {
  const { profile, ui } = useContent()

  return (
    <footer className="print:hidden">
      <div
        className={`${CONTAINER_CLASS} flex flex-wrap items-center justify-between gap-x-8 gap-y-4 py-8 text-sm text-ink-2`}
      >
        <p>
          © {new Date().getFullYear()} {profile.name}. {ui.footer.rights}
        </p>
        <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <li>
            <a href="#inicio" className="inline-flex items-center gap-1.5 transition-colors duration-200 hover:text-ink">
              {ui.actions.backToTop}
              <IconArrowUp size={16} stroke={1.75} aria-hidden="true" />
            </a>
          </li>
          <li>
            <a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer" className="transition-colors duration-200 hover:text-ink">
              {profile.linkedinLabel}
            </a>
          </li>
          <li>
            <a href={profile.githubUrl} target="_blank" rel="noopener noreferrer" className="transition-colors duration-200 hover:text-ink">
              {profile.githubLabel}
            </a>
          </li>
          <li>
            <a href={`mailto:${profile.email}`} className="transition-colors duration-200 hover:text-ink">
              {profile.email}
            </a>
          </li>
        </ul>
      </div>
    </footer>
  )
}
