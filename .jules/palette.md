## 2026-04-22 - Skip Link with Fixed Header
**Learning:** In applications with a fixed header, skip-to-content links must account for the header's height to prevent the target content from being obscured upon focus. Simply focusing the element isn't enough; visual alignment is critical for sighted keyboard users.
**Action:** Always use Tailwind's `scroll-mt-{size}` (e.g., `scroll-mt-24`) on the skip link target to ensure the element is scrolled into view below the fixed navigation bar. Also ensure the target has `tabIndex={-1}` and `outline-none` for clean programmatic focus.
