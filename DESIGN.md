---
name: José Zapata, Portfolio
description: A junior full stack developer documented as a mission programme; every project is a mission with its embroidered patch, its crew and the flight rules the server never lets anyone break.
colors:
  orange: "#ff4f00"
  orange-press: "#e64600"
  navy: "#14213d"
  navy-press: "#0d1730"
  cream: "#f1f1ee"
  gold: "#c9a227"
  on-orange-2: "#272538"
  paper: "#f1f1ee"
  paper-dark: "#0b1222"
  paper-2: "#e4e5e0"
  paper-2-dark: "#131d33"
  ink: "#14213d"
  ink-dark: "#eef0f2"
  ink-2: "#3a4560"
  ink-2-dark: "#b8c0cf"
  ink-3: "#5b6478"
  ink-3-dark: "#8a94a8"
  band: "#14213d"
  band-dark: "#131d33"
  band-text: "#f1f1ee"
  band-text-dark: "#eef0f2"
typography:
  display:
    fontFamily: "Anybody, Arial Narrow, sans-serif"
    fontSize: "clamp(3rem, 8.4vw, 6rem)"
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: "-0.03em"
    fontVariation: "\"wdth\" 140"
  display-case:
    fontFamily: "Anybody, Arial Narrow, sans-serif"
    fontSize: "clamp(2.5rem, 6vw, 5rem)"
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: "-0.03em"
    fontVariation: "\"wdth\" 125"
  headline:
    fontFamily: "Anybody, Arial Narrow, sans-serif"
    fontSize: "clamp(2.5rem, 5.6vw, 4.5rem)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.02em"
    fontVariation: "\"wdth\" 115"
  title:
    fontFamily: "Anybody, Arial Narrow, sans-serif"
    fontSize: "clamp(2rem, 3.6vw, 3.5rem)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.02em"
    fontVariation: "\"wdth\" 115"
  subtitle:
    fontFamily: "Anybody, Arial Narrow, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 700
    lineHeight: 1.2
    fontVariation: "\"wdth\" 112"
  role:
    fontFamily: "Public Sans, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.25rem, 2.2vw, 1.75rem)"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  lead:
    fontFamily: "Public Sans, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.45
  body:
    fontFamily: "Public Sans, Helvetica Neue, Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
    fontFeature: "\"tnum\" 1"
  label:
    fontFamily: "Public Sans, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 700
    lineHeight: 1.5
  mono:
    fontFamily: "Azeret Mono, ui-monospace, monospace"
    fontSize: "0.8125em"
    fontWeight: 400
    letterSpacing: "0"
    fontFeature: "\"tnum\" 1"
rounded:
  none: "0"
  sm: "0.25rem"
  md: "0.5rem"
  pill: "999px"
  round: "50%"
spacing:
  half: "0.25rem"
  unit: "0.5rem"
  2u: "1rem"
  3u: "1.5rem"
  4u: "2rem"
  6u: "3rem"
  8u: "4rem"
  12u: "6rem"
  16u: "8rem"
  gutter: "clamp(1rem, 4vw, 3rem)"
  wrap: "80rem"
  measure: "34rem"
  header-h: "6rem"
components:
  action-primary:
    backgroundColor: "{colors.orange}"
    textColor: "{colors.navy}"
    rounded: "{rounded.sm}"
    padding: "0.5rem 1.5rem"
    height: "3rem"
  action-primary-hover:
    backgroundColor: "{colors.orange-press}"
  action-small:
    backgroundColor: "{colors.orange}"
    textColor: "{colors.navy}"
    rounded: "{rounded.sm}"
    padding: "0.25rem 1rem"
    height: "2.5rem"
  action-navy:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.cream}"
    rounded: "{rounded.sm}"
    padding: "0.5rem 1.5rem"
    height: "3rem"
  action-navy-hover:
    backgroundColor: "{colors.navy-press}"
  action-outline:
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "0.5rem 1.5rem"
    height: "3rem"
  chip-live:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0.125rem 0.75rem"
  chip-hackathon:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.navy}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0.125rem 0.75rem"
  chip-team:
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0.125rem 0.75rem"
  placard:
    backgroundColor: "{colors.paper-2}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "1rem 1.5rem"
  stitch-tag:
    backgroundColor: "{colors.paper-2}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "0.5rem 1rem"
  method-get:
    backgroundColor: "{colors.paper-2}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "0 0.5rem"
    width: "4.5rem"
  method-post:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.cream}"
    rounded: "{rounded.sm}"
    padding: "0 0.5rem"
    width: "4.5rem"
  method-put:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.navy}"
    rounded: "{rounded.sm}"
    padding: "0 0.5rem"
    width: "4.5rem"
  method-patch:
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "0 0.5rem"
    width: "4.5rem"
  method-delete:
    backgroundColor: "{colors.orange}"
    textColor: "{colors.navy}"
    rounded: "{rounded.sm}"
    padding: "0 0.5rem"
    width: "4.5rem"
  countdown-tape:
    backgroundColor: "{colors.paper-2}"
    textColor: "{colors.ink}"
    height: "2.5rem"
  mission-patch:
    rounded: "{rounded.round}"
    size: "120px"
  orange-field:
    backgroundColor: "{colors.orange}"
    textColor: "{colors.navy}"
  site-footer:
    backgroundColor: "{colors.band}"
    textColor: "{colors.band-text}"
    padding: "2rem 0"
