import { GraduationCap } from 'lucide-react'

import { EDUCATION } from '../data/content'
import { Section } from './Section'

export function Education() {
  return (
    <Section id="education" eyebrow="education" title="Formación académica">
      <ol className="grid gap-6 md:grid-cols-2">
        {EDUCATION.map((item) => (
          <li
            key={`${item.institution}-${item.degree}`}
            className="rounded-2xl border border-edge/70 bg-panel/60 p-6"
          >
            <div
              className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-accent/30 bg-accent/10 text-accent"
              aria-hidden="true"
            >
              <GraduationCap className="h-5 w-5" />
            </div>
            <h3 className="text-base font-semibold text-slate-100">{item.degree}</h3>
            <p className="mt-2 text-sm font-medium text-accent">{item.institution}</p>
            {item.detail && (
              <p className="mt-1 text-sm leading-relaxed text-slate-400">{item.detail}</p>
            )}
            <p className="mt-3 font-mono text-xs text-slate-500">{item.period}</p>
          </li>
        ))}
      </ol>
    </Section>
  )
}
