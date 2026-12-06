# Status

High-level state of antoniobento.me. Details of each project live in its own repo or folder, not here.

_Last updated: 2026-12-06_

## Homepage
- **v1:** typographic page (ANTONIO / BENTO, four corner texts).
- **Handwritten notes** with little arrows point at the three Portal letters: "About me" (A), "Veio da Norte? VC Map" (N), "The Case (Norte Compass)" (T). Hidden from screen readers; the title is still announced as "Antonio Bento".
- **Letter portals:**
  - First "N" in ANTONIO -> `vc-map/` ("Norte: a VC map"). **Done** (phase 1, all 11 tickets in `.scratch/letter-portals/`). Clicking the N plays the 3D Reveal: brown burst, letters flip into Tokens (7 flat stickers + 4 code-built 3D Tokens: compass, coin stack, rocket, star mascot), explosion into Zero-g float, a 3D N Hero whose tail grows into the rising arrow, NORTE, card + lever that launches into VC Map. Close (✕, Esc, Back) reassembles the title. Simple Reveal for reduced motion / no WebGL. Idle charge + hint line at rest. Local-only tuning panel (never on the official site).
  - "A" in ANTONIO -> About Reveal. **Done** (all 12 tickets in `.scratch/about-reveal/issues/`, checked by Antonio on 2026-12-06). Clicking the A plays the Reveal: green burst, 11 Tokens (5 stickers + 6 code-built 3D Tokens, two of which play a song while held), a 3D book Hero that hands off to HTML spreads (Hi page, 4 taped photos, 5 cool facts), and a bookmark ribbon that opens LinkedIn in a new tab. Simple Reveal for reduced motion. Colours and layouts tunable in the local panel.
  - "T" in ANTONIO -> The Case Reveal, into Bash (`bash/`, "The Case: Bash"). **Done** (all 9 tickets in `.scratch/t-portal/issues/`, checked by Antonio on 2026-12-06). Clicking the T plays the Reveal: lime burst, 11 Tokens in Bash's colours (7 stickers + 4 code-built 3D Tokens: agent robot, disco ball, event ticket, wedding cake), a Hero where the T flies in and "The case." types in as black 3D letters (two lines on phones), a black "YOUR MOVE" card with a YouTube link, and a progress bar as the Enter control (tick the Case step to open Bash in the same tab). Simple Reveal for reduced motion / no WebGL. Colours tunable in the local panel.
- All three Portal letters (N, A, T) are done and pushed to `main` (2026-12-06).
- Automated checks: Playwright (dev only), `npm test` (155 tests, all passing on 2026-12-06).
- Libraries: Three.js (trimmed) and Matter.js copies in `public/portals/vendor/`, made by `npm run vendor`.

## Projects

| Project | Version | Where it lives | On the site | Linked from homepage |
|---|---|---|---|---|
| VC Map | v1 (built) | `vc-map` repo, synced into `public/vc-map/` | committed, reachable at `/vc-map/` | yes, via the N portal |
| Bash (Norte case study) | built, still being updated | its own project, synced into `public/bash/` (about 34 MB) | committed, reachable at `/bash/` | yes, via the T portal |

## Open items
- Note: the 3D Token / music tests can fail in the full parallel run (GPU contention) but pass with `--workers=1`.
- Prototype (P1: Pile / Zero-g / Toy box) lives in `prototypes/portals/`, not deployed.
- Full About page: deferred ("under construction"); the About Reveal is the About for now.
