---
name: José Zapata, Portfolio
description: A junior full stack developer documented as a component datasheet; paper, ink and ruled tables, with one signal orange for the CV and contact.
colors:
  paper: "#f6f6f2"
  paper-fill: "#e8e8e2"
  ink: "#111111"
  ink-2: "#3b3b38"
  ink-3: "#5a5a55"
  rule: "#111111"
  hair: "#b9b9b1"
  ink-reverse-note: "#c9c9c1"
  bar: "#111111"
  bar-text: "#f6f6f2"
  bar-rule: "#4a4a46"
  bar-muted: "#8f8f88"
  signal: "#ff5a1f"
  signal-press: "#e64a12"
  on-signal: "#111111"
colors-dark:
  paper: "#1a1a18"
  paper-fill: "#242421"
  ink: "#ecebe4"
  ink-2: "#c4c3bb"
  ink-3: "#a3a29a"
  rule: "#ecebe4"
  hair: "#45453f"
  ink-reverse-note: "#3b3b38"
  bar: "#000000"
  bar-text: "#ecebe4"
  bar-rule: "#3a3a36"
  bar-muted: "#8f8f88"
  signal: "#ff5a1f"
  signal-press: "#ff7a45"
  on-signal: "#111111"
typography:
  display:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(2.75rem, 7.5vw, 5.75rem)"
    fontWeight: 800
    lineHeight: 0.92
    letterSpacing: "-0.035em"
    fontVariation: "'wdth' 125"
  display-case:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(2.5rem, 6.5vw, 5rem)"
    fontWeight: 800
    lineHeight: 0.92
    letterSpacing: "-0.035em"
    fontVariation: "'wdth' 125"
  headline:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.5rem, 3vw, 2rem)"
    fontWeight: 800
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 118"
  subtitle:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.25rem, 2.4vw, 1.75rem)"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "-0.01em"
    fontVariation: "'wdth' 100"
  title:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 700
    fontVariation: "'wdth' 112"
  body-lead:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
    fontFeature: "tnum"
  table:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.55
    fontFeature: "tnum"
  table-lead:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
    fontFeature: "tnum"
  table-small:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.55
  chip:
    fontFamily: "Martian Mono, ui-monospace, monospace"
    fontSize: "0.6875rem"
    fontWeight: 400
    fontVariation: "'wdth' 87.5"
  label:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 600
    fontVariation: "'wdth' 87.5"
  mono:
    fontFamily: "Martian Mono, ui-monospace, monospace"
    fontSize: "0.82em"
    fontWeight: 400
    letterSpacing: "0"
    fontVariation: "'wdth' 87.5"
  mono-ref:
    fontFamily: "Martian Mono, ui-monospace, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    fontVariation: "'wdth' 87.5"
rounded:
  none: "0px"
spacing:
  gutter: "clamp(1rem, 4vw, 3rem)"
  sheet-max: "80rem"
  measure: "34rem"
  header-h: "7.25rem"
  header-h-narrow: "8.75rem"
  block-top: "clamp(2.5rem, 6vw, 4.5rem)"
  cell-y: "0.8rem"
  cell-x: "0.75rem"
  row-inset: "0.6rem"
  column-gap: "2.5rem"
components:
  button-primary:
    backgroundColor: "{colors.signal}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: "0.55rem 1.1rem"
    height: "2.75rem"
  button-primary-hover:
    backgroundColor: "{colors.signal-press}"
    textColor: "{colors.ink}"
  button-primary-small:
    backgroundColor: "{colors.signal}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0.35rem 0.85rem"
    height: "2.25rem"
  button-ink:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: "0.55rem 1.1rem"
    height: "2.75rem"
  button-ink-hover:
    backgroundColor: "{colors.ink-2}"
    textColor: "{colors.paper}"
  contents-title:
    textColor: "{colors.ink-2}"
    typography: "{typography.label}"
  header-bar:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    height: "3.5rem"
  reference-strip:
    backgroundColor: "{colors.paper-fill}"
    textColor: "{colors.ink}"
    typography: "{typography.mono-ref}"
    height: "2.25rem"
  table-head:
    backgroundColor: "{colors.paper-fill}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    padding: "0.55rem 0.75rem 0.55rem 0"
  table-cell:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.table}"
    padding: "0.8rem 0.75rem 0.8rem 0"
  row-link-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  row-current:
    backgroundColor: "{colors.paper-fill}"
  part-ref-chip:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.mono}"
    rounded: "{rounded.none}"
    padding: "0.05rem 0.3rem"
  part-ref-chip-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  spec-table-label:
    textColor: "{colors.ink-2}"
    typography: "{typography.table}"
    width: "9.5rem"
