# Status

High-level state of antoniobento.me. Details of each project live in its own repo or folder, not here.

_Last updated: 2026-11-30_

## Homepage
- **v1:** typographic page (ANTONIO / BENTO, four corner texts).
- **Letter portals:**
  - First "N" in ANTONIO -> `vc-map/` ("Norte: a VC map"). **Done** (phase 1, all 11 tickets in `.scratch/letter-portals/`). Clicking the N plays the 3D Reveal: brown burst, letters flip into Tokens (7 flat stickers + 4 code-built 3D Tokens: compass, coin stack, rocket, star mascot), explosion into Zero-g float, a 3D N Hero whose tail grows into the rising arrow, NORTE, card + lever that launches into VC Map. Close (✕, Esc, Back) reassembles the title. Simple Reveal for reduced motion / no WebGL. Idle charge + hint line at rest. Local-only tuning panel (never on the official site).
  - "A" in ANTONIO -> About Reveal (next; see Open items).
  - "T" in ANTONIO -> the Norte Ventures case study (landing page + demo platform). **Parked**: built in its own folder; connect only when it is finished. See `.scratch/t-portal/handoff.md`.
- Automated checks: Playwright (dev only), `npm test`.
- Libraries: Three.js (trimmed) and Matter.js copies in `public/portals/vendor/`, made by `npm run vendor`.

## Projects

| Project | Version | Where it lives | On the site | Linked from homepage |
|---|---|---|---|---|
| VC Map | v1 (built) | `vc-map` repo, synced into `public/vc-map/` | committed, reachable at `/vc-map/` | yes, via the N portal |

## Open items
- **Next: the About Reveal** (the "A" Portal letter: a 3D book, ribbon opens LinkedIn). Start a session with `/mattpocock-skills:grill-with-docs` from `.scratch/about-reveal/handoff.md` (decisions so far, open questions, and everything from Norte that About can reuse). Then to-spec, then to-tickets.
- Final art still to make for the About Tokens:
  - [ ] basketball, tennis ball, speargun + fish, beer, laptop `</>`, green portal swirl, hang glider, bento box (draw or generate, one consistent style; Norte's sticker recipe is in the handoff)
  - [ ] Djavan (1978) cover, original art (official source)
  - [ ] Flamengo crest (official SVG)
  - [ ] Hermeto Pascoal bobblehead (3D Token; code or model file, to decide)
  - [ ] All files light (aim < 200 KB each), same outline style
- **Parked: the T Reveal** (Norte Ventures case study). Waiting for the project to be finished elsewhere. Then grill from `.scratch/t-portal/handoff.md`. The brief to paste into that project's planning session is `.scratch/t-portal/message-to-case-study-project.md`.
- Prototype (P1: Pile / Zero-g / Toy box) lives in `prototypes/portals/`, not deployed.
- Full About page: deferred ("under construction"); the About Reveal is the About for now.
