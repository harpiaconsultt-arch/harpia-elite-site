# Palette's Journal

## 2025-05-05 - Fixed Header Scroll Padding
**Learning:** The application uses a fixed header with a height that varies between 4rem and 6rem. Standard anchor navigation causes the header to obscure section headings.
**Action:** Use Tailwind's `scroll-mt-24` (6rem) on all section containers or heading elements that are targets of anchor links to ensure they remain visible below the fixed header.

## 2025-05-05 - Accessibility: Skip to Content
**Learning:** For single-page landing pages with sticky headers, keyboard accessibility is improved by a "Skip to Content" link. The main content area should be marked with `tabIndex={-1}` and `outline-none` to receive focus without adding to the natural tab order.
**Action:** Add a skip link as the first focusable element in `Header.tsx` targeting `id="main-content"`. Use Portuguese text ("Pular para o conteúdo principal") to match the site's content.
