---
version: 1
slug: "src-app-lang-page-tsx"
primary_target: "src/app/[lang]/page.tsx"
related_targets: ["src/app/[lang]/projects/[slug]/page.tsx"]
---

# Portfolio: home and case studies

Scope: home (`src/app/[lang]/page.tsx`), case-study template (`src/app/[lang]/projects/[slug]/page.tsx`) and 404, in Spanish and English. Visitor mode: Experience with a Persuade goal (CV download or email).

Audience and job: remote recruiters (30-second skim) and senior engineers checking depth. Action: download the CV or write. Proof: the rule each project enforces on the server, his role in each team, breadth across web, mobile and data. Constraints: no invented facts; ViajesPro and Pet Adopt team size, role split and domain decisions are pending from the user; no English CV yet.

## Direction contract

THESIS: José presented as a documented component, a datasheet; refuses the dark editorial dev-portfolio (near-black, neon accent, mono eyebrows, aphorism hero) and the light card-grid canon.

OWN-WORLD: technical paper #F6F6F2, ink #111, ruled tables with 2px ink rules and 1px hairlines, grey header fills #E8E8E2, part numbers JZ-01..04 in Martian Mono, Archivo in expanded width for titles and condensed width for table text, tabular numerals; signal orange #FF5A1F only on the CV and contact actions.

STORY: the visitor learns who he is (full stack junior, Managua UTC−6, ES/EN), sees four parts with the rule each enforces, opens one and finds role, endpoints, data model and decisions, then downloads the CV or copies the email.

FIRST VIEWPORT: ink header bar with name, nav, ES/EN and orange CV; title block "José Zapata / Full stack junior" in expanded Archivo left, spec table (location, languages, availability, education) right; three feature cells; the parts table header and first rows visible at 1440×900.

FORM: component datasheet, position 1 of the ordered list (IMPECCABLE'S PICK); seed:a944575565394736. Signature interaction: a sticky reference strip showing the current part and section, and table rows that invert to ink on hover and focus.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
