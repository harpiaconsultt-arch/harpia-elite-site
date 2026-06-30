# Palette's Journal - Harpia Consultoria

## 2025-05-14 - Skip to Content Implementation
**Learning:** For anchor links targeting elements with `tabIndex={-1}` (like a `<main>` container), browsers handle the focus shift correctly but may not always trigger a visual focus ring unless explicitly styled. Using `outline-none` on the target prevents unsightly rings while still allowing screen readers to follow the focus shift.
**Action:** Always pair `id="main-content"` with `tabIndex={-1}` and `outline-none` for skip-to-content targets to ensure accessibility without breaking visual design.

## 2025-05-14 - NotFound Page Accessibility
**Learning:** Error pages (404) often lack the global navigation/header which contains important accessibility features like skip links. Including Header and Footer on error pages ensures a consistent and accessible experience throughout the site.
**Action:** Maintain Header and Footer consistency even on utility pages like NotFound.
