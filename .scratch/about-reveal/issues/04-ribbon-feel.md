# 04: Ribbon feel

**What to build:** The ribbon becomes a real bookmark ribbon hanging from the bottom edge of the book (phones: the bottom page), like the ribbon sewn into a hardback. Visitors pull it down to fire, reusing the lever's drag-or-tap pattern (drag threshold, tap, spring-back, Enter/Space) with a downward pull. A small hint reads "pull the ribbon ↓". Firing opens LinkedIn in a new tab (from the pointer/key event so popup blockers allow it), the book gives a small flutter, the ribbon springs back and the Reveal stays open.

**Blocked by:** 01

**Status:** done

- [x] Ribbon hangs from the bottom of the book on wide screens and phones
- [x] Drag down past the threshold fires; a short drag springs back without firing; tap fires (fires when let go past the threshold, not mid-drag, so popup blockers allow it)
- [x] Keyboard (Enter / Space) fires; it has an accessible name
- [x] Hint "pull the ribbon ↓" shows
- [x] Book flutter on fire (none for reduced motion); ribbon springs back; phase stays `open`
- [x] Existing ribbon test still passes

## Manual checks (Antonio)

- [x] It looks like a real bookmark ribbon
- [x] Pulling it feels satisfying with a mouse and with touch
- [x] On a phone the hint ("pull the ribbon ↓") wraps onto two lines next to the ribbon: is that OK?
