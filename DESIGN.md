---
name: "Alan I. Flores — Portfolio"
description: "An engineer's record sheet: flat matte graphite or paper, one steel-blue accent, hairline-ruled ledgers, IBM Plex, one quiet telemetry instrument."
colors:
  # Default (dark) theme. The same names carry the light and print sets, listed under Colors and in .impeccable/design.json.
  paper: "#151515"
  surface: "#1d1d1d"
  line: "#2e2e2e"
  line-strong: "#404040"
  ink: "#ededed"
  ink-2: "#a3a3a3"
  accent: "#3568d4"
  accent-hover: "#3f70d6"
  accent-ink: "#9dbcf5"
  on-accent: "#ffffff"
  tint: "color-mix(in srgb, #3568d4 8%, #151515)"
typography:
  display:
    fontFamily: "IBM Plex Sans Variable, IBM Plex Sans, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(3.5rem, 9.5vw, 6rem)"
    fontWeight: 600
    lineHeight: 0.92
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "IBM Plex Sans Variable, IBM Plex Sans, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 600
    lineHeight: 1.11
    letterSpacing: "-0.02em"
  figure:
    fontFamily: "IBM Plex Sans Variable, IBM Plex Sans, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "2.5rem"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  title:
    fontFamily: "IBM Plex Sans Variable, IBM Plex Sans, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: 1.56
  body:
    fontFamily: "IBM Plex Sans Variable, IBM Plex Sans, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "IBM Plex Sans Variable, IBM Plex Sans, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.43
    letterSpacing: "0em"
  label-small:
    fontFamily: "IBM Plex Sans Variable, IBM Plex Sans, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.33
    letterSpacing: "0em"
  mono-value:
    fontFamily: "IBM Plex Mono, ui-monospace, SF Mono, Menlo, Consolas, monospace"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.43
    letterSpacing: "0em"
rounded:
  ui: "4px"
  nested: "3px"
spacing:
  "1": "4px"
  "2": "8px"
  "3": "12px"
  "4": "16px"
  "5": "20px"
  "6": "24px"
  "8": "32px"
  "12": "48px"
  "16": "64px"
  "20": "80px"
  "24": "96px"
  "28": "112px"
  "32": "128px"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    typography: "{typography.label}"
    rounded: "{rounded.ui}"
    padding: "0 20px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.accent-hover}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.ui}"
    padding: "0 20px"
    height: "44px"
  button-secondary-hover:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
  button-quiet:
    backgroundColor: "transparent"
    textColor: "{colors.ink-2}"
    rounded: "{rounded.ui}"
    height: "40px"
    width: "40px"
  button-quiet-hover:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
  nav:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink-2}"
    height: "64px"
  nav-link-active:
    textColor: "{colors.ink}"
  language-switch:
    backgroundColor: "transparent"
    textColor: "{colors.ink-2}"
    typography: "{typography.label-small}"
    rounded: "{rounded.ui}"
    height: "40px"
  panel:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.ui}"
  ledger-row:
    padding: "32px 0"
---

# Design System: Alan I. Flores — Portfolio

## Overview

**Creative North Star: "The Engineer's Record Sheet"**

This is an engineer's record sheet, not a developer portfolio. The page reads like a precise technical record: flat matte graphite (dark, the default) or matte paper (light), hairline-ruled ledgers, tabular figures, IBM Plex, and one quiet instrument in the first viewport — a telemetry panel that carries readings from a device to a dashboard. The owner asked for a design that is formal, easily legible, elegant and clean, with flat matte colours, and he rejected the earlier neon look because glow "caricatures" the work. Density is even and unhurried: generous section padding, prose capped by character measure, and rows that read down one ruled column. Nothing on the page is ornamental — every element is text, a hairline, or geometry drawn in code. No raster image ships.

The site is bilingual (Spanish and English) and themed, and neither switch may change hierarchy, layout or motion. Dark is the default; light is the same system with its values swapped under the same names. Depth is tonal, never cast: the one raised panel is a single step lighter than the page behind it and fenced by a 1 px hairline. Motion belongs to one place, the telemetry instrument; everything else moves at most once (a heading rising 10 px into place) or not at all.

**Key Characteristics:**
- Flat and matte: solid surfaces, 1 px hairlines, no shadows, gradients, glow or blur.
- One steel-blue accent, reserved for actions, the achievement figures and the active telemetry reading.
- Hairline-ruled ledgers instead of card grids or tiles of big numbers.
- IBM Plex Sans throughout; IBM Plex Mono only for readings and device identifiers.
- A registered 12-column grid from 1024 px up; a single stacked column below.
- One moving element: the telemetry instrument, slow and labelled as sample data.
- Bilingual and dual-theme by construction: the same names, two value sets.

