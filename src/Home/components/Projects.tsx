import { IconArrowUpRight, IconChevronDown } from '@tabler/icons-react'
import { useEffect, useRef } from 'react'

import type { ProjectItem } from '../data/types'
import { useContent } from '../hooks/useContent'
import { Section } from './Section'

function ProjectRow({
  project,
  labels,
}: {
  project: ProjectItem
  labels: ReturnType<typeof useContent>['ui']['sections']['projects']
}) {
  const expandable = project.detail !== undefined

  const body = (
    <>
      <div className="lg:col-span-5">
        <h3 className="text-lg font-semibold text-ink">{project.title}</h3>
        {expandable && (
          <span className="mt-1.5 inline-flex items-center gap-1 text-sm font-medium text-accent-ink">
            <span className="group-open:hidden">{labels.showDetail}</span>
            <span className="hidden group-open:inline">{labels.hideDetail}</span>
            <IconChevronDown
              size={16}
              stroke={1.75}
              aria-hidden="true"
              className="transition-transform duration-300 group-open:rotate-180"
            />
          </span>
        )}
      </div>
      <p className="leading-relaxed text-ink-2 lg:col-span-7">{project.description}</p>
      <p className="text-sm text-ink-2 lg:col-span-7 lg:col-start-6">{project.tags.join(' · ')}</p>
    </>
  )

  if (!project.detail) {
    return <div className="grid gap-x-8 gap-y-3 py-6 lg:grid-cols-12">{body}</div>
  }

  return (
    <details className="group">
      <summary className="grid gap-x-8 gap-y-3 py-6 lg:grid-cols-12">{body}</summary>
      <div className="animate-value-in border-t border-line py-6">
        <dl className="grid gap-6 sm:grid-cols-2 lg:grid-cols-12 lg:gap-x-8">
          <div className="lg:col-span-6 xl:col-span-4">
            <dt className="text-sm font-semibold text-ink">{labels.challenge}</dt>
            <dd className="mt-2 leading-relaxed text-ink-2">{project.detail.challenge}</dd>
          </div>
          <div className="lg:col-span-6 xl:col-span-4">
            <dt className="text-sm font-semibold text-ink">{labels.solution}</dt>
            <dd className="mt-2 leading-relaxed text-ink-2">{project.detail.solution}</dd>
          </div>
          <div className="lg:col-span-6 xl:col-span-4">
            <dt className="text-sm font-semibold text-ink">{labels.impact}</dt>
            <dd className="mt-2 leading-relaxed text-ink-2">{project.detail.impact}</dd>
          </div>
        </dl>
        {project.url && (
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-accent-ink hover:text-ink"
          >
            {labels.visit}
            <IconArrowUpRight size={16} stroke={1.75} aria-hidden="true" />
          </a>
        )}
      </div>
    </details>
  )
}

export function Projects() {
  const { projects, ui } = useContent()
  const listRef = useRef<HTMLOListElement>(null)

  // Printing doubles as "Download CV": open every case study so nothing is left out.
  useEffect(() => {
    const list = listRef.current
    if (!list) return
    let opened: HTMLDetailsElement[] = []

    const openAll = () => {
      opened = Array.from(list.querySelectorAll<HTMLDetailsElement>('details:not([open])'))
      opened.forEach((detail) => {
        detail.open = true
      })
    }
    const restore = () => {
      opened.forEach((detail) => {
        detail.open = false
      })
      opened = []
    }

    window.addEventListener('beforeprint', openAll)
    window.addEventListener('afterprint', restore)
    return () => {
      window.removeEventListener('beforeprint', openAll)
      window.removeEventListener('afterprint', restore)
    }
  }, [])

  return (
    <Section id="proyectos" title={ui.sections.projects.title} intro={ui.sections.projects.intro}>
      <ol ref={listRef} className="border-t border-line">
        {projects.map((project) => (
          <li key={project.id} className="border-b border-line">
            <ProjectRow project={project} labels={ui.sections.projects} />
          </li>
        ))}
      </ol>
    </Section>
  )
}
