import type { SiteContent } from './types'

export const contentEn: SiteContent = {
  locale: 'en',
  meta: {
    title: 'Alan I. Flores — Systems Engineer, Full Stack Developer and DevOps',
    description:
      'Systems Engineer and Full Stack Developer with 4+ years of experience: end-to-end web applications, REST APIs, offline-first frontends and CI/CD pipelines.',
  },
  profile: {
    name: 'Alan I. Flores',
    nameLines: ['Alan I.', 'Flores'],
    headline: 'Systems Engineer, Full Stack Developer and DevOps',
    statement:
      '4+ years building end-to-end web applications, from the database and REST APIs to offline-first frontends, with a strong DevOps focus: CI/CD, Linux servers and deployments on AWS.',
    availability: 'Remote-friendly · CST',
    location: 'Nuevo Laredo, Mexico',
    timeZone: 'America/Matamoros',
    email: 'alj20915@gmail.com',
    linkedinUrl: 'https://www.linkedin.com/in/alan-floresc',
    linkedinLabel: 'linkedin.com/in/alan-floresc',
    githubUrl: 'https://github.com/AlanF20',
    githubLabel: 'github.com/AlanF20',
  },
  ui: {
    nav: {
      label: 'Sections',
      achievements: 'Results',
      experience: 'Experience',
      projects: 'Projects',
      skills: 'Skills',
      contact: 'Contact',
    },
    actions: {
      email: 'Send an email',
      viewProjects: 'View projects',
      downloadCv: 'Download CV',
      downloadCvHint: 'Opens the print dialog: choose “Save as PDF”.',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      toLightTheme: 'Switch to the light theme',
      toDarkTheme: 'Switch to the dark theme',
      languageLabel: 'Language',
      backToTop: 'Back to top',
      skipToContent: 'Skip to content',
    },
    sections: {
      achievements: {
        title: 'Selected results',
        intro: 'Measurable results from the last four years.',
      },
      experience: { title: 'Experience', now: 'Present' },
      projects: {
        title: 'Projects',
        intro: 'Work for Terameg Networks, Union and Ultralink Plus, plus personal projects.',
        challenge: 'Challenge',
        solution: 'Solution',
        impact: 'Impact',
        showDetail: 'View details',
        hideDetail: 'Hide details',
        visit: 'Open project',
      },
      skills: { title: 'Skills', languages: 'Languages' },
      education: { title: 'Education' },
      contact: {
        title: "Let's talk",
        text: 'Interested in full stack or DevOps work, or want to talk about a project? Write to me and I will answer shortly.',
      },
    },
    hero: {
      demoNote:
        'Playwright automation shown with sample data: it signs in to the Ubiquiti interface, intercepts the GET /config response and feeds a custom dashboard.',
    },
    networkAutomation: {
      sample: 'Sample data',
      replay: 'Replay',
      replayLabel: 'Replay the demonstration',
      stages: [
        { source: 'Playwright', status: 'Opening browser' },
        { source: 'Ubiquiti', status: 'ANT-017 panel' },
        { source: 'Playwright', status: 'Intercepts /config' },
        { source: 'Playwright', status: 'Data to dashboard' },
        { source: 'Dashboard', status: 'Loading customers' },
        { source: 'Automation', status: 'Network monitoring' },
      ],
      source: {
        tab: 'airOS',
        loginTitle: 'Admin sign-in',
        automatedSession: 'Automated session',
        username: 'Username',
        password: 'Password',
        signIn: 'Sign in',
        authenticated: 'Authenticated',
        connected: 'Connected',
        link: 'Wireless link',
        readings: {
          frequency: 'Frequency',
          signal: 'Signal',
          snr: 'SNR',
          rx: 'RX',
          tx: 'TX',
          latency: 'Latency',
        },
      },
      inspector: {
        title: 'Network inspector',
        tool: 'Playwright',
        intercepted: 'Intercepted',
        payload: 'GET /config response',
        steps: [
          'Response captured',
          'JSON parsed',
          'Fields extracted',
          'Customer linked',
          'Transform complete',
        ],
        parsed: 'CONFIG RESPONSE PARSED',
      },
      transfer: { source: 'ANT-017 · GET /config captured' },
      dashboard: {
        tab: 'NOC · Customers',
        title: 'Network monitoring',
        synced: 'Synced',
        metrics: {
          customers: 'Total customers',
          devices: 'Connected devices',
          signal: 'Signal quality',
          pops: 'Network POPs',
        },
        columns: {
          customer: 'Customer',
          pop: 'POP',
          throughput: 'RX/TX',
          rx: 'RX',
          frequency: 'MHz',
          tx: 'TX',
          model: 'Model',
          address: 'Address',
          status: 'Status',
        },
        online: 'Online',
        degraded: 'Weak',
      },
      comparison: {
        before: 'Before',
        beforeDetail: 'Manual lookup',
        beforeTime: '10–15 min',
        after: 'After',
        afterDetail: 'Dashboard lookup',
        afterTime: 'Seconds',
      },
    },
    footer: { rights: 'All rights reserved.' },
  },
  achievements: [
    {
      figure: '2 months',
      title: 'From zero to production',
      description:
        'AgroGan: a REST API in NestJS, Prisma and PostgreSQL with 19 data models and 20+ domain modules, plus an offline-first PWA. More than 150 features and 500 test suites.',
      context: 'Terameg Networks',
    },
    {
      figure: '30 clients',
      title: 'From 15 minutes to seconds per client',
      description:
        'Automated data extraction with Playwright: technicians now process up to 30 clients in the time it used to take to serve one.',
      context: 'Ultralink Plus',
    },
    {
      figure: '7+ projects',
      title: 'End-to-end CI/CD',
      description:
        'GitHub Actions, Docker and AWS EC2: automatic production deploys on every push, with migrations and protection against concurrent deployments.',
      context: 'Terameg Networks',
    },
    {
      figure: '120+ users',
      title: 'Stable under constant load',
      description:
        'Platform for an academy with 120+ monthly active users and BullMQ queues for renewals and automated tasks.',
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
        'Full stack and DevOps work on the flagship product (Kuentix) and on AgroGan, a livestock management platform taken from zero to production. I lead the platform’s frontend development and the CI/CD workflow for more than 7 projects.',
      stack: ['NestJS', 'TypeScript', 'Prisma', 'PostgreSQL', 'React', 'TanStack Start', 'Docker', 'GitHub Actions'],
      blocks: [
        {
          name: 'AgroGan · Livestock management (API + offline-first PWA)',
          highlights: [
            'REST API in NestJS, Prisma and PostgreSQL: 19 data models and 20+ domain modules, from animals and weighings to sales and financial metrics.',
            'Multi-tenant isolation per ranch with JWT authentication and role guards; images with Sharp on Cloudflare R2, logs with Pino and OpenAPI documentation.',
            'Offline-first PWA in TanStack Start and React for areas without connectivity: an operations queue in IndexedDB (Dexie), client-generated UUID v7 IDs and idempotent replay on the server.',
            'Service worker with photo preloading and on-device image compression: records, weighings, photos and health events sync once the connection returns.',
            'Field UX: ear-tag scanning from the camera with live search, bulk animal registration, and phone and tablet layouts.',
            'Zero to production in about 2 months: 150+ features across API and client, backed by 500+ unit and end-to-end test suites (Jest, Supertest, Vitest, Playwright).',
          ],
        },
        {
          name: 'DevOps and engineering practices',
          highlights: [
            'End-to-end CI/CD with GitHub Actions for 7+ critical team and individual projects, with protection against concurrent deployments.',
            'Automatic AgroGan production deploys on every push: build, Prisma migrations and restart with PM2 on AWS EC2.',
            'Full containerization with Docker and optimized deployments on Linux (Ubuntu), Nginx, PM2 and AWS EC2.',
            'AI-assisted engineering: spec-driven development with Claude Code agents (research → spec → human approval → tests → implementation → review).',
          ],
        },
        {
          name: 'Kuentix · Online invoicing SaaS',
          highlights: [
            'Recurring subscription backend in NestJS with Passport.js authentication.',
            'Corporate landing page for Kuentix with the Openpay payment gateway integrated natively.',
            'Admin panel to manage companies, plans and personalized payment links.',
            'In-house electronic invoicing system that removed third-party provider costs.',
            'Frontend leadership of the core platform within a full stack role: accessible user flows and a 100% responsive experience.',
            'Interactive guides with React Joyride that shortened the user learning curve.',
          ],
        },
      ],
    },
    {
      id: 'union',
      company: 'Union',
      role: 'Full Stack Developer (Self-led project)',
      start: '2025-06',
      end: '2026-06',
      summary: 'Platform for an academy with 120+ monthly active users and a high demand for stability.',
      stack: ['BullMQ', 'Node.js'],
      blocks: [
        {
          name: '',
          highlights: [
            'Robust architecture with BullMQ for cron jobs and automated renewal queues.',
            'Stable under constant load for more than 120 active users per month.',
          ],
        },
      ],
    },
    {
      id: 'ultralink',
      company: 'Ultralink Plus',
      role: 'Systems Developer',
      start: '2022',
      end: '2025',
      summary: 'Automation of operational processes and data extraction at scale.',
      stack: ['Playwright', 'Node.js'],
      blocks: [
        {
          name: '',
          highlights: [
            'Automated data extraction with Playwright: from 15 minutes to seconds per client.',
            'Technicians now process up to 30 clients in the time it used to take to serve one.',
            'Removed operational bottlenecks through precision engineering.',
          ],
        },
      ],
    },
  ],
  projects: [
    {
      id: 'agrogan',
      title: 'AgroGan — Livestock management',
      description:
        'Livestock management platform (API + PWA) for ranches: a multi-tenant REST API in NestJS, Prisma and PostgreSQL, and an offline-first client in TanStack Start that records animals, weighings, photos and health events without a connection and syncs them idempotently when the network returns.',
      tags: ['NestJS', 'Prisma', 'PostgreSQL', 'TanStack Start', 'IndexedDB', 'PWA'],
      detail: {
        challenge:
          'Ranch workers in areas without connectivity need to register animals, weighings, photos and health events from the field, with data isolated per ranch.',
        solution:
          'A multi-tenant REST API in NestJS, Prisma and PostgreSQL, and a PWA in TanStack Start that keeps an operations queue in IndexedDB and replays it idempotently once the connection returns.',
        impact:
          'Zero to production in about 2 months, with 150+ features across API and client and 500+ test suites.',
      },
    },
    {
      id: 'telemetria',
      title: 'Automated data extraction',
      description:
        'Automation of antenna data extraction with Playwright: the device’s web interface is read, each telemetry field is extracted and reaches the dashboard as data, which updates with the values obtained.',
      tags: ['Playwright', 'Node.js', 'Automation', 'Telemetry'],
      detail: {
        challenge: 'Technicians looked up each client’s information by hand: about 15 minutes per case.',
        solution: 'Automated extraction with Playwright that reads each client’s data and delivers it to the dashboard.',
        impact: 'Seconds per client: up to 30 clients in the time it used to take to serve one.',
      },
    },
    {
      id: 'kuentix-landing',
      title: 'Kuentix — Landing page and payments',
      description:
        'Corporate landing page for the online invoicing SaaS platform, with a checkout integrated into the Openpay payment gateway.',
      tags: ['React', 'Tailwind CSS', 'Openpay'],
      detail: {
        challenge:
          'The product needed a landing page with online payment that met the gateway’s compliance requirements.',
        solution:
          'A landing page in React and Tailwind CSS with the native Openpay integration, coordinating the technical compliance meetings.',
        impact: 'Payments integrated from zero to one, with end-to-end security.',
      },
    },
    {
      id: 'suscripciones',
      title: 'Subscription backend',
      description:
        'Recurring subscription backend for the flagship product, with Passport.js authentication and a modular, layered architecture.',
      tags: ['NestJS', 'Passport.js', 'Prisma', 'PostgreSQL'],
    },
    {
      id: 'admin-planes',
      title: 'Plan management admin panel',
      description:
        'Administrative application to control invoicing tokens, generate personalized payment links and manage plans and companies.',
      tags: ['React', 'TanStack Query', 'Shadcn UI'],
    },
    {
      id: 'facturacion',
      title: 'In-house invoicing system',
      description:
        'Replaced external electronic invoicing providers, removing third-party costs and centralizing financial management.',
      tags: ['Node.js', 'Invoicing', 'Automation'],
      detail: {
        challenge: 'The company depended on external electronic invoicing providers.',
        solution: 'An in-house electronic invoicing system, developed and implemented for the company.',
        impact: 'Third-party costs were removed and financial management was centralized.',
      },
    },
    {
      id: 'union',
      title: 'Union — Academy platform',
      description:
        'Platform for an academy with 120+ monthly active users, built on BullMQ for cron jobs and queues for renewals and automated tasks.',
      tags: ['BullMQ', 'Cron jobs', 'Automation'],
    },
    {
      id: 'active-reading',
      title: 'Active Reading — Chrome extension (personal project)',
      description:
        'Chrome extension for research reading: every highlight gets a role (title, idea, argument, evidence) and a home in a color-coded context, reviewable in a side panel with a Monaco editor and exportable to Markdown or Anki flashcards. Works on web pages and PDFs, with highlights that re-anchor on revisit and all data stored locally.',
      tags: ['Chrome Manifest V3', 'Vite', 'pdf.js', 'Monaco', 'Vitest', 'Playwright'],
      url: 'https://github.com/AlanF20/Context',
      detail: {
        challenge:
          'Highlighting everything in the same color while reading papers and articles loses the reason each fragment mattered.',
        solution:
          'Classify each highlight by meaning as you capture it, file it under a research context, and review it as structured Markdown — with a built-in pdf.js viewer so PDFs get the same treatment.',
        impact:
          'Notes and Anki flashcards generated from real reading, with zero accounts, servers or telemetry: everything lives in local browser storage.',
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
        'REST APIs',
        'Payment gateways (Openpay)',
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
      category: 'Testing, tools and monitoring',
      skills: ['Jest', 'Supertest', 'Vitest', 'Playwright', 'React Joyride', 'Git', 'Splunk', 'New Relic'],
    },
    {
      category: 'Artificial intelligence',
      skills: ['AI-assisted development workflow', 'Claude Code', 'Gemini Pro'],
    },
  ],
  languages: [
    { name: 'Spanish', level: 'Native' },
    { name: 'English', level: 'Upper intermediate (B2)' },
  ],
  education: [
    {
      degree: "Bachelor's degree in Computer Systems Engineering",
      institution: 'Instituto Tecnológico de Nuevo Laredo',
      detail: 'Specialization in Software Development',
      start: '2019',
      end: '2024',
    },
    {
      degree: 'Technical degree in Programming',
      institution: 'Centro de Bachillerato Tecnológico Industrial y de Servicios No. 137',
      detail: 'High school technical program',
      start: '2016',
      end: '2019',
    },
  ],
}
