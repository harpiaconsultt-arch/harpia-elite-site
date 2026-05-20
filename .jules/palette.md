## 2025-05-22 - [Accessibility Link Pattern]
**Learning:** For landing pages with fixed headers, "Skip to Content" links must target a `<main>` container with `tabIndex={-1}` for focus management and a scroll margin (e.g., `scroll-mt-24`) to prevent content from being obscured by the header.
**Action:** Always verify the interaction between skip links and fixed navigation headers using visual verification.

## 2025-05-22 - [PR Hygiene & Constraints]
**Learning:** Automatic lockfile generation (e.g., `pnpm-lock.yaml`) during dependency installation can balloon PR size beyond the 50-line "micro-UX" limit.
**Action:** Explicitly exclude or delete generated lockfiles before submission when working on small UI enhancements to maintain PR focus and boundary compliance.

## 2025-05-22 - [Localization Strategy]
**Learning:** In repositories with mixed-language codebases (e.g., English code/Portuguese content), UX enhancements should prioritize matching the end-user's language (Portuguese) to ensure consistency, even if it creates a perceived inconsistency with internal developer-facing strings.
**Action:** Follow the site's primary branding language for all hardcoded UI text and ARIA labels.
