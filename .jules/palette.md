# Palette's Journal - Harpia Consultoria

## 2025-05-14 - Skip to Content Implementation
**Learning:** In applications with a fixed header (e.g., `h-24`), accessibility "Skip to Content" links must target a container with `scroll-mt-24` to prevent the header from obscuring the top of the main content area after navigation. Additionally, setting `tabIndex={-1}` and `outline-none` on the target `<main>` element ensures that focus is programmatically moved without creating a persistent visual ring for mouse users, satisfying both accessibility and aesthetic requirements.
**Action:** Always pair "Skip to Content" links with a `main#main-content` element that includes `tabIndex={-1}`, `outline-none`, and a `scroll-mt` utility that matches the fixed header's height.
