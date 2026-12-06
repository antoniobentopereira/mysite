# 04: The Hero on phones, and its readable text

**What to build:** On small screens the Hero heading sits on two lines (The / case.), large; on wider screens one line. The layout is chosen from the Hero slot's shape, which stays the source of truth for size and place, and it switches correctly on resize and rotation. The heading "The case." also exists as real text in the HTML stage (visually hidden while the 3D Hero shows), so screen readers get it. See the spec: Hero, Readable heading.

**Blocked by:** 03

**Status:** ready-for-human (built; waiting for Antonio's manual checks)

- [x] Two lines on narrow screens, one line on wide ones; resize switches cleanly
- [x] Hitbox matches the layout in use
- [x] "The case." is in the page as real text
- [x] Case portal test still passes

## Manual checks (Antonio)

- [ ] On a narrow window (phone size) the two lines are big and readable
- [ ] The card and progress bar still fit under the heading on a phone-sized window

## Notes (agent, 2026-12-06)

- `heroes/case-heading.js` has two layouts; `fit()` picks whichever makes the letters bigger in the Hero slot, and moves the letters, the T's start spot and the hitbox with it. Resize re-picks (checked 390x844 two lines, 1280x800 one line, 360x640 two lines).
- The real-text heading already existed (ticket 01); the Case test now also checks it in the 3D Reveal.
- No hysteresis: at the exact width where both layouts are equal, a resize could flip it. Unlikely in practice.
