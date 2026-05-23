## 2025-05-14 - Skip to Content Accessibility Pattern
**Learning:** For landing pages with fixed headers and many navigation items, a "Skip to Content" link is a critical keyboard-accessibility win. Additionally, when targeting a main content area, the target element needs `tabIndex={-1}` to be focusable programmatically and `scroll-mt-24` (or equivalent header height) to ensure the content isn't obscured by the fixed header after jumping.
**Action:** Always include a "Skip to Content" link in the `Header` and ensure the `main` tag in page components has a corresponding ID, `tabIndex={-1}`, and appropriate scroll margin.

## 2025-05-14 - CSS Import Order in Vite/Tailwind
**Learning:** In a Vite + Tailwind CSS environment, all CSS `@import` statements (like Google Fonts) MUST come before any Tailwind directives (`@tailwind base`, etc.). Failing to do so causes build errors or warnings because PostCSS expects imports to be at the very top.
**Action:** Ensure global CSS files maintain strict `@import` first, then `@tailwind` directives.
