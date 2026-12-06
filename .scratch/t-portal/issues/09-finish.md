# 09: Finish

**What to build:** Antonio's final colour picks from the tuning panel are written into the Case block. STATUS.md is updated (T portal done, Bash row in the Projects table, parked items removed), and the handoff notes are closed. A full end-to-end walkthrough for Antonio.

**Blocked by:** 02, 03, 04, 05, 06, 07, 08

**Status:** ready-for-human (built; waiting for Antonio's final walkthrough)

- [x] Final colours written into the Case block
- [x] STATUS.md and the handoff updated
- [x] All tests pass (`npm test`)

## Manual checks (Antonio)

- [ ] Full run: idle glow → click T → burst, flip, explode → "The case." types in → card → tick the case → Bash opens
- [ ] Back from Bash, ✕, Esc and `#case` work
- [ ] Simple version (reduced motion) works
- [ ] Phone-sized window looks right
- [ ] Overall: clearly inspired by the application page, not a copy

## Notes (agent, 2026-12-06)

- Colours: Antonio kept the current ones (lime `#f4f54b`, black card, black Hero), so the Case block is unchanged.
- The homepage title test failed since the handwritten notes went inside the title. Fixed (Antonio's call) by checking the 12 title letters themselves; the notes are not letters and are hidden from screen readers.
- `npm test` (one worker): all 155 pass.
- STATUS.md: The Case marked built, Bash row added to Projects (about 34 MB), the in-progress item removed. Handoff closed.
