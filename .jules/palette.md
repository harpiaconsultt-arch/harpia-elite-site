## 2025-05-15 - Implement "Skip to Content" with Fixed Headers
**Learning:** In landing pages with fixed headers, a "Skip to Content" link is essential for accessibility. The target element (`main`) requires `tabIndex={-1}` and `outline-none` for reliable programmatic focus, plus a `scroll-mt` utility (like `scroll-mt-24`) to prevent the fixed header from obscuring the content when jumped to.
**Action:** Always place the skip-link as the first child of the root element and ensure the target has proper focus and scroll-offset attributes.
