# Mendwell Rehabilitation Centre (demo)

A fictional rehabilitation centre website: a design and animation showcase. Not a real clinic and not medical advice.

**Live (once Pages is on):** https://fatimaboussi.github.io/mendwell-rehab/

## What's inside
- **Recovery journey:** a 12-week knee-surgery story in three story styles: GSAP scroll scene, native CSS scroll timelines, and chapters.
- **Design button:** 10 themes: light (Calm, Energetic, Outdoor walk, Gym floor, High contrast) and dark (Night, Deep water, Graphite, Heat lamp, High contrast dark), 2 fonts, 2 text sizes, and motion (Match device / Full / Reduced / Off).
- Programmes, team (filterable), facilities (zooming floor plan), animated exercise demos, and an assessment form (demo, sends nothing).

## Run it
```bash
npm install
npm run dev        # http://localhost:5173/mendwell-rehab/
npm test           # unit tests (Vitest)
npm run e2e        # browser tests incl. axe accessibility scan (Playwright)
npm run tokens     # regenerate src/styles/tokens.css after editing src/design/themes.ts
npx vite build     # builds into docs/ for GitHub Pages
```

Docs: SPEC.md, DECISIONS.md, plans/, SKILLS_LEDGER.md, ANIMATIONS.md, design/contrast.md.
Sources: NHS and MedlinePlus pages, linked on each page.
