## 2025-05-15 - Fixed Header Navigation & Skip Link
**Learning:** Fixed headers (96px/6rem in this app) obscure section content during anchor navigation. Standard accessibility requires both a "Skip to Content" link and proper scroll offsets to ensure focus and visibility.
**Action:** Implement a skip link as the first focusable element targeting `#main-content`. Apply `scroll-mt-24` (matches header height) to all section targets to prevent content overlap.
