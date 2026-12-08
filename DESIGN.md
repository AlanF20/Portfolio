---
name: "Alan I. Flores — Portfolio"
description: "An engineer's record sheet: flat matte graphite or paper, one steel-blue accent, hairline-ruled ledgers, IBM Plex, one animated case study in the hero."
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
  interface-body:
    fontFamily: "IBM Plex Sans Variable, IBM Plex Sans, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "10px"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "0em"
  interface-title:
    fontFamily: "IBM Plex Sans Variable, IBM Plex Sans, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "11px"
    fontWeight: 500
    lineHeight: 1.45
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

This is an engineer's record sheet, not a developer portfolio. The page reads like a precise technical record: flat matte graphite (dark, the default) or matte paper (light), hairline-ruled ledgers, tabular figures, IBM Plex, and one animated case study in the first viewport — a network automation story that carries a captured device reading into a dashboard. The owner asked for a design that is formal, easily legible, elegant and clean, with flat matte colours, and he rejected the earlier neon look because glow "caricatures" the work. Density is even and unhurried: generous section padding, prose capped by character measure, and rows that read down one ruled column. Nothing on the page is ornamental — every element is text, a hairline, or geometry drawn in code. No raster image ships.

The site is bilingual (Spanish and English) and themed, and neither switch may change hierarchy, layout or motion. Dark is the default; light is the same system with its values swapped under the same names. Depth is tonal, never cast: the one raised panel is a single step lighter than the page behind it and fenced by a 1 px hairline. Motion belongs to one place, the hero demo; everything else moves at most once (a heading rising 10 px into place) or not at all.

**Key Characteristics:**
- Flat and matte: solid surfaces, 1 px hairlines, no shadows, gradients, glow or blur.
- One steel-blue accent, reserved for actions, the achievement figures and the data moving through the hero demo.
- Hairline-ruled ledgers instead of card grids or tiles of big numbers.
- IBM Plex Sans throughout; IBM Plex Mono only for readings and device identifiers.
- A registered 12-column grid from 1024 px up; a single stacked column below.
- One moving element: the hero demo, a 13.5-second story that plays once and rests, labelled as sample data.
- Bilingual and dual-theme by construction: the same names, two value sets.

## Colors

One chromatic colour in a world of true neutrals — every grey has zero chroma, so the steel blue carries all the colour on the page. The frontmatter holds the default dark values; the table at the end holds the light and print sets for the same names.

### Primary

