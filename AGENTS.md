# AGENTS.md

Project rules and conventions for the portfolio. Follow these when writing, editing, or reviewing code in this repo.

## Stack

- Vite 8 + React 19 + TypeScript (strict)
- React Compiler enabled (`babel-plugin-react-compiler`) — **do not manually memoize**
- Tailwind CSS (v4) for styling — see the Styling section
- GSAP for animations
- `@tabler/icons-react` for interface icons; `@mantine/hooks` for utility hooks (storage, reduced motion, viewport, intervals)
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

## Styling

- **Use Tailwind CSS (v4) for all styling.** Style components with utility classes in the JSX. Global tokens, fonts, and custom `@keyframes` live in `src/index.css` under the `@theme` block.
- Do not write component `.css` files or new global selectors when Tailwind utilities can express the style. Add keyframes as `--animate-*` tokens in `src/index.css`, then use them as `animate-*` classes.
- **Use only the semantic tokens, never hex/rgb values in components:** `paper` (page), `surface` (raised panel), `line` and `line-strong` (hairlines), `ink` and `ink-2` (text), `accent`, `accent-hover`, `accent-ink` (accent used as text), `on-accent`, `tint`. Radius is always `rounded-ui`.
- **Theming:** light values sit on `:root` and `.dark` (on `<html>`) redefines the same custom properties, so components never need `dark:` variants. The boot script in `index.html` applies the saved theme before paint; the toggle lives in `Navbar` (`src/lib/theme.ts` holds the key and `applyTheme`). Dark is the default.
- **The look is flat and matte:** solid surfaces, 1 px hairlines, one restrained accent. No gradients, no glow or colored shadows, no blur backgrounds, no box shadows, no tilted or overlapping panels. The accent is reserved for actions, the achievement figures, the active telemetry reading and its marker; body text and headings stay in `ink`.
- **Columns register across sections.** From `lg` up, every section sits on the same 12-column grid (`lg:grid-cols-12` with `gap-x-8`) and uses shared spans: `col-span-3` for ledger rails (achievement figures), `col-span-2` for the experience rail, `col-start-5`/`col-span-8` for section intros, `col-span-4` for thirds (skills, case-study detail), `col-span-6` for halves. Never build a column split from percentages or left padding.
- Typography: IBM Plex Sans for everything; IBM Plex Mono only inside the telemetry panel (readings and device id), never as a label style. Dates, times and figures use `tabular-nums` in the sans. Headings use `text-wrap: balance`, body copy `text-wrap: pretty`. Display size tops out at 6rem and tracking at -0.04em. No text column narrower than about 40ch.
- Icons come from Tabler with `stroke={1.75}` at 16–20 px; no emoji or Unicode glyphs as icons.
- Animation: GSAP only. The telemetry panel in the hero is the one moving element on the page (`TelemetryPanel`); section headings rise once when they enter the viewport (`useReveal`), and lists, rows and cards never animate. Every timeline is created in an effect that kills it on cleanup, rests when off screen or in a hidden tab, and offers a still alternative under `prefers-reduced-motion`. Never hide content in CSS before an animation starts.
- Keep component-scoped styling; avoid global selectors that leak across pages.

## Content and language

- The site is bilingual. All copy lives in `src/Home/data/content-es.ts` and `src/Home/data/content-en.ts`, typed by `src/Home/data/types.ts`; a change to one file needs the matching change in the other. Interface strings (labels, button text, aria-labels) live there too, under `ui`.
- Copy mirrors Alan's CV. Do not add claims, numbers, testimonials, or links that are not in the CV or confirmed by him. Sample telemetry data in `src/Home/data/telemetry.ts` is demonstration data and must carry a visible "Datos de ejemplo" label on the panel and the accessible note, in both languages.
- Section anchor ids stay Spanish in both languages (`#logros`, `#experiencia`, …) so links never change. User-visible text is Spanish or English per the selected locale; comments and commit messages stay in English.
- The locale and theme are stored in `localStorage` under the keys in `src/lib/locale-context.ts` and `src/lib/theme.ts`; the boot script in `index.html` repeats those keys and must be kept in sync.
- `PRODUCT.md` and `.impeccable/surfaces/` record the product truth and the design direction agreed with the owner; read them before visual changes, and keep them current.
