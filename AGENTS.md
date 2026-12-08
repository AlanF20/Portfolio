# AGENTS.md

Project rules and conventions for the portfolio. Follow these when writing, editing, or reviewing code in this repo.

## Stack

- Vite 8 + React 19 + TypeScript (strict)
- React Compiler enabled (`babel-plugin-react-compiler`) — **do not manually memoize**
- Tailwind CSS (v4) for styling — see the Styling section
- GSAP for animations, wired to React through `@gsap/react` (`useGSAP`) — see the Hero demo section
- `@tabler/icons-react` for interface icons, plus Lucide's `satellite-dish` for the hero demo's antenna; `@mantine/hooks` for utility hooks (storage, reduced motion, viewport, intervals)
- IBM Plex Sans and IBM Plex Mono, self-hosted with Fontsource (no Google Fonts requests)
- Oxlint for linting; Playwright + axe for end-to-end smoke and accessibility tests

## Commands

- `pnpm dev` — start dev server
- `pnpm build` — typecheck + build (`tsc -b && vite build`)
- `pnpm lint` — lint (`oxlint`)
- `pnpm preview` — preview production build
- `pnpm test:e2e` — Playwright smoke and accessibility tests (uses the Chrome installed on the machine; no browser download needed)

Always run `pnpm lint` and `pnpm build` after making changes, and `pnpm test:e2e` when touching components, styles, or content.

## Folder structure

Client-side SPA. Group code by page/feature. **Global, reusable UI components live in `src/Ui/`.**

```
src/
├── Ui/                        # Global, reusable, domain-agnostic components
│   └── Button/
│       ├── Button.tsx
│       ├── Button.css
│       └── index.ts
├── Home/                      # One folder per page/feature (PascalCase)
│   ├── Home.tsx               # Entry component
│   ├── utils.ts               # Page-specific helpers
│   ├── data/                  # Page-specific data, models & mock data
│   ├── hooks/                 # Page-specific hooks (useXxx.ts)
│   └── components/            # Page-specific components (PascalCase.tsx)
│       └── NetworkAutomation/ # One of them split across files: PascalCase folder + index.ts barrel
├── lib/                       # Shared pure utilities, constants, config
├── hooks/                     # Shared, cross-page hooks (useXxx.ts)
├── assets/                    # Static assets
├── App.tsx
├── main.tsx
└── index.css
```

### Rules

- **One folder per page** (e.g. `Home/`, `Projects/`). Name the folder after the page.
- Each page folder contains only code used by that page: `utils.ts`, `hooks/`, `components/`, `etc`.
- Anything reusable across two or more pages moves to `src/Ui/` (components), `src/hooks/`, or `src/lib/`. Don't promote prematurely — wait until it is actually used in 2+ places.
- Everything in `src/Ui/` is a component folder with an `index.ts` barrel exporting the public API. Keep internals private.
- Import from the folder root (`import { Button } from '@/Ui/Button'`), never deep into private files.
- Feature/page code must not be imported by other pages or by `Ui/`. `Ui/` stays domain-agnostic.
- Assets that belong to a page live next to it in the page folder when possible.
- A page component that is split across files gets a `PascalCase/` folder beside the single-file components, with an `index.ts` barrel that exports only its entry: the hero imports `NetworkAutomationExperience` from `./NetworkAutomation` and none of its scenes.

## File naming

- Components: `PascalCase.tsx` (folder `PascalCase/` with matching name)
- Hooks: `usePascalCase.ts` or `use-kebab-case.ts` (pick one style per file area; hooks always start with `use`)
- Utils/helpers/constants: `kebab-case.ts`
- Type-only files: `types.ts` or `kebab-case.types.ts`
- Barrel files: `index.ts`

## React 19 best practices

### Hooks

- Follow the Rules of Hooks: call hooks only at the top level of components/hooks, never inside conditions, loops, or event handlers.
- Do not use `useEffect` for:
  - Derived state — compute during render instead.
  - Event-response logic — put it in event handlers.
  - Props → state mirroring — reset state with the `key` prop instead.
- Every effect that registers a listener/subscription must return a cleanup function that unregisters it.
- Async state: model as a discriminated union (`type State = { status: 'idle' } | { status: 'loading' } | { status: 'success'; data: T } | { status: 'error'; error: unknown }`), not three separate booleans.
- Prefer `useReducer` when a component has 3+ related state values.
- React 19 APIs: use `useActionState`/`useOptimistic`/`useFormStatus` for form submission and optimistic UI instead of hand-rolled `pending`/`error` state. Use `use()` to read promises/context.
- `ref` is a regular prop in React 19 — no `forwardRef`.

### No manual memoization

React Compiler is enabled. **Do not use `useMemo`, `useCallback`, or `React.memo`.** Manual memoization interferes with the compiler. Write plain code; the compiler handles it.

