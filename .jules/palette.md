# Palette's Journal

## 2025-05-14 - Skip to main content accessibility
**Learning:** For landing pages with fixed headers, a "Skip to main content" link is essential for keyboard navigation. However, the target element needs `scroll-mt` (scroll-margin-top) to prevent the fixed header from overlapping the content when the skip link is used.
**Action:** Always include a skip link targeting the `<main>` element, and ensure the `<main>` has `tabIndex={-1}`, `outline-none`, and an appropriate `scroll-mt-*` class (e.g., `scroll-mt-24` for a ~80px header).
