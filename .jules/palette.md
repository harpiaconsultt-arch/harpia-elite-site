## 2025-05-15 - [Accessibility: Skip to Content]
**Learning:** Adding a "Skip to Content" link is a critical accessibility requirement for sites with complex headers to allow keyboard and screen reader users to bypass navigation. Page-level focus management (using id="main-content" and tabIndex={-1}) ensures a reliable jump target.
**Action:** Always implement a visually-hidden-until-focused skip link in the global Header and ensure all page templates define a corresponding main content area with appropriate focus attributes and scroll offsets to account for fixed headers.
