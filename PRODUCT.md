# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary:** technical recruiters and hiring managers at companies hiring remotely, both Spanish-speaking and international (US and Europe). They skim fast, often from a job posting or LinkedIn, and decide in seconds whether to open a case or download the CV.
- **Secondary:** senior engineers on hiring panels who open a case study to judge technical depth: how rules are enforced, how data is modelled, what went wrong and how it was fixed.

## Product Purpose

The personal portfolio of José Zapata. It exists to get him hired as a **junior full stack developer** and to make the next step easy: contact him or download his CV. Success means a recruiter understands who he is, what he has built and how to reach him within the first screen, and a technical reviewer finds real engineering decisions, not textbook justifications.

## Positioning

A junior full stack developer whose work shows three things together:

1. **Business rules enforced on the server**, not in the client (for example, an uncertified agency cannot publish trips; only a professional with a real relationship to a patient can edit their record).
2. **Real projects built in teams**, including hackathons (NASA Space Apps 2026 with HAVEN, a 3-person team with Lumora), with an honest account of his own part.
3. **Breadth end to end:** web, mobile and data (ASP.NET Core, FastAPI, Next.js, React, Expo, SQL Server, PostgreSQL, MongoDB).

## Operating Context

- Visitors arrive from job applications, LinkedIn, GitHub or a shared link, on desktop and on phones.
- They compare him with other junior candidates; the CV, GitHub repositories and live demos are what they check next.
- Several repositories belong to teammates' GitHub accounts, so his role in each project must be stated explicitly.

## Capabilities and Constraints

- Existing Next.js 16 app on Vercel (`jose-zapata-portfolio.vercel.app`): home with About, Projects, Stack and Contact, plus one case-study page per project.
- **Bilingual:** the site works in Spanish (`/es`) and English (`/en`), each linking the CV in its own language.
- **Level and availability:** Systems Engineering student at UNICIT (expected graduation December 2028), junior, open to full-time or part-time remote work depending on the role. English B2. Based in Managua, Nicaragua (UTC−6).
- **Undecided:** the order of the four cases, and whether live demos are linked for Lumora and HAVEN.

## Evidence on Hand

- **Case studies** in `src/data/projects.ts` and `src/data/projectDetails.ts`:
  - **ViajesPro:** travel booking with agent certification; ASP.NET Core, SQL Server, JWT; live demo; repositories under teammates' accounts. Team of 4: by commit history, he implemented agent certification, travel itineraries, and refunds and rescheduling with notifications in the API; a teammate built the API foundation, authentication and models, and two others the frontend. Six screenshots in `public/images/projects/viajespro/`.
  - **Pet Adopt:** pet adoption with roles, JWT and API Key; ASP.NET Core, React, React Query; live demo; repositories under his account. Team of 2: by commit history, he set up the backend and frontend base with the API connection; his teammate built most models, endpoints and features. Only one screenshot.
  - **Lumora Health Staff:** hackathon, team of 3; he built the Health Staff module alone, backend and frontend (FastAPI, PostgreSQL, Expo). Screenshots taken in preview mode with fictional data.
  - **HAVEN:** NASA Space Apps 2026, team CODA; he built the health countermeasures end to end (145 of 201 commits, Dec 2026). Screenshots from the repository's `docs/screenshots`.
- **Unused technical material** already in `projectDetails.ts`: API endpoints, database models, technical challenges, system design and metrics for ViajesPro and Pet Adopt.
- **CV:** `public/cv.pdf` (Spanish) and `public/cv-en.pdf` (English); both include his phone number.
- **Absent, must not be invented:** work experience at companies, testimonials, metrics of real usage, and domain decisions for ViajesPro and Pet Adopt beyond what the repositories show.

## Product Principles

1. **Proof before claims.** Show the rule, the endpoint or the decision; never a slogan in place of evidence.
2. **Honest authorship.** Every team project says who did what.
3. **Answer the recruiter first, reward the engineer next.** The first screen answers who, what and how to reach him; the case pages carry the depth.
4. **Same truth in both languages.** Spanish and English carry the same facts; neither is a reduced version.
