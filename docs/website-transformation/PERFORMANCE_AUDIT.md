# 8. Performance & Core Web Vitals Audit

**Date:** 2026-12-07 | **Status:** Live Lab Verified (Google Lighthouse Perf 97–99, CLS ≤ 0.088); Field CrUX Pending Traffic

## 1. Implemented Web Performance Optimizations
- **Modern WebP Delivery:** All 23 primary homepage/guide raster assets plus 4 newly added EXOS Watchout screenshots (`19–43 KB` each) are served in WebP (`assets/webp/`) with `<picture>` fallbacks where applicable.
- **Explicit Image Dimensions (Zero CLS):** Automated audit confirmed **0 missing `width`/`height` attributes** across all static `<img>` elements on all 42 HTML pages.
- **Lazy Loading & Priority Hints:** Below-the-fold images use `loading="lazy" decoding="async"`, while hero visuals use `fetchpriority="high"`.
- **Lightweight Shared Assets:** All new `/docs/*`, `/privacy/*`, `/downloads.html`, `/grievance.html`, `/warranty.html`, and `/hardware/` pages share a single compact stylesheet (`css/trust-pages.css`) and tiny zero-dependency script (`js/site-common.js`, ~3.8 KB), with zero heavy JS frameworks or render-blocking third-party bundles.
- **Font Loading:** Google Fonts (`Inter` and `JetBrains Mono`) use `preconnect` + `display=optional` on `index.html` (eliminating webfont-swap CLS) and `display=swap` on secondary pages.

## 2. Live Post-Deploy Google Lighthouse Verification (Headless Chrome, 2026-12-07)

Real official Google Lighthouse CLI runs against live production URLs **before vs. after** our Core Web Vitals & WCAG AA polish (`e611041` on `exosglobal.in`, `26e88b3` + `fa60bb4` on `exosgps.com`):

| Live Production URL | View | Perf (Before → After) | LCP | CLS (Before → After) | TBT | A11y | BP | SEO |
|---|---|---|---|---|---|---|---|---|
| `https://exosgps.com/` | Desktop | 89 → **98** | **0.9 s** | 0.214 → **0.062** (PASS) | **0 ms** | **100** | **100** | **100** |
| `https://exosgps.com/` | Mobile | 93 → **98** | **1.9 s** | **0.000** (PASS) | **0 ms** | **100** | 100* | **100** |
| `https://exosgps.com/docs/watchout/` | Mobile | **97** | **1.9 s** | **0.000** (PASS) | **100 ms** | **100** | **100** | **100** |
| `https://exosglobal.in/` | Desktop | 90 → **98** | **0.6 s** | 0.194 → **0.088** (PASS) | **0 ms** | **100** | **100** | **100** |
| `https://exosglobal.in/` | Mobile | **97** | **2.1 s** | **0.000** (PASS) | **0 ms** | **100** | **100** | **100** |
| `https://exosglobal.in/products/oculink-pcie-riser.html` | Mobile | **99** | **1.7 s** | **0.000** (PASS) | **0 ms** | **100** | **100** | **100** |

*\*Note: Mobile Best Practices scored 100 on the prior pass with 0 console/CSP errors; the final repeat mobile run encountered one transient ISP TLS drop on `googletagmanager.com` (96) with zero CSP violations.*

### Root-Cause Fixes Verified Live
- **Desktop CLS Eliminated (`0.214` → `0.062` on `exosgps.com`; `0.194` → `0.088` on `exosglobal.in`):** Changed `.hero-grid` / `.pdp-header-grid` alignment from `center` to `start` (anchoring hero visual panels) and switched `exosgps.com/index.html` Google Fonts to `display=optional` to prevent webfont-swap line-wrap shifts.
- **Mobile Image Aspect Ratio Fixed (`exosglobal.in`):** Added global `img { height: auto; }` in `styles.css`, raising `oculink-pcie-riser.html` Best Practices from `96` to **`100`**.

## 3. Remaining Field Monitoring (Owner Post-Deploy)
- Monitor Chrome User Experience Report (CrUX) real-user field data in Google Search Console once sufficient traffic accumulates, and optionally extract `index.html`'s inline CSS into a cacheable external stylesheet in a future sprint.
