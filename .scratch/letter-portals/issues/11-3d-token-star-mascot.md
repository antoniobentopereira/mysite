# 11: 3D Token: star mascot

**What to build:** Norte's spiky yellow star mascot as a real 3D object with its face (eyes, pink mouth), using the shared 3D Token behaviour from ticket 09. Built in code (e.g. an extruded / rounded star); a model file only if clearly better (agree with Antonio first). Antonio has permission to use the mascot.

Spec: `.scratch/letter-portals/spec.md`. Visual reference: Norte's illustrations.

**Blocked by:** 09

**Status:** ready-for-human

- [x] Star mascot is a 3D object that is recognisably Norte's mascot, readable at Token size.
- [x] Flips in, tumbles and turns to face when grabbed like other 3D Tokens.
- [x] Automated checks still pass (budget included).
- [x] STATUS.md asset checklist updated (mascot and all Norte Tokens done).
- [x] Manual Chrome checklist handed to Antonio.

Built in code (`public/portals/tokens/norte/star-mascot.js`, no model file): a puffy star with 10 uneven spikes like Norte's drawings (extruded with a soft rounded edge), glossy yellow like a vinyl toy (same yellow as the compass), two dark dot eyes and an open mouth (dark oval, pink tongue), sized to read at the smallest Token size (54 px), centred in its box. It blinks every few seconds. Just the head, no noodle body: at Token size the spiky head and face are what make it recognisable. No new Three.js parts needed.

## Antonio's checks (Chrome, `npm run serve`, then open http://localhost:8417/)

- [ ] Click the N: the star flips in from its letter (the second N) like the other Tokens.
- [ ] Look: it reads as Norte's mascot at Token size: spiky yellow star, dot eyes, pink open mouth.
- [ ] Floating, it tumbles slowly so you see its thickness and rounded edge. Does the side view look OK?
- [ ] Watch it a few seconds: it blinks now and then.
- [ ] Grab it: it turns to face you. Let go and it tumbles on.
- [ ] Close (✕ / Esc): it flips back into its letter.
- [ ] Happy with "head only, surprised face"? (Alternatives: a smile instead of the open mouth, or a tiny noodle body.)
