## 2025-05-14 - Global Accessibility and Layout Patterns
**Learning:** For landing pages with fixed headers, combining a "Skip to Content" link with consistent `scroll-mt` utilities and a properly focused `<main>` element ensures a seamless experience for keyboard and screen reader users.
**Action:** Always implement a skip link in the Header targeting `#main-content`, and ensure the main container uses `tabIndex={-1}` and matching `scroll-mt` (e.g., `scroll-mt-24` for a 6rem header).
