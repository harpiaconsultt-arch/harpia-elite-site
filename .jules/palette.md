## 2025-03-24 - Navigation and Accessibility Alignment
**Learning:** Fixed headers (height 6rem/96px) in landing pages require coordinated accessibility features: 'Skip to content' links must be paired with appropriate `scroll-mt-24` and `tabIndex={-1}` on main content areas to prevent content obscuration during keyboard and hash navigation.
**Action:** When adding fixed headers, always implement a 'Skip to content' link targeting a `<main>` element with `id="main-content"` and matching `scroll-mt` utilities.

## 2025-03-24 - Screen Reader Compatibility for Mobile Menus
**Learning:** Interactive toggles (Hamburger menus) are effectively invisible to screen readers without `aria-expanded` and `aria-controls`. Providing these ensures the user is aware when navigation overlays are active.
**Action:** Always implement `aria-expanded` reflecting state and `aria-controls` referencing the menu's ID for all mobile navigation toggles.

## 2025-03-24 - Consistency for Error States
**Learning:** The 'NotFound' (404) page is often overlooked in SPA accessibility passes, leading to a broken "Skip to content" flow and inconsistent brand experience.
**Action:** Ensure the 404 page includes global Header/Footer components and maintains the standardized `<main id="main-content">` structure.
