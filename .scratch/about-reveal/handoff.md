# Handoff: About Reveal (grill later)

Status: built (all 12 tickets, 2026-12-06); waiting on Antonio's read-through and full Chrome run (ticket 12)

Starting point for a future `/mattpocock-skills:grill-with-docs` session on the **About Reveal** (the "A" Portal letter). Keep this file updated during the Norte work whenever a decision there affects About.

Read first: `GLOSSARY.md`, `docs/adr/`, `.scratch/letter-portals/` (Norte spec + tickets), and the prototype in `prototypes/portals/`.

## Already decided

- **The About Reveal *is* the About** for now. The full About page stays "under construction" and is out of scope until Antonio says otherwise. Do not create tickets for it.
- **Enter control**: the ribbon bookmark. Pulling it (or tapping / keyboard) opens Antonio's LinkedIn in a new tab: https://www.linkedin.com/in/antonio-bento-pereira/
- **Hero**: the A becomes a book that spins in and opens (prototype: CSS 3D). In production it must be a real 3D object in the shared Three.js scene (ADR 0002), built in code if possible.
- **Extra book pages** (idea, to grill): one page with photos, one with cool facts, in addition to the "Hi, I'm Antonio" page.
- **Tokens (11)**, in letter order N T O N I O B E N T O:
  basketball, tennis ball, speargun + fish, beer, Djavan (1978) vinyl with the original cover art, Flamengo crest, laptop showing `</>`, green portal swirl (Rick and Morty nod), Hermeto Pascoal bobblehead, hang glider (São Conrado), bento box.
  Antonio has permission for all branded art.
- **3D Tokens**: some About Tokens will be 3D (Hermeto bobblehead is the obvious one; likely a model file). LPs stay 2D. Which others is open.
- **Colours**: About uses the site palette at full strength (prototype burst: lilac, book: red).
- Everything shared with Norte applies: Reveal choreography (burst, chain flip in place, hold, explosion, Hero fly-in), Gravity mode (Zero-g default, Toy box hidden), toon vs. realistic look (chosen: soft realistic), reduced-motion / no-WebGL fallback, Back-button and resize behaviour, manual checklists (Chrome only for now).

## Decided in the grilling session (2026-12-06)

