## 2025-05-15 - [Accessibility & Branding Consistency]
**Learning:** For landing pages with fixed headers, a 'Skip to Content' link is a low-effort, high-impact accessibility win. Additionally, standard error pages like `NotFound` should always include site-wide navigation (Header/Footer) to maintain user flow and brand trust.
**Action:** Always verify if a site has a skip link. If implementing one, ensure the target `main` element has `tabIndex={-1}` and appropriate `scroll-mt` to prevent header overlap. Localize all system pages to match the site's primary language.