## Colors

One chromatic colour in a world of true neutrals — every grey has zero chroma, so the steel blue carries all the colour on the page. The frontmatter holds the default dark values; the table at the end holds the light and print sets for the same names.

### Primary

- **Steel Blue** (the owner's "Azul acero"; #3568d4 dark / #2557c5 light): the one accent. It fills the primary button ("Escribir un correo"), the 8 px telemetry marker, the 6 px availability dot, the 2 px bar over the active pipeline stage and the active navigation underline. Nowhere else.
- **Steel Blue, Hover** (#3f70d6 / #1e4fba): one step lighter in dark, one step darker in light; the hover and pressed fill of the primary button.
- **Steel Blue, Text Grade** (#9dbcf5 / #1c4db5): the accent whenever it has to be read as text. In dark it is a pale tint of the hue so it holds 9.5:1 on graphite; in light it is a deeper grade of the same hue. It sets the achievement figures, the active telemetry value, the "Ver detalle" disclosure, the "Visitar" project link, the hover underline of the contact email and the keyboard focus ring.
- **On Accent** (#ffffff in both themes): text and icons on the primary button (5.1:1 in dark, 6.5:1 in light).
- **Tint** (an 8 % wash of the accent into the page colour): the only filled state in the system — the device row whose reading is in transit.

### Neutral

- **Graphite / Paper** (#151515 / #fafafa): the page, the fixed bar and the mobile menu. A true neutral, near-black in dark (OKLCH lightness 0.20).
- **Panel** (#1d1d1d / #ffffff): one step lighter than the page (lightness 0.20 → 0.23 in dark; off-white → pure white in light). Fills the telemetry panel and the hover fill of secondary and quiet buttons.
- **Ink** (#ededed / #1a1a1a): headings and primary text; also the inverted fill of the selected language segment and the hover border of secondary buttons.
- **Second Ink** (#a3a3a3 / #5c5c5c): secondary text — descriptions, periods, tags, meta rows, resting navigation links, quiet-button icons — and the throughput bars at 50 %.
- **Hairline** (#2e2e2e / #e2e2e2): 1 px rules between sections, rows and columns, and the resting underline of the contact email. Faint by design (1.2–1.3:1 against the page).
- **Hairline, Strong** (#404040 / #cfcfcf): 1 px edges that define an object — secondary buttons, the language switch, the telemetry panel — plus the 4 px list bullets and the scrollbar thumb.

Text pairs clear WCAG AA in both themes: ink 15.6:1 / 16.7:1, second ink 7.2:1 / 6.4:1, Steel Blue Text Grade 9.5:1 / 7.2:1 on the page. Text selection is a 28 % wash of the accent.

| Name | Light | Print |
|---|---|---|
| paper | #fafafa | #ffffff |
| surface | #ffffff | #ffffff |
| line | #e2e2e2 | #d9d9d9 |
| line-strong | #cfcfcf | #bdbdbd |
| ink | #1a1a1a | #000000 |
| ink-2 | #5c5c5c | #3d3d3d |
| accent | #2557c5 | #1c4db5 |
| accent-hover | #1e4fba | #1c4db5 |
| accent-ink | #1c4db5 | #1c4db5 |
| on-accent | #ffffff | #ffffff |
| tint | accent 8 % into #fafafa (≈ #e9edf6) | accent 8 % into #ffffff |

### Named Rules

**The One Accent Rule.** Steel blue appears only as an action, an achievement figure, the active telemetry reading or its marker. Text, headings, rules and icons stay in ink, second ink and hairline; a second accent, a status colour or a decorative tint is off-system.

**The Two Papers Rule.** Every colour is one custom property with two values: light on the root, dark under the `.dark` class on `<html>`. A colour that is not defined for both themes does not exist, and a component never carries a theme variant of its own.

## Typography

**Display Font:** IBM Plex Sans (variable, self-hosted; falls back to IBM Plex Sans, then the system UI sans)
**Body Font:** IBM Plex Sans (same stack)
**Label/Mono Font:** IBM Plex Mono (400 and 500, self-hosted; falls back to ui-monospace, SF Mono, Menlo, Consolas) — readings and device identifiers only

**Character:** One family does all the speaking — semibold for anything that leads, regular for everything that follows — and the mono is a second voice used only where a machine reports a number. Headings are large, tight and unornamented. Nothing is uppercased by style and nothing is letter-spaced open.

### Hierarchy

- **Display** (600, clamp(3.5rem, 9.5vw, 6rem) = 56–96 px, line-height 0.92, tracking −0.035em): the hero name, set on two clipped lines. The contact heading uses a second display step (3rem → 3.75rem = 48–60 px from 640 px, same tracking).
- **Headline** (600, 1.875rem → 2.25rem = 30–36 px from 640 px, line-height 1.2 → 1.11, tracking −0.02em): section titles, always in the left rail of the section frame.
- **Figure** (600, 2.25rem → 2.5rem = 36–40 px from 640 px, line-height 1.1, tracking −0.025em, tabular figures, Steel Blue Text Grade): the achievement figures, the only coloured type on the page.
- **Title** (600, 1.125rem = 18 px, line-height 1.56): row titles — achievement, project, education. The experience role title steps to 1.25rem (20 px) with −0.01em tracking; the hero positioning line is 1.125rem → 1.25rem (18–20 px).
- **Body** (400, 1.0625rem = 17 px, line-height 1.65; descriptions at 1.625): every paragraph, summary and list item. Prose is capped by character measure, not fixed width: 46ch for section intros, 54ch for the hero statement, 62ch for achievement descriptions, 70ch for role summaries, 40ch as the floor for any column.
- **Label** (500, 0.875rem = 14 px, line-height 1.43, no tracking, sentence case): navigation links, button text, the "Ver detalle" disclosure, meta lines. The same size at weight 400 carries periods, context lines, tag lines (including the experience stack, each tag closed by a middle dot that stays with it when the line wraps) and footer text.
- **Small label** (500 or 400, 0.75rem = 12 px, line-height 1.33): panel labels, pipeline stages, language segments.
- **Mono value** (400, 500 when active; 0.75rem → 0.8125rem = 12–13 px in the device column, 0.75rem → 0.875rem = 12–14 px in the dashboard; tabular figures): telemetry readings with their units, the antenna id and IP, the throughput caption.

The dark theme adds 0.01em of tracking to the whole body, because light text on graphite reads tighter. Headings wrap balanced; paragraphs, list items and definitions wrap pretty. Periods, clock time and achievement figures use tabular figures in the sans.

### Named Rules

**The One Family Rule.** IBM Plex Sans sets every heading, paragraph, label and button. IBM Plex Mono speaks only for readings and device identifiers inside the instrument — never as a label, a heading or a button style.

**The Tighten as it Grows Rule.** Tracking is only ever negative and only on names and headings: −0.01em (the role title and the name in the bar), −0.02em (section titles), −0.025em (figures), −0.035em (display). Labels and body are untracked, and nothing is uppercased by style.

**The Open Measure Rule.** No text column narrower than about 40ch; long prose is capped with character-based max widths between 46ch and 70ch so line length survives every breakpoint.

## Layout

One page, one container, one grid. The container is centered, at most 76rem (1216 px) wide, with 20 px side padding below 640 px and 32 px from 640 px. A fixed bar (64 px) sits on top; the main content is padded 64 px to clear it and anchors carry a 64 px scroll margin (80 px scroll padding) so they land under the bar. Scrolling is smooth, and instant under reduced motion.

- **Grid:** From 1024 px up, every section is a 12-column grid with a 32 px column gap and 32 px row gap. Shared spans: section title 4 columns in the left rail; section intro starts at column 5 and spans 8 (46ch at most); content spans all 12 below; achievement figure 3 / description 6 / context 3; experience rail 2 / body 10; project title 5 / description 7 / tag line 7 starting at column 6; thirds (skills, case-study detail) 4; halves (education, case-study detail) 6; hero text 6 + panel 6, becoming 7 + 5 from 1280 px. Below 1024 px everything is a single column in reading order; skills go two-up from 640 px; the hero meta row goes from 2 to 3 cells at 768 px.
- **Breakpoints:** 640 px, 768 px, 1024 px, 1280 px (Tailwind's defaults; the grid switches at 1024 px).
- **Vertical rhythm:** sections carry 80 px → 112 px of vertical padding (below 640 px → from 640 px); the contact section 96 px → 128 px; the hero fills the viewport minus the bar, its content vertically centered and the meta row pinned to the bottom; every section closes with a 1 px hairline.
- **Ledger rows:** 24 px (projects, skills, education) or 32 px (experience; achievements from 1024 px, 28 px below) of vertical padding, 32 px column gap, 12 px (achievements, projects) or 20 px (experience) row gap. A list opens with a top hairline and every row closes with one.
- **Spacing unit:** 4 px. Within a block the steps are 6 px (title → description), 8 px (label → list, icon → label), 10–12 px (category → items), 16 px (heading → text), 24 px (block → block), 32 px (summary → highlight columns), 48 px (hero top padding).
- **Hero meta row:** three equal cells (4 columns each) separated by 1 px vertical hairlines with 24 px of left padding after each rule, 16 px vertical padding, 14 px second ink.

### Named Rules

**The Registered Columns Rule.** From 1024 px up every section sits on the same 12-column grid with the shared spans above. A column split is never built from percentages or left padding; a new row type takes its spans from 2, 3, 4, 5, 6, 7, 8, 10, 12.

**The Ruled Row Rule.** Collections are ledgers — full-width rows divided by 1 px hairlines — not cards in a grid and not tiles of big numbers. The only boxed object on the page is the telemetry panel.

## Elevation & Depth

Flat. There is no box shadow, drop shadow, gradient, glow, blur or backdrop filter anywhere in the build. Depth is tonal: the page is graphite or paper, the one raised surface (the telemetry panel) is a single lightness step lighter and fenced by a 1 px strong hairline. Bordered controls (the secondary button, the language switch) borrow the same hairline without a fill. The fixed bar is the page colour with a hairline, not a lifted sheet. Hover changes colour only — a border going to ink, a fill going to the panel colour — never position, scale or elevation. Accent elements are flat too: the marker, the availability dot and the stage bar are solid fills.

### Named Rules

**The Flat Rule.** Nothing casts a shadow, a gradient or a glow; depth is one tonal step behind a 1 px hairline, and hover never lifts.

**The Hairline Edge Rule.** Structure between things is drawn with Hairline (1 px); an object's own edge is Hairline, Strong (1 px). No line is thicker than 1 px except the 2 px accent bar over the active pipeline stage and the 2 px focus ring.

## Shapes

Rectilinear, with one soft corner. Every control and the panel use a single radius of 4 px. The only other curved forms are perfect circles — the 6 px availability dot, the 8 px telemetry marker, the 4 px list bullets — and the 3 px inner radius of the language switch's segments, nested inside its 4 px shell with 2 px of padding. Everything else is square: section rules, row rules, column rules and the throughput bars run edge to edge at right angles. Borders are 1 px solid; nothing is clipped except the hero name's two line boxes (overflow hidden, so each line can rise out of its rule). No pill, tag or chip shape exists: tags are plain text. Icons are Tabler outlines at stroke 1.75, 16–20 px, always in the current text colour. The chart is code-drawn geometry: 18 bars, 3 px apart, 56 px tall, second ink at 50 %, each scaled from the bottom.

## Components

### Buttons

Quiet rectangles that change colour, never shape.

- **Shape:** 4 px radius; 44 px tall (primary, secondary); 40 px tall (compact secondary, quiet icon button).
- **Primary:** accent fill, white text and icon, 14 px medium label, 20 px side padding, 8 px between an 18 px icon and the label. "Escribir un correo" in the hero is the instance. Hover and pressed: Steel Blue, Hover.
- **Secondary:** 1 px strong hairline border, ink text, no fill, same height and padding ("Ver proyectos"). Hover: border to ink and a panel-colour fill.
- **Compact secondary:** the secondary at 40 px with 16 px side padding and a 16 px leading icon ("Descargar CV" in the bar; full width in the mobile menu below 640 px).
- **Quiet icon button:** 40 × 40, no border, second-ink icon (theme toggle 18 px; menu 20 px). Hover: panel-colour fill and ink icon. The theme button shows a sun in dark and a moon in light.
- **Hover / Focus:** colour transitions of 200 ms. Keyboard focus is a 2 px Steel Blue Text Grade outline set 3 px outside every control. No lift, no glow.

### Navigation

- **Bar:** fixed, 64 px, page colour, 1 px hairline below; hidden in print. The name sits on the left (body size 17 px, semibold, −0.01em). Five section links sit centred (14 px medium): second ink at rest, ink on hover, 200 ms. The active section is ink with a 1 px accent underline set 1.35rem below the text, landing at the foot of the bar. The right cluster holds the language switch, the theme toggle (quiet), "Descargar CV" (compact secondary, from 640 px) and the menu button (quiet, below 1024 px), 8 px apart.
- **Language switch:** a segmented control, 40 px tall, 4 px shell, 1 px strong hairline border, 2 px inner padding; two segments "ES" / "EN" at 12 px medium with 10 px side padding and a 3 px inner radius. Selected: ink fill, paper text. Unselected: second ink, ink on hover. 200 ms.
- **Mobile (below 1024 px):** the links move into a sheet under the bar — page colour, hairline above, 12 px vertical padding around the list, each link padded 12 px with the same active underline; "Descargar CV" becomes a full-width compact secondary. Escape closes it.
- **Skip link:** hidden until focused, then a page-coloured label at the top left.

### Cards / Containers

One raised container exists: the telemetry panel.

- **Corner Style:** 4 px.
- **Background:** Panel on graphite or paper.
- **Shadow Strategy:** none (see Elevation & Depth).
- **Border:** 1 px strong hairline.
- **Internal Padding:** header 12 px / 16 px (20 px from 640 px); body columns 16 px top, 16–20 px left on the device side and 20 px left on the dashboard side; a 56 px empty gutter (20 px below 640 px) on the inner edge of each column for the marker to cross; stage footer 12 px (20 px from 640 px).

Everything else — ledgers, skills, education — is unboxed rows on the page colour.

### Inputs / Fields

No text field, select or checkbox exists; the page's only controls are links, buttons and the disclosure below.

### Links

Inline links are second ink going to ink on hover (200 ms) and are not underlined at rest; external ones carry a small arrow (16 px in projects, 18 px in the contact block). The contact email is the one large link: 1.25rem → 1.5rem (20–24 px) semibold ink, a 1 px strong-hairline underline 8 px below the text, the underline turning to Steel Blue Text Grade on hover.

### Disclosure (project detail)

"Ver detalle" / "Ocultar detalle" in Steel Blue Text Grade, 14 px medium, with a 16 px chevron that turns 180° over 300 ms when open. The opened body sits under a hairline with 24 px vertical padding and holds a three-term definition list (Reto / Solución / Impacto) in thirds from 1280 px (halves from 640 px), rising 4 px over 320 ms as it appears. Printing opens every case study.

### Ledger rows

The signature structure: three families, one grammar. A row is a 12-column grid, and a hairline separates it from its neighbours.

- **Achievements:** the figure in a 3-column rail (Steel Blue Text Grade, 36–40 px semibold, tabular), title and description in the middle 6 (62ch), context right-aligned in a 3-column rail (14 px second ink). 28 px → 32 px vertical padding.
- **Experience:** a 2-column rail (period 14 px tabular, company 16 px semibold, stack as a wrapped list of 14 px tags joined by middle dots, shown from 1024 px and placed after the content below that width) beside a 10-column body: role 20 px semibold, summary 70ch, then highlight blocks in two columns from 1280 px with 4 px strong-hairline bullets and a 32 px column gap.
- **Projects:** title 5 columns, description 7, tag line 7 columns starting at column 6 (14 px second ink, joined by a middle dot). 24 px vertical padding.
- **Skills:** a definition list in thirds: category 16 px semibold, a comma-joined list capped at 48ch. 24 px vertical padding.
- **Education:** two columns, title 18 px semibold, 24 px vertical padding.

### Availability marker

A 6 px round accent dot before the availability sentence, in the hero meta row and in the contact address. It is the only status symbol in the system.

### Telemetry Panel

The one moving piece on the page and the only boxed object: a 4 px panel in the panel colour with a 1 px strong-hairline border, split into three bands by hairlines.

- **Header:** antenna id and IP in mono 13 px (id in ink, IP in second ink); "Datos de ejemplo / Sample data" on the right at 12 px medium second ink. That label is mandatory in both languages, and the whole panel is one image to assistive technology with the demo note as its description.
- **Body:** two columns divided by a 1 px hairline — the device on the left (50 %, 54 % from 640 px) with six labelled readings, the dashboard on the right with three readouts and a throughput chart. Rows are 12 → 13 px mono with 6 px vertical padding; labels second ink, values ink, tabular figures. The reading in transit takes the Tint fill and its value turns Steel Blue Text Grade at medium weight (300 ms). Readouts (12 → 14 px mono) arrive with a 320 ms rise of 4 px. The chart is 18 bars, 56 px tall, 3 px apart, second ink at 50 %, each bar scaling from the bottom over 700 ms; a mono caption gives the throughput.
- **Stage footer:** four pipeline stages (Extraer, Procesar, Almacenar, Mostrar) in equal quarters at 12 px. The active stage is ink at medium weight with a 2 px accent bar along the top edge of its quarter; the others are second ink (300 ms).
- **Marker:** an 8 px round accent dot on an invisible straight track through the empty gutter between the columns (24 px wide below 640 px, 80 px from 640 px). Each reading fades in, crosses the gutter, rises to its readout and fades out. The first reading departs at 0.4 s, one departs every 1.3 s, each takes 1.1 s to arrive, the dashboard completes at 4.6 s and the cycle restarts at 6.8 s with the next of four antennas.
- **Rest and reduced motion:** the timeline pauses when the panel leaves the viewport or the tab is hidden. Under `prefers-reduced-motion` the marker and the readout rise are omitted; the row highlight, the stage step and the values still change.

### Section frame

Every section below the hero shares one frame: the title in the left 4-column rail, an optional intro from column 5 (46ch), content across all 12 columns, 80 → 112 px vertical padding and a hairline closing the section. The title and intro rise 10 px into place once, over 0.6 s, when they enter the viewport (staggered 80 ms); the content below never animates and is visible before any script runs.

### Hero (first viewport)

The name at display scale on two lines, a positioning line, a 54ch statement, then two actions 12 px apart — the primary "Escribir un correo" (18 px mail icon) and the secondary "Ver proyectos". The telemetry panel sits on the right (6 columns, 5 from 1280 px), vertically centered against the text. A hairline-topped meta row closes the viewport: location, local time (14 px tabular, refreshed twice a minute) and the availability marker with its sentence. The intro plays once on load: each name line rises out of its clipped box (70 % of its height, 0.7 s, 80 ms stagger) and the positioning line, statement, actions, panel and meta row follow 10 px up (0.4 s, 60 ms stagger) from 0.25 s.

### Footer

32 px vertical padding, 14 px second ink: the copyright on the left; "Volver arriba" (16 px up arrow), LinkedIn and the email on the right, 24 px apart. Hidden in print.

### Print ("Download CV")

Printing is the CV — the browser's dialog serves as the download. Both themes collapse to the light print set (white paper, black ink, the accent at #1c4db5), the root font size drops to 11 px, body text to 10.5 pt at 1.45, sections pad 16 pt, headings avoid breaking after them, articles, list items and disclosures avoid breaking inside, URLs are printed after their link text, every case study is opened, and the bar, hero actions, telemetry panel and footer are removed.

## Do's and Don'ts

### Do:

- **Do** build with the semantic tokens only — paper, surface, line, line-strong, ink, ink-2, accent, accent-hover, accent-ink, on-accent, tint — and define any new colour on both the root and `.dark` before using it. No hex in a component, no theme variant on an element.
- **Do** keep steel blue for actions, the achievement figures, the active telemetry reading and its marker; let ink, second ink and hairlines carry everything else.
- **Do** lay collections out as hairline-ruled ledger rows on the registered 12-column grid, using the shared spans.
- **Do** set headings in IBM Plex Sans semibold with the negative tracking steps (−0.01em to −0.035em as size grows), body at 17 px / 1.65, labels at 14 px medium in sentence case, and cap prose between 46ch and 70ch (never under 40ch).
- **Do** use IBM Plex Mono with tabular figures for readings and device identifiers inside the instrument, and tabular sans figures for periods, clock time and achievement figures.
- **Do** use the 4 px radius, 1 px hairlines, 44 px / 40 px controls, and Tabler icons at stroke 1.75 between 16 px and 20 px.
- **Do** keep motion to the telemetry instrument and a single heading rise: GSAP timelines created in an effect and killed on cleanup, colour transitions of 200 ms (controls) or 300 ms (instrument), resting off screen and in hidden tabs, with a still alternative under `prefers-reduced-motion`.
- **Do** keep the telemetry panel labelled as sample data in both languages and described as one image to assistive technology.
- **Do** keep both languages identical in hierarchy and layout; switching changes words only.

### Don't:

- **Don't** use glow, neon, gradients, coloured shadows, box shadows or blur. The owner rejected the earlier cyan glow because it "caricatures" the work.
- **Don't** tilt or overlap panels, or add any motion to lists, rows, cards, the bar or the footer; don't hide content in CSS before an animation starts.
- **Don't** uppercase labels, letter-space them open, or set headings, buttons or labels in mono.
- **Don't** add a second accent, status colours, or tinted fills other than Tint.
- **Don't** replace ledger rows with card grids or tiles of big numbers.
- **Don't** use emoji or Unicode glyphs as icons, or load a second typeface.