---

# Design System: José Zapata, Portfolio

## Overview

**Creative North Star: "The Component Datasheet"**

The site presents José as a documented part: a manufacturer's datasheet printed on technical paper. Everything a recruiter or engineer needs is laid out as ruled tables, numbered sections and part numbers (JZ-01 to JZ-04), read the way an engineer reads a spec sheet: a title block with the key ratings, a parts table, then one sheet per part with role, endpoints, data model and decisions. The world refuses both the dark editorial dev portfolio (near-black, neon accent, mono eyebrows, aphorism hero) and the light card grid.

Density is high and calm. Hierarchy comes from rule weight, type width and numbering, not from color, shadow or containers. The palette is paper, ink and a warm grey hairline; one signal orange exists, and it means "take the action": download the CV or reach José. Motion is minimal and functional: rows invert to ink as a printed sheet highlights a row, and the running reference strip wipes in its current section.

**Key Characteristics:**
- Warm technical paper with pure ink type and ink rules; no surfaces stacked on surfaces.
- Three rule weights carry all structure: 1px hairline, 2px ink rule, 6px heavy ink rule.
- Archivo on its width axis: expanded for titles, normal for prose, condensed for table headers.
- Martian Mono, condensed, only for part numbers, section numbers, the sheet reference, code and data.
- A sticky ink header with a running reference strip that names the current section.
- Tables are the primary layout device; on narrow screens they become stacked records.
- Square corners everywhere; no shadows anywhere.
- One authored line arrow (1.5 stroke, square caps) for direction; no unicode arrows, no icon set.

## Colors

A paper-and-ink palette with warm grey neutrals and a single signal orange reserved for action.

