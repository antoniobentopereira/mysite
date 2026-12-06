# Spec: The Case (the T Reveal, into Bash)

Status: ready-for-agent

Context: `GLOSSARY.md` (Portal letter, Destination, Reveal, Hero, Enter control, Token, Gravity mode, The Case, Bash); ADR 0001 (JS + vendored physics), ADR 0002 (the Reveal is one Three.js scene). Decisions log: `.scratch/t-portal/handoff.md` (grilled 2026-12-06). Shared foundation and conventions: the Norte spec (`.scratch/letter-portals/spec.md`) and the About spec (`.scratch/about-reveal/spec.md`).

## Problem Statement

Antonio built Bash, his answer to the Norte job-application case: an imagined 2035 company where AI agents and people build real events. It is already on the site at `bash/`, but the T of ANTONIO is only a plain link to it. Arriving there cold, a visitor has no idea why this company exists, that it was a case for a job application, or that it is imagined for 2035. The other two Portal letters (N and A) open a playful Reveal first; the T doesn't, so it feels unfinished and out of family.

## Solution

The T of ANTONIO becomes a **Portal letter** whose **Reveal** is **The Case**: the moment before entering **Bash**. It is styled after the application platform where Antonio received the case (lime yellow and black, very bold headings, small spaced capital labels, thick outlines, dashed boxes), with none of that platform's branding. Clicking the T starts the usual choreography: a lime burst, the other letters flip one by one into Bash **Tokens** (neon "bash" sign, agent robot, voice note, disco ball, ticket, wedding cake, floor plan, Guardian headset, wallet, Sugarloaf, tennis trophy), pause, then explode into Zero-g. The T becomes the **Hero**: it flies to the centre and becomes the first letter of **The case.**, typed out in heavy black 3D letters that tilt gently. A black "YOUR MOVE" card introduces Bash. The **Enter control** is a progress bar (Questions ✓ → Case ② → Interview 1 → Interview 2 → Results); ticking the Case box stamps a check, fills the line and opens Bash in the same tab. Visitors who prefer reduced motion, or have no WebGL, get a flat version: lime page, "The case." in black text, the card and a plain link into Bash. It stays on the site for good.

## User Stories

### Rest state
1. As a visitor, I want the T to look like the other letters at rest, so that the homepage stays calm.
2. As a visitor, I want the T to give the same occasional idle charge as the N and the A, glowing in the site's yellow, so that I sense it is a door too.
3. As a visitor, I want the shared hint line to disappear for good after I open any portal (The Case included), so that it doesn't nag me.
4. As a reduced-motion visitor, I want no idle charge on the T, so that the page respects my settings.

### Opening The Case
5. As a visitor, I want to click or tap the T to open The Case, so that I can see what Antonio built for the case.
6. As a keyboard user, I want to Tab to a link named for The Case and press Enter to open the Reveal, so that I can use it without a mouse.
7. As a keyboard user, I want the T to show a focus ring when its link is focused, so that I know where I am.
8. As a visitor without JavaScript, I want the T to take me straight to Bash, so that the letter still works.
9. As a visitor, I want a lime-yellow burst to spread from the T, so that the moment feels big and clearly different from Norte's brown and About's lilac.
10. As a visitor, I want the other letters to flip one by one into Bash Tokens, then pause and explode outward, so that it feels like the same family as the other portals.
11. As a visitor, I want to click during the intro to skip to the end state, so that I'm never stuck waiting.
12. As a visitor sharing a link, I want `#case` to open The Case directly, so that I can send people straight to it.
13. As a visitor, I want Back, Esc and ✕ to close the Reveal and return to ANTONIO BENTO, so that leaving is easy.
14. As a visitor, I want the Tokens to float in Zero-g and be grabbable and flingable, like in the other Reveals, so that it is fun to play with.

