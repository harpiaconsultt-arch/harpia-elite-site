## 2026-05-31 - Improve mobile menu accessibility
**Learning:** Using `aria-expanded` and `aria-controls` on interactive toggles like the mobile menu button is essential for communicating state changes to screen readers.
**Action:** Always implement `aria-expanded` and `aria-controls` when creating or modifying navigation toggles.

## 2026-05-31 - CSS @import order
**Learning:** CSS `@import` statements must precede all other statements (including `@tailwind` directives) in a stylesheet to comply with CSS specifications and avoid build-time warnings.
**Action:** Place all `@import` rules at the very top of the CSS file.
