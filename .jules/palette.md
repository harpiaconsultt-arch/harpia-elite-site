# Palette's Journal - Critical UX & Accessibility Learnings

## 2025-03-24 - Accessible Skip-Link and Section Navigation
**Learning:** In landing pages with fixed headers, anchor navigation can obscure content, and keyboard users need a fast way to bypass navigation. Using `scroll-mt-24` on anchor targets and providing a "Skip to Content" link improves both accessibility and visual UX.
**Action:** Always implement a skip-link and ensure all scroll targets have sufficient `scroll-margin-top` to account for fixed headers.
