## 2025-05-22 - Skip to Content and Fixed Headers
**Learning:** In applications with fixed headers, standard anchor navigation (including "Skip to Content" links) often results in the target content being obscured by the header. Programmatic focus on elements like `<main>` can also lead to inconsistent visual outlines or scroll positions if not handled correctly.
**Action:** Always pair "Skip to Content" links with `scroll-mt-{size}` on the target element to account for fixed header height. Ensure the target element (e.g., `<main>`) has `tabIndex={-1}` and `outline-none` to receive programmatic focus without creating redundant visual rings, while maintaining accessibility for screen readers.

## 2025-05-22 - Localization Consistency in UX
**Learning:** When adding accessibility features like ARIA labels or skip links to a codebase that is hardcoded in a specific language (e.g., Portuguese), the new UI strings must match that language regardless of the developer's default or the codebase's variable naming conventions.
**Action:** Always verify the primary language of the user-facing UI before adding hardcoded strings for accessibility (ARIA labels, skip links, error messages) to ensure a seamless experience for all users.
