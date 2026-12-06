# 08: Djavan vinyl

**What to build:** The Djavan (1978) vinyl becomes a 3D Token: a thin square sleeve textured with the real album front cover on one side and the real back cover on the other, with the black disc peeking out of one side. The supplied images (front JPEG, back WebP) are shrunk to small textures (the originals are replaced, not kept). If the trimmed Three.js lacks what's needed for image textures, add it and re-vendor. The module exposes a way to slide the disc out, used by 09.

**Blocked by:** 06

**Status:** ready-for-human (manual checks below)

- [x] Sleeve shows the exact front and back art as it tumbles
- [x] Disc peeks out of one side
- [x] Textures are small (roughly 30–60 KB each); originals replaced (512 px WebP: front 35 KB, back 26 KB)
- [x] Fits its box and disposes cleanly (Token contract test)
- [x] Any new Three.js parts added to the trimmed build (`Texture`, +14 bytes)

For 09: the Token has `slideDisc(amount)` (0 resting, 1 halfway out of the sleeve). Spin the disc in `update`.

Budget: the covers took the first About Reveal to ~492 KB compressed, so its limit was raised from 450 to 520 KB (Antonio's call; spec and test updated).

## Manual checks (Antonio)

- [ ] The cover art is exact and sharp enough
- [ ] It reads as a vinyl record at Token size
