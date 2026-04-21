# Palette's UX Journal

## 2025-05-22 - Skip to Content Implementation
**Learning:** The application uses a fixed header (~80px), meaning anchor targets need `scroll-mt-24` (96px) to avoid being obscured. For accessibility, the first focusable element should be a "Skip to Content" link targeting the main landmark.
**Action:** Always include a "Skip to Content" link targeting `#main-content` and ensure the target has `tabIndex={-1}`, `outline-none`, and `scroll-mt-24`.
