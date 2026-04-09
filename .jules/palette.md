## 2025-05-14 - Skip to Content Implementation
**Learning:** For landing pages with fixed headers, "Skip to Content" links must target a container with `tabIndex={-1}` and `scroll-mt-[header-height]` (e.g., `scroll-mt-24`) to ensure the focused content is neither obscured by the header nor skipped by subsequent Tab presses.
**Action:** Always include `tabIndex={-1}` and appropriate scroll margin on the target `#main-content` element when adding skip links.
