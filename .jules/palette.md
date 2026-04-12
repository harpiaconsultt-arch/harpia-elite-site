## 2025-03-24 - Accessible Skip Link with Fixed Header
**Learning:** In applications with fixed headers, a 'Skip to Content' link must target an element with `tabIndex={-1}` to ensure programmatic focus and use Tailwind's `scroll-mt-*` (e.g., `scroll-mt-24`) to prevent the header from obscuring the target content upon navigation.
**Action:** Always add `tabIndex={-1}`, `outline-none`, and an appropriate `scroll-mt` utility to skip-link targets to guarantee a smooth and accessible bypass experience.
