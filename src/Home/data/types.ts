import type { Locale } from '../../lib/locale-context'
import type { MetricKey, ReadingKey } from './network-automation'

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
  githubUrl: string
  githubLabel: string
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

/** One line of the status strip above the hero animation, e.g. "Playwright · Initializing browser". */
export interface StageCaption {
  /** Tool or system doing the action. Hidden on very narrow panels to leave room for `status`. */
  source: string
  /** What is happening. */
  status: string
}

export interface NetworkAutomationLabels {
  /** Visible note that every reading and customer row is sample data. */
  sample: string
  replay: string
  replayLabel: string
  /** One status caption per scene, in timeline order. */
  stages: readonly [StageCaption, StageCaption, StageCaption, StageCaption, StageCaption, StageCaption]
  /** Browser 1: the Ubiquiti antenna interface. */
  source: {
    tab: string
    loginTitle: string
    automatedSession: string
    username: string
    password: string
    signIn: string
    authenticated: string
    connected: string
    link: string
    readings: Record<ReadingKey, string>
  }
  inspector: {
    title: string
    tool: string
    intercepted: string
    payload: string
    /** Five parsing steps, revealed in order. */
    steps: readonly [string, string, string, string, string]
    parsed: string
  }
  transfer: {
    /** Narrow-screen strip that stands in for Browser 1 once its data has left. */
    source: string
  }
  /** Browser 2: the custom monitoring dashboard. */
  dashboard: {
    tab: string
    title: string
    synced: string
    metrics: Record<MetricKey, string>
    columns: {
      customer: string
      pop: string
      /** Combined header of the stacked RX / TX cell. */
      throughput: string
      rx: string
      frequency: string
      tx: string
      model: string
      address: string
      status: string
    }
    online: string
    degraded: string
  }
  comparison: {
    before: string
    beforeDetail: string
    beforeTime: string
    after: string
    afterDetail: string
    afterTime: string
  }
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
  networkAutomation: NetworkAutomationLabels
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
