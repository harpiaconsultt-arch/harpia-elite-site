## 2025-05-15 - Global Navigation Accessibility
**Learning:** In fixed-header layouts, skip-to-content links require specific scroll padding (e.g., `scroll-mt-24`) on the target element to prevent the header from obscuring the focused content. Additionally, UI language consistency must extend to ARIA labels and accessibility features to ensure a seamless experience for screen reader users.
**Action:** Always pair skip links with `scroll-mt` utilities on targets and verify that `aria-label` values match the primary language of the application's interface.

## 2025-05-15 - PR Hygiene & Size Constraints
**Learning:** Automated package management tools (like `pnpm` in some environments) may generate large lockfiles that can exceed micro-UX PR size limits (< 50 lines).
**Action:** Explicitly exclude or delete `pnpm-lock.yaml` before submission in this repository to keep changes focused on UX improvements.
