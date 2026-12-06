# 01: About portal, first working path

**What to build:** The first A of ANTONIO becomes a Portal letter to About. Clicking it (or loading `#about`) opens the About Reveal using the shared choreography: lilac burst, the other letters flip into placeholder Tokens (stand-in stickers are fine), pause, explode into Zero-g. ABOUT spells out above a plain HTML spread placed in a new **spread slot** (About has no separate card), showing the Hi page as a trading-card stat block with placeholder text. The ribbon Enter control works by tap or keyboard: it opens LinkedIn in a new tab and the Reveal stays `open` (the controller gains a "new tab" launch next to Norte's "leave the page" launch). The simple version (reduced motion / no WebGL) shows the lilac background, ABOUT, the spread and the ribbon. See the spec: Destination block, Portal letter markup, routing, layout change, ribbon, simple version.

**Blocked by:** None (can start immediately)

**Status:** done

- [x] About Destination block exists (letter index 0, word ABOUT, lilac / red / purple, 11 Tokens in letter order, `enter: { kind: 'ribbon', newTab: true }`, LinkedIn URL)
- [x] Without JS, A is a link to LinkedIn (new tab, `rel="noopener"`); a hidden "About Antonio" link sits in the screen-reader nav
- [x] A shows a focus ring when its link is focused, and its idle charge glows red
- [x] Clicking A → phase `intro` → `open`, destination `about`, hash `#about`; skip works; `/#about` opens directly
- [x] Esc, ✕ and Back return to `rest` with focus on the About link
- [x] Ribbon (tap, Enter, Space) opens LinkedIn in a new tab; phase stays `open`
- [x] Opening About dismisses the shared hint line for good
- [x] Reduced-motion emulation → fallback in use, spread and ribbon work, no WebGL canvas
- [x] Norte still works exactly as before (existing tests pass)
- [x] Playwright tests for all of the above; no console errors

## Manual checks (Antonio)

- [x] The burst, flip and explosion feel like Norte, in lilac
- [x] The A's red idle charge looks right on the homepage
- [x] Pulling the ribbon opens my LinkedIn and the Reveal stays open