### Primary
- **Signal Orange** (`signal`): the fill of the CV download (header and contact table), with ink text on it (the `on-signal` token, fixed in both themes). The copy-email button is an ink slab. Also the 2px focus outline on an ink-inverted row, where an ink ring would disappear. Nothing else.
- **Signal Press** (`signal-press`): the hover state of signal actions (#e64a12 light, #ff7a45 dark).

### Neutral
- **Technical Paper** (`paper`): page background, `theme-color`, and the text color on ink surfaces.
- **Header Fill Grey** (`paper-fill`): table header rows, the reference strip, the current-part row, image frames while loading, and the scrollbar track.
- **Ink** (`ink`): body text, the header bar, inverted rows, selection, focus outlines, image frame borders, and the fill of the ink action (the 404's way home).
- **Rule Ink** (`rule`): the same ink, named for its structural job; every 2px and 6px rule and the table header underline uses it.
- **Graphite** (`ink-2`): secondary text: spec labels, captions, figure captions, the role line under the name, the Contents label, footer text. Also the hover fill of the ink action.
- **Pencil Grey** (`ink-3`): tertiary notes, tags, stacked-record labels, entity keys.
- **Hairline Grey** (`hair`): 1px row dividers and cell separators. A divider, never text.
- **Reverse Note Grey** (`ink-reverse-note`): `.note` text and stacked-record labels while a row is inverted to ink.
- **Header Bar** (`bar`, `bar-text`, `bar-rule`, `bar-muted`): the header bar fill, its text and focus ring, the divider before the language switch, and the `/` separator. Separate from `ink`/`paper` because the bar stays the darkest element on the sheet in both themes instead of flipping with the page.

### Dark theme
The sheet has a dark printing: same structure, same single orange, paper and ink swapped for a warm charcoal page and a warm off-white ink (no pure black text, no pure white). Dark mode follows the OS (`prefers-color-scheme`) by default; the header theme toggle sets an explicit choice that is persisted in `localStorage` and applied by an inline script before first paint, so there is no flash. The tokens are redefined once under `:root[data-theme="dark"]` and mirrored in `@media (prefers-color-scheme: dark)` for `:root:not([data-theme="light"])`.

| Token | Light | Dark |
|---|---|---|
| `paper` | #f6f6f2 | #1a1a18 |
| `paper-fill` | #e8e8e2 | #242421 |
| `ink` | #111111 | #ecebe4 |
| `ink-2` | #3b3b38 | #c4c3bb |
| `ink-3` | #5a5a55 | #a3a29a |
| `rule` | #111111 | #ecebe4 |
| `hair` | #b9b9b1 | #45453f |
| `bar` | #111111 | #000000 |
| `bar-text` | #f6f6f2 | #ecebe4 |
| `bar-rule` | #4a4a46 | #3a3a36 |
| `bar-muted` | #8f8f88 | #8f8f88 |
| `ink-reverse-note` | #c9c9c1 | #3b3b38 |
| `signal` | #ff5a1f | #ff5a1f |
| `signal-press` | #e64a12 | #ff7a45 |
| `on-signal` | #111111 | #111111 |

Ink inversion still means "swap against the page": in dark, an inverted row, the ink action, a chip on hover and the text selection become a light fill with dark text. Open Graph images, the favicon, the apple icon and the web manifest stay light.

### Named Rules
**The Signal Is An Action Rule.** Signal orange marks only the CV and contact actions (plus the focus ring of an inverted row). It never decorates a heading, a number, a link, a border or an illustration. If more than two orange fills are visible in one viewport, one of them is wrong.

**The Ink Inversion Rule.** Emphasis by state is shown by swapping paper and ink (rows, part-reference chips, selection), not by introducing a new color. A primary action that is not the CV or contact is an ink slab, not orange.

## Typography

**Display Font:** Archivo, variable width axis (with Helvetica Neue, Arial)
**Body Font:** Archivo (same family, normal width)
**Label/Mono Font:** Martian Mono, variable width axis, used at 87.5% width (with ui-monospace)

**Character:** One grotesque stretched and compressed like the lettering on a printed spec sheet: wide and heavy for names and section titles, narrow and small for column headers. The mono is a data face, not a voice; it appears only where a value is a code. Numerals are tabular throughout (`font-variant-numeric: tabular-nums` on body).

### Hierarchy
- **Display** (800, 125% width, `clamp(2.75rem, 7.5vw, 5.75rem)`, line-height 0.92, -0.035em): the name in the home title block. Case pages and 404 use **Display Case** (`clamp(2.5rem, 6.5vw, 5rem)`).
- **Subtitle** (500, 100% width, `clamp(1.25rem, 2.4vw, 1.75rem)`, 1.2): the role line set inside the h1, in Graphite.
- **Headline** (800, 118% width, `clamp(1.5rem, 3vw, 2rem)`, -0.02em): numbered block titles, always sitting on a 2px ink rule with the section number in mono before it.
- **Title** (700, 112% width, 1.125rem): feature cell titles, entry titles, the project name link in a parts row, the header name.
- **Body Lead** (400, 1.125rem, 1.55): title-block summary.
- **Body** (400, 1rem, 1.55): prose and captions, held to a 34rem measure.
- **Table** (400, 0.9375rem): ruled and spec table cells; row headers at 600.
- **Table Lead** (400, 1.0625rem): the summary table on a case page (`.trio`: problem, decision, result), one step above Table.
- **Table Small** (400, 0.875rem): secondary text that sits beside a table: the Stack cell in the parts table, figure captions, entity descriptions, the footer, the stack note.
- **Chip** (Martian Mono, 0.6875rem, 87.5% width): the part-reference and "Mío"/"Mine" chips (see Chips).
- **Label** (600, 87.5% width, 0.8125rem): column headers on the grey header fill and the Contents label on case pages (in Graphite); stacked-record labels drop to 0.75rem in Pencil Grey.
- **Mono** (400, 87.5% width, 0.82em of context): part numbers, section numbers (at 0.6em, weight 500, inside headlines), email and profile links, API paths, entity names. **Mono Ref** (0.75rem) for the reference strip.

### Named Rules
**The Width Carries Rank Rule.** Rank is expressed by the width axis as much as by size: 125% for the name, 118% for section titles, 112% for item titles, 100% for prose, 87.5% for column headers and mono. Don't fake wide or condensed with letter-spacing.

**The Mono Is Data Rule.** Martian Mono sets values (part numbers, section numbers, codes, addresses, paths), never prose, never a label above a heading.

## Layout

A single centered sheet, `min(100% - 2 × gutter, 80rem)`, with a fluid gutter (`clamp(1rem, 4vw, 3rem)`). The page reads top to bottom as a datasheet: sticky header (ink bar plus reference strip, 7.25rem tall, 8.75rem, about 139px measured, when the nav wraps below 720px; anchors scroll with that offset plus 1rem), title block, feature cells, then numbered blocks (1 Parts, 2 Stack, 3 Contact on the home), footer. A case page runs: back link, title block, a Contents list of its own sections, the lead figure (capped at 28rem tall, contained in its frame), its numbered sections (the first, Resumen, opens with the "Mi parte" row stating what José built), then two closing numbered blocks that continue the count, All parts (n + 1) and Contact (n + 2). The 404 sits inside the same header bar and reference strip (reference "sheet · Error 404"), so no page leaves the sheet.

- **Title block:** two columns at `1.35fr / 1fr`, 2.5rem gap, bottom-aligned, closed by a 6px ink rule. Name, role and summary left; spec table right.
- **Feature cells:** three equal columns separated by 1px hairline verticals, closed by a 2px ink rule.
- **Blocks:** top padding `clamp(2.5rem, 6vw, 4.5rem)`; a headline on a 2px rule, a 34rem caption, then a table, entries or figures.
- **Entries:** a 4.5rem number column and a content column; inside, a 7rem term column of key/value pairs.
- **Figures:** two equal columns with a 2rem gap; entity tables auto-fill at `minmax(15rem, 1fr)`.
- **Footer:** opens with a 6px ink rule, top margin `clamp(3rem, 8vw, 6rem)`.

Responsive behavior: at 900px the title block, two-column groups, figures and feature cells collapse to one column (feature cells switch to hairline horizontals). At 720px the nav drops to its own row, and every ruled table becomes a stack of records: the header row hides, each row is a block with 0.75rem × 0.6rem padding and a hairline below, and each cell prints its column name above its value from `data-label`. Tables whose records are short keep a compact grid instead of the full stack:

- **Parts:** the part number beside the project name in a two-column grid.
- **API:** method and path on one line (`auto / 1fr`, no printed labels), the description below at 0.8125rem in Pencil Grey. Paths may wrap, but only after a "/" (a word-break opportunity follows each slash), never inside an identifier.
- **Entities:** the fields of an entity table wrap inline as a flowing list (0.3rem × 1rem gaps) under the 2px-ruled caption, not one row per field.
- **Contact:** each row is a `7.5rem / 1fr` grid carrying a single hairline on the row, not on its cells; the small action drops under the value, and an empty action cell is removed. Long addresses break anywhere.

## Elevation & Depth

The system is flat. There are no shadows at any state. Depth is printed, not lit: the sticky header separates itself with a solid ink bar and a 2px ink rule under the reference strip; table headers and the current row sit on the grey fill; images sit in 1px ink frames. State is shown by ink inversion, never by lift.

### Named Rules
**The Printed Sheet Rule.** If an element needs to stand apart, give it a rule, a grey fill or an ink inversion. Never a shadow, blur, gradient or translucent layer.

## Shapes

Every corner is square (0px): actions, chips, image frames, tables, focus outlines. Form is made of lines. Three stroke weights are the whole vocabulary: a 1px hairline (Hairline Grey) between rows and cells, a 2px ink rule that opens tables and underlines section titles and the reference strip, and a 6px ink rule that closes the title block and opens the footer. Images are cropped to 8:5 thumbnails (anchored top) or shown whole, always in a 1px ink frame.

Direction is drawn with the same line: one authored arrow (14px box, 1.5 stroke in `currentColor`, square caps), in three directions only: left for going back, right (the left arrow mirrored) for opening an internal page such as a parts row, and out (up-right) for leaving the site. It sits just under the baseline (-0.1em) and inherits the text color, so it inverts with whatever it sits in.

## Components

### Buttons
Signal actions are flat orange slabs with ink text: blunt, unmistakable, used sparingly.
- **Shape:** square corners (0px).
- **Primary:** Signal Orange fill, `on-signal` text, weight 700, 0.55rem × 1.1rem padding, minimum height 2.75rem.
- **Small:** 0.35rem × 0.85rem padding, 2.25rem minimum height, 0.9375rem text; used inside the contact table (copy email as an ink slab, download CV in orange).
- **Hover / Focus:** background shifts to Signal Press over 160ms ease-out; focus is the global 2px ink outline at 3px offset (paper-colored inside the ink header).
- **Ink:** the same slab in Ink with paper text, hovering to Graphite. It is the primary action wherever the action is not the CV or contact (the 404's "back to the sheet").
- **Secondary:** there is no secondary button. Non-signal navigation is a plain text link underlined on hover.

### Links
- **Out link:** an external link (repository, demo) is underlined text followed by the out arrow, set inline and joined to the last word by a non-breaking space, so a wrapped label never strands the arrow; the arrow keeps its fixed 14px box. The 404's link to the other language uses the same style without the arrow.
- **Back link:** at the top of a case page, 0.9375rem, the left arrow then the label, no underline until hover.

### Chips (part references)
- **Style:** a mono part number (JZ-0n) at 0.6875rem, 1px ink border, 0.05rem × 0.3rem padding, no fill; sits after each technology in the stack table as plain text, not a link, so it does not invert.
- **Authorship chip:** the same mono chip filled with ink and paper text (ink inversion), reading "Mío"/"Mine", on case-page items José implemented; distinct from the bordered part number.
- **State:** none; chips are not interactive.

### Cards / Containers
There are no cards. Content lives in table rows, feature cells divided by hairlines, and entries divided by hairlines. The only framed object is an image (1px ink border, grey fill behind).

### Navigation
- **Header bar:** `bar` background, `bar-text` text, minimum height 3.5rem. Name at 700 / 112% width left; nav links (0.9375rem) right, underlined on hover; ES/EN switch after a vertical divider, then the theme toggle; the orange CV action last.
- **Theme toggle:** a plain button (no fill, `bar-text`) right after the language switch, hovering to the `bar-rule` fill, 2.75rem minimum hit area on touch. One authored 14px icon (1.5 stroke, square caps): a moon to go dark, a sun to go light. Its accessible name states the action ("Switch to dark mode") and the icon is neutral until mounted, to avoid a hydration mismatch.
- **Mobile:** below 720px the nav wraps to a full-width second row; the CV action stays on the first row; the language switch (short codes "ES / EN" instead of language names) and theme toggle sit together at the right of the second row.

### Contents (case pages)
A table of contents printed as a ruled list, not a sidebar or a card: under the title block, a Label-type title in Graphite, then an ordered list auto-filling columns at `minmax(13rem, 1fr)` (0.15rem × 1.5rem gaps), each item the mono section number and the section title (only the case's own sections; the closing All parts and Contact blocks are not listed), a plain link underlined on hover. Each item is ruled by its own hairline.

### Reference Strip (signature)
The running header of a printed datasheet. Under the ink bar, on the grey fill with a 2px ink rule below and 2.25rem height: the sheet reference in Mono Ref on the left, the current section (mono number plus title) on the right. The section label updates on scroll from `data-section` markers and wipes in from the right with `clip-path` over 220ms `cubic-bezier(0.16, 1, 0.3, 1)`, only when motion is allowed.

### Ruled Tables (signature)
- **Structure:** full width, collapsed borders, Table type. Header row on the grey fill with Label type and a 1px ink underline; body rows divided by 1px hairlines; first column inset 0.6rem from the left.
- **Caption:** top-aligned, Graphite, with a bold ink lead word.
- **Spec variant:** label/value pairs opened by a 2px ink rule; labels 600 in Graphite at a fixed 9.5rem column (7.5rem on mobile); an optional right-aligned action column.
- **Narrow screens:** stacked records (see Layout).

### Row Links (signature)
A whole table row is the link target (the project link's `::after` covers the row). On hover or focus-within the row inverts to ink with paper text over 140ms ease-out; notes and stacked labels inside shift to Reverse Note Grey. Keyboard focus draws a 2px Signal Orange outline inset by 2px on the row instead of an outline on the link. The row for the part currently open on a case page sits on the grey fill.

### Entries
Numbered decision and challenge records: mono number column, Title, then a definition grid of term (600, Graphite) and value, each entry closed by a hairline. A compact variant tightens vertical padding to 0.9rem.

## Do's and Don'ts

### Do:
- **Do** build every new section as a numbered block: a Headline on a 2px ink rule with the mono section number, a 34rem caption, then a ruled table, entries or figures.
- **Do** put lists of comparable things (parts, endpoints, entities, contact channels, stack) in ruled tables, with `data-label` on every cell so they stack on narrow screens.
- **Do** use the three rule weights (1px hairline, 2px ink, 6px ink) as the only structural devices.
- **Do** set part numbers, section numbers, addresses, paths and identifiers in Martian Mono at 87.5% width.
- **Do** express rank with Archivo's width axis (125 / 118 / 112 / 100 / 87.5) alongside size.
- **Do** show hover and focus on rows and chips by inverting to ink.
- **Do** keep text on paper in Ink, Graphite or Pencil Grey; keep Hairline Grey for dividers only.
- **Do** continue the section count through closing blocks (All parts, Contact) so every block on a page has a number.
- **Do** draw direction with the authored line arrow (1.5 stroke, left or out) and give every page, the 404 included, the header bar and reference strip.

### Don't:
- **Don't** use Signal Orange for anything except the CV and contact actions and the focus ring of an inverted row.
- **Don't** add shadows, gradients, blur, translucency or rounded corners.
- **Don't** wrap content in cards or tiles; use rows, cells and hairlines.
- **Don't** put mono eyebrow labels above headings, or set prose in mono.
- **Don't** drift toward the dark editorial dev portfolio (near-black page, neon accent, aphorism hero) or the light card grid.
- **Don't** add a second accent color or tint the paper.
- **Don't** use unicode arrows (←, ↗, →) or an icon set; the one authored arrow is the only glyph.
