import { useContent } from '../hooks/useContent'
import { Section } from './Section'

export function Skills() {
  const { skills, languages, ui } = useContent()

  const groups = [
    ...skills,
    {
      category: ui.sections.skills.languages,
      skills: languages.map((language) => `${language.name} (${language.level})`),
    },
  ]

  return (
    <Section id="habilidades" title={ui.sections.skills.title}>
      <dl className="grid border-t border-line sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-12">
        {groups.map((group) => (
          <div key={group.category} className="border-b border-line py-6 lg:col-span-4">
            <dt className="text-base font-semibold text-ink">{group.category}</dt>
            <dd className="mt-2.5 max-w-[48ch] leading-relaxed text-ink-2">{group.skills.join(', ')}</dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
