## 2025-03-24 - Skip to Content for Accessibility
**Learning:** A "Skip to content" link is a critical micro-UX/accessibility feature for keyboard users to bypass repetitive navigation. It must be the first focusable element in the DOM and target a container with `tabIndex={-1}` to ensure programmatic focus transfer works across all browsers.
**Action:** Always implement a 'Skip to content' link in the global Header and ensure every page's main content area has a matching ID (e.g., `#main-content`) and `tabIndex={-1}`.