- Text lives in an HTML card styled as a book page (Norte's card slot). The 3D book is the Hero and shows only decorative pages.
- Without JS, A links to LinkedIn. With JS, it opens the About Reveal.
- Three book pages, in this order: Hi, I'm Antonio / Photos / Cool facts.
- 3D Tokens: basketball, tennis ball, beer, bento box, Hermeto bobblehead (built in code; sticker stand-in first, own ticket). The rest are stickers.
- Djavan cover: the exact original art, front and back, supplied by Antonio in `public/portals/tokens/about/`.
- Sound: holding Hermeto or the Djavan vinyl plays a whole song (Antonio supplies the files and has the rights). It fades out on release, resumes where it stopped, loops at the end, plays one song at a time (grabbing the other switches) and stops when the Reveal closes.
- Djavan vinyl is a 3D Token (sleeve with front and back art, disc peeking out). This overrides "LPs stay 2D".
- Flamengo crest: official file from Antonio, given the sticker look.
- Colours: lilac burst, red book, purple shade. The tuning panel (T) gets colour options to try others.
- Ribbon pull: LinkedIn opens in a new tab; the book stays put with a flutter; the ribbon springs back; the Reveal stays open.
- The book does not spin: it stays open, facing the visitor, with a gentle float.
- Page turning: ‹ › arrows, swipe, ← → keys, 3 dots. The 3D book flips a page to match.
- Photos page: 4 photos of Antonio (`photo-1` to `photo-4` in `public/portals/tokens/about/`), converted to WebP at about 40–60 KB each; the originals are replaced, not kept next to them. Look: taped into the book with 4 small strips of tape on the corners, each photo slightly tilted so it looks casual.
- Art files received: `djavan-front.jpeg`, `djavan-back.webp`, `flamengo.svg` (same folder). The Djavan images get shrunk when the vinyl is built.
- Facts page: 5 one-line facts written by Antonio.
- Hi page: simple and inspirational, starting from the prototype draft. Includes a small bio: full name, age, height, weight, lives in.
- Bio values and all page text live in `.scratch/about-reveal/content.md` (birth date 20/01/2000, 1.95 m, 99 kg). The age is worked out from the birth date. Bio shown as a trading-card stat block.
- Songs saved: `public/portals/tokens/about/djavan.mp3` (3.6 MB), `hermeto.mp3` (2.3 MB). A song downloads on the first grab only.
- While playing: Hermeto's head wobbles; the Djavan disc slides halfway out of the sleeve's side and spins.
- Tuning panel (T): About colour presets plus pickers, and page layout options.
- The book opens to a two-page spread; each section (Hi / Photos / Facts) is one spread, so 3 spreads. **This replaces the separate card.**
- Handoff: the 3D book flies in, lands centred and opens; once flat and open, an HTML spread takes over in exactly the same spot (3D book hidden behind it). Page turns and the gentle float happen on the HTML spread. On close it switches back to 3D, closes and flies away.
- Phones: the book opens upward like a notepad (top page + bottom page).
- Default spreads (left / right): Hi = stat block / "Hi, I'm Antonio." + paragraph; Photos = 2 taped photos / 2 taped photos; Facts = title + facts 1–2 / facts 3–5.
- Tuning panel: 2–3 layout variants per spread (e.g. stats side, photo arrangement and tilt amount, list vs handwritten notes) plus paper choice (plain, lined, dotted).
- ABOUT is on the front cover as the book flies in, then spells out above the open book, like NORTE.
- Turning: the right page flips over to the left (on phones the bottom page flips up).
- Idle charge colour for the A: red.
- The open spread is a solid for the Tokens, like Norte's card: Tokens never go behind it but may clip slightly into its edges.
- The 3D-to-HTML handoff is recorded in `docs/adr/0003-about-book-hands-off-to-html.md`.
- Grilling done (2026-12-06). Waiting on Antonio: only the blanks in `content.md` (all art, photos and songs received). Spec written: `.scratch/about-reveal/spec.md` (2026-12-06). 12 tickets written in `.scratch/about-reveal/issues/` (2026-12-06). All 12 built on 2026-12-06; Antonio has passed the manual checks of 01–11. Left: his read-through of every spread and a full Chrome run (ticket 12).
- The ribbon hangs from the bottom of the book, like a bookmark ribbon sewn into a real book.
- Simple version (reduced motion / no 3D): lilac background, the book's spreads, the ribbon; no Tokens, no music.

## Open questions to grill (all answered on 2026-12-06, see above)

- How visitors move between book pages (turn by click / swipe / arrows?) and how many pages.
- Photos: which, how many, size budget, who supplies them.
- Cool facts: who writes them, how many.
- Which About Tokens are 3D, and which need model files vs. code.
- How the Djavan cover and Flamengo crest are sourced (official files) and styled next to drawn Tokens.
- Card / page text (prototype has a draft).
- Book layout on phones (prototype opens upward like a notepad).

## Built in Norte ticket 01 (reuse for About)

- Each Destination is one settings block in `public/portals/destinations.js` (letter index, colours, Tokens, Hero, card, Enter control, URL). About = a new block.
- Portal letter markup: the letter's span gets `class="portal" data-dest="<name>"` and wraps an `<a href="..." tabindex="-1">`; a matching hidden link goes in `.sr-nav` (focus ring on the letter is CSS via `:has()` in `style.css`, one rule per Destination).
- About's no-JS link: needs deciding (LinkedIn? `#about` does nothing without JS).
- Reveal controller (`public/portals/reveal.js`) publishes `data-reveal-phase / -destination / -fallback` on `<html>`.

## Built in Norte ticket 02 (reuse for About)

- Drag-or-tap Enter control: `public/portals/lever.js` (`wireLever(button, onFire)` handles drag threshold, tap, spring-back, Enter/Space). The About ribbon can reuse the same pattern (pull = drag down instead of forward).
- The Reveal builds the Enter control from `enter.kind` in the Destination block; firing calls the controller's launch (phase `leaving`, then go to the Destination URL). About opens LinkedIn in a new tab, so its launch will need a "new tab" variant that stays `open`.
- Back from the Destination: a fresh load of `#…` opens instantly; a page restored from the back/forward cache resumes from `leaving` to `open` and resets the control.

## Built in Norte ticket 03 (reuse for About)

- Idle charge: `public/portals/idle.js` charges any `.title .portal` letter, so the A gets it for free once it is a Portal letter. Its charge colour is `--charge` on the letter (Norte: blue); About needs its own rule in `style.css`.
- Hint line: one shared hint for all portals; opening any portal (About too) dismisses it for good.

## Built in Norte ticket 04 (reuse for About)

- One scene for any Destination: `public/portals/scene.js` reads the Destination block (`color`, `letterIndex`, `tokens[].src`, `hero`). About = new block + its own art; no scene changes needed for flat Tokens.
- The Hero is pluggable code (ticket 07): the Destination block's `hero.src` points to a module (Norte: `public/portals/heroes/norte-3d.js`) exporting `createHero(THREE, { color })` → `{ object, setGrow(g), dispose() }`, plus `letterBounds()` (to fit it over the clicked letter), `BOX` (its square box: size and middle, in its own units), `TILT` (its own turn round the upright axis; the lean back is the `heroTilt` tuning value) and `ARROW_DIR` (launch direction). Built in that box; the scene sizes, flies, flips and lights it (key light top left + warm fill in the burst colour + a code-built photo studio as `scene.environment`, which glossy materials such as the Hero's clear-coat car paint reflect; the About book and 3D Tokens get it for free). Once landed (after the intro + `spinDelay`) the scene spins it round its upright axis at `spinSpeed` (both in the tuning panel); it has no hitbox (Antonio's decision: Tokens drift behind it and stay grabbable). Decide for About whether the book spins too. The About book can follow the same contract; "grow" would be the book opening, and the launch (Enter control fired → Hero leaves the screen, then navigate) may need a book-specific move instead of `ARROW_DIR`.
- Choreography timings are shared (`public/portals/choreography.js`); the HTML stage has a `.reveal-hero` slot the scene flies the Hero to (wide: left; narrow: top).
- Libraries are fetched by `public/portals/libs.js` after idle; Three.js is trimmed: anything new the About scene uses (e.g. lights, extra geometries) must be added to `THREE_PARTS` in `scripts/vendor.js` and re-vendored.

## Built in Norte ticket 06 (reuse for About)

- The tuning panel (`public/portals/tuning.js`, local only) tunes the shared `TIMINGS`, so About gets it for free. Its Replay replays whichever Reveal is open (at rest it opens the first portal link, Norte). If About needs its own values, add sliders to `SLIDERS` there.

## Change log

- 2026-11-26: created from the Norte grilling session.
- 2026-11-26: Norte ticket 01 built; added the reusable pattern above.
- 2026-11-26: Norte ticket 02 built (lever Enter control); notes above.
- 2026-11-26: Norte ticket 03 built (idle charge, hint line); notes above.
- 2026-11-27: Norte ticket 04 built (3D scene and choreography); notes above.
- 2026-11-27: Norte ticket 06 built (local-only tuning panel); notes above.
- 2026-11-27: Norte ticket 07 built (3D N Hero, pluggable Hero module, launch); notes above.
- 2026-11-27: Norte Hero realism pass (clear-coat paint, studio reflections in the shared scene, seams, rivets).
- 2026-11-27: Norte Hero spins once landed (tunable delay and speed); Hero hitbox removed.
- 2026-11-27: Norte ticket 10 built (rocket 3D Token); notes in the ticket 09 section.
- 2026-11-30: Norte phase done (all 11 tickets checked by Antonio). About is next: grill from this file.
- 2026-11-30: Norte ticket 11 built (star mascot 3D Token); notes in the ticket 09 section.
- 2026-11-27: Norte Hero: flat top-left corner, long arrow, Hero module exports BOX, lean back is a tuning value (heroTilt).

## Built in Norte ticket 08 (reuse for About)

- Flat Token stickers: one SVG per Token in `public/portals/tokens/<destination>/`, `viewBox="0 0 100 100"`, under 30 KB. Shared look: a white die-cut edge (`class="sticker-edge"`, the art's silhouette stroked 9 wide), a soft shadow (same silhouette, offset 1.5/2.5, 22 % ink), then the art with a 3 px `#1d1a10` outline. About's drawn Tokens can use the same recipe with About's colours; `tests/norte-tokens.spec.js` shows how to check them.
- The scene draws each sticker as big as it is ever shown (Token or letter size, times screen density), so any SVG stays crisp.

## Built in Norte ticket 09 (reuse for About)

- 3D Tokens: a `kind: 'model'` Token whose `src` is a `.js` module exporting `createToken(THREE)` → `{ object, update?(dt, aim), dispose() }`, built in a box 1 unit wide facing the visitor (contract written at the top of `public/portals/tokens/norte/compass.js`). The scene does the rest for any Destination: flip in from the letter, slow tumble while floating, ease to face the visitor when grabbed, flip back on close, same physics as stickers. A `model` Token whose code isn't written yet can point at a stand-in `.svg`. The Hermeto bobblehead can follow it (a model file would need a loader added to `scripts/vendor.js`).
- `update(dt, aim)` gets `aim.target`, the screen angle from the Token to the lever's ball (Norte's compass needle points at it with `public/portals/needle.js`, a spring-damped pointer). About's Enter control is a ribbon, so anything About wants to aim at it would need the scene to look for the ribbon instead of `.lever-ball`.
- Ticket 10 (rocket): round bodies can be turned from an outline with `LatheGeometry` (now in the trimmed Three.js). A 3D Token can animate itself in `update(dt)` (the rocket's flame flickers). `tests/norte-tokens.spec.js` checks every code-built Token fits its box and cleans up; About can copy it.
- Ticket 11 (star mascot): a flat drawn character becomes 3D as an extruded `Shape` with a rounded bevel (`bevelOffset` = minus `bevelSize` keeps sharp tips from bulging), face parts as flattened spheres on the front. It blinks in `update(dt)`. Same recipe could work for About's flat-ish Tokens.