### State

- Co-locate state with the component that owns it. Lift only when two siblings share it.
- Categorize state: local UI state → `useState`/`useReducer`; shared app state → Context; server data → fetched via query/fetch layer, never duplicated into local state.
- A Context that wraps the whole app to hold one component's state is a smell.

### Composition

- Compose small components using `children` and prop-driven variants. Prefer composition over large prop lists and over inheritance.
- Extract shared logic into hooks or utilities, not "base" components.
- Keep components focused; split big files into smaller ones.

### Data fetching

- No `useEffect` + `useState` fetch boilerplate. Use a query library, Suspense + `use()`, or fetch in event handlers/actions.
- Handle loading, success, and error states in the UI. Never leave a fetch unhandled.

## TypeScript

- Strict mode is on. Type everything explicitly: component props, API responses, state types, event handler types, context values.
- Never use `any`. Use `unknown` when uncertain and narrow it with type guards.
- Prefer `interface` for object shapes and props; prefer `const as const` + type unions over `enum`.
- Use `import type` for type-only imports (`verbatimModuleSyntax` is on).
- Keep types close to the code that uses them. Share types only when actually reused.

## Accessibility

- Use semantic HTML. Don't use a `div` when a `button`, `a`, `section`, etc. is correct.
- Interactive elements need accessible names (visible text, `aria-label`, or `title`).
- Decorative images: `alt=""`. Meaningful images: descriptive `alt`.
- Support keyboard navigation for custom interactive components.
- Mock interfaces inside the hero demo are `aria-hidden`: a screen reader gets the demo's accessible name and the comparison beside it instead of a stream of sample values.

## Styling

- **Use Tailwind CSS (v4) for all styling.** Style components with utility classes in the JSX. Global tokens, fonts, and custom `@keyframes` live in `src/index.css` under the `@theme` block.
- Do not write component `.css` files or new global selectors when Tailwind utilities can express the style. Add keyframes as `--animate-*` tokens in `src/index.css`, then use them as `animate-*` classes.
- **Use only the semantic tokens, never hex/rgb values in components:** `paper` (page), `surface` (raised panel), `line` and `line-strong` (hairlines), `ink` and `ink-2` (text), `accent`, `accent-hover`, `accent-ink` (accent used as text), `on-accent`, `tint`. Radius is always `rounded-ui`.
- **Theming:** light values sit on `:root` and `.dark` (on `<html>`) redefines the same custom properties, so components never need `dark:` variants. The boot script in `index.html` applies the saved theme before paint; the toggle lives in `Navbar` (`src/lib/theme.ts` holds the key and `applyTheme`). Dark is the default.
- **The look is flat and matte:** solid surfaces, 1 px hairlines, one restrained accent. No gradients, no glow or colored shadows, no blur backgrounds, no box shadows, no tilted or overlapping panels. The accent is reserved for actions, the achievement figures, and the data flowing through the hero demo (its status marker, the captured request, the travelling packets and the result they produce); body text and headings stay in `ink`.
- **Columns register across sections.** From `lg` up, every section sits on the same 12-column grid (`lg:grid-cols-12` with `gap-x-8`) and uses shared spans: `col-span-3` for ledger rails (achievement figures), `col-span-2` for the experience rail, `col-start-5`/`col-span-8` for section intros, `col-span-4` for thirds (skills, case-study detail), `col-span-6` for halves. Never build a column split from percentages or left padding.
- Typography: IBM Plex Sans for everything; IBM Plex Mono only inside the hero demo, for technical values, addresses, JSON and status captions, never as a label style. Dates, times and figures use `tabular-nums` in the sans. Headings use `text-wrap: balance`, body copy `text-wrap: pretty`. Display size tops out at 6rem and tracking at -0.04em. No text column narrower than about 40ch.
- Icons come from Tabler with `stroke={1.75}` at 16–20 px; no emoji or Unicode glyphs as icons. The mock interfaces inside the hero demo scale that down to 10–14 px with `stroke={2}` or more, so the strokes stay visible. The antenna in the monitoring panel is the one icon from outside Tabler: Lucide's `satellite-dish`, its paths drawn inline in `UbiquitiInterface.tsx` (ISC) so its two arcs stay separate timeline targets, at 36 px with `strokeWidth={1}` to hold the panel's line weight. Lucide itself is not a dependency.
- Animation: GSAP only. The hero demo (`NetworkAutomationExperience`) is the one moving piece on the page; section headings rise once when they enter the viewport (`useReveal`), and lists, rows and cards outside that demo never animate. Every timeline is created in an effect that kills it on cleanup, rests when off screen or in a hidden tab, and offers a still alternative under `prefers-reduced-motion`. Never hide content in CSS before an animation starts: GSAP applies the first frame from the effect, before paint.
- Keep component-scoped styling; avoid global selectors that leak across pages.

