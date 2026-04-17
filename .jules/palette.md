## 2024-05-24 - Accessible Navigation with Fixed Headers
**Learning:** When using a fixed header, anchor links will cause the target content to be obscured. Additionally, keyboard users need a "Skip to Content" link as the first focusable element to bypass repetitive navigation.
**Action:** Always add a visually-hidden (on focus) skip link at the top of the body/main-wrapper and use Tailwind's `scroll-mt-{size}` on anchor targets to account for the header's height (e.g., `scroll-mt-24` for an 80px header).
