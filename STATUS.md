# Status

High-level state of antoniobento.me. Details of each project live in its own repo or folder, not here.

_Last updated: 2026-12-06_

## Homepage
- **v1:** typographic page (ANTONIO / BENTO, four corner texts).
- **Letter portals:**
  - First "N" in ANTONIO -> `vc-map/` ("Norte: a VC map"). **Done** (phase 1, all 11 tickets in `.scratch/letter-portals/`). Clicking the N plays the 3D Reveal: brown burst, letters flip into Tokens (7 flat stickers + 4 code-built 3D Tokens: compass, coin stack, rocket, star mascot), explosion into Zero-g float, a 3D N Hero whose tail grows into the rising arrow, NORTE, card + lever that launches into VC Map. Close (✕, Esc, Back) reassembles the title. Simple Reveal for reduced motion / no WebGL. Idle charge + hint line at rest. Local-only tuning panel (never on the official site).
  - "A" in ANTONIO -> About Reveal. **Done** (all 12 tickets in `.scratch/about-reveal/issues/`, checked by Antonio on 2026-12-06). Clicking the A plays the Reveal: green burst, 11 Tokens (5 stickers + 6 code-built 3D Tokens, two of which play a song while held), a 3D book Hero that hands off to HTML spreads (Hi page, 4 taped photos, 5 cool facts), and a bookmark ribbon that opens LinkedIn in a new tab. Simple Reveal for reduced motion. Colours and layouts tunable in the local panel.
  - "T" in ANTONIO -> The Case Reveal, into Bash (`bash/`). **In progress**: tickets 01-02 done (first working path with stand-ins; the progress bar); tickets 03-09 in `.scratch/t-portal/issues/`.
- Automated checks: Playwright (dev only), `npm test`.
- Libraries: Three.js (trimmed) and Matter.js copies in `public/portals/vendor/`, made by `npm run vendor`.

## Projects

| Project | Version | Where it lives | On the site | Linked from homepage |
|---|---|---|---|---|
| VC Map | v1 (built) | `vc-map` repo, synced into `public/vc-map/` | committed, reachable at `/vc-map/` | yes, via the N portal |

## Open items
- Note: the 3D Token / music tests can fail in the full parallel run (GPU contention) but pass with `--workers=1`.
- **In progress: The Case (T Reveal into Bash).** Tickets 01-02 done 2026-12-06 (stand-in stickers; the progress bar is the Enter control, manual checks done). 03 done 2026-12-06 (Hero "The case." in 3D letters, manual checks done). 04 done 2026-12-06 (two lines on phones, manual checks done). 05 done 2026-12-06 (the seven sticker Tokens, manual checks done). 06 done 2026-12-06 (3D disco ball and event ticket, manual checks done). 07 done 2026-12-06 (3D agent robot and wedding cake, manual checks done). 08 built 2026-12-06 (Case colours in the tuning panel; waiting for manual checks); next: 09 (finish). Spec: `.scratch/t-portal/spec.md`.
- Prototype (P1: Pile / Zero-g / Toy box) lives in `prototypes/portals/`, not deployed.
- Full About page: deferred ("under construction"); the About Reveal is the About for now.
