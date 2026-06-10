## 2025-01-24 - Navigation Accessibility
**Learning:** For single-page applications with fixed headers, a "Skip to content" link requires both a target ID on the main element and `scroll-mt` utilities to prevent the fixed header from obscuring the focused content. Additionally, mobile menu toggles must use dynamic `aria-label` values in the site's primary language to remain accessible.
**Action:** Always pair skip links with `id="main-content"` and `tabIndex={-1}` on the target, and ensure all interactive ARIA attributes are localized.
