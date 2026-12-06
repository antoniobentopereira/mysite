# 03: The Hero, "The case." (one line)

**What to build:** Replace the stand-in Hero with "The case." in heavy, solid black 3D letters of Bricolage Grotesque 800. Only the needed glyphs (T h e c a s .) are converted once at development time into a small outline data file (a free dev-only tool such as opentype.js; tell Antonio what it is). The module follows the Hero contract (`createHero`, `setGrow`, `dispose`, `letterBounds`, `BOX`, `TILT`): `letterBounds` is the T alone, so the T flies from its title spot to the centre; grow types "he case." in after it, letter by letter; landed, it tilts gently (no spin); it is a hitbox so Tokens bump into it; on close, grow runs back to 0 and the T flies home. One-line layout here. See the spec: Hero.

**Blocked by:** 01

**Status:** ready-for-agent

- [ ] Glyph data is small and committed; the full font is not shipped to the scene
- [ ] The T flies from its spot and "he case." types in
- [ ] Gentle tilt once landed, no spin
- [ ] Tokens bump into the heading and never pass behind it
- [ ] Close reverses: letters un-type, the T flies home
- [ ] Any new Three.js parts are added to the trimmed build and re-vendored
- [ ] Case portal test still passes; no console errors

## Manual checks (Antonio)

- [ ] The letters look heavy and solid, clearly Bricolage
- [ ] The flight and typing-in feel good
- [ ] The tilt is gentle and the heading is always readable
