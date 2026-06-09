## 2025-03-24 - Accessibility and Navigation Consistency
**Learning:** Implementing a "Skip to Content" link requires both a visually-hidden link in the Header and a matching target ID on the page's main content area with `tabIndex={-1}` to ensure reliable programmatic focus across browsers. Additionally, maintaining global Header/Footer on 404 pages prevents dead ends and keeps accessibility tools available.
**Action:** Always pair skip links with `main-content` targets and ensure error pages inherit the global site layout.
