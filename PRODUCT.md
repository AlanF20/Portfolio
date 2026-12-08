# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary visitors (inferred from the design questionnaire of 2026-12-01, answer A1: "all of them equally"):

- Recruiters and HR staff without a technical background, skimming on a phone or laptop, deciding in seconds whether Alan fits a role.
- Tech leads and engineers who evaluate the stack, the depth of the work and the engineering practices.
- Founders or clients considering him for a project.

Their job: decide quickly who he is, what he has shipped, and how to reach him.

## Product Purpose

A single-page personal portfolio for Alan I. Flores. It must make his experience, achievements and skills legible in seconds and lead the visitor to write him an email (A2: "Escribirte un correo"). It serves an active job search and a permanent professional presence at the same time (A4: "a+b"). The site is bilingual, Spanish and English, with a switcher from the start (A5: "c").

## Positioning

Full Stack Developer and DevOps Engineer who takes a product from the database and the API to production: NestJS, PostgreSQL, React, offline-first PWAs, and the CI/CD pipeline that ships it (GitHub Actions, Docker, AWS EC2).

## Operating Context

- Static site deployed on GitHub Pages at www.alanify.com; deploys run from `main` with pnpm 10 and lockfile v9.
- Read on desktop and mobile, often in a hurry; the visitor may also print it or save it as a PDF.
- Content is kept in sync with Alan's CV. Latest source on 2026-12-01: the Spanish Q4 2026 CV; the English Q3 2026 CV is older and lacks AgroGan, so English copy is translated from the Spanish Q4 text, reusing the English CV wording where it overlaps.

## Capabilities and Constraints

- One page with sections in this order (questionnaire default E4): hero, achievements, experience, projects, skills and languages, education, contact.
- Light and dark themes with a toggle; dark by default (questionnaire default C1).
- Spanish and English, choice persisted per visitor.
- "Download CV": no PDF is published yet. The button prints the page's CV layout until a PDF is added; publishing a PDF is an open decision because the CV contains a phone number Alan chose not to show (A7: "No ✓").
- External links to client projects are an open decision (questionnaire E10 unanswered). The projects section supports optional links; none are set.
- Stack: Vite 8, React 19 with React Compiler, TypeScript strict, Tailwind CSS v4, GSAP. UI icons from Tabler, except the hero demo's antenna, which is Lucide's `satellite-dish` drawn inline; hooks from `@mantine/hooks`; fonts self-hosted IBM Plex Sans and IBM Plex Mono.
- No analytics (questionnaire default I5).
- Accessibility: WCAG AA minimum, AAA where it costs nothing (I1); the system's "reduce motion" setting is always respected.
- Hero demo: plays once when its stage is mostly in view (at once on a desktop, after a short scroll on a phone), for about 13.5 seconds, rests on its closing comparison, offers a replay control, and with reduced motion shows that closing composition as a still, without the control.

## Brand Commitments

Binding decisions Alan made on 2026-12-01:

- Layout: he chose the "Ancho clásico" structure in the style preview and wrote: "el layout de la versión 'ancho clásico' me agrada, pero hay que mejorarla visualmente". It means a top navigation bar, a wide container, a two-part hero (text on the left, a panel on the right) and wide multi-column sections.
- One memorable piece, the hero animation: "la animacion pero mejorada" (A11), rebuilt sober, slow and without glow (B3: "b").
- Palette "Grafito" (dark, default) and "Papel" (light), accent "Azul acero", IBM Plex type, 4 px corner radius, "Equilibrado" motion level, as left in the style preview.
- He dislikes the previous neon cyan look: "no me llaman la atención los colores glow, siento que se caricaturiza mucho". He wants formal, easily legible, elegant, clean, flat matte colors.
- On 2026-12-08 he asked (by written brief) to turn the hero animation into a case study of his Ultralink Plus work: Playwright opens the Ubiquiti antenna monitoring interface, signs in by itself, intercepts the periodically requested `config` resource, and the parsed data feeds a custom dashboard. The comparison is 10–15 minutes of manual work against seconds; he asked not to call it "90×" unless that figure is defensible, so the site states the two times only.
- Later on 2026-12-08, reviewing the result, he asked for two changes. A wider demo: "siento el layout de la animacion muy apretado, quiero que respire mas haciendolo un poco mas ancho", so from 1024 px the demo takes an equal half of the hero. And no client name inside the animation: "remueve el nombre de ultralink… de la animacion simplemente, en lo demas si debe estar presente". The demo therefore shows a generic network (caption "Monitoreo de red" / "Network monitoring", address `noc.netops.local`), while Ultralink Plus stays named in achievements, experience and projects, as in the CV.
- Later on 2026-12-08 he chose Lucide's `satellite-dish` for the antenna icon at the head of the monitoring panel: "me quedo con el satellite dish de lucide". It replaces the hand-drawn dish on a mast; its two emission arcs still wake up when the panel opens.
- References he sent (craft bar and stylistic cues, not layouts to copy):
  - https://dribbble.com/shots/26620073-Portx-Personal-Portfolio
  - https://dribbble.com/shots/27288946-JH-Editorial-Art-Director-Portfolio-Personal-Website-UI-Design
  - https://dribbble.com/shots/27252085-Agency-Portfolio-Website
  - https://dribbble.com/shots/27841865-Creative-Photographer-Portfolio-Website-Design
- Name: Alan I. Flores. Voice: plain, factual, first person where he speaks about himself; no hype.

## Evidence on Hand

- CV text (Spanish Q4 2026), kept by Alan in his Downloads folder; all copy on the site comes from it.
- Facts with numbers, usable as claims: 4+ years of experience; CI/CD for 7+ projects; AgroGan taken from zero to production in about 2 months with 19 data models, 20+ domain modules, 150+ features and 500+ unit and end-to-end test suites; data extraction with Playwright from 15 minutes per client to seconds, up to 30 clients in the time one took before; Union platform with 120+ monthly active users; an in-house electronic invoicing system that replaced third-party providers.
- Languages: Spanish (native), English (B2).
- From the 2026-12-08 brief: the automated flow itself (Playwright, Ubiquiti antenna interface, interception of `config`, custom dashboard) and a manual baseline of about 10–15 minutes per customer.
- Not on hand, must not be fabricated: project screenshots or demos (the products belong to his employers), testimonials, certifications, awards, public project links. The device readings, dashboard metrics and customer records shown in the hero demo are demonstration data and must be labeled as such.

## Product Principles

1. Truth over polish: every claim comes from the CV; nothing is invented to look impressive.
2. Legibility first: a visitor understands who he is and what he has shipped within seconds, in both languages.
3. One memorable moment: the network automation animation in the hero (Playwright → Ubiquiti → custom dashboard) carries the personality; everything else stays quiet.
4. Flat and matte: solid surfaces, hairline rules, one restrained accent, no glow, no gradients, no shadows.
5. Both languages are first-class: switching never changes hierarchy or content.

## Accessibility & Inclusion

WCAG AA contrast as a minimum. Full keyboard operation, visible focus, and reduced-motion support are requirements, not options.
