## 2025-06-16 - [Accessibility: Focus Management & Skip Links]
**Learning:** Adding a "Skip to Content" link requires careful synchronization with the target element's ID, tabIndex, and scroll margin (especially with fixed headers) to ensure a seamless experience for keyboard and screen reader users.
**Action:** Always implement a target `<main id="main-content" tabIndex={-1} className="scroll-mt-24 outline-none">` when adding skip links to pages with fixed headers.