### Look
15. As a visitor, I want the Reveal to look like a job-application page (lime background, black ink, very bold headings, small spaced capital labels, thick outlines, dashed boxes), so that I understand this was a case from a selection process.
16. As a visitor, I want the headings in the site's own font at its heaviest weight, so that it still feels part of Antonio's site.
17. As Antonio, I want no logo, name or copied screen of the application platform, so that the Reveal is clearly inspired by it and never passes for it.

### The Hero: "The case."
18. As a visitor, I want the T to leave its spot, fly to the centre and land as the first letter of a heading, so that the chosen letter visibly becomes the Hero.
19. As a visitor, I want "he case." to type in after the T, letter by letter, so that the heading reads **The case.**
20. As a visitor, I want the heading's letters to be heavy, solid, black 3D letters, so that the Hero feels like an object, not just text.
21. As a visitor, I want the heading to tilt gently once landed (not spin), so that I can always read it.
22. As a phone visitor, I want the heading on two lines (The / case.), large, so that it stays readable on a small screen.
23. As a desktop visitor, I want the heading on one line, so that it reads like the page title it imitates.
24. As a screen-reader user, I want the heading "The case." available as real text, so that I know where I am.
25. As a visitor, I want the floating Tokens to bump against the heading and the card rather than pass behind them, so that it behaves like the other Reveals.
26. As a visitor closing the Reveal, I want "case." to un-type and the T to fly back to its spot, so that the exit mirrors the entrance.

### The card
27. As a visitor, I want a black card with a small yellow "YOUR MOVE" label, so that it feels like the next step of an application.
28. As a visitor, I want the card's title "Bash, 2035." in big yellow letters, so that I know what I'm about to enter.
29. As a visitor, I want one short line ("Invent a company for 2035. Mine is where AI agents and people build real events. A person answers for every one."), so that I understand Bash in a few seconds.

### The progress bar (Enter control)
30. As a visitor, I want a progress bar with five steps (Questions, Case, Interview 1, Interview 2, Results), so that the way in looks like the application's own progress.
31. As a visitor, I want Questions already ticked and Case shown as the current step (②), so that I see where Antonio is.
32. As a visitor, I want the steps after Case to stay dashed and do nothing, so that only one action is possible.
33. As a visitor, I want a short hint ("tick the case →"), so that I know what to do.
34. As a mouse or touch visitor, I want to drag the line from Questions into the Case box, so that it feels playful.
35. As a mouse or touch visitor, I want a simple tap on the Case box to work too, so that I'm not forced to drag.
36. As a keyboard user, I want to focus the Case step and press Enter or Space, so that it works without a pointer.
37. As a visitor, I want a check mark to stamp into the Case box and the line to go solid when I tick it, so that the action feels satisfying.
38. As a visitor, I want a short "Opening Bash…" before I leave, so that I know what's happening.
39. As a visitor, I want Bash to open in the same tab, like Norte, so that it feels part of the site.
40. As a visitor who comes back with Back from Bash, I want the homepage (or The Case) to work normally, so that I'm not stuck.

### Tokens
41. As a visitor, I want eleven Bash Tokens in letter order (A N O N I O B E N T O): neon "bash" sign, AI agent robot, voice-note bubble, disco ball, event ticket, wedding cake, venue floor plan, Guardian headset, wallet with padlock, Sugarloaf, tennis trophy, so that each says something about Bash.
42. As a visitor, I want the agent robot, disco ball, ticket and wedding cake to be real 3D objects that tumble, so that they feel like toys.
43. As a visitor, I want the other seven to be stickers with the same look as Norte's and About's (white die-cut edge, soft shadow, dark outline), so that the Reveal feels consistent.
44. As a visitor, I want the Tokens in Bash's colours (navy, neon pink, mist blue), so that they stand out on the yellow and hint at where I'm going.
45. As a visitor, I want no special Token behaviours (no songs, no sparkles), so that the Reveal stays simple.

### Simple version
46. As a reduced-motion visitor, I want a flat lime page with "The case." in black text, the card and the progress bar as a plain link into Bash, with no moving parts, so that I get the content without motion.
47. As a visitor without WebGL, or whose libraries fail to load, I want the same simple version, so that the T always works.

