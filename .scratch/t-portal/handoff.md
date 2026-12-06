# Handoff: T Reveal (Norte Ventures case study)

Status: closed 2026-12-06 (pending only Antonio's final walkthrough in ticket 09). The Case is built and on the T (spec: `spec.md`, tickets 01-09 in `issues/`).

Starting point for a future `/mattpocock-skills:grill-with-docs` session on the **T Reveal**: the "T" of ANTONIO becomes a Portal letter that leads to Antonio's Norte Ventures case study (landing page + working demo platform). Same family as the Norte (N) Reveal and the About (A) Reveal.

Read first: `GLOSSARY.md`, `docs/adr/`, `.scratch/letter-portals/` (Norte spec + tickets), `.scratch/about-reveal/handoff.md`.

## The idea

- Antonio is in the Norte Ventures selection process. One deliverable of the case study is a landing page with a working demo platform.
- That project is built **in its own folder / repo, outside this one** (same way as `vc-map`). Nothing is built here until it is done.
- When it is done, it gets "connected" here as a **Destination** behind the **T** (third letter, `letterIndex: 2`) with its own Reveal.
- A conversation-starter for the planning session of the other project: `.scratch/t-portal/message-to-case-study-project.md` (Antonio pastes it there).

## Already decided

- Portal letter: **T** in ANTONIO (index 2: A=0, N=1, T=2).
- Destination = the case study's landing page, served at `public/<project-name>/`. The name is decided by the other project when it is finished, and told to us in its **connection note** (Antonio pastes it here). The brief asks that session to write it.
- The case study keeps its own branding and design (no site palette or font required).
- Connection follows the vc-map recipe: the other repo builds, only the generated output is synced into `public/<name>/`, never edited by hand here.
- Everything shared applies: Reveal choreography, Gravity mode, Tokens, Hero, Enter control, reduced-motion / no-WebGL fallback, Back-button behaviour, manual checklists.

## Decisions (grill, 2026-12-06)

- Build now, while Bash keeps changing: Bash re-syncs into `public/bash/` on its own; the Reveal only needs `bash/`.
- Names: the Reveal is **The Case**; the Destination is **Bash** (`public/bash/`); hash `#case`; `data-dest="case"`.
- Look: inspired by the job-application platform's visual language (lime yellow + black, very bold headings, small spaced capital labels, thick outlines, dashed boxes). No Compass logo, name or copied screens. Font: Bricolage Grotesque 800.
- Burst/background: lime about `#f4f54b`, Reveal-only (not added to the site palette). Idle charge glow on the T: site yellow `#f2b705`.
- Hero: the T flies to the centre and becomes the first letter of **The case.**; "he case." types in after it. Heavy black 3D letters, gently tilting (no full spin). No separate word spelled above it. Phones: two lines (The / case.); wider screens: one line.
- Card: black box like "YOUR MOVE". Label "YOUR MOVE", title "Bash, 2035.", text "Invent a company for 2035. Mine is where AI agents and people build real events. A person answers for every one."
- Enter control: a progress bar, Questions ✓ → Case ② → Interview 1 → Interview 2 → Results (dashed boxes). Only box 2 is live: drag the line from box 1 into it, or tap it. Check mark stamps in, line goes solid, "Opening Bash…", then Bash opens in the same tab (like Norte). Hint: "tick the case →". Showing the case stage publicly is accepted.
- Tokens (A N O N I O B E N T O order), in Bash colours (navy, neon pink, mist): neon "bash" sign (sticker), AI agent robot (3D), voice-note bubble (sticker), disco ball (3D), event ticket (3D), wedding cake (3D), venue floor plan (sticker), Guardian headset (sticker), wallet with padlock (sticker), Sugarloaf (sticker), tennis trophy (sticker). No special behaviours (no songs, no sparkles).
- Reduced motion / no WebGL: flat lime page, "The case." in black text, the card, and the progress bar as a plain link into Bash.
- Permanent: the T Reveal and Bash stay on the site for good.
- No way-back link added to Bash (Antonio's call).
- Gravity mode, Back/Esc/✕, skip-intro, no-JS link (`bash/`): same as the other Reveals.

## Open questions to grill (answered above) (when the project is ready)

- (Decided: the case study may be public.)
- **Is it temporary?** Probably a case study is shown for the selection process only. Keep it up for good, or take it down later? (A removed Destination = delete its block + letter markup + `public/<name>/`.)
- Reveal theme: what colour, word spelled out (e.g. the project's name), card title and summary.
- Tokens (11, in title-letter order A N O N I O B E N T O minus the T): which objects tie to the case study? Flat stickers or some 3D?
- Hero: what does the T become? Pluggable Hero module (`createHero(THREE, { color })`), see About handoff for the contract.
- Enter control: lever (Norte), ribbon (About), or a new one that fits.
- Hint line and idle charge: T gets a charge colour rule in `style.css` like N.
- Does the T conflict with the Norte (N) Reveal visually? Both are about Norte Ventures, so decide how they differ (colour, tone).
- No-JS link for the T (the `<a href>` inside the span) = the project URL.

## How to connect (checklist for later)

- [x] Project finished and its output works as static files under a subpath (relative paths, no leading slash).
- [x] Output synced into `public/<name>/` (check size, tell Antonio first if it adds a lot to the repo; vc-map is 8.2 MB).
- [x] New block in `public/portals/destinations.js` (`letterIndex: 2`, colours, Tokens, Hero, card, Enter control, `url`).
- [x] Letter markup in `public/index.html`: T's span gets `class="portal" data-dest="<name>"` and wraps `<a href="<name>/" tabindex="-1">`; matching hidden link in `.sr-nav`.
- [x] Focus ring + idle charge colour rules for the T in `public/style.css`.
- [x] Token art and Hero code, only if they need new Three.js parts: add to `THREE_PARTS` in `scripts/vendor.js`, then `npm run vendor`.
- [x] Row in the Projects table in `STATUS.md`, plus open items updated.
- [x] ~~A way back to the homepage from the case study~~: not added, Antonio's call (Bash is not changed).
- [x] Antonio's manual checks as tickable `- [ ]` boxes in the tickets.

## Change log

- 2026-12-06: closed. All 9 tickets built; The Case is on the T. Only the final walkthrough (09) is left for Antonio.

- 2026-12-06: grilled; decisions recorded above.

- 2026-12-02: created. Idea documented while the case study is still being built elsewhere.
