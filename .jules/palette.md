## 2025-05-22 - [Mobile Menu Accessibility & Localization]
**Learning:** For mobile menu toggles that unmount their content, `aria-controls` should be conditionally set to `undefined` when the menu is closed to avoid referencing a non-existent element. Additionally, in apps with a fixed language (like PT-BR for Harpia), all ARIA labels and accessibility attributes should be localized to maintain a consistent experience for screen reader users.
**Action:** Always use conditional `aria-controls` for unmounting menus and ensure all ARIA labels match the application's primary language.
