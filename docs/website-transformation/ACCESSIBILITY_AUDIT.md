# 9. Accessibility Audit (Targeting WCAG 2.2 AA)

**Date:** 2026-12-06 | **Status:** Semantic & Keyboard Improvements Implemented; Manual Screen-Reader / Live Browser Audit Recommended Post-Deploy

## 1. Automated & Structural Accessibility Controls Implemented
- **Document Language:** Verified `<html lang="en">` on **42/42 HTML pages**.
- **Landmarks & Skip Navigation:** Added `<a href="#main-content" class="skip-link">` and `<main id="main-content">` across `index.html` and all enterprise hub, privacy, trust, download, hardware, and policy pages.
- **Heading Hierarchy:** Verified single `<h1>` per page across all 42 HTML pages (0 warnings) with logical `<h2>` / `<h3>` nesting.
- **Image Alternative Text:** Verified descriptive `alt` text on **100% of static images** across all 42 HTML pages (0 missing `alt`).
- **Keyboard Focus & Reduced Motion:** Explicit `:focus-visible` outlines (`2px solid #38bdf8`) on all interactive controls (`a`, `button`, `summary`, `input`, `select`, `textarea`) and `@media (prefers-reduced-motion: reduce)` support.
- **Accessible Forms & Accordions:** All form fields paired with explicit `<label for="...">`, `aria-live="polite"` feedback regions, hidden honeypots marked `aria-hidden="true" tabindex="-1"`, and native semantic `<details>`/`<summary>` FAQ accordions.
- **Responsive Viewport:** Mobile-friendly responsive grids and horizontally scrollable spec tables (`.table-wrap`) verified across desktop, tablet, and smartphone breakpoints.

## 2. Recommended Manual Verification Post-Deploy
- Run Chrome DevTools Lighthouse Accessibility audit and manual keyboard-only tabbing + NVDA/VoiceOver screen-reader pass on `/`, `/docs/`, `/privacy/`, and `/contact.html` after publishing live.