## Content and language

- The site is bilingual. All copy lives in `src/Home/data/content-es.ts` and `src/Home/data/content-en.ts`, typed by `src/Home/data/types.ts`; a change to one file needs the matching change in the other. Interface strings (labels, button text, aria-labels) live there too, under `ui`.
- Copy mirrors Alan's CV. Do not add claims, numbers, testimonials, or links that are not in the CV or confirmed by him. Sample data in `src/Home/data/network-automation.ts` (device, readings, customers, addresses, dashboard figures) is demonstration data: the panel must keep its visible "Datos de ejemplo" label and repeat it in the accessible note, in both languages, and those figures are not statements about Ultralink Plus.
- The hero demo names no client. Keep Ultralink Plus out of the demo's captions, addresses and sample data: its closing caption reads "Monitoreo de red" / "Network monitoring" and its dashboard address is `noc.netops.local`. The client belongs in achievements, experience and projects, as in the CV.
- Section anchor ids stay Spanish in both languages (`#logros`, `#experiencia`, …) so links never change. User-visible text is Spanish or English per the selected locale; comments and commit messages stay in English.
- The locale and theme are stored in `localStorage` under the keys in `src/lib/locale-context.ts` and `src/lib/theme.ts`; the boot script in `index.html` repeats those keys and must be kept in sync.
- `PRODUCT.md` and `.impeccable/surfaces/` record the product truth and the design direction agreed with the owner; read them before visual changes, and keep them current.

## Hero demo

`NetworkAutomationExperience`, in `src/Home/components/NetworkAutomation/`, is the instrument in the hero. It tells one story: Playwright signs in to a Ubiquiti antenna interface, intercepts `GET /config`, parses the response and feeds a custom dashboard that turns a 10–15 minute manual lookup into seconds.

- **How the code is split:** `NetworkAutomationExperience.tsx` renders the stage and chooses between the animated and the still composition; `timeline.ts` is the single master timeline (one label per scene, no JSX); `src/Home/hooks/useNetworkAutomation.ts` owns that timeline through `useGSAP` and `gsap.matchMedia()`. Each scene is a presentational component with no animation code: `BrowserWindow`, `UbiquitiInterface`, `NetworkInspector`, `DataPacketStream`, `MonitoringDashboard` (with `MetricCard` and `CustomerTable`), `PerformanceComparison` and `AnimationControls`. Sample data lives in `data/network-automation.ts`, copy in `ui.networkAutomation`.
- **Targets:** anything the timeline animates carries `data-el="<name>"`. The timeline finds elements by that name under its root, never by CSS class or translated text.
- **First frame:** plain CSS shows everything. `timeline.ts` applies the first frame with `gsap.set` before the timeline exists, which is what makes `restart()` land on the same frame. Do not add `opacity-0` or `invisible` classes to stage a reveal.
- **Stable nodes:** the timeline keeps references to DOM nodes, so what it animates must survive a re-render. Key those lists by position or a locale-independent id, never by translated text, or a language change swaps the nodes and the story keeps animating detached ones.
- **Geometry:** the stage positions its windows in percentages of itself. Browser 1 opens at 46% of the width and docks at 36%; the inspector and the dashboard share the right 60.5%. Below `md` one view is on screen at a time: Browser 1 lifts away for the inspector, returns under the source strip for the transfer, and the dashboard wipes up opaque over it via `clip-path`. A width changes in `timeline.ts` and in the component classes together. From `lg` the hero gives the demo an equal half of the grid and drops its own padding to 32px, so after any change to the stage height check that the panel and the meta row still close inside a 1280×720 viewport.
- **Playback:** the story waits until 60% of its stage is in view before its first play (`FIRST_PLAY_VISIBILITY`), so it does not run below a phone's fold; once begun, any part of the stage in view keeps it going. A timeline rebuilt at the `md` breakpoint restarts a story still running and opens on the end of one that has finished.
- **Sizes:** nothing inside the mock interfaces is set under 10px (`text-[10px]`, `text-[11px]`, `text-xs`). The customer table's tracks are budgeted from the widest sample value of each cell, so measure a new sample name or address against its track before committing it, on a 1024px viewport, where the table is at its narrowest.
- **Tests:** `tests/e2e/hero-demo.spec.ts` plays the story on Playwright's paused clock (`page.clock`), so a checkpoint is an exact moment. On a frozen clock a normal click never settles: click with `{ force: true }`. axe needs a running clock, so mid-story frames are cloned and audited as stills. The panel reports `data-scene` and `data-playback` for these tests: keep both attributes. The story begins on real tasks (an IntersectionObserver, React renders) that a frozen clock cannot move past, so a test scrolls the stage into view and waits for `data-playback="playing"` before it advances the clock. The story ends at 13.45s.

