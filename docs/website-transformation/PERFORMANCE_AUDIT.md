# 8. Performance & Core Web Vitals Audit

**Date:** 2026-12-06 | **Status:** Static Asset & Delivery Optimizations Implemented; Live Field/Lab CrUX Checks Pending Post-Deploy

## 1. Implemented Web Performance Optimizations
- **Modern WebP Delivery:** All 23 primary homepage/guide raster assets plus 4 newly added EXOS Watchout screenshots (`19–43 KB` each) are served in WebP (`assets/webp/`) with `<picture>` fallbacks where applicable.
- **Explicit Image Dimensions (Zero CLS):** Automated audit confirmed **0 missing `width`/`height` attributes** across all static `<img>` elements on all 42 HTML pages.
- **Lazy Loading & Priority Hints:** Below-the-fold images use `loading="lazy" decoding="async"`, while hero visuals use `fetchpriority="high"`.
- **Lightweight Shared Assets:** All new `/docs/*`, `/privacy/*`, `/downloads.html`, `/grievance.html`, `/warranty.html`, and `/hardware/` pages share a single compact stylesheet (`css/trust-pages.css`) and tiny zero-dependency script (`js/site-common.js`, ~3.8 KB), with zero heavy JS frameworks or render-blocking third-party bundles.
- **Font Loading:** Google Fonts (`Inter` and `JetBrains Mono`) use `preconnect` + `display=swap`.

## 2. Remaining Performance Considerations & External Testing Required
- **Live Verification Required After Push:** Run Google PageSpeed Insights (Mobile & Desktop) and Chrome User Experience Report (CrUX) once live to validate actual field metrics against Google thresholds (`LCP <= 2.5s`, `INP <= 200ms`, `CLS <= 0.1`).
- **Future Optimization Opportunity:** `index.html` currently embeds ~1,350 lines of inline CSS (~45 KB); extracting it into a cacheable external CSS stylesheet in a future maintenance sprint would improve repeat-visit caching across pages without altering visual design.
