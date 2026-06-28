## 2025-05-20 - Global Accessibility and UX Foundations

**Learning:** Fixed headers (h-24/6rem) often obscure anchor navigation targets and the 'Skip to Content' link if not handled globally. Localizing core accessibility features (ARIA, Skip Links) and the 404 page is critical for maintaining professional trust in non-English branding.

**Action:**
- Apply `scroll-mt-24` globally to all elements with an `id` in `index.css`.
- Use `focus:fixed focus:z-[60]` for Skip Links to ensure visibility over fixed navigation.
- Ensure the 404 page includes global `Header` and `Footer` components and is localized to the site's primary language.
- Implement `aria-expanded` and `aria-controls` for mobile menus, ensuring `aria-controls` is `undefined` when the target is unmounted.
- Force header background visibility when the mobile menu is open to maintain readability.
