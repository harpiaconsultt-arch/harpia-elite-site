## 2025-05-15 - Fixed Header Navigation and Skip Links
**Learning:** Landing pages with fixed headers require `scroll-margin-top` on anchor targets to prevent the header from obscuring content upon navigation. Additionally, a "Skip to Content" link is a critical accessibility requirement for keyboard users to bypass repetitive navigation.
**Action:** Always apply `scroll-mt-{size}` to section containers when a fixed header is present and implement a visually hidden (until focused) skip link as the first child of the body/main wrapper targeting the primary content area.