### Performance and quality
48. As a visitor on a slow connection, I want the first Reveal to stay light, so that it opens quickly.
49. As Antonio, I want no console errors when opening, playing and closing, so that the site feels solid.
50. As Antonio, I want The Case's colours tunable in the local tuning panel, so that I can pick the final shades by eye.
51. As Antonio, I want the T Reveal and Bash to stay on the site permanently, so that the work keeps showing what I can build.

## Implementation Decisions

- **Scope**: The Case on the T (letter index 2), reusing the shared foundation (Reveal controller, scene, physics, choreography, idle charge, hint line, tuning panel, simple version). Bash itself is not touched; it keeps re-syncing into its own folder from its own project.
- **Destination block (The Case)**: a new block next to Norte's and About's: letter index 2, destination id `case`, title for the link "The Case: Bash", colours (burst/background lime about `#f4f54b`, ink black, card black with yellow text), the eleven Tokens in letter order (kind `sticker` or `model`), Hero module, card content (label, title, line), Enter control `{ kind: 'progress', steps, current, label }`, URL `bash/`. No separate spelled-out word: the Hero is the word.
- **Portal letter markup**: the T's span becomes a Portal letter (`data-dest="case"`) wrapping the existing link to `bash/` (works without JS). A matching hidden link in the screen-reader nav. Focus ring and the yellow idle charge (`#f2b705`, the site's yellow; the lime would vanish on the light background) are one CSS rule each, as for N and A.
- **Routing**: `#case` opens the Reveal; same history, Back and direct-load behaviour as `#norte` and `#about`.
- **Hero ("The case.")**: a Hero module built in code following the existing contract (`createHero(THREE, { color })` → `{ object, setGrow(g), dispose() }`, plus `letterBounds`, `BOX`, `TILT`). The letters are solid, extruded black 3D glyphs of Bricolage Grotesque 800. Only the glyphs needed (T h e c a s .) are converted once, at development time, from the font into a small outline data file the module reads; the full font is never shipped to the scene. `letterBounds` is the T alone, so the flight starts from the real title letter. "Grow" types the heading in: 0 = the T alone, 1 = "The case." complete, letters appearing in order. Landed, it tilts gently (no spin). It has a hitbox (like Norte's card), so Tokens bump into it. The Hero supports two layouts, one line and two lines (The / case.), chosen from the Hero slot's shape; the HTML stage's Hero slot is the source of truth for size and place, as for Norte. On close, grow runs back to 0 and the T flies home.
- **Readable heading**: the heading "The case." is also real text in the HTML stage (visually hidden while the 3D Hero shows; visible in the simple version), so screen readers get it.
- **Card**: HTML in the card slot, styled like the application's black "YOUR MOVE" box: small spaced yellow label, big yellow title in Bricolage 800, one white line. It is a static hitbox, as for Norte.
- **Progress bar (Enter control)**: a new HTML Enter control under the card's text (inside or right below the card, whichever reads best; settled in its ticket). Five steps; step 1 drawn ticked with a solid line to step 2; step 2 the current step (number in a solid box); steps 3–5 dashed boxes joined by a dashed line, inert. Only step 2 is a control (a button labelled for entering Bash), with the hint "tick the case →". It reuses the lever's drag-or-tap pattern, horizontally: drag the line end from step 1 into step 2 past a threshold, or tap step 2; Enter/Space when focused. Firing: the check mark stamps into box 2, the line goes solid, "Opening Bash…" shows, then the existing "leave the page" launch (same tab, like Norte's lever). Reduced motion: no stamp animation, straight to the launch.
- **Tokens**: stickers (neon "bash" sign, voice-note bubble, venue floor plan, Guardian headset, wallet with padlock, Sugarloaf, tennis trophy) follow the Norte sticker recipe (SVG, 100×100, under 30 KB, white die-cut edge, shadow, dark outline) in Bash's colours (navy `#0E1632`, neon pink/Bash red `#E0193F`, mist `#C3D3EC`, world blue `#4C97DE`). The neon sign is an outline "bash" in pink on navy, drawn as shapes (no font file). 3D Tokens follow the existing contract (`createToken(THREE)` → `{ object, update?(dt, aim), dispose() }`, 1-unit box facing the visitor): agent robot, disco ball (sphere of mirror tiles), event ticket (thin slab with notched edges and a stub), wedding cake (stacked tiers turned from an outline, like the rocket). No songs or special behaviours.
- **Physics**: the Hero heading and the card are hitboxes, shrunk by the existing tightness value, so Tokens bump and may sink slightly into the edges but never pass behind. Gravity mode: Zero-g, as for the others.
- **Published state**: the controller publishes `data-reveal-destination="case"` with the usual phase and fallback attributes. Nothing new is needed.
- **Tuning panel (local only)**: a Case section with colour pickers (background lime, card, Token accent). Saved locally; Antonio's final picks are written into the Case block. Replay replays the open Reveal.
- **Simple version**: reduced motion, no WebGL or failed library load → lime background, "The case." as black HTML text, the card, and the progress bar where step 2 is a plain link to `bash/` (tap = go). Quick fade. No Tokens, no physics.
- **Loading budget**: the first Case Reveal stays under about 300 KB compressed, like Norte's first Reveal (libraries if not yet loaded, Token art, the glyph data). Bash's own files are not counted (they load only after entering).
- **Dependencies**: none at runtime. Converting the glyphs may use a free, dev-only font tool (e.g. opentype.js) run once; Antonio is told what it is. If the Hero needs extra Three.js parts, they are added to the trimmed Three.js and re-vendored.
- **No Bash changes**: no way-back link is added to Bash (Antonio's call). `public/bash/` is never edited by hand.

## Testing Decisions

- **Minimal tests** (Antonio's call): only the few checks that catch a broken portal. Everything about looks and feel is a manual check.
- **Good tests** check only what a visitor or the browser can observe (links, URL hash, the Reveal's published state). No reaching into module internals.
- **One seam: the homepage as a visitor sees it** (Playwright, headless Chrome), one small Case portal test modelled on the Norte portal test:
  - Without JS, the T is a link to `bash/`.
  - Clicking T reaches phase `open` with destination `case` and hash `#case`; Esc returns to `rest`.
  - Activating the Case step (keyboard) navigates to `bash/`.
  - Reduced-motion emulation → fallback in use, and the Case step still goes to `bash/`.
  - No console errors during open and close.
- No new Token, Hero, budget or tuning-panel tests.
- **Prior art**: the Norte portal test.
- **Manual checks per ticket** (Chrome only for now; Antonio tests Safari and phones later), written as tickable checkboxes in each ticket: the burst colour, the T's flight and the typing-in, the gentle tilt, the two-line phone layout, the card's look, the progress bar drag and stamp, "Opening Bash…", Back/✕/`#case`, each Token's look, the idle glow, the simple version, overall "inspired by, not a copy".

## Out of Scope

- Any change to Bash itself (including a way back to the homepage).
- The application platform's logo, name or exact screens.
- Token specials (songs, sparkles).
- A visible gravity toggle.
- Portals on any other letter.
- Safari and real-phone testing (Antonio tests later).
- Taking The Case down later (it is permanent).

## Further Notes

- Showing publicly that Antonio is at the case stage of a Norte application is accepted.
- Bash is 16 MB and already committed; this Reveal adds only small files (SVG stickers, Token and Hero code, glyph data).
- Bash's brand (for Token colours): lowercase "bash" coral-pink neon outline on deep navy `#0E1632`; deep blue `#255191`, world blue `#4C97DE`, mist `#C3D3EC`, paper `#F6F8FC`, Bash red `#E0193F`.
- Everything here is public (public repo).
