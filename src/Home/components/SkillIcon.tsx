import {
  siClaudecode,
  siCloudflare,
  siDocker,
  siGit,
  siGithubactions,
  siGooglegemini,
  siGsap,
  siJest,
  siNestjs,
  siNewrelic,
  siNextdotjs,
  siNginx,
  siNodedotjs,
  siNuxt,
  siPassport,
  siPm2,
  siPostgresql,
  siPrisma,
  siPwa,
  siReact,
  siReactquery,
  siShadcnui,
  siSplunk,
  siTailwindcss,
  siTanstack,
  siTypescript,
  siUbuntu,
  siVitest,
} from 'simple-icons'
import type { SimpleIcon } from 'simple-icons'

const ICONS: Record<string, SimpleIcon> = {
  claudecode: siClaudecode,
  cloudflare: siCloudflare,
  docker: siDocker,
  git: siGit,
  githubactions: siGithubactions,
  googlegemini: siGooglegemini,
  gsap: siGsap,
  jest: siJest,
  nestjs: siNestjs,
  newrelic: siNewrelic,
  nextdotjs: siNextdotjs,
  nginx: siNginx,
  nodedotjs: siNodedotjs,
  nuxt: siNuxt,
  passport: siPassport,
  pm2: siPm2,
  postgresql: siPostgresql,
  prisma: siPrisma,
  pwa: siPwa,
  react: siReact,
  reactquery: siReactquery,
  shadcnui: siShadcnui,
  splunk: siSplunk,
  tailwindcss: siTailwindcss,
  tanstack: siTanstack,
  typescript: siTypescript,
  ubuntu: siUbuntu,
  vitest: siVitest,
}

interface SkillIconProps {
  icon: string
  className?: string
}

export function SkillIcon({ icon, className }: SkillIconProps) {
  const simpleIcon = ICONS[icon]
  if (!simpleIcon) return null
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d={simpleIcon.path} fill="currentColor" />
    </svg>
  )
}