- **Steel Blue** (the owner's "Azul acero"; #3568d4 dark / #2557c5 light): the one accent. It fills the primary button ("Escribir un correo"), the 6 px availability dot and the active navigation underline. Inside the hero demo it is the colour of the data on the move: the status dot, the typing caret, the sign-in button, the intercepted badge, the loading hairline, the bridge and its packets, the 2 px cap over the dashboard window and the 2 px bars that mark the captured request, the source customer row and the result. Nowhere else.
- **Steel Blue, Hover** (#3f70d6 / #1e4fba): one step lighter in dark, one step darker in light; the hover and pressed fill of the primary button.
- **Steel Blue, Text Grade** (#9dbcf5 / #1c4db5): the accent whenever it has to be read as text. In dark it is a pale tint of the hue so it holds 9.5:1 on graphite; in light it is a deeper grade of the same hue. It sets the achievement figures, the "Ver detalle" disclosure, the "Visitar" project link, the hover underline of the contact email and the keyboard focus ring, and inside the hero demo every state that confirms the data has landed: the authenticated note, the link status, the antenna arcs, the string values of the payload, the parsed badge, the dashboard's synced note, the source customer row and the "after" side of the comparison.
- **On Accent** (#ffffff in both themes): text and icons on the primary button (5.1:1 in dark, 6.5:1 in light).
- **Tint** (an 8 % wash of the accent into the page colour): the only filled state in the system, and it lives only inside the hero demo — it marks each place where the captured data has landed: the intercepted request, its parsed badge, the captured pill, the dashboard's synced note, the customer row that mirrors the source and, on narrow screens, the strip that replaces Browser 1.

### Neutral

- **Graphite / Paper** (#151515 / #fafafa): the page, the fixed bar and the mobile menu. A true neutral, near-black in dark (OKLCH lightness 0.20).
- **Panel** (#1d1d1d / #ffffff): one step lighter than the page (lightness 0.20 → 0.23 in dark; off-white → pure white in light). Fills the hero demo's frame, the mock windows inside it and the hover fill of secondary and quiet buttons.
- **Ink** (#ededed / #1a1a1a): headings and primary text; also the inverted fill of the selected language segment and the hover border of secondary buttons.
- **Second Ink** (#a3a3a3 / #5c5c5c): secondary text — descriptions, periods, tags, meta rows, resting navigation links, quiet-button icons and, inside the hero demo, labels, addresses and anything still waiting for data.
- **Hairline** (#2e2e2e / #e2e2e2): 1 px rules between sections, rows and columns, and the resting underline of the contact email. Faint by design (1.2–1.3:1 against the page).
- **Hairline, Strong** (#404040 / #cfcfcf): 1 px edges that define an object — secondary buttons, the language switch, the hero demo's frame, the dashboard window, the sign-in fields — plus the 4 px list bullets, the three window dots and the scrollbar thumb.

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

**The One Accent Rule.** Steel blue appears only as an action, an achievement figure, or the data moving through the hero demo. Text, headings, rules and icons stay in ink, second ink and hairline; a second accent, a status colour or a decorative tint is off-system.

**The Two Papers Rule.** Every colour is one custom property with two values: light on the root, dark under the `.dark` class on `<html>`. A colour that is not defined for both themes does not exist, and a component never carries a theme variant of its own.

## Typography

**Display Font:** IBM Plex Sans (variable, self-hosted; falls back to IBM Plex Sans, then the system UI sans)
**Body Font:** IBM Plex Sans (same stack)
**Label/Mono Font:** IBM Plex Mono (400 and 500, self-hosted; falls back to ui-monospace, SF Mono, Menlo, Consolas) — inside the hero demo only: values, addresses, JSON and status captions

**Character:** One family does all the speaking — semibold for anything that leads, regular for everything that follows — and the mono is a second voice used only where a machine reports something: a value, an address, a payload, a status line. Headings are large, tight and unornamented. Nothing is uppercased by style and nothing is letter-spaced open.

### Hierarchy

- **Display** (600, clamp(3.5rem, 9.5vw, 6rem) = 56–96 px, line-height 0.92, tracking −0.035em): the hero name, set on two clipped lines. The contact heading uses a second display step (3rem → 3.75rem = 48–60 px from 640 px, same tracking).
- **Headline** (600, 1.875rem → 2.25rem = 30–36 px from 640 px, line-height 1.2 → 1.11, tracking −0.02em): section titles, always in the left rail of the section frame.
- **Figure** (600, 2.25rem → 2.5rem = 36–40 px from 640 px, line-height 1.1, tracking −0.025em, tabular figures, Steel Blue Text Grade): the achievement figures, the only coloured type on the page.
- **Title** (600, 1.125rem = 18 px, line-height 1.56): row titles — achievement, project, education. The experience role title steps to 1.25rem (20 px) with −0.01em tracking; the hero positioning line is 1.125rem → 1.25rem (18–20 px).
- **Body** (400, 1.0625rem = 17 px, line-height 1.65; descriptions at 1.625): every paragraph, summary and list item. Prose is capped by character measure, not fixed width: 46ch for section intros, 54ch for the hero statement, 62ch for achievement descriptions, 70ch for role summaries, 40ch as the floor for any column.
- **Label** (500, 0.875rem = 14 px, line-height 1.43, no tracking, sentence case): navigation links, button text, the "Ver detalle" disclosure, meta lines. The same size at weight 400 carries periods, context lines, tag lines (including the experience stack, each tag closed by a middle dot that stays with it when the line wraps) and footer text.
- **Small label** (500 or 400, 0.75rem = 12 px, line-height 1.33): the sample-data note beside the hero demo, language segments.
- **Mono value** (400, 500 when a value is confirmed; 0.75rem → 0.8125rem = 12–13 px; tabular figures): inside the hero demo, the metric values (12 px) and the two times of the comparison (13 px).
- **Interface type** (10 and 11 px, two notches below the small label; nothing inside the mock interfaces is set smaller): the type of the hero demo's mock interfaces, small because two browser windows share a 560 px column (464 px at 1024 px). **Interface body** (400–500, 10 px): labels, request lines, JSON, the address bar, table headers and the second line of a stacked table cell, second-ink metadata such as the IP, the model and the metric labels, the packet chips. **Interface title** (500–600, 11 px): window titles, the sign-in values and title, the antenna id, the link readings, the status caption, the customer name, POP and status of the table, the comparison details.

The dark theme adds 0.01em of tracking to the whole body, because light text on graphite reads tighter. Headings wrap balanced; paragraphs, list items and definitions wrap pretty. Periods, clock time and achievement figures use tabular figures in the sans.

### Named Rules

**The One Family Rule.** IBM Plex Sans sets every heading, paragraph, label and button. IBM Plex Mono speaks only inside the hero demo — for values, addresses, JSON and status captions — never as a label, a heading or a button style.

**The Tighten as it Grows Rule.** Tracking is only ever negative and only on names and headings: −0.01em (the role title and the name in the bar), −0.02em (section titles), −0.025em (figures), −0.035em (display). Labels and body are untracked, and nothing is uppercased by style.

**The Open Measure Rule.** No text column narrower than about 40ch; long prose is capped with character-based max widths between 46ch and 70ch so line length survives every breakpoint.

## Layout

One page, one container, one grid. The container is centered, at most 76rem (1216 px) wide, with 20 px side padding below 640 px and 32 px from 640 px. A fixed bar (64 px) sits on top; the main content is padded 64 px to clear it and anchors carry a 64 px scroll margin (80 px scroll padding) so they land under the bar. Scrolling is smooth, and instant under reduced motion.

- **Grid:** From 1024 px up, every section is a 12-column grid with a 32 px column gap and 32 px row gap. Shared spans: section title 4 columns in the left rail; section intro starts at column 5 and spans 8 (46ch at most); content spans all 12 below; achievement figure 3 / description 6 / context 3; experience rail 2 / body 10; project title 5 / description 7 / tag line 7 starting at column 6; thirds (skills, case-study detail) 4; halves (hero text and panel, education, case-study detail) 6. Below 1024 px everything is a single column in reading order; skills go two-up from 640 px; the hero meta row goes from 2 to 3 cells at 768 px.
- **Breakpoints:** 640 px, 768 px, 1024 px, 1280 px (Tailwind's defaults; the grid switches at 1024 px).
- **Vertical rhythm:** sections carry 80 px → 112 px of vertical padding (below 640 px → from 640 px); the contact section 96 px → 128 px; the hero fills the viewport minus the bar, its content vertically centered and the meta row pinned to the bottom; every section closes with a 1 px hairline.
- **Ledger rows:** 24 px (projects, skills, education) or 32 px (experience; achievements from 1024 px, 28 px below) of vertical padding, 32 px column gap, 12 px (achievements, projects) or 20 px (experience) row gap. A list opens with a top hairline and every row closes with one.
- **Spacing unit:** 4 px. Within a block the steps are 6 px (title → description), 8 px (label → list, icon → label), 10–12 px (category → items), 16 px (heading → text), 24 px (block → block), 32 px (summary → highlight columns), 48 px (hero top padding: 64 px from 640 px, and 32 px from 1024 px, where the demo stands beside the text).
- **Hero meta row:** three equal cells (4 columns each) separated by 1 px vertical hairlines with 24 px of left padding after each rule, 16 px vertical padding, 14 px second ink.

### Named Rules

**The Registered Columns Rule.** From 1024 px up every section sits on the same 12-column grid with the shared spans above. A column split is never built from percentages or left padding; a new row type takes its spans from 2, 3, 4, 5, 6, 7, 8, 10, 12.

**The Ruled Row Rule.** Collections are ledgers — full-width rows divided by 1 px hairlines — not cards in a grid and not tiles of big numbers. The only boxed object on the page is the hero demo; the metric cards and the table inside its mock dashboard are content of that illustration, not a layout of the page.

## Elevation & Depth

Flat. There is no box shadow, drop shadow, gradient, glow, blur or backdrop filter anywhere in the build. Depth is tonal: the page is graphite or paper, the one raised surface (the hero demo) is a single lightness step lighter and fenced by a 1 px strong hairline, and the mock windows inside it sit on the page colour again. Bordered controls (the secondary button, the language switch) borrow the same hairline without a fill. The fixed bar is the page colour with a hairline, not a lifted sheet. Hover changes colour only — a border going to ink, a fill going to the panel colour — never position, scale or elevation. Accent elements are flat too: the packets, the availability dot and the accent bars are solid fills.

### Named Rules

**The Flat Rule.** Nothing casts a shadow, a gradient or a glow; depth is one tonal step behind a 1 px hairline, and hover never lifts.

**The Hairline Edge Rule.** Structure between things is drawn with Hairline (1 px); an object's own edge is Hairline, Strong (1 px). No line is thicker than 1 px except the 2 px accent marks inside the hero demo and the 2 px focus ring.

## Shapes

Rectilinear, with one soft corner. Every control and the panel use a single radius of 4 px. The only other curved forms are perfect circles — the 6 px availability dot, the 6 px status dot in the hero demo's strip, the three 4 px window dots, the 4 px list bullets — and the 3 px inner radius of the language switch's segments, nested inside its 4 px shell with 2 px of padding. Everything else is square: section rules, row rules and column rules run edge to edge at right angles. Borders are 1 px solid; nothing is clipped except the hero name's two line boxes (overflow hidden, so each line can rise out of its rule), the two sign-in fields the automation types into, and the dashboard window wiping up opaque over Browser 1 on narrow screens. No pill exists: tags are plain text, and the small chips inside the hero demo's mock interfaces (tab, address bar, badges, packets) take the 3 px inner radius, never a round end. Icons are Tabler outlines at stroke 1.75, 16–20 px, always in the current text colour; inside the mock interfaces they shrink to 10–14 px at a heavier stroke so they stay visible. The one drawn form is the antenna: a 36 px line drawing of dish, mast and three emission arcs.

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

One raised container exists: the hero demo.

- **Corner Style:** 4 px.
- **Background:** Panel on graphite or paper.
- **Shadow Strategy:** none (see Elevation & Depth).
- **Border:** 1 px strong hairline.
- **Internal Padding:** status strip 6 px 12 px (8 px 14 px from 640 px); stage 8 px all round (10 px from 768 px), 488 px tall (422 px from 768 px); comparison bar 8 px 12 px (10 px 14 px from 640 px). The mock windows inside the stage sit on the page colour with a 4 px radius.

Everything else — ledgers, skills, education — is unboxed rows on the page colour.

### Inputs / Fields

No real text field, select or checkbox exists; the two sign-in fields in the hero demo are drawings (10 px label, 28 px field on the page colour with a strong hairline and a 1.5 px accent caret). The page's controls are links, buttons, the hero demo's replay button and the disclosure below.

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

A 6 px round accent dot before the availability sentence, in the hero meta row and in the contact address. Outside the hero demo it is the only status symbol in the system; the mock interfaces inside it carry their own, as Tabler outlines: a circle check in Steel Blue Text Grade and a warning triangle in second ink.

### Hero demo (network automation)

The one moving piece on the page and the only boxed object: a 4 px panel in the panel colour with a 1 px strong-hairline border, in three bands — a status strip, the stage and a comparison bar. In about 13.5 seconds it tells one story: Playwright signs in to a Ubiquiti antenna interface, intercepts `GET /config`, parses the response and feeds a custom dashboard. Everything in it is sample data.

- **Status strip:** a 6 px accent status dot, the current step in mono 11 px (who acts · what happens, "Playwright · Iniciando navegador"), and on the right "Datos de ejemplo / Sample data" at 12 px medium second ink beside the replay button (40 × 40 with its icon only below 640 px, 32 px with its label from 640 px). On a phone the caption has two lines of room, so it keeps the name of who is acting. The label is mandatory in both languages. The whole panel is one group to assistive technology, named by the demo note; the stage is `aria-hidden`, and the comparison bar stays readable.
- **Stage:** 488 px tall (422 px from 768 px), page colour, 8 px inset (10 px from 768 px), so the mock windows read as sheets laid on the record. Everything inside is placed in percentages of the stage, so the story holds at any width.
- **Browser windows:** panel colour, 4 px radius, a 1 px hairline edge (strong for the dashboard, the outcome), a 26 px title row (three 4 px dots in Hairline, Strong, and a tab chip) and a 26 px address row (10 px lock, the address in mono 10 px on the page colour). A 1 px accent hairline under the address row is the loading progress. The dashboard window carries a 2 px accent cap along its top edge.
- **Browser 1, the Ubiquiti interface:** opens at 46 % of the stage, centred, and docks left at 36 % when the inspector arrives. Its sign-in page shows "airOS", the IP, two fields, a 28 px accent sign-in button and "Sesión autenticada". Its monitoring panel shows a 36 px antenna — Lucide's `satellite-dish`, the one icon from outside Tabler, its dish in second ink and its two arcs in Steel Blue Text Grade at stroke 1 — the antenna id and IP in mono, six link readings (label 10 px second ink, value mono 11 px medium ink, 6 px vertical padding), the link status with a check in Steel Blue Text Grade and a tinted "✓ GET /config" pill.
- **Network inspector:** takes the right 60.5 % of the stage. Request lines in mono 10 px (method, path, status, time); the intercepted `GET /config` in Tint with a 2 px accent bar on its left and a 10 px accent badge reading "Interceptado"; the payload as four lines of JSON in mono 10 px on the page colour (strings in Steel Blue Text Grade, numbers in ink); five parse steps with checks in two columns; a tinted footer reading "CONFIG RESPONSE PARSED" beside "200 OK".
- **Data transfer:** a 1 px accent bridge (58 % of the stage) is drawn across the gap and three labelled packets (18 px chips in mono 10 px — `signal -68`, `rx 142`, `tx 39`) travel along it, each fading out as it lands. A 12 px accent arrow then stays between the two windows.
- **Browser 2, the custom dashboard:** appears only once the response is parsed. A title, a tinted "Sincronizado" note with a check, four metric cards in a 2 × 2 grid on the page colour with a hairline, and a customer table of five fictional rows. Its eight fields (POP, RX, TX, MHz, model, customer, address, status) sit in five stacked cells — the address under the customer, the model under the POP, TX under RX — relaxing into wider padding and column gaps from 290 px wide, and each takes its own column once the table is 420 px wide. The tracks are budgeted from the widest sample value of each cell; the frequency is set against the right edge of its track so it never reads as part of the throughput beside it. Name, POP, RX and status are 11 px, address, model, TX and frequency 10 px, the header 10 px medium second ink. Status is never colour alone: a check or a warning icon precedes the word. The row that mirrors the intercepted payload takes the Tint fill, a 2 px accent bar and its POP in Steel Blue Text Grade.
- **Comparison bar:** closes the panel — "Antes · 10–15 min · Búsqueda manual" in second ink, a 14 px arrow, then "Después · Segundos · En el dashboard" in ink behind a 2 px accent bar. It states the two times and no multiplier.
- **Timeline:** one GSAP master timeline with six labels; it starts at 0.9 s, once the hero's entrance has landed the panel, and wherever one view replaces another the old one is gone before the new one arrives. `browser-init` at 0.9 s (the window rises 12 px, a loading hairline runs under the address, both fields type in at about 26 steps a second, the button presses, the session is authenticated), `monitoring` at 3.15 s (the address changes, the sign-in page leaves, then the panel arrives, its rows with an 80 ms stagger and the arcs with 90 ms), `interception` at 5.7 s (Browser 1 narrows from 46 % to 36 % over 0.6 s — the one animated width, because a scale would shrink its text — the request lines arrive, the payload fills field by field at 90 ms, the parse steps at 150 ms, the parsed badge 2.65 s in), `data-transfer` at 9.1 s (the inspector leaves, the bridge draws, the packets leave 260 ms apart and travel 0.75 s), `dashboard` at 10.75 s, as the last packet lands (Browser 2 rises 10 px, the metrics at 90 ms, the rows at 110 ms) and `comparison` at 12.8 s (before, arrow, after). The story rests at 13.45 s.
- **Narrow screens (below 768 px):** one view at a time. Browser 1 fills the stage and lifts away when the inspector arrives. For the transfer it comes back under a 52 px tinted strip that names the captured resource, and the same three labelled packets cross a lane in that strip; from 10.4 s the dashboard wipes up opaque over Browser 1 (`clip-path`) and stays, so the two views never dissolve through each other.
- **Start, rest, replay and reduced motion:** the story begins once 60 % of the stage is in view, so it never runs below a phone's fold, and pauses when the panel leaves the viewport or the tab is hidden, resuming where it stopped. Replay restarts it from the same first frame. A story that has run to its end is never started again: not by scrolling away and back, and not by a change of layout, which only shows the end in the new composition. Under `prefers-reduced-motion` nothing animates and there is no replay control: the panel renders its closing composition as plain markup.

### Section frame

Every section below the hero shares one frame: the title in the left 4-column rail, an optional intro from column 5 (46ch), content across all 12 columns, 80 → 112 px vertical padding and a hairline closing the section. The title and intro rise 10 px into place once, over 0.6 s, when they enter the viewport (staggered 80 ms); the content below never animates and is visible before any script runs.

### Hero (first viewport)

The name at display scale on two lines, a positioning line, a 54ch statement, then two actions 12 px apart — the primary "Escribir un correo" (18 px mail icon) and the secondary "Ver proyectos". The hero demo sits on the right in an equal 6-column half (560 px wide from 1280 px), vertically centered against the text; from 1024 px the section keeps 32 px above the content and below it (48 px / 64 px above and 48 px / 56 px below when the two stack), so the panel and the meta row still close inside a 1280 × 720 viewport. Its own story starts at 0.9 s so the entrance finishes first. A hairline-topped meta row closes the viewport: location, local time (14 px tabular, refreshed twice a minute) and the availability marker with its sentence. The intro plays once on load: each name line rises out of its clipped box (70 % of its height, 0.7 s, 80 ms stagger) and the positioning line, statement, actions, demo and meta row follow 10 px up (0.4 s, 60 ms stagger) from 0.25 s.

### Footer

32 px vertical padding, 14 px second ink: the copyright on the left; "Volver arriba" (16 px up arrow), LinkedIn and the email on the right, 24 px apart. Hidden in print.

### Print ("Download CV")

Printing is the CV — the browser's dialog serves as the download. Both themes collapse to the light print set (white paper, black ink, the accent at #1c4db5), the root font size drops to 11 px, body text to 10.5 pt at 1.45, sections pad 16 pt, headings avoid breaking after them, articles, list items and disclosures avoid breaking inside, URLs are printed after their link text, every case study is opened, and the bar, hero actions, hero demo and footer are removed.

## Do's and Don'ts

### Do:

- **Do** build with the semantic tokens only — paper, surface, line, line-strong, ink, ink-2, accent, accent-hover, accent-ink, on-accent, tint — and define any new colour on both the root and `.dark` before using it. No hex in a component, no theme variant on an element.
- **Do** keep steel blue for actions, the achievement figures and the data moving through the hero demo; let ink, second ink and hairlines carry everything else.
- **Do** lay collections out as hairline-ruled ledger rows on the registered 12-column grid, using the shared spans.
- **Do** set headings in IBM Plex Sans semibold with the negative tracking steps (−0.01em to −0.035em as size grows), body at 17 px / 1.65, labels at 14 px medium in sentence case, and cap prose between 46ch and 70ch (never under 40ch).
- **Do** use IBM Plex Mono with tabular figures for values, addresses, JSON and status captions inside the hero demo, and tabular sans figures for periods, clock time and achievement figures.
- **Do** use the 4 px radius, 1 px hairlines, 44 px / 40 px controls, and Tabler icons at stroke 1.75 between 16 px and 20 px (the hero demo's antenna, Lucide's `satellite-dish` at 36 px and stroke 1, is the one exception).
- **Do** keep motion to the hero demo and a single heading rise: GSAP timelines created in an effect and killed on cleanup, colour transitions of 200 ms (controls) or 300 ms (the disclosure chevron), resting off screen and in hidden tabs, played once with an explicit replay, with a still alternative under `prefers-reduced-motion`.
- **Do** keep the hero demo labelled as sample data in both languages and described as one group to assistive technology; its figures are illustration, never a claim.
- **Do** keep both languages identical in hierarchy and layout; switching changes words only.

### Don't:

- **Don't** use glow, neon, gradients, coloured shadows, box shadows or blur. The owner rejected the earlier cyan glow because it "caricatures" the work.
- **Don't** tilt or overlap panels, or add any motion to lists, rows, cards, the bar or the footer; the only things that cross are the hero demo's own views as one replaces the next; don't hide content in CSS before an animation starts.
- **Don't** uppercase labels, letter-space them open, or set headings, buttons or labels in mono.
- **Don't** add a second accent, status colours, or tinted fills other than Tint.
- **Don't** replace ledger rows with card grids or tiles of big numbers (the mock dashboard inside the hero demo is an illustration, not a layout).
- **Don't** use emoji or Unicode glyphs as icons, or load a second typeface.
