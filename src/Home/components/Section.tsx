import type { ReactNode } from 'react'

import { useReveal } from '../hooks/useMotion'
import { CONTAINER_CLASS } from '../utils'

interface SectionProps {
  id: string
  title: string
  intro?: string
  children: ReactNode
}

/** Every section shares one frame: a title in the left column, content across the full width below. */
export function Section({ id, title, intro, children }: SectionProps) {
  const ref = useReveal<HTMLElement>()

  return (
    <section id={id} ref={ref} className="scroll-mt-16 border-b border-line py-20 sm:py-28">
      <div className={CONTAINER_CLASS}>
        <div className="grid gap-x-8 gap-y-8 lg:grid-cols-12 lg:gap-y-12">
          <h2
            data-reveal="lead"
            className="text-3xl font-semibold tracking-[-0.02em] text-ink sm:text-4xl lg:col-span-4"
          >
            {title}
          </h2>
          {intro && (
            <p
              data-reveal="lead"
              className="max-w-[46ch] text-ink-2 lg:col-span-8 lg:col-start-5 lg:pt-2.5"
            >
              {intro}
            </p>
          )}
          <div className="lg:col-span-12">{children}</div>
        </div>
      </div>
    </section>
  )
}
