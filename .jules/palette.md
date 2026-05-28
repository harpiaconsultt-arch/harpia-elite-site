## 2025-05-28 - [Accessibility focus management with fixed headers]
**Learning:** When implementing 'Skip to content' links in apps with fixed headers, simply targeting the main element is insufficient if the header obscures the top of the content. Using `scroll-mt` (scroll-margin-top) on the target element ensures it scrolls to a visible position below the header.
**Action:** Always apply `scroll-mt-{size}` (matching the header height) and `tabIndex={-1}` to the target of skip links to ensure both visual visibility and correct keyboard focus.

## 2025-05-28 - [Consistent global UI on utility pages]
**Learning:** Utility pages like 404/NotFound often miss global accessibility features (like skip links) if they don't include the standard Header/Footer. This creates a fragmented experience for users relying on assistive technology.
**Action:** Ensure all page-level components, including error pages, wrap their content in the standard layout components (Header/Footer) to maintain accessibility parity across the entire site.
