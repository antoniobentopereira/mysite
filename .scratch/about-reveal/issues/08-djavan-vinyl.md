# 08: Djavan vinyl

**What to build:** The Djavan (1978) vinyl becomes a 3D Token: a thin square sleeve textured with the real album front cover on one side and the real back cover on the other, with the black disc peeking out of one side. The supplied images (front JPEG, back WebP) are shrunk to small textures (the originals are replaced, not kept). If the trimmed Three.js lacks what's needed for image textures, add it and re-vendor. The module exposes a way to slide the disc out, used by 09.

**Blocked by:** 06

**Status:** ready-for-agent

- [ ] Sleeve shows the exact front and back art as it tumbles
- [ ] Disc peeks out of one side
- [ ] Textures are small (roughly 30–60 KB each); originals replaced
- [ ] Fits its box and disposes cleanly (Token contract test)
- [ ] Any new Three.js parts added to the trimmed build

## Manual checks (Antonio)

- [ ] The cover art is exact and sharp enough
- [ ] It reads as a vinyl record at Token size
