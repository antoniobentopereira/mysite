# Status

High-level state of antoniobento.me. Details of each project live in its own repo or folder, not here.

_Last updated: 2026-12-06_

## Homepage
- **v1:** typographic page (ANTONIO / BENTO, four corner texts).
- **Letter portals:**
  - First "N" in ANTONIO -> `vc-map/` ("Norte: a VC map"). **Done** (phase 1, all 11 tickets in `.scratch/letter-portals/`). Clicking the N plays the 3D Reveal: brown burst, letters flip into Tokens (7 flat stickers + 4 code-built 3D Tokens: compass, coin stack, rocket, star mascot), explosion into Zero-g float, a 3D N Hero whose tail grows into the rising arrow, NORTE, card + lever that launches into VC Map. Close (✕, Esc, Back) reassembles the title. Simple Reveal for reduced motion / no WebGL. Idle charge + hint line at rest. Local-only tuning panel (never on the official site).
  - "A" in ANTONIO -> About Reveal. **Built** (all 12 tickets in `.scratch/about-reveal/issues/`; ticket 12 waits on Antonio's read-through and full Chrome run). Clicking the A plays the Reveal: green burst, 11 Tokens (5 stickers + 6 code-built 3D Tokens, two of which play a song while held), a 3D book Hero that hands off to HTML spreads (Hi page, 4 taped photos, 5 cool facts), and a bookmark ribbon that opens LinkedIn in a new tab. Simple Reveal for reduced motion. Colours and layouts tunable in the local panel.
  - "T" in ANTONIO -> the Norte Ventures case study (landing page + demo platform). **Parked**: built in its own folder; connect only when it is finished. See `.scratch/t-portal/handoff.md`.
- Automated checks: Playwright (dev only), `npm test`.
- Libraries: Three.js (trimmed) and Matter.js copies in `public/portals/vendor/`, made by `npm run vendor`.

## Projects

| Project | Version | Where it lives | On the site | Linked from homepage |
|---|---|---|---|---|
| VC Map | v1 (built) | `vc-map` repo, synced into `public/vc-map/` | committed, reachable at `/vc-map/` | yes, via the N portal |

## Open items
- **About Reveal: last checks.** Antonio reads every spread on the live site and does one full run in Chrome (ticket 12 manual checks). Note: the 3D Token / music tests can fail in the full parallel run (GPU contention) but pass with `--workers=1`.
- **Parked: the T Reveal** (Norte Ventures case study). Waiting for the project to be finished elsewhere. Then grill from `.scratch/t-portal/handoff.md`. The brief to paste into that project's planning session is `.scratch/t-portal/message-to-case-study-project.md`.
- Prototype (P1: Pile / Zero-g / Toy box) lives in `prototypes/portals/`, not deployed.
- Full About page: deferred ("under construction"); the About Reveal is the About for now.
