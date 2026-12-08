import { IconMail } from '@tabler/icons-react'

import { useContent } from '../hooks/useContent'
import { useLocalTime } from '../hooks/useLocalTime'
import { useHeroIntro } from '../hooks/useMotion'
import { BUTTON_PRIMARY_CLASS, BUTTON_SECONDARY_CLASS, CONTAINER_CLASS } from '../utils'
import { NetworkAutomationExperience } from './NetworkAutomation'

export function Hero() {
  const { profile, ui, locale } = useContent()
  const ref = useHeroIntro<HTMLElement>()
  const localTime = useLocalTime(profile.timeZone, locale)

  return (
    <section
      id="inicio"
      ref={ref}
      className="flex min-h-[calc(100svh-4rem)] flex-col border-b border-line pt-12 sm:pt-16"
    >
      <div className={`${CONTAINER_CLASS} my-auto pb-12 sm:pb-14`}>
        <div className="grid items-center gap-x-8 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-6 xl:col-span-7">
            <h1 className="text-[clamp(3.5rem,9.5vw,6rem)] font-semibold leading-[0.92] tracking-[-0.035em] text-ink">
              {profile.nameLines.map((line) => (
                <span key={line} className="block overflow-hidden pb-[0.08em]">
                  <span data-intro="line" className="block">
                    {line}
                  </span>
                </span>
              ))}
            </h1>
            <p data-intro="follow" className="mt-7 text-lg font-semibold text-ink sm:text-xl">
              {profile.headline}
            </p>
            <p data-intro="follow" className="mt-4 max-w-[54ch] text-lg leading-relaxed text-ink-2">
              {profile.statement}
            </p>
            <div data-intro="follow" className="mt-9 flex flex-wrap items-center gap-3 print:hidden">
              <a href={`mailto:${profile.email}`} className={BUTTON_PRIMARY_CLASS}>
                <IconMail size={18} stroke={1.75} aria-hidden="true" />
                {ui.actions.email}
              </a>
              <a href="#proyectos" className={BUTTON_SECONDARY_CLASS}>
                {ui.actions.viewProjects}
              </a>
            </div>
          </div>

          <div data-intro="follow" className="lg:col-span-6 xl:col-span-5 print:hidden">
            <NetworkAutomationExperience labels={ui.networkAutomation} description={ui.hero.demoNote} />
          </div>
        </div>
      </div>

      <div data-intro="follow" className="border-t border-line">
        <ul className={`${CONTAINER_CLASS} grid grid-cols-2 md:grid-cols-3 lg:grid-cols-12 lg:gap-x-8`}>
          <li className="py-4 pr-6 text-sm text-ink-2 lg:col-span-4">{profile.location}</li>
          <li className="py-4 text-sm text-ink-2 tabular-nums md:border-l md:border-line md:pl-6 lg:col-span-4">
            <time>{localTime}</time>
          </li>
          <li className="col-span-2 flex items-center gap-2 py-4 text-sm text-ink-2 md:col-span-1 md:border-l md:border-line md:pl-6 lg:col-span-4">
            <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
            {profile.availability}
          </li>
        </ul>
      </div>
    </section>
  )
}
