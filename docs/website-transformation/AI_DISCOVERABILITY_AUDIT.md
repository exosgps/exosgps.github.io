# 6. AI Search Visibility & Generative Engine Optimization (GEO) Audit

**Date:** 2026-12-06 | **Status:** Implemented & Locally Validated (No AI Citation Guarantees Claimed)

## 1. Entity Knowledge Graph Architecture
Implemented consistently in visible HTML copy, Schema.org `@graph` JSON-LD, `llms.txt`, and `llms-full.txt`:
- **Organization (`#organization`):** `EXOS GLOBAL PRIVATE LIMITED` (CIN `U58200KA2026PTC229298`, GSTIN `29AAKCE0450D1ZW`, Bengaluru, India)
- **Brands:** `EXOS GPS` (`https://exosgps.com/`), `EXOS SYSTEMS` (`https://exosgps.com/docs/`), `EXOS GLOBAL` (`https://exosglobal.in/`)
- **Legacy Continuity Entity:** `RITYM TECHNOLOGIES` explicitly explained as legacy engineering namespace on early package IDs (`com.ritym.exosgps`, `exos.ritym.watchout`, `exos.ritym.watchout.watchface`).
- **Seven Product Entities (`MobileApplication` / `SoftwareApplication`):** Every product links to its canonical `/docs/<product>/` hub with accurate `softwareVersion`, `operatingSystem`, `identifier`, `downloadUrl`, and non-contradictory description. Zero fabricated `AggregateRating` or `Review` schema.

## 2. Structured Data Coverage
- `Organization`, `WebSite`, `WebPage`, `ItemList`, `MobileApplication` (6 apps), `SoftwareApplication` (GPS Station), `CollectionPage` (`/docs/`), `ContactPage` (`/contact.html`), `FAQPage` (on `/faq.html` and all 7 `/docs/<product>/` pages with 100% visible `<details>` parity), and `BreadcrumbList` across all pages.
- **Validation:** 100% JSON-LD syntax valid and 100% `FAQPage` visible-content parity verified across all 42 HTML pages. *Requires external validation via Google Rich Results Test after pushing live.*

## 3. AI-Readable Documentation & Crawler Policy
- **`/llms.txt` & `/llms-full.txt`:** Updated with complete corporate hierarchy, all 7 product doc hubs, all 7 per-app privacy policies, SHA-256 download reference, and hardware roadmap.
- **`/robots.txt`:** Explicitly allows AI search/citation crawlers (`OAI-SearchBot`, `ChatGPT-User`, `PerplexityBot`, `ClaudeBot`, `Claude-SearchBot`, `Googlebot`, `Bingbot`) while disallowing internal `/docs/website-audit/` and `/docs/website-transformation/` directories and blocking bulk scrapers (`CCBot`, `Bytespider`). Training crawlers (`GPTBot`, `Google-Extended`, `Applebot-Extended`) remain cleanly separated for 1-line owner preference toggles.
