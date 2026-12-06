# 11: Tuning panel: About colours and layouts

**What to build:** A new About section in the local-only tuning panel (T toggles). Colours: presets (lilac + red, yellow + blue, green + orange, blue + yellow, purple + lilac) plus three pickers (background, book, shade), recolouring the burst, the 3D book, the HTML spread and the word live. Layouts: 2–3 variants per spread (e.g. Hi with the stats left or right; photo arrangement; facts as a list or handwritten notes), photo tilt amount, and paper (plain, lined, dotted). Saved in localStorage locally only. Replay replays the open About Reveal.

**Blocked by:** 03, 05

**Status:** ready-for-human (manual checks below)

- [x] Colour presets and pickers recolour everything live
- [x] Layout variants per spread, tilt amount and paper choice work live
- [x] Choices persist locally after reload
- [x] Panel absent on a non-local hostname (existing test still passes)
- [x] Replay works for About

## Manual checks (Antonio)

Run `node tests/serve.js`, open About, unfold Tuning: the About section is at the bottom. Layout choices: Hi (stats left / right), Photos (side by side / overlapping / staggered), Facts (numbered list / handwritten notes), Paper (plain / lined / dotted), Photo tilt (0 = straight, 1 = now). Reset clears the About choices too. Save does not touch them: tell me the winners and I write them into the About block (ticket 12).


- [ ] Try the colour presets and pick a winner
- [ ] Try the layouts and paper and pick winners
