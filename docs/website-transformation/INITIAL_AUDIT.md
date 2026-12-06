# 1. Initial Website & Source-Code Audit — EXOSGPS.COM

**Audit Date:** 2026-12-06
**Target Website:** https://exosgps.com/
**Source Repository:** `exosgps/exosgps.github.io` (GitHub Pages, `main` branch, backup tag `pre-enterprise-v2` at commit `0c6bfb8`)
**Operating Legal Entity:** EXOS GLOBAL PRIVATE LIMITED (CIN: `U58200KA2026PTC229298`, GSTIN: `29AAKCE0450D1ZW`, Bengaluru, India)

## 1. Existing Strengths at Baseline
- Live HTTPS/TLS 1.3 via Let's Encrypt on GitHub Pages with `.nojekyll` enabled so `/.well-known/security.txt` serves cleanly.
- Complete 7-platform visual showcase on `index.html` with WebP image optimization (`-77.4%` payload reduction on homepage assets), working download links, and preserved Play Store privacy/legal endpoints.
- Core trust pages (`about.html`, `contact.html`, `support.html`, `security.html`, `cookie-policy.html`, `faq.html`, `terms.html`, `refund.html`) and discovery files (`robots.txt`, `sitemap.xml`, `llms.txt`, `llms-full.txt`) already established.

## 2. Critical Deficiencies Uncovered by Codebase & App-Source Inspection
1. **Privacy Contradictions vs. Actual App Source Code:** Homepage `#privacy` claimed *"the entire EXOS ecosystem is engineered from the bare metal up for strict offline data sovereignty"* and `"0 Bytes (None)"` across Transceiver, Wayfinder, and Echo—contradicting verified Gradle/Manifest findings (`billing-ktx`, `play-services-auth-blockstore`, optional Esri tile caching, `SEND_SMS` SOS, FM Radio direct third-party streaming & Radio Browser API, and TIME2GO Google Routes/Places/Maps + AdMob + UMP + Billing).
2. **Missing Per-Product Privacy Centre Architecture:** `/privacy/` was a single offline policy copy rather than a centralized Privacy Centre with dedicated `/privacy/<product>/` policies for all 7 applications.
3. **Missing Dedicated EXOS Watchout Page & Structured Knowledge Centre:** EXOS Watchout had no dedicated landing/documentation page (schema linked to `#watchout`), and `/docs/` searchable Knowledge Centre plus `/docs/<product>/` hubs were missing.
4. **Incomplete Corporate & Brand Architecture:** Technology division `EXOS SYSTEMS` was absent; `time2go/privacy.html`, `time2go/terms.html`, and `time2go/delete-account.html` displayed `EXOS Global Private Limited & RITYM Technologies` as co-publishers; `about.html` referenced superseded OCuLink SKU `EXOS-25L29-T1` instead of `EXOS-X16OCLM2`.
5. **Technical Accuracy Drift:** EXOS GPS Station was described purely as `"native C#"` instead of its actual **Python (PyInstaller) + C# Windows Location Sensor helper (`ExosWindowsSensor.cs`) + `pyserial`/`bleak`/`zeroconf` + optional Chrome/Edge MV3 bridge**; installer `v0.17` carries legacy `RITYM Technologies` metadata and is unsigned; EXOS FM Radio version in JSON-LD was stale (`1.1.1` vs `1.1.5`).
6. **Missing Dedicated Governance & Ecosystem Pages:** `/downloads.html`, `/grievance.html`, `/warranty.html`, and `/hardware/` were missing.
7. **Security & External Infrastructure Gaps:** `index.html` and legacy guides lacked CSP `<meta>` tags; forms lacked anti-spam honeypot protection; GitHub Pages lacks custom HTTP security headers (`HSTS`, `X-Frame-Options`, `X-Content-Type-Options`); `_dmarc.exosgps.com` TXT record is missing in DNS.

## 3. Baseline Reference
See `/docs/website-audit/BASELINE_SNAPSHOT_2026-12-06.md` for the full app-by-app source audit table.
