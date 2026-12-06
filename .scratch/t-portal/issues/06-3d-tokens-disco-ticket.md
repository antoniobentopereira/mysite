# 06: 3D Tokens, part 1 (disco ball and event ticket)

**What to build:** Two code-built 3D Tokens following the Token contract (`createToken(THREE)` → `{ object, update?, dispose }`, 1-unit box facing the visitor), in Bash colours: a disco ball (sphere of mirror tiles) and an event ticket (thin slab with notched edges and a stub). No special behaviours. See the spec: Tokens.

**Blocked by:** 01

**Status:** ready-for-agent

- [ ] Both fit their 1-unit box, tumble and can be grabbed and flung
- [ ] Both clean up on dispose (no leaks on repeated open/close)
- [ ] Case portal test still passes

## Manual checks (Antonio)

- [ ] The disco ball reads as a disco ball and catches the light
- [ ] The ticket reads as an event ticket
