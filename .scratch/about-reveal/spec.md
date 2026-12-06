# Spec: About Reveal (phase 2 of letter portals)

Status: ready-for-agent

Context: `GLOSSARY.md`; ADR 0001 (JS + vendored physics), ADR 0002 (the Reveal is one Three.js scene), ADR 0003 (the About book hands off from 3D to HTML once open). Decisions log: `.scratch/about-reveal/handoff.md`. Page text: `.scratch/about-reveal/content.md`. Shared foundation and conventions: the Norte spec in `.scratch/letter-portals/spec.md`. Feel reference: the About book in the portals prototype.

## Problem Statement

Antonio's homepage has one working Portal letter (the N, into Norte). Nothing on the site says who he is. The full About page is deferred, so right now a visitor curious about the person behind the playground has nowhere to go. He wants the first A of ANTONIO to be that place: a playful, personal moment that feels like flipping through his notebook, full of the things he loves, with a quick way to reach his LinkedIn.

## Solution

The first A of ANTONIO becomes a **Portal letter** to About. Clicking it starts the About **Reveal**, using the same choreography as Norte: a lilac burst, the other letters flip one by one into About **Tokens** (basketball, tennis ball, speargun + fish, beer, Djavan vinyl, Flamengo crest, laptop `</>`, portal swirl, Hermeto bobblehead, hang glider, bento box), pause, then explode and float in Zero-g. The A becomes the **Hero**: a red 3D book with ABOUT on its cover. It flies to the centre and opens into a two-page spread, and ABOUT spells out above it. Once it lies open, a sharp HTML spread takes over in exactly the same spot (ADR 0003). The book holds three spreads (Hi, Photos, Cool facts), turned like real pages. A bookmark ribbon hangs from the bottom of the book. Pulling it (the **Enter control**) opens Antonio's LinkedIn in a new tab while the Reveal stays open. Grabbing the Djavan vinyl or the Hermeto bobblehead plays that artist's song for as long as it is held. Visitors who prefer reduced motion, or have no WebGL, get a simple version: lilac background, ABOUT, the book's spreads and the ribbon.

## User Stories

### Rest state
1. As a visitor, I want the A to look like the other letters at rest, so that the homepage stays calm.
2. As a visitor, I want the A to give the same occasional idle charge as the N, glowing red, so that I sense it is a door too.
3. As a visitor, I want the shared hint line to disappear for good after I open any portal (About included), so that it doesn't nag me.
4. As a reduced-motion visitor, I want no idle charge on the A, so that the page respects my settings.

### Opening the About Reveal
5. As a visitor, I want to click or tap the A to open the About Reveal, so that I can learn who Antonio is.
6. As a keyboard user, I want to Tab to an "About Antonio" link and press Enter to open the Reveal, so that I can use it without a mouse.
7. As a keyboard user, I want the A to show a focus ring when its link is focused, so that I know where I am.
8. As a visitor without JavaScript, I want the A to take me straight to Antonio's LinkedIn, so that the letter still works.
9. As a visitor, I want a lilac colour burst to spread from the A, so that the moment feels big and joyful.
10. As a visitor, I want the other letters to flip one by one into About Tokens, then pause and explode outward, so that it feels like Norte but personal.
11. As a visitor, I want to click during the intro to skip to the open book, so that I'm never stuck waiting.
12. As a visitor sharing a link, I want `#about` to open the About Reveal directly, so that I can send people straight to it.
13. As a visitor, I want Back, Esc and ✕ to close the Reveal and return to ANTONIO BENTO, so that leaving is easy.

