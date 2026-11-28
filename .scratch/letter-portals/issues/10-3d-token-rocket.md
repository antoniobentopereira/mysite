# 10: 3D Token: rocket

**What to build:** The rocket Token as a real 3D object (body, window, fins, flame), using the shared 3D Token behaviour from ticket 09. Built in code; a model file only if clearly better (agree with Antonio first).

Spec: `.scratch/letter-portals/spec.md`.

**Blocked by:** 09

**Status:** ready-for-human

- [x] Rocket is a 3D object in soft realistic lighting, readable at Token size.
- [x] Flips in, tumbles and turns to face when grabbed like other 3D Tokens.
- [x] Automated checks still pass (budget included).
- [x] Manual Chrome checklist handed to Antonio.

Built in code (`public/portals/tokens/norte/rocket.js`, no model file): glossy white body turned from an outline (`LatheGeometry`, added to the trimmed Three.js), red nose, blue porthole in a steel rim, three red fins (left, right, back, so the porthole stays clear), dark nozzle, and a flickering flame (yellow flare at the nozzle, orange tongue). It leans up and to the right, rising.

## Antonio's checks (Chrome, `npm run serve`, then open http://localhost:8417/)

- [ ] Click the N: the rocket flips in from its letter (the first B) like the other Tokens.
- [ ] Look: it reads as a rocket at Token size: white body, red nose and fins, blue window, flame. Softly lit like the coin stack and compass.
- [ ] Floating, it tumbles slowly so you see its sides and back fin. Does the side view (no front fin) look OK?
- [ ] The flame flickers (yellow near the nozzle, orange tip).
- [ ] Grab it: it turns to face you, leaning up-right (its "rising" pose). Let go and it tumbles on.
- [ ] Close (✕ / Esc): it flips back into its letter.
