## 2025-06-08 - Skip-to-content Implementation in Fixed Header Layouts
**Learning:** In applications with a large fixed header (e.g., 6rem/96px), standard anchor navigation can cause the destination content to be obscured. Adding `scroll-mt-24` (or equivalent header height) to the target element ensures it is properly visible after skipping. Focus management requires `tabIndex={-1}` and `outline-none` on the target `<main>` element for a seamless screen reader experience.
**Action:** Always pair "Skip to content" links with a `scroll-mt` utility on the target ID that matches the header height, and ensure the target is a focusable container.

## 2025-06-08 - CSS Spec Compliance with Tailwind
**Learning:** Vite/PostCSS will throw warnings or errors if CSS `@import` statements are placed after Tailwind directives like `@tailwind base`.
**Action:** Always place font imports and other external CSS `@import` rules at the very top of the main CSS entry point, before any Tailwind or `@layer` directives.
