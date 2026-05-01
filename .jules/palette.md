## 2025-05-14 - Accessible Skip-to-Content Pattern
**Learning:** For landing pages with fixed headers, a "Skip to Content" link must not only manage focus but also account for visual overlap using `scroll-mt` utilities. Setting `tabIndex={-1}` on the target is essential for programmatic focus in many browsers.
**Action:** Always pair `#main-content` targets with `scroll-mt-24` (or header height equivalent) and `outline-none` to ensure a smooth, visible transition for keyboard users.
