# 04: The Hero on phones, and its readable text

**What to build:** On small screens the Hero heading sits on two lines (The / case.), large; on wider screens one line. The layout is chosen from the Hero slot's shape, which stays the source of truth for size and place, and it switches correctly on resize and rotation. The heading "The case." also exists as real text in the HTML stage (visually hidden while the 3D Hero shows), so screen readers get it. See the spec: Hero, Readable heading.

**Blocked by:** 03

**Status:** ready-for-agent

- [ ] Two lines on narrow screens, one line on wide ones; resize switches cleanly
- [ ] Hitbox matches the layout in use
- [ ] "The case." is in the page as real text
- [ ] Case portal test still passes

## Manual checks (Antonio)

- [ ] On a narrow window (phone size) the two lines are big and readable
- [ ] The card and progress bar still fit under the heading on a phone-sized window
