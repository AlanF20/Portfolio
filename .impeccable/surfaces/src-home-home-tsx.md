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

THESIS: An engineer's record sheet, not a developer portfolio. The page reads like a precise technical record (hairline-ruled ledgers, tabular figures, one animated case study in the hero) and refuses the dark-neon hero with a grid of big-number stats.

OWN-WORLD: Flat matte graphite (dark, default) or paper (light). One steel-blue accent, reserved for actions, key figures and the data moving through the hero demo. IBM Plex Sans at a very large display size with tight tracking; IBM Plex Mono only for technical values, addresses, JSON and status captions inside that demo. 1 px hairlines are the only structure; 4 px radius; no shadows, gradients, glow or particles.

STORY: The visitor reads a large name and one plain sentence, watches a 13.5-second case study of his real kind of work play once in the hero (Playwright signs in to a Ubiquiti antenna interface, intercepts `GET /config` and feeds a custom dashboard; every value labeled as demo data), reads the comparison it rests on (10–15 minutes of manual lookup against seconds), then reads achievements as a ledger of results, scans experience and projects, and writes.

FIRST VIEWPORT: A thin top bar: name on the left, section links, theme and language toggles, CV action. Under it, in an equal 6/6 split from 1024 px up, the left half holds the name at display scale, a one-sentence positioning line and two actions, "Escribir un correo" primary and "Ver proyectos" secondary; the right half holds the hero demo (560 px wide from 1280 px): a status strip, a stage where two browser windows end side by side, and the comparison bar. A hairline meta row closes the viewport with location, local time and availability.

FORM: seed: none (pinned). Pinned in the user's words: "el layout de la versión 'ancho clásico' me agrada, pero hay que mejorarla visualmente"; "la animacion pero mejorada"; B2 "una sola pieza memorable", B3 "rehacerla en versión sobria, estática o muy lenta y sin brillos"; "siento el layout de la animacion muy apretado, quiero que respire mas haciendolo un poco mas ancho". Pinned in his brief of 2026-12-08: the hero tells the Playwright → Ubiquiti → dashboard story in one master GSAP timeline that plays once, rests on its last scene and offers replay; "Browser 2 must NOT exist visibly from the beginning"; no ScrollTrigger, no loop; "Do not install additional dependencies unless there is a concrete technical justification"; the multiplier may read "up to 90x" only if defensible. Signature interaction: the hero demo's six-scene story (browser init, monitoring, interception, data transfer, dashboard, comparison), autoplaying once and replayable.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Unresolved decisions

External links to client projects; whether to publish a CV PDF; order of achievements (CV order used meanwhile).

From the 2026-12-08 brief: the comparison states the two times only (10–15 min → seconds), because no defensible baseline for a multiplier was supplied; the dashboard's four metrics and its customer rows are invented sample data until he provides real figures; the architecture and scene sequence were not reviewed by him before implementation (he was away, and asked to continue).
