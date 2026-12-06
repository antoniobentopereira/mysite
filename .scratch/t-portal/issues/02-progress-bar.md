# 02: The progress bar (Enter control)

**What to build:** Replace the stand-in button with the progress bar: Questions ✓ → Case ② → Interview 1 → Interview 2 → Results. Questions is ticked with a solid line to Case; Case is the current step; steps 3–5 are dashed and inert. Only Case is a control, with the hint "tick the case →". Drag the line end from Questions into Case past a threshold, or tap Case, or focus it and press Enter/Space. Firing: a check mark stamps into Case, the line goes solid, "Opening Bash…" shows, then Bash opens in the same tab. Reduced motion: no stamp animation, straight to Bash. In the simple version, Case is a plain link to `bash/`. Reuses the lever's drag-or-tap pattern. See the spec: Progress bar.

**Blocked by:** 01

**Status:** ready-for-human (agent work done; manual checks left)

- [x] Five steps shown; only Case is focusable and operable
- [x] Drag, tap, Enter and Space all fire it
- [x] Stamp, solid line and "Opening Bash…" play before leaving; Bash opens in the same tab
- [x] Reduced motion and simple version go straight to Bash
- [x] Case portal test still passes

## Manual checks (Antonio)

- [ ] The drag feels playful and the stamp satisfying
- [ ] The bar looks like the application's progress steps, without copying them exactly
- [ ] "tick the case →" makes it obvious what to do
- [ ] At rest the line from Questions into Case is dashed with a short solid end to drag (it goes fully solid when ticked). Is that right, or should it start solid?
- [ ] The current step (2) is an outlined box with the number; ticked, it fills with the check. Happy with that?
