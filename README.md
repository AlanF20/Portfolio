# Alan I. Flores — Portfolio

Personal portfolio website of **Alan I. Flores**, Systems Engineer, Full Stack Developer, and DevOps Engineer based in Nuevo Laredo, Mexico.

🌐 **Live site:** [www.alanify.com](https://www.alanify.com)

## About me

Systems Engineer and Full Stack Developer with 4+ years of experience building scalable web applications end to end — from database design and REST APIs to offline-first frontends — with a strong DevOps focus: CI/CD pipelines, Linux server administration, and cloud deployments (AWS, Docker, Nginx, PM2).

I work across the TypeScript ecosystem (NestJS, Prisma, PostgreSQL, React, TanStack, Next.js), and my core focus is automating operational workflows and shipping reliable software that cuts execution time and overhead costs.

- 🎓 Bachelor's Degree in Computer Systems Engineering, Instituto Tecnológico de Nuevo Laredo (2019–2024), specialization in Software Development
- 🗣️ Spanish (native) · English B2 (upper intermediate)
- 📍 Nuevo Laredo, Mexico — open to remote work

## Selected work

### AgroGan — Livestock Management Platform
API + offline-first PWA built at Terameg Networks, taken from zero to production in about 2 months.

- **Backend:** NestJS, Prisma, and PostgreSQL REST API (19 data models, 20+ domain modules: animals, pens, weighings, health & vaccines, feed inventory, sales, finance metrics), JWT authentication, multi-tenant ranch isolation with role-based guards, image processing with Sharp and storage on Cloudflare R2, structured logging with Pino, OpenAPI docs with Scalar.
- **Offline-first PWA:** TanStack Start / React client for ranch workers in low-connectivity areas — IndexedDB (Dexie) write queue with client-generated UUID v7 ids and idempotent server replay, service worker with photo pre-caching, and on-device image compression, so records captured offline sync safely once back online.
- **Field-ready UX:** camera-based ear tag barcode scanning with live search, bulk animal registration, adaptive phone/tablet layouts for use in the corral.
- **Quality:** 150+ features shipped across API and client, backed by 500+ unit and e2e test suites (Jest, Supertest, Vitest, Playwright).

### Kuentix — Online Invoicing SaaS
Flagship product at Terameg Networks.

- Architected the subscription backend with NestJS and Passport.js security layers for scalable recurring billing.
- Built the corporate landing page (React, Tailwind CSS) and a zero-to-one Openpay payment gateway integration.
- Developed the client admin dashboard: automated billing token management, dynamic payment links, enterprise account creation, live plan management.
- Engineered an in-house electronic invoicing system replacing third-party providers, significantly reducing operational overhead.

### Union — Volleyball Academy Platform
Self-led full stack project serving 120+ monthly active users, with BullMQ background processing for cron jobs, subscription renewals, and automated tasks.

### Ultralink Plus — Process Automation
Automated data extraction with Playwright, cutting client information lookup from 15 minutes to a few seconds — technicians could process up to 30 clients in the time previously required for a single case.

### DevOps & engineering practices
Standardized CI/CD pipelines with GitHub Actions across 7+ projects, including AgroGan's production deployments: automated build, Prisma migrations, and PM2 restarts on AWS EC2 on every push, guarded against concurrent deploys. Docker workflows on Linux (Ubuntu) with Nginx and PM2.

## Tech stack

- **Backend & databases:** Node.js, NestJS, TypeScript, PostgreSQL, Prisma, Passport.js (JWT), BullMQ, REST APIs, Openpay
- **Frontend:** React, Next.js, Nuxt.js, TanStack (Start, Router, Query), Tailwind CSS, shadcn/ui, IndexedDB (Dexie), offline-first / PWA
- **Infrastructure & DevOps:** Docker, GitHub Actions (CI/CD), AWS (EC2, S3, RDS), Cloudflare R2, Linux (Ubuntu), Nginx, PM2
- **Testing & tools:** Jest, Supertest, Vitest, Playwright, Git, Splunk, New Relic
- **AI-assisted engineering:** Claude Code, Gemini Pro — spec-driven development pipeline (research → spec → human approval → tests → implementation → review)

## About this site

This portfolio is a single-page React app:

- **React 19** + **TypeScript** + **Vite** (with React Compiler)
- **Tailwind CSS 4** for styling, **GSAP** for animation, Tabler icons, IBM Plex Sans/Mono typography
- **Oxlint** for linting
- **Playwright** end-to-end tests with **axe-core** accessibility checks
- **pnpm** as package manager, deployed to GitHub Pages behind [www.alanify.com](https://www.alanify.com)

### Run locally

```bash
pnpm install
pnpm dev        # start the dev server
pnpm build      # type-check and build for production
pnpm lint       # run Oxlint
pnpm test:e2e   # run Playwright tests
```

## Contact

- 📧 [alj20915@gmail.com](mailto:alj20915@gmail.com)
- 💼 [linkedin.com/in/alan-floresc](https://www.linkedin.com/in/alan-floresc)
- 🐙 [github.com/AlanF20](https://github.com/AlanF20)
