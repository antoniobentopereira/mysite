# 08: Case colours in the local tuning panel

**What to build:** A Case section in the local-only tuning panel with colour pickers for the background lime, the card, and the Hero (decided 2026-12-06: Hero instead of a Token accent, since the Tokens' colours are baked into each sticker and model). Changes apply live and are saved locally (localStorage); Replay replays the open Reveal. The panel never appears on the official site. See the spec: Tuning panel.

**Blocked by:** 01

**Status:** ready-for-human (built; waiting for Antonio's manual checks)

- [x] Case section with three pickers, applied live
- [x] Saved locally; absent on a non-local hostname
- [x] Case portal test still passes

## Manual checks (Antonio)

- [ ] Picking colours locally changes The Case as expected
- [ ] My picks survive a reload

## Notes (agent, 2026-12-06)

- Code: `public/portals/tuning.js` (new "The Case" section; the colour picker row is now shared with About) and `tuning.css` (the section class is now `tune-section`).
- Pickers: Background (`color`: page, burst, card text, progress bar), Card (`shade`: card and its progress bar ink), Hero (`accent`: the 3D "The case."). Saved in this browser under `portal-tune-case`; Reset clears it.
- To make the picks final: copy them into the Case block in `destinations.js` (by hand, like About).
- Checked once with a throwaway test (live change, survives reload, Replay works, no errors), then removed: the spec says no new tuning-panel tests.
