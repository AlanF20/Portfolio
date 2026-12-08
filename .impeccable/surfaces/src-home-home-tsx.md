---
version: 1
slug: "src-home-home-tsx"
primary_target: "src/Home/Home.tsx"
related_targets: ["src/index.css","src/Home/components/Hero.tsx"]
---

# Home — scope and visitor mode

Single page, `src/Home`. Mode: Experience: the work itself leads from the first viewport and the interface recedes.

## Audience, job, action, proof, constraints

Recruiters and HR, tech leads, founders. Job: decide in seconds who Alan is and what he has shipped. Primary action: write an email. Secondary: see projects and download or print the CV. Proof: an achievements ledger with real numbers, the experience record, the project list. Constraints: bilingual (ES/EN), light and dark, no invented claims, no glow.

## Direction contract

THESIS: An engineer's record sheet, not a developer portfolio. The page reads like a precise technical record (hairline-ruled ledgers, tabular figures, one quiet instrument) and refuses the dark-neon hero with a grid of big-number stats.

OWN-WORLD: Flat matte graphite (dark, default) or paper (light). One steel-blue accent, reserved for actions, key figures and the flow marker. IBM Plex Sans at a very large display size with tight tracking; IBM Plex Mono only for measured values. 1 px hairlines are the only structure; 4 px radius; no shadows, gradients or glow.

STORY: The visitor reads a large name and one plain sentence, watches a slow telemetry instrument carry data from a device into a dashboard (his real kind of work, labeled as demo data), then reads achievements as a ledger of results, scans experience and projects, and writes.

FIRST VIEWPORT: A thin top bar: name on the left, section links, theme and language toggles, CV action. Under it, on the left (about 60% width), the name at display scale, a one-sentence positioning line and two actions, "Escribir un correo" primary and "Ver proyectos" secondary. On the right (about 40%), the telemetry panel. A hairline meta row closes the viewport with location, local time and availability.

FORM: seed: none (pinned). Pinned in the user's words: "el layout de la versión 'ancho clásico' me agrada, pero hay que mejorarla visualmente"; "la animacion pero mejorada"; B2 "una sola pieza memorable", B3 "rehacerla en versión sobria, estática o muy lenta y sin brillos". Signature interaction: the telemetry cycle (extract, process, store, display) with a single marker traveling a straight track.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Unresolved decisions

External links to client projects; whether to publish a CV PDF; order of achievements (CV order used meanwhile).
