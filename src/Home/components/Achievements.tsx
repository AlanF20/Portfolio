import { useContent } from '../hooks/useContent'
import { Section } from './Section'

export function Achievements() {
  const { achievements, ui } = useContent()
  const labels = ui.sections.achievements

  return (
    <Section id="logros" title={labels.title} intro={labels.intro}>
      <ol className="border-t border-line">
        {achievements.map((achievement) => (
          <li key={achievement.title} className="grid gap-x-8 gap-y-3 border-b border-line py-7 lg:grid-cols-12 lg:py-8">
            <p className="text-4xl font-semibold leading-[1.1] tracking-[-0.025em] text-accent-ink tabular-nums sm:text-[2.5rem] lg:col-span-3">
              {achievement.figure}
            </p>
            <div className="lg:col-span-6">
              <h3 className="text-lg font-semibold text-ink">{achievement.title}</h3>
              <p className="mt-1.5 max-w-[62ch] leading-relaxed text-ink-2">{achievement.description}</p>
            </div>
            <p className="text-sm text-ink-2 lg:col-span-3 lg:pt-2 lg:text-right">{achievement.context}</p>
          </li>
        ))}
      </ol>
    </Section>
  )
}
