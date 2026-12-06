# 05: The 3D book Hero and handoff

**What to build:** The A becomes the About Hero: a red 3D book built in code, following the existing Hero contract ("grow" = the book opening; on phones it opens upward). ABOUT is on its front cover. It spins in from the letter's spot, flies to the spread slot and opens; it does not spin once landed. When it is fully open and flat, the HTML spread takes over in exactly the same spot and the 3D book hides (ADR 0003). The HTML spread then floats gently (CSS, off for reduced motion). On close, the HTML spread hides, the 3D book reappears open, closes and flies back. Resizing keeps both matched to the slot. The open spread and the word ABOUT become static hitboxes, so Tokens bump into the book (sinking slightly into its edges) and never go behind it.

**Blocked by:** 02

**Status:** ready-for-human (manual checks below)

- [x] Book Hero module built in code, red, ABOUT on the cover, fits its box
- [x] Spins in, flies to the spread slot, opens (wide: sideways; phones: upward); no spin once landed
- [x] Handoff to the HTML spread at the same size and position; reverse on close
- [x] Gentle float on the open spread; none for reduced motion
- [x] Spread and word are physics solids; Tokens can't pass behind the book
- [x] Resize while open keeps the book and the HTML spread lined up
- [x] Any new Three.js parts added to the trimmed build and re-vendored
- [x] Existing tests pass; no console errors

## Manual checks (Antonio)

- [ ] The book's flight and opening feel good
- [ ] I can't see the switch from 3D to HTML
- [ ] The close looks like the entrance played backwards
- [ ] Tokens bump into the book nicely
