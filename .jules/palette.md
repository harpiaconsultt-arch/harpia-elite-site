## 2025-05-15 - Skip to Content for fixed headers
**Learning:** Accessibility skip links require specific handling when paired with fixed headers. Using standard `scroll-mt-*` (scroll margin top) on the target element is essential to prevent the header from obscuring the content when the skip link is activated. Additionally, setting `tabIndex={-1}` and `outline-none` on the target `<main>` ensures it can receive programmatic focus without an ugly focus ring for mouse users, while still being announced by screen readers.

**Action:** Always add `scroll-mt-24` (or matching header height) and `tabIndex={-1}` to the target of a skip link. Use Portuguese text for UI elements in this repository as it targets the Brazilian market.
