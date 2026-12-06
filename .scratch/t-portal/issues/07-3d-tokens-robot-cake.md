# 07: 3D Tokens, part 2 (agent robot and wedding cake)

**What to build:** Two code-built 3D Tokens following the Token contract, in Bash colours: a friendly AI agent robot, and a wedding cake (stacked tiers turned from an outline, like the rocket). No special behaviours. See the spec: Tokens.

**Blocked by:** 01

**Status:** ready-for-human (built; waiting for Antonio's manual checks)

- [x] Both fit their 1-unit box, tumble and can be grabbed and flung
- [x] Both clean up on dispose
- [x] Case portal test still passes

## Manual checks (Antonio)

- [ ] The robot reads as an AI agent and feels friendly
- [ ] The cake reads as a wedding cake

## Notes (agent, 2026-12-06)

- Code: `public/portals/tokens/case/robot.js` and `cake.js`, wired into the Case block in `destinations.js` (the stand-in stickers are gone).
- Robot: mist head with a navy face screen, glowing blue eyes, pink smile and cheeks, antenna with a pink ball, blue body with a pink AI sparkle, one arm waving.
- Cake: three white tiers turned from one outline (like the rocket), pink ribbons, mist pearls, navy board, pink heart on top.
- Checked once with a throwaway test (fit the 1-unit box, every part disposed once, The Case opens with no errors), then removed: the spec says no new Token tests. No new Three.js parts needed.
