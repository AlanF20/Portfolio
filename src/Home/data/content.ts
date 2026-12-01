export interface ExperienceBlock {
  name?: string
  highlights: string[]
}

export interface ExperienceItem {
  role: string
  company: string
  period: string
  summary: string
  blocks: ExperienceBlock[]
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: 'Full Stack Developer & DevOps Engineer',
    company: 'Terameg Networks',
    period: 'Septiembre 2025 — Presente',
    summary:
      'Desarrollo full stack y DevOps en el producto principal (Kuentix) y en AgroGan, una plataforma de gestión ganadera llevada de cero a producción. Dirijo el desarrollo frontend de la plataforma y lidereo el flujo de CI/CD de más de 7 proyectos.',
    blocks: [
      {
        name: 'AgroGan · Gestión ganadera (API + PWA offline-first)',
        highlights: [
          'API REST en NestJS, Prisma y PostgreSQL: 19 modelos de datos y más de 20 módulos de dominio, desde animales y pesajes hasta ventas y métricas financieras.',
          'Aislamiento multi-tenant por rancho con autenticación JWT y guards por rol; imágenes con Sharp en Cloudflare R2, logs con Pino y documentación OpenAPI.',
          'PWA offline-first en TanStack Start y React para zonas sin conexión: cola de operaciones en IndexedDB (Dexie), IDs UUID v7 generados en el cliente y reproducción idempotente en el servidor.',
          'Service worker con precarga de fotos y compresión de imágenes en el dispositivo: registros, pesajes, fotos y eventos de salud se sincronizan al volver la conexión.',
          'UX de campo: escaneo de aretes con código de barras desde la cámara con búsqueda en vivo, alta masiva de animales y layouts para teléfono y tablet.',
          'De cero a producción en aproximadamente 2 meses: más de 150 features entre API y cliente y más de 500 suites de pruebas unitarias y e2e (Jest, Supertest, Vitest, Playwright).',
        ],
      },
      {
        name: 'DevOps y prácticas de ingeniería',
        highlights: [
          'CI/CD completo con GitHub Actions para más de 7 proyectos críticos, individuales y de equipo, con protección contra despliegues concurrentes.',
          'Despliegues a producción de AgroGan automáticos en cada push: build, migraciones de Prisma y reinicio con PM2 en AWS EC2.',
          'Contenedorización integral con Docker y despliegues optimizados en servidores Linux (Ubuntu), Nginx, PM2 y AWS EC2.',
          'Ingeniería asistida por IA: desarrollo guiado por especificaciones con agentes de Claude Code (investigación → spec → aprobación humana → pruebas → implementación → revisión).',
        ],
      },
      {
        name: 'Kuentix · SaaS de facturación en línea',
        highlights: [
          'Infraestructura backend de suscripciones recurrentes en NestJS con autenticación Passport.js.',
          'Landing page corporativa para Kuentix con pasarela de pagos Openpay integrada de forma nativa.',
          'Panel administrativo para gestión de empresas, planes y ligas de pago personalizadas.',
          'Sistema interno de facturación electrónica que eliminó costos de proveedores externos.',
          'Liderazgo frontend de la plataforma principal dentro de un rol full stack: flujos de usuario accesibles y experiencia 100% responsive.',
          'Guías interactivas con React Joyride que redujeron la curva de aprendizaje de usuarios.',
        ],
      },
    ],
  },
  {
    role: 'Desarrollador Full Stack',
    company: 'Union — Proyecto',
    period: 'Junio 2025 — Junio 2026',
    summary:
      'Plataforma para una academia con más de 120 usuarios activos mensuales y alta exigencia de estabilidad.',
    blocks: [
      {
        highlights: [
          'Arquitectura robusta con BullMQ para cron jobs y colas de renovaciones automatizadas.',
          'Garantía de estabilidad bajo carga constante para más de 120 usuarios activos al mes.',
        ],
      },
    ],
  },
  {
    role: 'Desarrollador de Sistemas',
    company: 'Ultralink Plus',
    period: '2022 — 2025',
    summary:
      'Automatización de procesos operativos y extracción de datos a gran escala.',
    blocks: [
      {
        highlights: [
          'Extracción automatizada con Playwright: de 15 minutos a segundos por cliente.',
          'Los técnicos pasaron a procesar hasta 30 clientes en el tiempo que tomaba atender a uno.',
          'Eliminación de cuellos de botella operativos mediante ingeniería de precisión.',
        ],
      },
    ],
  },
]

export interface Skill {
  name: string
  icon?: string
}

export interface SkillGroup {
  category: string
  skills: Skill[]
}

