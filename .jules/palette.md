## 2025-05-23 - [Accessibility: Skip to Content Pattern]
**Learning:** The application uses a fixed header (96px/6rem), which obscures the target of fragment identifiers unless compensated for. Using `scroll-mt-24` (matching the header height) on the target element ensures the content isn't hidden under the navigation bar when using a "Skip to Content" link. Additionally, setting `tabIndex={-1}` and `outline-none` on the `<main>` element allows it to receive programmatic focus after navigation without an unsightly focus ring on the entire container.
**Action:** Always pair "Skip to Content" links with `scroll-mt-[header-height]` and `tabIndex={-1}` on the target container in this codebase.

## 2025-05-23 - [Build: CSS Import Order]
**Learning:** In this Vite/PostCSS environment, `@import` statements in `index.css` (e.g., Google Fonts) MUST precede Tailwind directives (`@tailwind base`, etc.). Placing imports after Tailwind directives causes the build to fail with a "postcss-import: @import must precede all other statements" error.
**Action:** Ensure all font or external CSS imports are at the very top of the main CSS entry point.
