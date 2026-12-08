import { useContent } from '../hooks/useContent'
import { Section } from './Section'

export function Education() {
  const { education, ui } = useContent()

  return (
    <Section id="formacion" title={ui.sections.education.title}>
      <ol className="grid border-t border-line lg:grid-cols-2 lg:gap-x-8">
        {education.map((item) => (
          <li key={`${item.institution}-${item.degree}`} className="border-b border-line py-6 lg:pr-10">
            <h3 className="text-lg font-semibold text-ink">{item.degree}</h3>
            <p className="mt-1 leading-relaxed text-ink-2">
              {item.institution}
              {item.detail && ` · ${item.detail}`}
            </p>
            <p className="mt-2 text-sm text-ink-2 tabular-nums">
              {item.start} — {item.end}
            </p>
          </li>
        ))}
      </ol>
    </Section>
  )
}
