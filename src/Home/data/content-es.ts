import type { SiteContent } from './types'

export const contentEs: SiteContent = {
  locale: 'es',
  meta: {
    title: 'Alan I. Flores — Ingeniero de Sistemas, Full Stack Developer y DevOps',
    description:
      'Ingeniero de Sistemas y Desarrollador Full Stack con más de 4 años de experiencia: aplicaciones web de punta a punta, APIs REST, frontends offline-first y pipelines de CI/CD.',
  },
  profile: {
    name: 'Alan I. Flores',
    nameLines: ['Alan I.', 'Flores'],
    headline: 'Ingeniero de Sistemas, Full Stack Developer y DevOps',
    statement:
      'Más de 4 años construyendo aplicaciones web de punta a punta, desde la base de datos y las APIs REST hasta frontends offline-first, con un enfoque fuerte en DevOps: CI/CD, servidores Linux y despliegues en AWS.',
    availability: 'Compatible con remoto · CST',
    location: 'Nuevo Laredo, México',
    timeZone: 'America/Matamoros',
    email: 'alj20915@gmail.com',
    linkedinUrl: 'https://www.linkedin.com/in/alan-floresc',
    linkedinLabel: 'linkedin.com/in/alan-floresc',
    githubUrl: 'https://github.com/AlanF20',
    githubLabel: 'github.com/AlanF20',
  },
  ui: {
    nav: {
      label: 'Secciones',
      achievements: 'Logros',
      experience: 'Experiencia',
      projects: 'Proyectos',
      skills: 'Habilidades',
      contact: 'Contacto',
    },
    actions: {
      email: 'Escribir un correo',
      viewProjects: 'Ver proyectos',
      downloadCv: 'Descargar CV',
      downloadCvHint: 'Abre el diálogo de impresión: elige «Guardar como PDF».',
      openMenu: 'Abrir menú',
      closeMenu: 'Cerrar menú',
      toLightTheme: 'Cambiar al tema claro',
      toDarkTheme: 'Cambiar al tema oscuro',
      languageLabel: 'Idioma',
      backToTop: 'Volver arriba',
      skipToContent: 'Saltar al contenido',
    },
    sections: {
      achievements: {
        title: 'Logros destacados',
        intro: 'Resultados medibles de los últimos cuatro años.',
      },
      experience: { title: 'Experiencia', now: 'Actualidad' },
      projects: {
        title: 'Proyectos',
        intro: 'Trabajo para Terameg Networks, Union y Ultralink Plus, además de proyectos personales.',
        challenge: 'Reto',
        solution: 'Solución',
        impact: 'Impacto',
        showDetail: 'Ver detalle',
        hideDetail: 'Ocultar detalle',
        visit: 'Abrir proyecto',
      },
      skills: { title: 'Habilidades', languages: 'Idiomas' },
      education: { title: 'Formación académica' },
      contact: {
        title: 'Hablemos',
        text: '¿Te interesa trabajo full stack o DevOps, o quieres hablar de un proyecto? Escríbeme y responderé a la brevedad.',
      },
    },
    hero: {
      demoNote:
        'Automatización con Playwright mostrada con datos de ejemplo: inicia sesión en la interfaz Ubiquiti, intercepta la respuesta de GET /config y alimenta un dashboard propio.',
    },
    networkAutomation: {
      sample: 'Datos de ejemplo',
      replay: 'Repetir',
      replayLabel: 'Repetir la demostración',
      stages: [
        { source: 'Playwright', status: 'Abriendo navegador' },
        { source: 'Ubiquiti', status: 'Panel de ANT-017' },
        { source: 'Playwright', status: 'Intercepta /config' },
        { source: 'Playwright', status: 'Datos al dashboard' },
        { source: 'Dashboard', status: 'Cargando clientes' },
        { source: 'Automatización', status: 'Monitoreo de red' },
      ],
      source: {
        tab: 'airOS',
        loginTitle: 'Acceso administrativo',
        automatedSession: 'Sesión automatizada',
        username: 'Usuario',
        password: 'Contraseña',
        signIn: 'Iniciar sesión',
        authenticated: 'Sesión autenticada',
        connected: 'Conectado',
        link: 'Enlace inalámbrico',
        readings: {
          frequency: 'Frecuencia',
          signal: 'Señal',
          snr: 'SNR',
          rx: 'RX',
          tx: 'TX',
          latency: 'Latencia',
        },
      },
      inspector: {
        title: 'Inspector de red',
        tool: 'Playwright',
        intercepted: 'Interceptado',
        payload: 'Respuesta de GET /config',
        steps: [
          'Respuesta capturada',
          'JSON parseado',
          'Campos extraídos',
          'Cliente asociado',
          'Transformación lista',
        ],
        parsed: 'CONFIG RESPONSE PARSED',
      },
      transfer: { source: 'ANT-017 · GET /config capturado' },
      dashboard: {
        tab: 'NOC · Clientes',
        title: 'Monitoreo de red',
        synced: 'Sincronizado',
        metrics: {
          customers: 'Clientes totales',
          devices: 'Equipos conectados',
          signal: 'Calidad de señal',
          pops: 'POPs de red',
        },
        columns: {
          customer: 'Cliente',
          pop: 'POP',
          throughput: 'RX/TX',
          rx: 'RX',
          frequency: 'MHz',
          tx: 'TX',
          model: 'Modelo',
          address: 'Dirección',
          status: 'Estado',
        },
        online: 'Activo',
        degraded: 'Débil',
      },
      comparison: {
        before: 'Antes',
        beforeDetail: 'Búsqueda manual',
        beforeTime: '10–15 min',
        after: 'Después',
        afterDetail: 'En el dashboard',
        afterTime: 'Segundos',
      },
    },
    footer: { rights: 'Todos los derechos reservados.' },
  },
  achievements: [
    {
      figure: '2 meses',
      title: 'De cero a producción',
      description:
        'AgroGan: API REST en NestJS, Prisma y PostgreSQL con 19 modelos de datos y más de 20 módulos de dominio, y una PWA offline-first. Más de 150 funciones y 500 suites de pruebas.',
      context: 'Terameg Networks',
    },
    {
      figure: '30 clientes',
      title: 'De 15 minutos a segundos por cliente',
      description:
        'Extracción automatizada con Playwright: los técnicos procesan hasta 30 clientes en el tiempo que antes tomaba atender a uno.',
      context: 'Ultralink Plus',
    },
    {
      figure: '7+ proyectos',
      title: 'CI/CD de punta a punta',
      description:
        'GitHub Actions, Docker y AWS EC2: despliegue a producción automático en cada push, con migraciones y protección contra despliegues concurrentes.',
      context: 'Terameg Networks',
    },
    {
      figure: '120+ usuarios',
      title: 'Estabilidad bajo carga constante',
      description:
        'Plataforma para una academia con más de 120 usuarios activos al mes y colas BullMQ para renovaciones y tareas automatizadas.',
      context: 'Union',
    },
  ],
  experience: [
    {
      id: 'terameg',
      company: 'Terameg Networks',
      role: 'Full Stack Developer & DevOps Engineer',
      start: '2025-09',
      end: null,
      summary:
        'Desarrollo full stack y DevOps en el producto principal (Kuentix) y en AgroGan, una plataforma de gestión ganadera llevada de cero a producción. Dirijo el desarrollo frontend de la plataforma y lidereo el flujo de CI/CD de más de 7 proyectos.',
      stack: ['NestJS', 'TypeScript', 'Prisma', 'PostgreSQL', 'React', 'TanStack Start', 'Docker', 'GitHub Actions'],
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
      id: 'union',
      company: 'Union',
      role: 'Desarrollador Full Stack (Proyecto propio)',
      start: '2025-06',
      end: '2026-06',
      summary:
        'Plataforma para una academia con más de 120 usuarios activos mensuales y alta exigencia de estabilidad.',
      stack: ['BullMQ', 'Node.js'],
      blocks: [
        {
          name: '',
          highlights: [
            'Arquitectura robusta con BullMQ para cron jobs y colas de renovaciones automatizadas.',
            'Garantía de estabilidad bajo carga constante para más de 120 usuarios activos al mes.',
          ],
        },
      ],
    },
    {
      id: 'ultralink',
      company: 'Ultralink Plus',
      role: 'Desarrollador de Sistemas',
      start: '2022',
      end: '2025',
      summary: 'Automatización de procesos operativos y extracción de datos a gran escala.',
      stack: ['Playwright', 'Node.js'],
      blocks: [
        {
          name: '',
          highlights: [
            'Extracción automatizada con Playwright: de 15 minutos a segundos por cliente.',
            'Los técnicos pasaron a procesar hasta 30 clientes en el tiempo que tomaba atender a uno.',
            'Eliminación de cuellos de botella operativos mediante ingeniería de precisión.',
          ],
        },
      ],
    },
  ],
  projects: [
    {
      id: 'agrogan',
      title: 'AgroGan — Gestión ganadera',
      description:
        'Plataforma de gestión ganadera (API + PWA) para ranchos: API REST en NestJS, Prisma y PostgreSQL con aislamiento multi-tenant, y cliente offline-first en TanStack Start que registra altas, pesajes, fotos y eventos de salud sin conexión y los sincroniza de forma idempotente al recuperar la red.',
      tags: ['NestJS', 'Prisma', 'PostgreSQL', 'TanStack Start', 'IndexedDB', 'PWA'],
      detail: {
        challenge:
          'Los trabajadores de ranchos en zonas sin conectividad necesitan registrar animales, pesajes, fotos y eventos de salud desde el campo, con los datos aislados por rancho.',
        solution:
          'API REST multi-tenant en NestJS, Prisma y PostgreSQL, y una PWA en TanStack Start que guarda una cola de operaciones en IndexedDB y la reproduce de forma idempotente cuando vuelve la conexión.',
        impact:
          'De cero a producción en unos 2 meses, con más de 150 funciones entre API y cliente y más de 500 suites de pruebas.',
      },
    },
    {
      id: 'telemetria',
      title: 'Extracción automatizada de datos',
      description:
        'Automatización de la extracción de datos de antenas con Playwright: la interfaz web del dispositivo se lee, cada campo de telemetría se extrae y llega como dato al dashboard, que se actualiza con los valores obtenidos.',
      tags: ['Playwright', 'Node.js', 'Automatización', 'Telemetría'],
      detail: {
        challenge: 'Los técnicos buscaban la información de cada cliente a mano: unos 15 minutos por caso.',
        solution:
          'Extracción automatizada con Playwright que lee los datos de cada cliente y los lleva al dashboard.',
        impact: 'Segundos por cliente: hasta 30 clientes en el tiempo que antes tomaba atender a uno.',
      },
    },
    {
      id: 'kuentix-landing',
      title: 'Kuentix — Landing y pagos',
      description:
        'Landing page corporativa para la plataforma SaaS de facturación en línea, con checkout integrado a la pasarela de pagos Openpay.',
      tags: ['React', 'Tailwind CSS', 'Openpay'],
      detail: {
        challenge:
          'El producto necesitaba una landing con pago en línea y con los requisitos de cumplimiento de la pasarela.',
        solution:
          'Landing en React y Tailwind CSS con la integración nativa de Openpay, coordinando las reuniones técnicas de cumplimiento.',
        impact: 'Pagos integrados de cero a uno, con seguridad de punta a punta.',
      },
    },
    {
      id: 'suscripciones',
      title: 'Backend de suscripciones',
      description:
        'Backend de suscripciones recurrentes para el producto principal, con autenticación Passport.js y arquitectura modular por capas.',
      tags: ['NestJS', 'Passport.js', 'Prisma', 'PostgreSQL'],
    },
    {
      id: 'admin-planes',
      title: 'Panel de administración de planes',
      description:
        'Aplicación administrativa para controlar timbres de facturación, generar ligas de pago personalizadas y gestionar planes y empresas.',
      tags: ['React', 'TanStack Query', 'Shadcn UI'],
    },
    {
      id: 'facturacion',
      title: 'Sistema de facturación interno',
      description:
        'Sustituyó proveedores externos de facturación electrónica, eliminando costos de terceros y centralizando la gestión financiera.',
      tags: ['Node.js', 'Facturación', 'Automatización'],
      detail: {
        challenge: 'La empresa dependía de proveedores externos de facturación electrónica.',
        solution: 'Sistema interno de facturación electrónica, desarrollado e implementado para la empresa.',
        impact: 'Se eliminaron costos de terceros y se centralizó la gestión financiera.',
      },
    },
    {
      id: 'union',
      title: 'Union — Plataforma para una academia',
      description:
        'Plataforma para una academia con más de 120 usuarios activos mensuales, con arquitectura basada en BullMQ para cron jobs y colas de renovaciones y tareas automatizadas.',
      tags: ['BullMQ', 'Cron Jobs', 'Automatización'],
    },
    {
      id: 'active-reading',
      title: 'Active Reading — Extensión de Chrome (proyecto personal)',
      description:
        'Extensión de Chrome para lectura de investigación: cada resaltado recibe un rol (título, idea, argumento, evidencia) y un lugar en un contexto con código de color, revisable en un panel lateral con editor Monaco y exportable a Markdown o tarjetas Anki. Funciona en páginas web y PDF, con resaltados que se reanclan al volver y todos los datos guardados localmente.',
      tags: ['Chrome Manifest V3', 'Vite', 'pdf.js', 'Monaco', 'Vitest', 'Playwright'],
      url: 'https://github.com/AlanF20/Context',
      detail: {
        challenge:
          'Resaltar todo del mismo color al leer artículos y papers hace que se pierda la razón por la que cada fragmento importaba.',
        solution:
          'Clasificar cada resaltado por su significado al capturarlo, archivarlo en un contexto de investigación y revisarlo como Markdown estructurado, con un visor pdf.js integrado para que los PDF reciban el mismo trato.',
        impact:
          'Notas y tarjetas Anki generadas desde la lectura real, sin cuentas, servidores ni telemetría: todo vive en el almacenamiento local del navegador.',
      },
    },
  ],
  skills: [
    {
      category: 'Backend',
      skills: [
        'Node.js',
        'NestJS',
        'TypeScript',
        'Prisma ORM',
        'PostgreSQL',
        'Passport.js (JWT)',
        'BullMQ',
        'APIs REST',
        'Pasarelas de pago (Openpay)',
      ],
    },
    {
      category: 'Cloud & DevOps',
      skills: [
        'Docker',
        'GitHub Actions (CI/CD)',
        'AWS (EC2, S3, RDS)',
        'Cloudflare R2',
        'Linux (Ubuntu)',
        'Nginx',
        'PM2',
      ],
    },
    {
      category: 'Frontend',
      skills: [
        'React',
        'Next.js',
        'Nuxt.js',
        'TanStack (Start, Router, Query)',
        'Tailwind CSS',
        'Shadcn UI',
        'IndexedDB (Dexie)',
        'Offline-first / PWA',
      ],
    },
    {
      category: 'Pruebas, herramientas y monitoreo',
      skills: ['Jest', 'Supertest', 'Vitest', 'Playwright', 'React Joyride', 'Git', 'Splunk', 'New Relic'],
    },
    {
      category: 'Inteligencia artificial',
      skills: ['Flujo de desarrollo asistido por IA', 'Claude Code', 'Gemini Pro'],
    },
  ],
  languages: [
    { name: 'Español', level: 'Nativo' },
    { name: 'Inglés', level: 'Intermedio alto (B2)' },
  ],
  education: [
    {
      degree: 'Ingeniería en Sistemas Computacionales',
      institution: 'Instituto Tecnológico de Nuevo Laredo',
      detail: 'Especialidad en Desarrollo de Software',
      start: '2019',
      end: '2024',
    },
    {
      degree: 'Técnico en Programación',
      institution: 'Centro de Bachillerato Tecnológico Industrial y de Servicios No. 137',
      detail: 'Bachillerato técnico',
      start: '2016',
      end: '2019',
    },
  ],
}
