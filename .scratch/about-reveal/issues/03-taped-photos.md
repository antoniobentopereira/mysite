# 03: Taped photos

**What to build:** The Photos spread shows Antonio's 4 photos, two per page, each taped into the book with four small strips of tape on the corners and a slight, fixed, casual tilt. Optional captions under them (from content.md). The originals in the About Tokens folder are converted to WebP at roughly 40–60 KB each and the original JPEGs are removed (not kept next to them). Photos load when the Reveal opens. Add a test that the first About Reveal stays under about 450 KB compressed, not counting songs.

**Blocked by:** 02

**Status:** done

- [x] 4 WebP photos, each roughly 40–60 KB; originals removed
- [x] Tape on four corners, slight tilt, two per page (wide and phone)
- [x] Captions show when present, nothing when empty
- [x] Photos have useful alt text
- [x] Budget test: first About Reveal under ~450 KB compressed, songs excluded (413 KB at ticket 03)
- [x] If a conversion tool is needed: free, dev-only, and Antonio is told what it is (none added: converted once with the Chrome the tests already use)

## Manual checks (Antonio)

- [x] The photos look casually taped in, not stiff
- [x] The photos look sharp enough at their size
- [x] The crop is OK (each photo is trimmed to a 3:4 frame; photo 1 and the photo 3 collage lose a bit of top and bottom)
- [x] The alt text is right (`public/portals/destinations.js`): photo 1 "friends and family", photo 3 "the sea off Rio"