### The book (Hero)
14. As a visitor, I want the A to become a small red book that spins in, flies to the centre and opens, so that the Hero is clearly "about" a story.
15. As a visitor, I want to see ABOUT on the front cover as it flies in, so that I know what I'm opening.
16. As a visitor, I want ABOUT to spell out above the open book, like NORTE does, so that the two portals feel like a family.
17. As a visitor, I want the open book to stay facing me with a gentle float instead of spinning, so that I can read it.
18. As a visitor, I want the switch from the 3D book to the readable pages to be invisible, so that it feels like one book.
19. As a visitor, I want the text to be sharp at any screen size, so that reading is comfortable.
20. As a screen-reader user, I want the book's text to be real text, so that I can read the About too.
21. As a visitor, I want the floating Tokens to bump against the open book (sinking slightly into its edges) rather than pass behind it, so that it behaves like Norte's card.
22. As a visitor closing the Reveal, I want the book to close and fly back, so that the exit mirrors the entrance.

### Spreads and page turning
23. As a visitor, I want the book to show two pages at a time (a spread), so that it feels like a real open book.
24. As a visitor, I want three spreads in order (Hi, Photos, Cool facts), so that the About is short and complete.
25. As a visitor, I want ‹ › arrows to turn pages, so that it's obvious how to move.
26. As a phone visitor, I want to swipe to turn pages, so that it feels natural on touch.
27. As a keyboard user, I want ← → to turn pages, so that I can read without a mouse.
28. As a visitor, I want three dots showing which spread I'm on, so that I know how much is left.
29. As a visitor, I want the right page to flip over to the left when I go forward (and back when I go back), so that it feels like a real book.
30. As a phone visitor, I want the book to open upward like a notepad (top page + bottom page), and the bottom page to flip up when I go forward, so that a spread fits my screen.
31. As a reduced-motion visitor, I want pages to change without the flip animation, so that nothing moves unnecessarily.

### Hi spread
32. As a visitor, I want a stat block like the back of a sports trading card (Name, Age, Height, Weight, Lives in), so that I get the facts at a glance.
33. As a visitor, I want the age to always be correct, so that the page never looks out of date (it is worked out from the birth date).
34. As a visitor, I want "Hi, I'm Antonio." and a short, simple, inspirational paragraph, so that I get a feel for the person.

### Photos spread
35. As a visitor, I want four photos of Antonio, two on each page, so that I can see who he is.
36. As a visitor, I want each photo to look taped in with four small strips of tape on the corners and a slight casual tilt, so that it feels like a personal notebook.
37. As a visitor, I want optional short captions under the photos, so that I get the story behind them.
38. As a visitor on a slow connection, I want the photos to be small files, so that the book opens quickly.

### Cool facts spread
39. As a visitor, I want five one-line cool facts, so that I learn something fun quickly.

### Ribbon (Enter control)
40. As a visitor, I want a bookmark ribbon hanging from the bottom of the book, like the ribbon sewn into a real book, so that it's a playful way to go further.
41. As a visitor, I want to pull the ribbon down to open Antonio's LinkedIn in a new tab, so that I can connect with him.
42. As a touch or mouse visitor, I want a simple tap on the ribbon to work too, so that I'm not forced to drag.
43. As a keyboard user, I want to focus the ribbon and press Enter or Space, so that it's operable without a pointer.
44. As a visitor, I want the book to give a small flutter, the ribbon to spring back and the Reveal to stay open after I pull it, so that I can come back and keep reading.
45. As a visitor, I want a short hint ("pull the ribbon ↓"), so that I know it's pullable.

### Tokens
46. As a visitor, I want the eleven About Tokens in letter order (N T O N I O B E N T O): basketball, tennis ball, speargun + fish, beer, Djavan vinyl, Flamengo crest, laptop `</>`, portal swirl, Hermeto bobblehead, hang glider, bento box, so that each says something about Antonio.
47. As a visitor, I want the basketball, tennis ball, beer, bento box, Djavan vinyl and Hermeto bobblehead to be real 3D objects that tumble, so that they feel like toys.
48. As a visitor, I want the other Tokens to be stickers with the same look as Norte's (white die-cut edge, soft shadow, dark outline), so that the Reveal feels consistent.
49. As a visitor, I want the Djavan vinyl to show the album's real front and back covers as it tumbles, so that fans recognise it.
50. As a visitor, I want the Flamengo crest to be the official crest in the sticker look, so that it is unmistakable.
51. As a visitor, I want to grab and fling any Token, so that the Reveal is fun to play with.

