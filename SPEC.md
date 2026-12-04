# Mendwell Rehabilitation Centre: spec (draft for approval)

## Intent
A **design and animation showcase** in the form of a fictional rehab centre website. It has to look and move like top-tier work, while staying honest and careful about health content. Success means a visitor remembers the recovery story, plays with the themes, and trusts the tone.

- **Goals:** a memorable scroll story, four themes that each carry a mood, rich but purposeful motion that can always be paused, and real-feeling content.
- **Non-goals (v1):** real booking, accounts, a backend, Arabic/RTL, a patient progress tracker.
- **Anti-goals (failure even if it works):**
  - a generic SaaS or clinic template look
  - stock photos
  - fake testimonials, success rates or credentials
  - motion you can't stop
  - scroll-jacking that traps the reader
  - anything that reads as personal medical advice

## Stack
React + TypeScript (strict), Vite, React Router (HashRouter), Tailwind CSS v4, GSAP + ScrollTrigger (from the free npm package), Vitest, Playwright. Fonts are self-hosted via Fontsource. There is no backend: content lives in typed files in `src/content/`.

## Pages
| Route | Page | Main element |
|---|---|---|
| `/` | Home | **One strong moment:** the line figure draws itself and takes a confident step, then calm content follows |
| `/journey` | Your recovery journey | **The signature scroll story** (below) |
| `/programmes` | Programmes | The 4 programmes |
| `/programmes/:slug` | Programme page | Who it's for, what sessions look like, an example 12-week path, linked example exercises |
| `/team` | Therapists | 6 fictional therapists with line-drawn avatars, filterable by programme |
| `/facilities` | Facilities | **Interactive floor plan:** click a room (gym, hydrotherapy pool, treatment rooms, gait lab, reception) and the plan zooms to it, with details |
| `/exercises` | Example exercises | 6 animated line-figure demos, with pause, a rep counter and a safety line |
| `/assessment` | Request an assessment | Demo form that sends nothing and says "Request ready" |
| `/about` | About and disclaimer | — |
| `/privacy` | Privacy | — |
| `*` | 404 | — |

Programmes: **Sports injury**, **After surgery**, **Back and neck pain**, **Stroke and neuro rehab**.

## The recovery journey (signature)
- **v1 story:** "After knee surgery: an example 12 weeks". This is the single journey in v1. It fits both the Sports injury and After surgery programmes, and walking is easy for anyone to read.
- **Five chapters:**
  1. Week 0, assessment
  2. Weeks 1–2, protect and calm
  3. Weeks 3–5, restore movement
  4. Weeks 6–9, build strength
  5. Weeks 10–12, back to everyday life
- **What changes:**
  - The figure goes from crutches to walking, then a step-up, then a light jog.
  - The knee-bend arc widens (example figures, labelled DEMO).
  - A progress chart fills in week by week.
  - Each chapter's text explains what usually happens.
- **Labels:** "An example journey. Every recovery is different."

### Story style switch (on the journey page, saved in the browser)
| Style | How it works | When it's used |
|---|---|---|
| **A. Scroll scene** (default) | GSAP ScrollTrigger pins the figure and scrubs one timeline with the scroll, so it rewinds when you scroll back | When motion is Full |
| **B. Native CSS** | CSS `animation-timeline: view()` scroll animations, no library | Only where the browser supports it (`@supports`); elsewhere it falls back to C with a short note |
| **C. Chapters** | Each chapter swaps the figure's pose with a short crossfade as it scrolls into view | The fallback for B, and forced when motion is Reduced (crossfade only) or Off (still frames) |

A "Skip the story" link sits above the scene, so the pinned section never traps anyone.

## Design switcher (header "Design" button, same pattern as Clearwater Lab)
- **Themes (the themes are the moods):**
  - **Calm** (default): soft, steady, slow breathing-pace motion
  - **Energetic**: sporty, bolder colours, snappier motion
  - **High contrast**: aiming for AAA
  - **Night**: dark
- **Fonts:** 2 pairings, one built for legibility.
- **Text size:** Standard / Larger.
- **Motion:** Full / Reduced / Off. This overrides the device setting in either direction.
- **Reset to default.**
- Choices are saved in the browser and applied before the page first paints.
- Tokens use three layers (primitive → semantic → component). Every theme is contrast-measured with a script, and the results are reported.
- A theme can also set a motion "tempo" token, so Calm runs slower and Energetic snappier.

## Health content rules
- Educational only: no diagnosis, no personal exercise prescriptions, no recovery promises.
- Exercise demos say: "Example movement. Only do exercises your own therapist has given you. Stop if it hurts."
- A footer disclaimer and an emergency notice on every page.
- Explanations are paraphrased from NHS or MedlinePlus pages, which this environment can reach, with links.
- Therapists are clearly fictional, with no real names, photos or credentials.
- The form collects no health details. Its note field says "Please don't include medical details."

## Motion rules
- One signature moment per page.
- UI feedback 150–300 ms. The scroll story follows the scroll, not the clock.
- Only transform, opacity, clip-path and SVG stroke are animated. Text never moves while being read.
- Every loop can be paused. Exercise demos pause when they're off-screen.
- A choreography timeline is written before each animated section. The final animation table lists: where | tool | purpose | duration | Reduced/Off fallback.

## Deploy
- Vite builds into `docs/`, and GitHub Pages serves **main → /docs**, with base path `/mendwell-rehab/`.
- The repo is private now. **You switch it to Public and turn on Pages (main /docs).** I can't change repo settings from here.
- Only the `main` branch is used.

## Quality bar
- WCAG 2.2 AA in every theme, visible focus, 44px targets, a skip link, and keyboard access to the floor plan and story switch.
- No layout shift. Lighthouse mobile figures are reported as real numbers, or "not measured".
- Strict TypeScript, colours only from tokens, no `transition: all`.
- Vitest for logic, Playwright for flows and screenshots at 375 / 768 / 1280.

## Risks
1. **Pinned scroll on phones:** test at 375px. If it's janky there, use the C behaviour on small screens.
2. **bklit-ui charts install from bklit.com,** which may be blocked here. If so, the chart is hand-built in SVG and logged.
3. **Health accuracy:** sources are cited, everything is labelled "example", and the review step checks the wording.
4. **Scope:** six animated exercise demos plus the scroll story is a lot of animation. If time runs short, exercises ship as 3 animated + 3 still.

## Calls I made (correct any)
- The single v1 journey is the knee-surgery story, because walking reads universally.
- Fonts and exact palettes are proposed in the design phase, and you pick.
- `docs/` is the deploy folder, so it doesn't clash with the source.
- Therapist avatars are line-drawn monograms, not faces.
