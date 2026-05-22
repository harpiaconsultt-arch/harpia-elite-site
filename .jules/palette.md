## 2025-05-15 - [Skip to Content and Scroll Management]
**Learning:** For landing pages with fixed headers, a "Skip to Content" link is only effective if the target element (usually `<main>`) has `tabIndex={-1}` to handle focus and `scroll-mt-[header-height]` to prevent the fixed header from obscuring the top of the content area.
**Action:** Always pair "Skip to Content" links with a `<main id="main-content" tabIndex={-1} className="scroll-mt-...">` pattern.

## 2025-05-15 - [Error Page Consistency]
**Learning:** Isolated 404 pages that omit the site Header/Footer break the user's mental model and disable global accessibility features like the skip link. Including standard navigation improves recovery flow and maintains brand trust.
**Action:** Ensure all functional pages, including error states, wrap content in the global Header/Footer components.
