# 0003: The About book hands off from 3D to HTML once open

Status: accepted (2026-12-06)

## Context

In the About Reveal, the A becomes a book (the Hero). It must be a real 3D object in the shared Three.js scene (ADR 0002) so it can fly in, flip and open like Norte's Hero. But the open book is also where visitors read the About: three two-page spreads (Hi, Photos, Cool facts) with page turns. Text drawn inside WebGL is blurry at some sizes, invisible to screen readers, and page turning in 3D is a lot of work.

## Decision

The 3D book flies in, lands centred and opens. The moment it lies flat and open, an HTML spread takes over in exactly the same spot, and the 3D book hides behind it. Reading, page turns, the gentle float and the ribbon are all HTML. On close it switches back to the 3D book, which closes and flies away. The open spread is a solid for the Tokens, like Norte's card.

## Alternatives considered

- Text painted on the 3D book's pages: one object throughout, but blurry text, not accessible, hard page turns.
- A separate HTML card next to the 3D book (Norte's pattern): simple, but the book would not be what visitors read, which loses the idea.
- HTML pinned over the 3D book the whole time: the same look, but fiddly to keep aligned while the book moves.

## Consequences

The switch must be invisible: the HTML spread's size, position and colours must match the 3D book's open pages exactly, including on resize. The simple (no-3D) version is just the HTML spread without the intro.
