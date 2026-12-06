# 02: Three spreads and page turning

**What to build:** The book's HTML spread holds three spreads, in order: Hi, Photos, Cool facts. Each is two pages (left / right on wide screens; top / bottom like a notepad on phones). Defaults: Hi = trading-card stat block (Name, Age, Height, Weight, Lives in) / "Hi, I'm Antonio." + paragraph; Photos = two empty photo spots per page (filled in 03); Facts = "Cool facts" title + facts 1–2 / facts 3–5. Visitors turn with ‹ › buttons, three clickable dots, swipe and ← → keys. Going forward flips the right page over to the left (phones: the bottom page flips up); going back reverses it; reduced motion changes instantly. The age is worked out from the birth date (20/01/2000); height 1.95 m, weight 99 kg; other text uses content.md if filled in, else placeholders. The controller publishes the current spread (`hi` / `photos` / `facts`), which resets to `hi` on each open.

**Blocked by:** 01

**Status:** done

- [x] Three spreads with the default layouts, real text in the page
- [x] ‹ ›, dots, swipe and ← → all turn pages; ends don't wrap around
- [x] Page flip animation on wide screens and phones; instant for reduced motion
- [x] Phones show the notepad layout (top page + bottom page)
- [x] Age is computed, not typed
- [x] Published spread state; resets to `hi` on reopen
- [x] Works in the simple version too
- [x] Playwright tests for turning (buttons, keys, dots) and spread state

## Manual checks (Antonio)

- [x] The page flip feels like a real book
- [x] The stat block looks like the back of a trading card
- [x] The notepad layout works on a narrow window
