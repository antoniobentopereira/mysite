# 01: The Case, first working path

**What to build:** The T of ANTONIO becomes a Portal letter to Bash. Clicking it (or loading `#case`) opens The Case using the shared choreography: lime burst, the other letters flip into stand-in Tokens (existing stickers are fine), pause, explode into Zero-g. The Hero is a plain stand-in (e.g. a simple extruded T) in the Hero slot. The black "YOUR MOVE" card shows its label, title "Bash, 2035." and line, styled like the application page (lime and black, Bricolage 800, small spaced capitals, thick outlines), with no logo or name of that platform. A plain stand-in "Enter Bash" button opens `bash/` in the same tab (the existing "leave the page" launch). The simple version (reduced motion / no WebGL) shows the lime background, "The case." as black text, the card and the button. See the spec: Destination block, Portal letter markup, routing, card, simple version, testing.

**Blocked by:** None (can start immediately)

**Status:** ready-for-human (agent work done; manual checks left)

- [x] Case Destination block exists (letter index 2, id `case`, lime burst, 11 Token entries in letter order, card content, URL `bash/`)
- [x] Without JS, T is a link to `bash/`; a hidden "The Case: Bash" link sits in the screen-reader nav
- [x] T shows a focus ring when its link is focused, and its idle charge glows in the site yellow
- [x] Clicking T → `open`, destination `case`, hash `#case`; skip works; `/#case` opens directly; Esc, ✕ and Back close it
- [x] Opening The Case dismisses the shared hint line for good
- [x] The card is a hitbox: Tokens bump into it
- [x] Norte and About still work (existing tests pass)
- [x] The small Case portal test from the spec (5 checks), modelled on the Norte portal test

## Manual checks (Antonio)

- [ ] The burst, flip and explosion feel like the other portals, in lime
- [ ] The card looks like the application's "YOUR MOVE" box, without copying its branding
- [ ] The T's yellow idle glow looks right on the homepage
- [ ] Back, ✕ and a shared `#case` link work
