## 2025-03-24 - Accessibility Skip Link & CSS Build Optimization
**Learning:** Implementing a "Skip to Content" link is a high-impact, low-effort accessibility win for keyboard users. Additionally, reordering CSS @imports to precede Tailwind directives prevents build-time warnings and ensures reliable font loading.
**Action:** Always include a skip-link in the main layout for sites with complex navigation. Ensure CSS @imports are correctly placed at the very top of the entry stylesheet to maintain build tool compatibility.
