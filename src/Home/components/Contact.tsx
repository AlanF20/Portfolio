import { IconArrowUpRight } from '@tabler/icons-react'

import { useContent } from '../hooks/useContent'
import { CONTAINER_CLASS } from '../utils'
import { useReveal } from '../hooks/useMotion'

export function Contact() {
  const { profile, ui } = useContent()
  const ref = useReveal<HTMLElement>()

  return (
    <section id="contacto" ref={ref} className="scroll-mt-16 border-b border-line py-24 sm:py-32">
      <div className={CONTAINER_CLASS}>
        <div className="grid gap-x-8 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2
              data-reveal="lead"
              className="text-5xl font-semibold tracking-[-0.035em] text-ink sm:text-6xl"
            >
              {ui.sections.contact.title}
            </h2>
            <p className="mt-6 max-w-[46ch] text-lg leading-relaxed text-ink-2">
              {ui.sections.contact.text}
            </p>
          </div>

          <address className="flex flex-col items-start gap-5 not-italic lg:col-span-5 lg:justify-end">
            <a
              href={`mailto:${profile.email}`}
              className="text-xl font-semibold text-ink underline decoration-line-strong decoration-1 underline-offset-8 transition-colors duration-200 hover:decoration-accent-ink sm:text-2xl"
            >
              {profile.email}
            </a>
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="print-url inline-flex items-center gap-1.5 text-ink-2 transition-colors duration-200 hover:text-ink"
            >
              {profile.linkedinLabel}
              <IconArrowUpRight size={18} stroke={1.75} aria-hidden="true" />
            </a>
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="print-url inline-flex items-center gap-1.5 text-ink-2 transition-colors duration-200 hover:text-ink"
            >
              {profile.githubLabel}
              <IconArrowUpRight size={18} stroke={1.75} aria-hidden="true" />
            </a>
            <p className="flex items-center gap-2 text-sm text-ink-2">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
              {profile.availability} · {profile.location}
            </p>
          </address>
        </div>
      </div>
    </section>
  )
}
