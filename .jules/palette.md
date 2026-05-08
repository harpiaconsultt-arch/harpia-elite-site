## 2025-05-14 - Accessible Navigation with Fixed Headers
**Learning:** Fixed headers (e.g., 6rem/96px) obscure anchor link targets, breaking the "invisible UX" of smooth scrolling. Adding `scroll-mt-24` (96px) to section IDs restores visual context. For accessibility, a 'Skip to Content' link is essential for keyboard users to bypass navigation.
**Action:** Always add `scroll-mt-24` to anchor targets when using fixed headers. Implement the 'Skip to Content' link as the first focusable element using standard Tailwind `sr-only` and `focus:not-sr-only` classes.
