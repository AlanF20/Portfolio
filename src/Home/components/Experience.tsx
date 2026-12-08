import type { ExperienceBlock } from '../data/types'
import { useContent } from '../hooks/useContent'
import { formatPeriodValue } from '../utils'
import { Section } from './Section'

function TagList({ tags, className }: { tags: readonly string[]; className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-x-2 gap-y-0.5 text-sm text-ink-2 ${className ?? ''}`}>
      {tags.map((tag, index) => (
        <li key={tag}>
          {tag}
          {/* The dot is bound to its tag, so a wrapped line never starts with a separator. */}
          {index < tags.length - 1 && '\u00a0·'}
        </li>
      ))}
    </ul>
  )
}

function HighlightBlock({ block }: { block: ExperienceBlock }) {
  return (
    <div>
      {block.name && <h4 className="text-sm font-semibold text-ink">{block.name}</h4>}
      <ul className={block.name ? 'mt-3 space-y-2.5' : 'space-y-2.5'}>
        {block.highlights.map((highlight) => (
          <li key={highlight} className="flex gap-3 leading-relaxed text-ink-2">
            <span
              aria-hidden="true"
              className="mt-[0.72em] h-1 w-1 shrink-0 rounded-full bg-line-strong"
            />
            {highlight}
          </li>
        ))}
      </ul>
    </div>
  )
}

export function Experience() {
  const { experience, locale, ui } = useContent()

  return (
    <Section id="experiencia" title={ui.sections.experience.title}>
      <ol className="border-t border-line">
        {experience.map((job) => {
          const blocks = job.blocks.filter((block) => block.highlights.length > 0)
          const [first, ...rest] = blocks
          const period = `${formatPeriodValue(job.start, locale)} — ${
            job.end ? formatPeriodValue(job.end, locale) : ui.sections.experience.now
          }`

          return (
            <li key={job.id} className="grid gap-x-8 gap-y-5 border-b border-line py-8 lg:grid-cols-12">
              {/* The stack sits in the rail on wide screens, where there is room for it as a column. */}
              <div className="lg:col-span-2">
                <p className="text-sm text-ink-2 tabular-nums">{period}</p>
                <p className="mt-1 text-base font-semibold text-ink">{job.company}</p>
                <TagList tags={job.stack} className="mt-4 hidden lg:flex" />
              </div>

              <div className="lg:col-span-10">
                <h3 className="text-xl font-semibold tracking-[-0.01em] text-ink">{job.role}</h3>
                <p className="mt-3 max-w-[70ch] leading-relaxed text-ink-2">{job.summary}</p>

                {first && rest.length > 0 ? (
                  // Two columns keep every list at 40ch or more; the longest block gets its own.
                  <div className="mt-8 grid gap-8 xl:grid-cols-2">
                    <HighlightBlock block={first} />
                    <div className="space-y-8">
                      {rest.map((block, index) => (
                        <HighlightBlock key={block.name || index} block={block} />
                      ))}
                    </div>
                  </div>
                ) : (
                  first && (
                    <div className="mt-6">
                      <HighlightBlock block={first} />
                    </div>
                  )
                )}

                <TagList tags={job.stack} className="mt-6 lg:hidden" />
              </div>
            </li>
          )
        })}
      </ol>
    </Section>
  )
}
