## 2025-05-15 - Anchor Navigation & Skip Links
**Learning:** Fixed headers obscure target content during anchor navigation. Using Tailwind's `scroll-mt-[height]` (e.g., `scroll-mt-24`) on target sections ensures they are correctly positioned below the header. Additionally, a 'Skip to Content' link is a fundamental accessibility requirement for keyboard users to bypass repetitive navigation.
**Action:** Always check for fixed headers and apply appropriate scroll margins to anchor targets. Ensure every landing page has a skip-to-content link targeting the main element with `tabIndex={-1}`.
