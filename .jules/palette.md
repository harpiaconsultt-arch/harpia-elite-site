# Palette's Journal - Critical Learnings

## 2025-05-22 - [Accessibility: Skip to Content Link]
**Learning:** The application uses a fixed header (approx. 80px). For "Skip to Content" links to work correctly without being obscured by the header, the target element (`#main-content`) must have `scroll-mt-24` and `tabIndex={-1}` for programmatic focus.
**Action:** Always include a skip link as the first focusable element in the app, targeting a main content area with `id="main-content"`, `tabIndex={-1}`, and appropriate scroll margin.
