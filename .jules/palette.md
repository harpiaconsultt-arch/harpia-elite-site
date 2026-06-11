## 2025-05-22 - Skip to Content Pattern
**Learning:** For landing pages with fixed headers, a "Skip to Content" link is essential for keyboard and screen reader users to bypass repetitive navigation links.
**Action:** Implement a link with text "Ir para o conteúdo" targeting `#main-content` using the `sr-only focus:not-sr-only` pattern.

## 2025-05-22 - Main Content Focus Management
**Learning:** Simply linking to an ID is not enough for screen readers and some browsers to move focus; the target element needs `tabIndex={-1}` and should be the `<main>` tag.
**Action:** Add `id="main-content"` and `tabIndex={-1}` to the `<main>` element, ensuring it also has `scroll-mt-24` to account for the fixed header height.
