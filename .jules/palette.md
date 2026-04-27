# Palette's Journal - Critical UX/Accessibility Learnings

## 2025-05-22 - [Accessibility Pattern: Skip to Content Link]
**Learning:** For landing pages with fixed headers, a "Skip to Content" link is essential for keyboard users to bypass navigation. The target element needs `tabIndex={-1}`, `outline-none`, and `scroll-mt-24` (or similar) to ensure focus works correctly and the header doesn't obscure the content after jumping.
**Action:** Always include a skip-link as the first focusable element on long pages with fixed headers.