---

# Design System: José Zapata, Portfolio

## Overview

**Creative North Star: "The Mission Programme"**

The portfolio is mission programme documentation. Each project is a mission with an authored, embroidered circular patch (designators JZ-01 to JZ-04), a crew manifest, and flight rules: the business rules the server enforces. The visitor meets José in an orange launch field, brings one of four patches to the front, opens its mission file, and reads the crew, his role, endpoints, data model and decisions as mission phases before downloading the CV or copying the email.

The system runs on four fixed materials: international orange used as a field that owns whole regions, mission navy as ink, cool flight-plan paper, and thread gold that belongs to the patches and the hackathon status. Dark mode is a navy panel (#0b1222) with the same orange. Structure comes from ruled rows (manifest, trio, inventory, decision log), not cards. Depth is flat and tonal: no shadows anywhere. Motion is bold and orchestrated: a launch entrance, damped springs on the patches, a scroll-driven countdown tape, and a shared-element morph of the patch from the home into the case page. All of it collapses to instant final states under reduced motion.

Explicitly refused by the direction: the dark editorial developer portfolio, the light card grid, and the previous ruled component datasheet.

**Key Characteristics:**
- Orange is a field (hero left half, case header, contact band, 404), not a sprinkle.
- Circular SVG mission patches are the signature object: stitched dashed border, twill texture, ring lettering, one motif per mission.
- Anybody at wide widths (wdth 112 to 140) carries every heading; Public Sans carries prose; Azeret Mono carries data only.
- Ruled manifest rows and flight-rule placards instead of cards.
- Status palette law: live, hackathon and team each own one fixed treatment.
- Flat: zero box-shadows; depth is the orange field, the paper-2 tone and patches overlapping screenshots.
- Spring-damped motion on the signature interactions; reduced motion gets final states instantly.

## Colors

Four fixed materials (orange, navy, cream, gold) that do not change with theme, plus a themed paper and ink scale resolved by CSS `light-dark()` from `color-scheme`; the `-dark` tokens are the dark-theme values of the same role.

### Primary
- **International Orange** (`orange`): the field colour. Fills the launch field, the case-study mission head, the contact band ("splashdown") and the 404 field. As a signal it is the primary action background, the focus ring (2px, offset 2px), text selection, the countdown tape fill (4px), the active timeline node, link underlines (3px), the placard border (2px), the current-mission top rule (3px) and the lesson tick. Identical in both themes.
- **Orange Press** (`orange-press`): hover and press state of the orange action only.

### Secondary
- **Mission Navy** (`navy`): light-theme ink and the fixed ink on every orange field, in both themes. Also the primary action on orange fields, the POST method, and the skip link.
- **Navy Press** (`navy-press`): hover of the navy action. Currently a literal in the stylesheet, not a custom property.
- **Navy on Orange, secondary** (`on-orange-2`): secondary text on orange, defined as navy mixed 8% toward orange (`color-mix(in srgb, #14213d 92%, #ff4f00)`); used for manifest labels on the orange field. Holds 4.5:1.

### Tertiary
- **Thread Gold** (`gold`): embroidery thread inside patches, the field of the Pet Adopt patch, the hackathon status chip, and the PUT and PATCH method badges. Never a text colour on paper.

### Neutral
- **Flight-plan Paper** (`paper` / `paper-dark`): page background; light is cool off-white, dark is the navy panel. Also the browser theme-color.
- **Paper 2** (`paper-2` / `paper-2-dark`): the tonal step: countdown tape, placards, stitched tags, screenshot wells, hero-shot band, GET badge, theme-toggle hover, scrollbar track.
- **Ink** (`ink` / `ink-dark`): primary text and the 1px row rules of manifest, objective, inventory, trio, log.
- **Ink 2** (`ink-2` / `ink-2-dark`): secondary text: captions, definition-list terms, stack lines, table heads.
- **Ink 3** (`ink-3` / `ink-3-dark`): tertiary text, tape tick marks, timeline line, stitched-tag thread, scrollbar thumb.
- **Hairline**: `color-mix(in srgb, var(--ink) 18%, transparent)`; screenshot outlines, table and relation rows, tape bottom edge.
- **Footer Band** (`band` / `band-dark`, `band-text` / `band-text-dark`): the footer strip.
- **Cream** (`cream`): text on navy, patch thread and motif on dark patch fields.

### Named Rules

**The Orange Field Rule.** Orange either owns a whole region (a field the full height of a section) or appears as a thin signal of 4px or less (rule, underline, node, focus ring, tape fill, placard border), plus the primary action. It never sets type, and it is never a tint or a gradient. A surface that owns the field gets the `.on-orange` scope, which switches local ink, rules, focus ring, caret and selection to navy.

**The Navy-on-Orange Rule.** Everything on an orange field is navy: text, rules, chips, outline actions. The primary action on orange is the navy action, never orange on orange. Secondary text on orange uses `on-orange-2`, never opacity.

**The Status Palette Law.** Each status owns one fixed treatment and nothing else wears it: live is a solid ink pill (navy in light, near-white in dark; solid navy on orange), hackathon is a solid gold pill with navy text, team is a transparent pill with a 1px ink-2 border at weight 500. Solid fills and borders only; stitching stays inside the patches. Hackathon is assigned in code (HAVEN and Lumora), not by copy.

**The Method Colour Law.** Each HTTP verb has one fixed badge: GET paper-2 with ink border, POST solid navy (dark theme: cream-tinted panel with cream border), PUT solid gold, PATCH gold 2px outline, DELETE solid orange. A verb never changes treatment between tables.

**The Same Orange Rule.** Dark mode changes paper and ink only; orange, navy, gold and cream are the same in both themes.

## Typography

**Display Font:** Anybody, variable width axis (with Arial Narrow fallback)
**Body Font:** Public Sans (with Helvetica Neue, Arial)
**Label/Mono Font:** Azeret Mono (with ui-monospace)

**Character:** A wide, heavy grotesque at stretched widths reads as programme insignia and stencilled hardware; Public Sans keeps the prose plain and civic; Azeret Mono is the instrument readout for designators, paths and codes. Body text uses tabular numerals throughout.

### Hierarchy
- **Display** (800, clamp(3rem, 8.4vw, 6rem), line-height 0.95, wdth 140, -0.03em): the name in the launch field. Fixed 2.75rem under 480px.
- **Display, case** (800, clamp(2.5rem, 6vw, 5rem), wdth 125): the project title in the mission head.
- **Headline** (800, clamp(2.5rem, 5.6vw, 4.5rem), line-height 1, wdth 115, -0.02em): section titles. Case pages use clamp(2rem, 4vw, 3.25rem); small variant clamp(1.75rem, 3vw, 2.5rem).
- **Title** (800, clamp(2rem, 3.6vw, 3.5rem), line-height 1, wdth 115): mission spread titles; objectives use clamp(1.75rem, 3.4vw, 3rem); the cover title clamp(2rem, 3.4vw, 2.5rem); decision-log questions clamp(1.5rem, 2.6vw, 2.25rem) at max 28ch.
- **Subtitle** (700 to 800, 1.25 to 1.5rem, wdth 112): stack categories, sub-titles, flight-rule titles, entity names, table captions.
- **Role** (Public Sans 600, clamp(1.25rem, 2.2vw, 1.75rem), line-height 1.2): the role line under the display name and the case subtitle.
- **Lead** (Public Sans 400, 1.25rem, line-height 1.45): launch summary, mission-head summary, band text. Captions run at 1.125rem, 65ch max.
- **Body** (Public Sans 400, 1rem, line-height 1.55, tabular numerals): prose at 60 to 70ch.
- **Label** (Public Sans 700, 0.8125rem): chips, placard labels, table heads. Sentence case; the system has no uppercase labels.
- **Mono** (Azeret Mono 400, 0.8125em, letter-spacing 0): designators, phase numbers, figure numbers, emails, URLs.

### Named Rules

**The Mono Is Data Rule.** Azeret Mono marks data only: designators (JZ-01), section and rule numbers, figure numbers, email addresses, URLs, paths. Never a heading, never a label, never decoration.

**The Wide Display Rule.** Every heading is Anybody at 800 (700 for the small subtitle tier) with a width axis of 112% or more. Prose never uses Anybody.

## Layout

A centred wrap of `min(100% - 2 * gutter, 80rem)` with a fluid gutter of clamp(1rem, 4vw, 3rem). The stylesheet declares one 8px module (`--u: 0.5rem`) and the rhythm is built from its multiples: 0.5, 1, 1.5, 2, 3, 4, 6 and 8rem, with 0.25rem as a half step inside small controls.

- **Launch field (home first viewport):** a two-column grid at 11fr / 9fr (orange field about 55% of the width) at least `100svh - header` tall. The orange field bleeds to the viewport edge and aligns its copy to the wrap; the right stage holds the mission selector. Stacks to one column under 900px.
- **Sticky header:** slim nav bar (min 3.5rem) plus the 2.5rem countdown tape; `--header-h` is 6rem (9rem under 720px, where the nav wraps to its own row).
- **Mission spreads:** alternating 8fr / 4fr and 4fr / 8fr, 8rem apart (6rem under 1100px), with the patch overlapping the screenshot corner; one column under 1100px.
- **Ruled rows:** manifest (9rem term column, 7rem under 720px), objectives (5fr / 7fr), inventory (12rem / 1fr), trio (10rem / 1fr), decision log (4rem / 1fr). Terms collapse above values under 720px.
- **Case page:** mission head 15rem patch column plus copy; body is a 15rem sticky timeline rail plus content. The rail hides under 900px.
- **Section rhythm:** 6rem to 8rem between home sections, 6rem between case phases (4rem under 900px).
- **Contact band:** full-bleed orange, 7fr / 5fr, 6rem vertical padding (4rem under 900px).
- Breakpoints: 1100px, 900px, 720px, 480px. Coarse pointers get 44px hit areas on mono links and the theme toggle.

## Elevation & Depth

Flat. The system has no box-shadows. Depth comes from three sources: the orange field against paper, the single tonal step to `paper-2` for wells (tape, placards, screenshot backgrounds, stitched tags), and physical overlap, where a mission patch sits over the corner of its screenshot (`z-index: 2`, offset -2rem or bottom -2.5rem). Screenshots get a 1px hairline outline, not a frame.

### Named Rules

**The No-Shadow Rule.** Nothing casts a shadow. To lift something, overlap it (patches) or change its field (orange, paper-2).

## Shapes

Square by default, round only where the world is round. Fields, placards, screenshots, tables and rows have square corners. Controls get a slight 0.25rem radius (actions, method badges, theme toggle, dot chips). Stitched tags get 0.5rem. Status chips are full pills (999px). Patches, timeline nodes and the mission dots are circles.

The recurring silhouette is the embroidered patch: a 200-unit circle with an outer ring, a dashed stitched border (5 4 dash, rounded caps), a twill-textured field, an inner thread ring, lettering on a circular path, and a single-weight line motif. Stitching also appears as a dashed inner outline on stack tags (1.5px dashed ink-3, offset -4px).

Rules are 1px ink for rows, 2px ink for table heads and entity tops, 3px orange for the current item, and 1px hairline for tables and relations.

## Components

### Buttons ("actions")
Solid, square-shouldered, decisive.
- **Shape:** slight radius (0.25rem), 2px border the colour of the fill, min-height 3rem (small: 2.5rem, 0.9375rem text).
- **Primary:** orange with navy text, weight 700, padding 0.5rem 1.5rem. Used on paper (the header CV action).
- **Navy:** navy with cream text; the primary action on every orange field (launch CV, 404 home, contact CV).
- **Outline:** transparent, currentColor border; hover adds a 12% currentColor tint. Used for "copy email". Navy on orange fields.
- **Hover:** background and border colour change over 160ms ease-out. Focus: the global 2px orange outline (navy on orange).

### Links
- **Text link:** weight 700, 3px orange underline at 0.3em offset (navy on orange), with an authored arrow that springs 6px forward on hover over 500ms.
- **Mono link:** Azeret Mono with a 2px underline; emails and URLs.
- **Back link:** 2px navy underline; its arrow springs 6px back.

### Status chips
- **Style:** pills, 0.125rem 0.75rem, 0.8125rem at 700 (team at 500). Fills follow the Status Palette Law.
- **Mine marker:** the authorship marker on case pages is not a pill and not gold: ink text (Public Sans 0.75rem, 600) with a leading 0.5rem solid orange square node (the same node as the active rail phase), no background, no border. The node is navy if it ever sits on orange.

### Flight-rule placard
A paper-2 panel with a 2px orange border, square corners. Optional label (0.8125rem 700 ink-2) above the rule (1.375rem 600, 40ch max; 1.0625rem in the cover). Case-page challenges extend it into a flight rule: Anybody title, a mono rule number, and problem / solution pairs.

### Crew manifest
A definition list of ruled rows: 1px rule above every row and below the last, bold term column, value column. On orange the rules and terms turn navy.

### Navigation
Sticky header on paper: the JZ patch (32px) beside the name in Anybody 700 wdth 115; nav links 0.9375rem 500 with a 2px orange underline on hover; ES/EN switch separated by a hairline; theme toggle; orange CV action. Under 720px the nav moves to its own row and the language switch shows two-letter codes.

### Countdown tape
A 2.5rem paper-2 strip under the nav: tick marks every 8px and 64px in ink-3, a 4px orange fill driven by root scroll progress (`animation-timeline: scroll(root)`; static where unsupported), the page reference on the left and the current section (mono number plus title) on the right, which wipes in over 240ms when it changes.

### Mission patch (signature)
Authored SVG, one per mission, each with its own ring / field / thread scheme so the four read apart at 48px: HAVEN navy field gold thread on an orange ring; Lumora orange field; ViajesPro cream field orange thread; Pet Adopt gold field; plus a JZ mark and a 404 patch. Ring lettering appears at 64px and up and spins once every 40s on the front patch (reduced motion: static). Decorative unless it stands alone.

### Mission selector (signature interaction)
Four 88px patches on a real arc (outer patches drop 3rem and tilt ±14deg, inner ±5deg) acting as a radio group with arrow-key navigation. The front patch faces forward; the others turn 48deg on Y and scale to 0.9; hover turns a back patch to 24deg. The front mission's cover (16:9 screenshot, overlapping patch, title, designator, chips, flight-rule placard, open link) springs in with a clip-path unfold while the others fold away. Under 900px the row scrolls with snap and patches shrink to 5rem.

### Mission spread
Screenshot (16:10) and body in alternating columns. The screenshot is held in a 2% passe-partout that opens to full frame on hover while the picture scales to 1.03 (700ms). The whole spread is the link target.

### Timeline rail
Sticky vertical line (1px ink-3) with a node per phase; the current node fills orange and springs to 1.3 scale.

### Data tables and entities
Telemetry tables with a 2px ink head rule and hairline rows, method badges in mono-width cells, and data-model entities as ruled blocks in a multi-column flow (16rem columns, 2px ink top rule).

### Stitched tag
Stack items on paper-2 with a 0.5rem radius and a dashed inner outline, carrying small dot chips that link to the missions using them (each dot is a two-ring miniature of its patch colours).

## Do's and Don'ts

### Do:
- **Do** give orange whole regions (the launch half, the case head, the contact band, the 404) and scope them with `.on-orange` so ink, rules, focus and selection turn navy.
- **Do** use the navy action as the primary action on an orange field and the orange action on paper.
- **Do** keep each status in its one fixed treatment: live solid ink, hackathon solid gold, team outlined.
- **Do** set every heading in Anybody 800 at wdth 112% or wider, prose in Public Sans, and data in Azeret Mono.
- **Do** build structure from ruled rows (1px ink) and placards, with 8px-module spacing.
- **Do** animate the signature moments with damped springs (CSS `--spring` linear() curve, or stiffness 260 / damping 30 in Motion), and gate every entrance and reveal behind `prefers-reduced-motion: no-preference`.
- **Do** keep the countdown tape fill under reduced motion: it is progress, not motion.
- **Do** give every new mission its own authored patch scheme and motif, readable at 48px.

### Don't:
- **Don't** set text in orange, tint orange, or put orange in a gradient.
- **Don't** put a solid gold pill on anything but the hackathon status.
- **Don't** use Azeret Mono for headings, labels or decoration.
- **Don't** add shadows, glows or card containers; overlap or change field instead.
- **Don't** use uppercase small labels or eyebrows above headings.
- **Don't** change orange, navy, gold or cream between themes; only paper and ink move.
- **Don't** add motion that runs under reduced motion, apart from the tape fill.
- **Don't** fall back to the light card grid, the dark editorial portfolio, or the ruled datasheet this system replaced.
