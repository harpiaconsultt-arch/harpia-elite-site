# Palette's Journal

## 2025-05-14 - Skip to Content Accessibility Pattern
**Learning:** For a landing page with a fixed header (6rem/96px tall), implementing a "Skip to Content" link requires both proper focus management (`tabIndex={-1}`) and scroll offset (`scroll-mt-24`) on the target element to prevent the header from obscuring the content.
**Action:** Use `sr-only focus:not-sr-only` for the skip link and ensure the target has `id="main-content"`, `tabIndex={-1}`, `outline-none`, and a `scroll-mt` utility that matches the header height.

## 2025-05-14 - CSS Import Ordering
**Learning:** CSS `@import` statements (like Google Fonts) must precede all other content, including Tailwind's `@tailwind` directives. Failing to do so can break the PostCSS/Vite build in production mode.
**Action:** Always verify that `@import` rules are at the very top of the main CSS entry point.
