import type { Locale } from '../../lib/locale-context'
import type { TelemetryField } from './telemetry'

export interface Profile {
  name: string
  /** The name split for the display heading, e.g. ["Alan I.", "Flores"]. */
  nameLines: readonly [string, string]
  headline: string
  statement: string
  availability: string
  location: string
  /** IANA time zone of the location, for the local time in the hero. */
  timeZone: string
  email: string
  linkedinUrl: string
  linkedinLabel: string
}

export interface Achievement {
  figure: string
  title: string
  description: string
  context: string
}

export interface ExperienceBlock {
  name: string
  highlights: readonly string[]
}

/** `start` and `end` are "YYYY" or "YYYY-MM"; `end` is null for the current job. */
export interface ExperienceItem {
  id: string
  company: string
  role: string
  start: string
  end: string | null
  summary: string
  blocks: readonly ExperienceBlock[]
  stack: readonly string[]
}

export interface ProjectDetail {
  challenge: string
  solution: string
  impact: string
}

export interface ProjectItem {
  id: string
  title: string
  description: string
  tags: readonly string[]
  /** External link; only for projects that are public and stable. */
  url?: string
  detail?: ProjectDetail
}

export interface SkillGroup {
  category: string
  skills: readonly string[]
}

export interface LanguageItem {
  name: string
  level: string
}

/** `start` and `end` are "YYYY" or "YYYY-MM". */
export interface EducationItem {
  degree: string
  institution: string
  detail?: string
  start: string
  end: string
}

export interface TelemetryLabels {
  device: string
  dashboard: string
  /** Visible note that the readings are sample data, not a live device. */
  sample: string
  steps: readonly [string, string, string, string]
  fields: Record<TelemetryField, string>
}

export interface UiStrings {
  nav: {
    label: string
    achievements: string
    experience: string
    projects: string
    skills: string
    contact: string
  }
  actions: {
    email: string
    viewProjects: string
    downloadCv: string
    downloadCvHint: string
    openMenu: string
    closeMenu: string
    toLightTheme: string
    toDarkTheme: string
    languageLabel: string
    backToTop: string
    skipToContent: string
  }
  sections: {
    achievements: { title: string; intro: string }
    experience: { title: string; now: string }
    projects: {
      title: string
      intro: string
      challenge: string
      solution: string
      impact: string
      showDetail: string
      hideDetail: string
      visit: string
    }
    skills: { title: string; languages: string }
    education: { title: string }
    contact: { title: string; text: string }
  }
  hero: { demoNote: string }
  telemetry: TelemetryLabels
  footer: { rights: string }
}

export interface SiteContent {
  locale: Locale
  meta: { title: string; description: string }
  profile: Profile
  ui: UiStrings
  achievements: readonly Achievement[]
  experience: readonly ExperienceItem[]
  projects: readonly ProjectItem[]
  skills: readonly SkillGroup[]
  languages: readonly LanguageItem[]
  education: readonly EducationItem[]
}
