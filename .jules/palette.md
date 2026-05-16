## 2025-05-15 - Fixed Header and Navigation Accessibility
**Learning:** Fixed headers can obscure section anchors during navigation, and lack of a "Skip to Content" link creates barriers for keyboard users.
**Action:** Use Tailwind's `scroll-mt-{size}` on section targets to account for fixed header height, and always include a visually hidden (but focusable) skip-to-content link targeting a `<main>` element with `tabIndex={-1}`.

## 2025-05-15 - PR Hygiene for Micro-UX Changes
**Learning:** Including binary artifacts (screenshots), verification scripts, or massive auto-generated lockfiles in a UX-focused PR distracts reviewers and violates "micro" change constraints.
**Action:** Always delete temporary verification files and avoid committing `pnpm-lock.yaml` if it balloons the diff, focusing only on high-quality source code improvements.
