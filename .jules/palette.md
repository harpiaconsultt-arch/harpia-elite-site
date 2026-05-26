## 2025-05-15 - [Skip to Content & ARIA States]
**Learning:** Fixed headers can obscure content when using anchor navigation. Using Tailwind's `scroll-mt-24` (or similar offsets) on the target `#main-content` element ensures that focus and visibility are maintained without the header overlapping the start of the section.
**Action:** Always include a 'Skip to content' link targeting a `<main>` element with `scroll-mt-[header-height]` and `tabIndex={-1}` for keyboard-first accessibility.

## 2025-05-15 - [Consistent Error Page UX]
**Learning:** Users often feel "lost" on custom 404 pages if they lack global navigation. Including the `Header` and `Footer` on error pages maintains brand consistency and provides immediate recovery paths via the site's main menu.
**Action:** Ensure `NotFound` or error boundary pages wrap content with the application's standard layout components (Header, Footer) and include accessibility features like the 'Skip to content' link.
