# 4. Privacy & Data Governance Audit (Source-Code Verified)

**Date:** 2026-12-06 | **Status:** Implemented & Verified Against App Source Repositories; Legal Counsel Review Required

## 1. Source-Code Audit Findings vs. Implemented Per-Product Policies

Every application repository in `D:\EXOS\` was audited directly (`AndroidManifest.xml`, `build.gradle.kts`, `libs.versions.toml`, `installer.iss`, `requirements.txt`, `package.json`):

| Product | Policy URL | Audited Connectivity & SDK Reality |
|---|---|---|
| **1. EXOS GPS Transceiver** (`com.ritym.exosgps`, v1.2.0) | `/privacy/transceiver/` | On-device GNSS + local Bluetooth SPP/BLE + Mock Location. Uses `billing-ktx:8.0.0` & `play-services-auth-blockstore:16.4.0`. **Zero Ads, Zero Firebase, Zero EXOS location servers.** |
| **2. EXOS Wayfinder** (`com.exos.wayfinder`, v1.2.9) | `/privacy/wayfinder/` | Local SQLite waypoints/trails/compass. Uses `play-services-location`, `billing-ktx:8.0.0`, `app-update-ktx:2.1.0`, optional Esri tiles (`server.arcgisonline.com`), `exosgps.com/version.json`, user-triggered `SEND_SMS` SOS & `CAMERA`. **Zero Ads, Zero Firebase.** |
| **3. EXOS Echo** (`com.exos.mesh`, v1.2.1–1.2.3) | `/privacy/echo/` | 2.4 GHz Wi-Fi Direct P2P mesh, `RECORD_AUDIO` strictly during live PTT, AES-256-GCM E2EE, optional pre-trip Esri tiles & Google Play Billing. **Zero cloud voice servers, Zero Ads, Zero Firebase.** |
| **4. EXOS GPS Station** (Windows x64, v0.17) | `/privacy/gps-station/` | 100% local PC execution (Python/PyInstaller + C# `ExosWindowsSensor.cs` + `pyserial`/`bleak`/`zeroconf` + optional local Chrome/Edge MV3 bridge). **Zero EXOS telemetry, Zero Ads.** |
| **5. EXOS Watchout** (`exos.ritym.watchout.watchface` v1.0.0 & `exos.ritym.watchout` v1.1.0) | `/privacy/watchout/` | Declarative Wear OS WFF v1 chronograph + 50 Hz on-watch compass RAM execution; companion uses `play-services-wearable:18.2.0` + store links. **Zero Health Connect/Google Fit export, Zero Ads, Zero Firebase.** |
| **6. EXOS FM Radio** (`com.exos.fmradio`, v1.1.5) | `/privacy/exos-fm/` | **Hybrid:** Online mode streams directly from public broadcasters via Media3 ExoPlayer 1.5.1 + Radio Browser API (`api.radio-browser.info`, where broadcasters observe device IP) + `app-update:2.1.0` + `SCHEDULE_EXACT_ALARM`/`USE_FULL_SCREEN_INTENT` alarm. Optional external USB-C (`usb-serial-for-android:3.8.0`) / BLE FM tuner is 100% offline RF. **Zero Ads, Zero Firebase, Zero `RECORD_AUDIO` mic permission.** |
| **7. EXOS TIME2GO** (`com.exos.time2go`, v1.0.3 / Gateway v2.0) | `/privacy/time2go/` (+ `/time2go/privacy.html`) | **Cloud-Assisted (NOT offline-only):** Saved routes/history local (Room/DataStore). Live Traffic checks send trip origin/destination transiently over HTTPS via EXOS Gateway to **Google Maps Platform Routes API** (not stored in billing ledger), **Google Places API**, **Google Maps SDK**, plus Smart Traffic fallback (OSMDroid/OSRM/Photon/Nominatim). Cloud wallet stores pseudonymous UID & credit ledger; **Google Play Billing 8.3.0**; free-tier **Google AdMob + `AD_ID` + Google UMP consent** (disabled 90 days with any pack). Self-service in-app & web account deletion (`/time2go/delete-account.html`). |
| **exosgps.com Website** | `/cookie-policy.html` | Static GitHub Pages site using Google Analytics 4 (`G-HNKE55GVQD`, `anonymize_ip: true`), Google Fonts, and optional click-triggered YouTube embed. Zero login cookies or website ad banners. |

## 2. Privacy Contradictions Eliminated
- Replaced blanket homepage claim *"the entire EXOS ecosystem is engineered from the bare metal up for strict offline data sovereignty"* and `"0 Bytes (None)"` table cells with accurate per-app disclosures.
- Removed unqualified statutory compliance assertions (*"Compliant with Google Play Developer Policies..."*, *"in compliance with COPPA and GDPR-K"*) and replaced them with verifiable technical disclosures paired with legal-review transparency notes.
- Preserved legacy Play Store URLs (`/privacy.html`, `/privacy-policy.html`, `/time2go/privacy.html`) returning HTTP 200 while canonicalizing cleanly to `/privacy/` and `/privacy/time2go/`.

## 3. Legal Review Checklist (Requires Qualified Legal Counsel)
- [ ] Review Indian **Digital Personal Data Protection (DPDP) Act, 2023** & notified rules applicability for EXOS TIME2GO's pseudonymous wallet UID and website GA4 analytics (notice, consent withdrawal, and Grievance Officer SLAs).
- [ ] Review **Information Technology Act, 2000 / IT Intermediary Guidelines** applicability for `grievance.html`.
- [ ] Verify **Google Play Console Data Safety Form** entries match `/privacy/<app>/` disclosures for all 7 Android/Wear OS apps (especially `AD_ID` & UMP consent on TIME2GO, `SEND_SMS` declaration on Wayfinder, and `SCHEDULE_EXACT_ALARM` / `USE_FULL_SCREEN_INTENT` on EXOS FM Radio).
- [ ] Review **EU/UK GDPR & ePrivacy** cookie consent banner requirement for GA4 on `exosgps.com` if targeting EEA visitors directly.
