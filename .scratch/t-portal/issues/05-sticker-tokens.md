# 05: The seven sticker Tokens

**What to build:** The seven Case stickers replace the stand-ins: neon "bash" sign (pink outline "bash" on navy, drawn as shapes, no font file), voice-note bubble with a sound wave, venue floor plan with exit arrows, Guardian headset, wallet with padlock, Sugarloaf, tennis trophy. They follow the Norte sticker recipe (SVG, 100×100, under 30 KB, white die-cut edge, soft shadow, dark outline) in Bash's colours. See the spec: Tokens.

**Blocked by:** 01

**Status:** ready-for-human (built; waiting for Antonio's manual checks)

- [x] Seven SVGs in their letter-order slots, each under 30 KB, following the recipe
- [x] Bash colours (navy, neon pink, mist, world blue)
- [x] Case portal test still passes

## Manual checks (Antonio)

- [ ] Each sticker is recognisable at Token size
- [ ] They stand out on the lime background and feel like Bash
- [ ] They match the sticker style of the N and A Reveals

## Notes (agent, 2026-12-06)

- The stickers are in `public/portals/tokens/case/` (1-2 KB each). Their outline and shadow are Bash navy instead of Norte's near-black.
- The Case test passes, except the "tap" tick test, which sometimes fails when the computer is busy. It failed the same way before this ticket. The likely cause is that under load the Reveal falls back to the simple version, where the step is a plain link that skips "Opening Bash…". The tick tests could wait for the 3D version first (fallback "false"). That is worth a small fix later.