<!-- PORTFOLIO-ANIMATION-RULES:START -->

# Portfolio Animation Engineering Rules

## Project context

This project uses:

- React 19
- TypeScript
- GSAP 3
- @gsap/react
- Tailwind CSS 4
- Vite
- Tabler Icons

The primary animation objective is to create a polished software engineering case study showing a Playwright-powered Ubiquiti monitoring automation system and its custom dashboard.

## 1. Animation architecture

- Use GSAP as the primary animation engine.
- Use @gsap/react and useGSAP() for React integration.
- Build animations with gsap.timeline().
- Separate animation scenes into reusable React components.
- Keep animation logic separate from UI rendering.
- Avoid oversized components containing the entire animation.
- Use refs for DOM animation targets.
- Scope selectors to their component.
- Properly clean up animations when components unmount.
- Avoid unnecessary React state updates during animation frames.

## 2. Motion design

- Think in terms of visual storytelling, not isolated effects.
- Every animation must communicate an action or meaningful transition.
- Use intentional timing, easing, anticipation and visual hierarchy.
- Prefer smooth, controlled movement over excessive bouncing.
- Use timeline labels to synchronize related events.
- Use stagger for progressive data rendering.
- Avoid excessive particles, glows and decorative effects.
- Maintain consistent animation timing across scenes.

## 3. GSAP implementation

- Prefer gsap.from(), gsap.to() and gsap.fromTo().
- Use timeline position parameters and labels.
- Use gsap.matchMedia() for responsive animation behavior.
- Register GSAP plugins explicitly when required.
- Use ScrollTrigger only when the interaction requires scroll-driven behavior.
- Do not create competing animation systems.
- Avoid animating layout properties when transforms can achieve the same result.

## 4. React integration

- Use useGSAP() instead of manually managing GSAP contexts in useEffect().
- Use contextSafe() for event handlers that create GSAP animations.
- Keep DOM references stable.
- Avoid direct DOM manipulation that conflicts with React rendering.
- Do not use React state as an animation clock.
- Ensure animation initialization is safe under React Strict Mode.

## 5. Performance

- Prioritize transform and opacity animations.
- Avoid unnecessary layout recalculations.
- Avoid expensive filters and continuous blur animations.
- Use will-change sparingly.
- Avoid unnecessary DOM nodes.
- Keep tables and dashboard data lightweight.
- Target smooth 60 FPS playback on typical desktop hardware.
- Test on mobile devices and lower-powered hardware.

## 6. Accessibility and responsive behavior

- Respect prefers-reduced-motion.
- Provide a simplified experience when reduced motion is enabled.
- Ensure important information remains accessible without animation.
- Preserve readable text at all breakpoints.
- Avoid relying exclusively on color to communicate status.
- Ensure browser windows adapt to tablet and mobile layouts.

## 7. Animation narrative

The animation must follow this sequence:

1. Playwright launches Browser 1.
2. Browser 1 authenticates into the Ubiquiti interface.
3. The antenna monitoring panel becomes visible.
4. Playwright detects and intercepts the periodic config request.
5. The response is parsed into structured network information.
6. Data packets travel toward the second browser.
7. Browser 2 appears only after successful data extraction.
8. The custom monitoring dashboard progressively populates.
9. Both browsers are displayed side by side.
10. The performance comparison communicates the operational impact.

The second browser must not appear at the beginning.

## 8. Dashboard requirements

The custom dashboard should contain:

- Total Customers
- Connected Devices
- Signal Quality
- Network POPs

The customer table should include:

- POP
- RX
- TX
- Frequency (MHz)
- Device Model
- Customer Name
- Customer Address
- Connection Status

Use fictional sample records.

## 9. Visual quality

- Preserve the existing portfolio design system.
- Use IBM Plex Sans for interface typography.
- Use IBM Plex Mono for technical data and code.
- Use existing Tabler Icons.
- Maintain consistent spacing and typography.
- Build realistic browser interfaces.
- Avoid generic AI-generated dashboard aesthetics.
- Prioritize composition and visual hierarchy.

## 10. Development workflow

Before implementation:

1. Inspect the existing project structure.
2. Identify the current portfolio design system.
3. Identify the existing animation component and its dependencies.
4. Propose a component architecture.
5. Define the animation timeline and scene boundaries.

During implementation:

1. Build one scene at a time.
2. Verify each scene before connecting the complete timeline.
3. Avoid unnecessary dependencies.
4. Preserve existing functionality.

After implementation:

1. Run TypeScript checks.
2. Run Oxlint.
3. Test desktop and mobile breakpoints.
4. Test reduced-motion behavior.
5. Validate animation cleanup and replay.
6. Use Playwright to inspect the rendered experience.

Do not start implementing the animation until the architecture and scene sequence have been reviewed.

<!-- PORTFOLIO-ANIMATION-RULES:END -->