export const SKILLS: SkillGroup[] = [
  {
    category: 'Frontend',
    skills: [
      { name: 'React', icon: 'react' },
      { name: 'Next.js', icon: 'nextdotjs' },
      { name: 'Nuxt.js', icon: 'nuxt' },
      { name: 'TypeScript', icon: 'typescript' },
      { name: 'TanStack (Start, Router, Query)', icon: 'tanstack' },
      { name: 'Tailwind CSS', icon: 'tailwindcss' },
      { name: 'Shadcn UI', icon: 'shadcnui' },
      { name: 'IndexedDB (Dexie)' },
      { name: 'Offline-First / PWA', icon: 'pwa' },
      { name: 'GSAP', icon: 'gsap' },
    ],
  },
  {
    category: 'Backend',
    skills: [
      { name: 'Node.js', icon: 'nodedotjs' },
      { name: 'NestJS', icon: 'nestjs' },
      { name: 'Prisma ORM', icon: 'prisma' },
      { name: 'PostgreSQL', icon: 'postgresql' },
      { name: 'Passport.js (JWT)', icon: 'passport' },
      { name: 'BullMQ' },
      { name: 'APIs REST' },
      { name: 'Pasarelas de pago (Openpay)' },
    ],
  },
  {
    category: 'Cloud & DevOps',
    skills: [
      { name: 'Docker', icon: 'docker' },
      { name: 'GitHub Actions', icon: 'githubactions' },
      { name: 'AWS EC2 · S3 · RDS' },
      { name: 'Cloudflare R2', icon: 'cloudflare' },
      { name: 'Linux (Ubuntu)', icon: 'ubuntu' },
      { name: 'Nginx', icon: 'nginx' },
      { name: 'PM2', icon: 'pm2' },
    ],
  },
  {
    category: 'Pruebas, Herramientas & Monitoreo',
    skills: [
      { name: 'Jest', icon: 'jest' },
      { name: 'Supertest' },
      { name: 'Vitest', icon: 'vitest' },
      { name: 'Playwright' },
      { name: 'React Joyride' },
      { name: 'Git', icon: 'git' },
      { name: 'Splunk', icon: 'splunk' },
      { name: 'New Relic', icon: 'newrelic' },
    ],
  },
  {
    category: 'Inteligencia Artificial',
    skills: [
      { name: 'Claude Code', icon: 'claudecode' },
      { name: 'Gemini Pro', icon: 'googlegemini' },
    ],
  },
]

export interface ProjectItem {
  title: string
  description: string
  tags: string[]
}

export const PROJECTS: ProjectItem[] = [
  {
    title: 'AgroGan — Gestión Ganadera',
    description:
      'Plataforma de gestión ganadera (API + PWA) para ranchos: API REST en NestJS, Prisma y PostgreSQL con aislamiento multi-tenant, y cliente offline-first en TanStack Start que registra altas, pesajes, fotos y eventos de salud sin conexión y los sincroniza de forma idempotente al recuperar la red.',
    tags: ['NestJS', 'Prisma', 'PostgreSQL', 'TanStack Start', 'IndexedDB', 'PWA'],
  },
  {
    title: 'Telemetry Data Pipeline',
    description:
      'Así se ve el pipeline en acción (animación del hero): la interfaz web de la antena se escanea, cada campo de telemetría se extrae en tiempo real y viaja como paquete de datos hasta el dashboard, que se actualiza con los valores obtenidos.',
    tags: ['React', 'TypeScript', 'GSAP', 'ETL', 'Telemetría'],
  },
  {
    title: 'Kuentix — Landing & Payments',
    description:
      'Landing page corporativa para la plataforma SaaS de facturación en línea, con checkout seguro integrado con la pasarela de pagos Openpay.',
    tags: ['React', 'Tailwind CSS', 'Openpay', 'SaaS'],
  },
  {
    title: 'Subscription Backend',
    description:
      'Backend de suscripciones recurrentes para el producto principal, con autenticación Passport.js y arquitectura modular por capas.',
    tags: ['NestJS', 'Passport.js', 'Prisma', 'PostgreSQL'],
  },
  {
    title: 'Admin Panel de Planes',
    description:
      'Aplicación administrativa para controlar timbres de facturación, generar ligas de pago personalizadas y gestionar planes y empresas dinámicamente.',
    tags: ['React', 'TanStack Query', 'Shadcn UI'],
  },
  {
    title: 'Sistema de Facturación Interno',
    description:
      'Sustituyó proveedores externos de facturación electrónica, eliminando costos de terceros y centralizando la gestión financiera.',
    tags: ['Node.js', 'Facturación', 'Automatización'],
  },
  {
    title: 'Union — Plataforma para Academia',
    description:
      'Plataforma para una academia con más de 120 usuarios activos mensuales, con arquitectura basada en BullMQ para cron jobs y colas de renovaciones y tareas automatizadas.',
    tags: ['BullMQ', 'Cron Jobs', 'Automatización'],
  },
  {
    title: 'Extracción Automatizada',
    description:
      'Automatización de la extracción de datos con Playwright: redujo el tiempo de búsqueda de 15 minutos a segundos por cliente.',
    tags: ['Playwright', 'Node.js', 'Automation'],
  },
]

export interface EducationItem {
  degree: string
  institution: string
  detail?: string
  period: string
}

export const EDUCATION: EducationItem[] = [
  {
    degree: 'Ingeniería en Sistemas Computacionales',
    institution: 'Instituto Tecnológico de Nuevo Laredo',
    detail: 'Especialidad en Desarrollo de Software',
    period: '2019 — 2024',
  },
  {
    degree: 'Técnico en Programación',
    institution: 'Centro de Bachillerato Tecnológico Industrial y de Servicios No. 137',
    detail: 'Bachillerato técnico',
    period: '2016 — 2019',
  },
]

export const PROFILE_HIGHLIGHTS: string[] = [
  'Más de 4 años construyendo aplicaciones web escalables de punta a punta, desde el diseño de base de datos y APIs REST hasta frontends offline-first.',
  'Fuerte enfoque en DevOps: pipelines de CI/CD, administración de servidores Linux y despliegues en la nube (AWS, Docker, Nginx, PM2).',
  'Dominio del ecosistema TypeScript: NestJS, Prisma, PostgreSQL, React, TanStack y Next.js.',
  'Automatización de procesos operativos y software confiable, con reducciones drásticas en tiempos de ejecución y costos.',
  'Dirijo el desarrollo frontend de la plataforma principal, con UI/UX accesible y experiencia 100% responsive.',
]

export const CONTACT_EMAIL = 'alj20915@gmail.com'
export const LINKEDIN_URL = 'https://www.linkedin.com/in/alan-floresc'
export const LINKEDIN_LABEL = 'linkedin.com/in/alan-floresc'
export const LOCATION = 'Nuevo Laredo, México'
