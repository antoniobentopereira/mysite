# 06: 3D Tokens, part 1 (disco ball and event ticket)

**What to build:** Two code-built 3D Tokens following the Token contract (`createToken(THREE)` → `{ object, update?, dispose }`, 1-unit box facing the visitor), in Bash colours: a disco ball (sphere of mirror tiles) and an event ticket (thin slab with notched edges and a stub). No special behaviours. See the spec: Tokens.

**Blocked by:** 01

**Status:** ready-for-human (built; waiting for Antonio's manual checks)

- [x] Both fit their 1-unit box, tumble and can be grabbed and flung
- [x] Both clean up on dispose (no leaks on repeated open/close)
- [x] Case portal test still passes

## Manual checks (Antonio)

- [ ] The disco ball reads as a disco ball and catches the light
- [ ] The ticket reads as an event ticket

## Notes (agent, 2026-12-06)

- Code: `public/portals/tokens/case/disco-ball.js` and `ticket.js`, wired into the Case block in `destinations.js`.
- The disco ball's ~300 mirror tiles are one shape, so it stays cheap to draw. That needed two more Three.js parts (`BufferGeometry`, `Float32BufferAttribute`) in the trimmed Three.js. After re-vendoring, `three.min.js` came out about 4 KB smaller than before (the parts were already inside it).
- Both were checked once with a throwaway test: they fit the 1-unit box, clean up, and load with no console errors when The Case opens. The test was then removed, because the spec says no new Token tests.
