# Skills ledger

"Used" means there is evidence: a file it changed, a command, or a decision it altered.

| Phase | Skill | Status | Evidence | What it changed |
|---|---|---|---|---|
| Spec | superpowers:brainstorming | Used | SPEC.md, DECISIONS.md; interview via tap-choice questions | Mood → themes; approaches A/B/C laid out; one-story scope question |
| Plan | superpowers:writing-plans | Used | plans/2026-12-04-mendwell.md | 8 tasks, Review Focus list |
| Build | superpowers:executing-plans | Used | .superpowers ledger (git-ignored), task-done lines per task | Rulings recorded (see DECISIONS / ledger) |
| Build | superpowers:test-driven-development | Partly | Unit tests written first (design, content, pose, form, resolve) | Two e2e suites written after code: logged as deviations |
| Design | impeccable (shape, new-work §4, craft-floor) | Used (playbooks) | design/preview, Icons.tsx (no glyph icons), no side-stripe boxes, themed selection/caret/scrollbar | Resistance-band colour system; default fonts avoided |
| Design | impeccable launcher / critique / audit | Skipped | Launcher downloads a binary (not approved) | Replaced by axe scan + manual review |
| Design | ui-ux-pro-max | Used as check | `search.py "physiotherapy rehabilitation…"` | Its trust-blue + orange + Outfit rejected as the generic default |
| Tokens | design-system | Used | src/design/tokens.ts → src/styles/tokens.css (generated, tested) | Primitive → semantic → component layers for 6 themes |
| Build | make-interfaces-feel-better | Used | `.press` scale 0.96; named transition properties; concentric radii (panel 24 / option 14, padding 10); tabular numbers | Interaction details |
| Build | emil-design-eng | Used | popover `transform-origin: top right` + `@starting-style`; `--ease-out`; hover gated by `hover-fine` | Popover and press feel; found the broken hover variant |
| Pages | vectorlab:page-patterns | Used | Patterns named before markup (ledger) | Programme = Detail, Assessment = Form |
| Forms | vectorlab:forms | Used | src/lib/form.ts, Assessment.tsx | Blur-first validation, clear on keystroke, never-disabled submit, error summary |
| Motion | choreograph | Used | Timeline table (ledger, Task 6); non-uniform draw delays | Lead/support/static roles; text never moves |
| Motion | animate | Used | HomeHero, ExerciseDemo, FloorPlan + gate table | Frequency/purpose gate; tools and curves |
| Motion | gsap-scrolltrigger, gsap-react | Used | ScrollScene.tsx (`useGSAP`, pin, scrub 0.5, refresh on design change) | Story style A; no leaked triggers (e2e) |
| Motion | review-animations | Blocked | Only the user can run `/review-animations` | — |
| Review | break-ui | Used | content/fixtures.dev.ts, `?data=worst|empty`, 320/1280 screenshots | 4 fixes: stacking card, nowrap chips, summary scroll margin, empty state |
| Review | Accessibility (axe-core, Playwright) | Used | e2e/a11y.spec.ts: 11 routes × 6 themes | Found band-coloured text failing 4.5:1 → dots + ink text |
| — | bklit-ui | Skipped | Charts are five bars; hand-built SVG/CSS was simpler and theme-native | — |
| — | vectorlab:ux-audit, simplify | Not run | Out of session budget | Listed in weakest parts |
