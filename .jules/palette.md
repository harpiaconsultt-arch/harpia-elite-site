## 2025-05-15 - Improving Accessibility and Navigation with Skip Links and Scroll Margin
**Learning:** For landing pages with a fixed header, implementing a 'Skip to Content' link is crucial for keyboard accessibility. Additionally, using Tailwind's `scroll-mt-*` (e.g., `scroll-mt-24`) on anchor targets prevents the fixed header from obscuring content when navigating via hash links.
**Action:** Always include a skip link as the first focusable element and ensure all section targets have adequate `scroll-mt` to account for the header's height.
