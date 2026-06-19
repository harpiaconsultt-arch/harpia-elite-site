## 2025-05-15 - Global Accessibility and Navigation Enhancements
**Learning:** Fixed headers can obscure content when using "Skip to Content" links or hash navigation. Using `scroll-mt-*` (scroll margin top) on the target element is essential for a good user experience.
**Action:** Always pair fixed headers with `scroll-mt` utilities on the `#main-content` container and section anchors.

**Learning:** When using `aria-controls`, it is technically more accurate to set it to `undefined` or remove it when the controlled element is unmounted from the DOM, rather than pointing to a non-existent ID.
**Action:** Use conditional logic for `aria-controls` based on the visibility state of the target component.