### Music
52. As a visitor, I want grabbing the Djavan vinyl to play a Djavan song, so that the Token comes alive.
53. As a visitor, I want grabbing the Hermeto bobblehead to play a Hermeto song, so that it comes alive too.
54. As a visitor, I want the song to fade out when I let go, and continue from where it stopped the next time I grab it, so that it feels like pausing a record.
55. As a visitor, I want the song to loop back to the start when it ends, so that holding it never goes silent.
56. As a visitor, I want only one song at a time, with grabbing the other Token switching songs, so that it never gets noisy.
57. As a visitor, I want the music to stop when the Reveal closes, so that nothing keeps playing on the homepage.
58. As a visitor, I want the vinyl disc to slide halfway out of the sleeve's side and spin while its song plays, so that I see what I hear.
59. As a visitor, I want Hermeto's head to wobble while his song plays, so that the bobblehead dances.
60. As a visitor who never grabs those Tokens, I want the song files not to download, so that I don't waste data.

### Simple version
61. As a reduced-motion visitor, I want a simple About Reveal (lilac background, ABOUT, the book's spreads and the ribbon) with a quick fade, so that I get the content without motion.
62. As a visitor without WebGL, or when the 3D libraries fail to load, I want the same simple version, so that About still works.

### Antonio (owner, local only)
63. As Antonio, I want the tuning panel (T) to offer About colour presets (lilac + red, yellow + blue, green + orange, blue + yellow, purple + lilac) and three colour pickers (background, book, shade), so that I can compare colours live.
64. As Antonio, I want the tuning panel to offer 2–3 layout variants per spread (e.g. stats left or right, photo arrangement and tilt amount, facts as a list or handwritten notes) plus a paper choice (plain, lined, dotted), so that I can pick the look I like.
65. As Antonio, I want Replay in the tuning panel to replay the About Reveal when it is open, so that I can tune its feel.
66. As Antonio, I want my chosen colours and layouts saved as About's real settings once I decide, so that visitors see my picks.
67. As Antonio, I want the visitors' site to never include the tuning panel, so that it stays clean.
68. As Antonio, I want all page text in one place (content.md, then the About settings block), so that editing my bio is easy.

## Implementation Decisions

- **Scope**: the About Reveal on the first A, reusing the Norte foundation (Reveal controller, scene, physics, choreography, idle charge, hint line, tuning panel, fallback). The full About page stays out of scope.
- **Destination block (About)**: a new block next to Norte's: letter index 0, word ABOUT, colours (burst lilac `#b79ae6`, book/accent red `#d6232c`, shade purple `#8e2a9c`), the eleven Tokens in letter order (kind `sticker` or `model`), Hero module, spreads content, Enter control `{ kind: 'ribbon', newTab: true }`, and URL = Antonio's LinkedIn (https://www.linkedin.com/in/antonio-bento-pereira/). Two Token entries also carry a song source.
- **Portal letter markup**: the A's span becomes a Portal letter wrapping a link to LinkedIn (works without JS; opens in a new tab with `rel="noopener"`). A matching hidden "About Antonio" link goes in the screen-reader nav. Focus ring and the red idle charge colour are one CSS rule each, as for Norte.
- **Routing**: `#about` opens the Reveal; same history, Back and direct-load behaviour as `#norte`.
- **Layout change for book Destinations**: About has no separate card. The HTML stage gets a **spread slot** (the book's open area) instead of the card slot: centred, with ABOUT above it. On wide screens it is a two-page spread side by side; on phones it is a notepad (top page + bottom page). The slot is the source of truth for where the open book sits; the scene fits the 3D book into it, the way it fits Norte's Hero into the Hero slot.
- **Hero (About book)**: a 3D book module built in code, following the existing Hero contract (`createHero(THREE, { color })` → `{ object, setGrow(g), dispose() }`, plus `letterBounds`, `BOX`, `TILT`). "Grow" is the book opening (cover swings open; on phones it opens upward). It spins in from the letter's spot, flies to the spread slot and opens. It does **not** spin once landed. The cover shows ABOUT. The launch direction is unused; firing the ribbon triggers a small flutter instead.
- **3D-to-HTML handoff (ADR 0003)**: when the book is fully open and flat, the HTML spread shows in the same spot and the 3D book is hidden. On close, the HTML spread hides, the 3D book reappears open, closes and flies back. Resizing keeps both matched to the slot. The gentle float is a CSS animation on the HTML spread (off for reduced motion).
- **Spreads**: three spreads (Hi / Photos / Facts), each two pages. Defaults (left / right, or top / bottom on phones): Hi = trading-card stat block / "Hi, I'm Antonio." + paragraph; Photos = 2 taped photos / 2 taped photos; Facts = "Cool facts" title + facts 1–2 / facts 3–5. Age is computed on display from the birth date (20/01/2000). Height 1.95 m, weight 99 kg (metric only). Text comes from content.md, copied into the About block when Antonio fills it in; until then, the prototype draft and placeholders.
- **Page turning**: ‹ › buttons, three dots (current spread marked, clickable), swipe on touch, ← → keys while the Reveal is open. Forward flips the right page over to the left (phones: the bottom page flips up); back reverses it. CSS 3D flip on the HTML spread; instant change for reduced motion. The 3D book does not need its own page flip (it is hidden while open). The current spread resets to Hi each time the Reveal opens.
- **Photos**: 4 photos, converted to WebP at roughly 40–60 KB each; the original JPEGs are replaced, not kept. Each is drawn with four small tape strips on the corners and a slight random-looking (but fixed) tilt.
- **Ribbon (Enter control)**: HTML, hanging from the bottom edge of the book (phones: the bottom page), styled like a sewn-in bookmark ribbon, with a "pull the ribbon ↓" hint. It reuses the lever's drag-or-tap pattern with a downward pull; Enter/Space work when focused. Firing opens the URL in a new tab from the pointer/key event (so popup blockers allow it), plays a small book flutter, springs the ribbon back, and keeps the phase `open`. This adds a "new tab" launch to the Reveal controller next to Norte's "leave the page" launch.
- **Tokens**: stickers (speargun + fish, Flamengo crest, laptop `</>`, portal swirl, hang glider) follow the Norte sticker recipe (SVG, 100×100, under 30 KB, white die-cut edge, shadow, dark outline) in About's colours. The Flamengo sticker wraps Antonio's official crest SVG. 3D Tokens follow the existing contract (`createToken(THREE)` → `{ object, update?(dt, aim), dispose() }`, 1-unit box facing the visitor): basketball and tennis ball (spheres with seams), beer (turned from an outline, like the rocket), bento box (box with lid and compartments), Djavan vinyl (thin square sleeve textured with the real front and back covers, the disc peeking out), and Hermeto bobblehead (built in code; starts as a sticker stand-in and gets its own ticket). The Djavan images are shrunk for the texture. Anything new the scene needs from Three.js (e.g. image textures) is added to the trimmed Three.js and re-vendored.
- **Music**: one small music module owned by the Reveal. Grabbing a Token with a song starts or resumes it (fading in); releasing fades it out and pauses it, keeping its position; the song loops at the end; starting one song pauses the other; closing the Reveal stops both and forgets positions. Audio is created on first grab (a user gesture, so browsers allow sound), so song files download only then. The physics grab and release events drive it. 3D Tokens learn whether their song is playing through the `update` input (the `aim` object gains a `playing` flag): the vinyl slides its disc halfway out of the sleeve's side and spins it; Hermeto's head wobbles. Songs: Djavan 3.6 MB, Hermeto 2.3 MB (Antonio has the rights).
- **Physics**: the open spread and the word ABOUT are static hitboxes (like Norte's card and word), shrunk by the existing tightness value, so Tokens bump into the book and may sink slightly into its edges but never pass behind it.
- **Published state**: next to `data-reveal-phase / -destination / -fallback`, the controller publishes the current spread (`hi`, `photos`, `facts`) and the playing song (`djavan`, `hermeto` or none) on the page.
- **Tuning panel (local only)**: a new About section: colour presets and three pickers (background, book, shade), 2–3 layout variants per spread, photo tilt amount, and paper (plain, lined, dotted). Saved in localStorage locally only; Antonio's final picks are then written into the About block. Replay replays the open Reveal (About included).
- **Simple version**: reduced motion, no WebGL or failed library load → lilac background, ABOUT, the HTML spread with page turning and the ribbon, quick fade; no Tokens, no physics, no music.
- **Loading budget**: the first About Reveal stays under about 520 KB compressed (raised from 450 KB at ticket 08, when the Djavan covers took it to ~504 KB), not counting songs (libraries if not yet loaded, Token art, Djavan textures, photos). Photos load when the Reveal opens; songs on first grab.
- **Dependencies**: none new. If image conversion needs a tool, it is a free, dev-only one and Antonio is told what it is.

## Testing Decisions

- **Good tests** check only what a visitor or the browser can observe: links, URL hash, focus, visible elements, the Reveal's published state, network requests. No reaching into module internals.
- **Seam 1: the homepage as a visitor sees it** (Playwright, headless Chrome), extending the existing Norte portal test:
  - The A's link points to LinkedIn; the hidden nav link is labelled "About Antonio".
  - Clicking A → phase `intro` → `open`, destination `about`, hash `#about`; skip reaches `open`.
  - Esc, ✕ and Back each return to `rest` with focus on the About link; loading `/#about` opens it.
  - Spread state starts at `hi`; ›, → and the dots move through `photos` and `facts`; ‹ and ← go back; the matching text and the four photos are visible.
  - The ribbon (keyboard) opens LinkedIn in a new tab; the phase stays `open`.
  - Reduced-motion emulation → fallback in use, the spread and ribbon still work, no WebGL canvas.
  - The song files are not requested unless a Token is grabbed; first-Reveal transfer stays under the budget.
  - The tuning panel's About section exists locally and is absent on a non-local hostname.
  - No console errors during open, page turns and close.
  - Music (grab → playing state, release → none, close → none) is checked if grabbing can be simulated reliably; otherwise it is a manual check.
- **Seam 2: the Token contract** (extending the Norte Tokens test): every code-built About Token fits its 1-unit box and cleans up on dispose; every sticker SVG meets the size and recipe rules.
- **Prior art**: the Norte portal test and the Norte Tokens test.
- **Manual checks per ticket** (Chrome only for now; Antonio tests Safari and phones later), written as checkboxes in each ticket: the book's flight and opening, the invisible handoff, the float, the page flip feel, tape and tilt, trading-card stat block, the ribbon pull and flutter, each Token's look, the disc sliding out and spinning, Hermeto's wobble, music fade and switch, colour presets and layout variants.

## Out of Scope

- The full About page (deferred until Antonio asks).
- Keyboard or screen-reader access to the music (it is a bonus tied to grabbing Tokens).
- A visible gravity toggle (Toy box stays hidden).
- Portals on any other letter.
- Safari and real-phone testing (Antonio tests later).
- A 3D page flip on the book itself.

## Further Notes

- Art and media received in the About Tokens folder: `djavan-front.jpeg`, `djavan-back.webp`, `flamengo.svg`, `photo-1` to `photo-4`, `djavan.mp3`, `hermeto.mp3`. Antonio has the rights to all branded art and songs.
- Still waiting on Antonio: full name, where he lives, the paragraph, photo captions and the five facts (content.md). Tickets can use placeholders until then.
- Repo growth: the songs add about 6 MB. They are within the agreed 4 MB-per-file limit.
- Everything in content.md and on the site is public (public repo).
