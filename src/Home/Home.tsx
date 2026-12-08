import { useDocumentTitle } from '@mantine/hooks'
import { useEffect } from 'react'

import { Achievements } from './components/Achievements'
import { Contact } from './components/Contact'
import { Education } from './components/Education'
import { Experience } from './components/Experience'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Navbar } from './components/Navbar'
import { Projects } from './components/Projects'
import { Skills } from './components/Skills'
import { useContent } from './hooks/useContent'

export function Home() {
  const content = useContent()
  useDocumentTitle(content.meta.title)

  useEffect(() => {
    document.querySelector('meta[name="description"]')?.setAttribute('content', content.meta.description)
    document
      .querySelector('meta[property="og:description"]')
      ?.setAttribute('content', content.meta.description)
    document
      .querySelector('meta[property="og:locale"]')
      ?.setAttribute('content', content.locale === 'es' ? 'es_MX' : 'en_US')
  }, [content.meta.description, content.locale])

  return (
    <>
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-paper focus:px-4 focus:py-2 focus:text-ink"
      >
        {content.ui.actions.skipToContent}
      </a>
      <Navbar />
      <main id="contenido" className="pt-16">
        <Hero />
        <Achievements />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
