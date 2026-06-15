# Palette's Journal - Critical UX & Accessibility Learnings

## 2025-03-24 - Dynamic ARIA Controls and Conditional Rendering
**Learning:** When using `aria-controls` for elements that are conditionally unmounted (like a mobile navigation menu), the attribute must be removed or set to `undefined` when the target is not in the DOM. Referencing a non-existent ID is an accessibility violation that can confuse screen readers.
**Action:** Always pair `aria-controls` with the visibility state of the target, ensuring it only points to an active ID.

## 2025-03-24 - Fixed Header and Scroll Management
**Learning:** In applications with a fixed header, using a "Skip to content" link or internal anchor navigation requires consistent `scroll-mt` (scroll-margin-top) on all target elements. Without it, the header will obscure the top of the content upon focus/navigation.
**Action:** Apply `scroll-mt-[header-height]` (e.g., `scroll-mt-24`) to the `<main>` element and all section targets when a fixed header is present.

## 2025-03-24 - Error Page Integration
**Learning:** A "bare" 404 page that lacks the site's global Header and Footer breaks the user's mental model and removes access to primary navigation and accessibility features (like Skip to Content).
**Action:** Always integrate error pages into the global layout by including Header and Footer components, maintaining brand consistency and navigation options.
