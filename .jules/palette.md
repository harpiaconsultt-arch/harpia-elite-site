## 2025-05-15 - Accessible Skip Link Implementation
**Learning:** For a functional "Skip to Content" link in a React app with a fixed header, adding `tabIndex={-1}` and `scroll-mt-[header-height]` to the target `<main>` element is critical. The `tabIndex={-1}` allows the element to receive programmatic focus after the link is clicked (even if it's not a naturally focusable element), while `scroll-mt` ensures the top of the content isn't obscured by the fixed header.
**Action:** Always include `tabIndex={-1}`, `outline-none`, and an appropriate `scroll-mt-*` class on the skip link target.
