## 2025-05-15 - Add skip-to-content link for accessibility
**Learning:** For landing pages with fixed headers and multiple interactive sections, a 'Skip to main content' link is crucial for keyboard navigation. Using `scroll-mt-24` on the target ensures that the content isn't obscured by the fixed header after jumping.
**Action:** Always include a skip-to-content link as the first focusable element in the entry page, targeting the `<main>` element with `tabIndex={-1}` and appropriate scroll margin.
