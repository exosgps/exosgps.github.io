# EXOSGPS.COM — Pre-Transformation Baseline Snapshot (2026-12-06)

**Target Domain:** `https://exosgps.com/`
**Hosting:** GitHub Pages (`exosgps/exosgps.github.io`, `main` branch, `.nojekyll` enabled, Let's Encrypt TLS 1.3)
**Baseline Git Commit / Backup Tag:** `0c6bfb8` (tagged `pre-enterprise-v2`)
**Operating Legal Entity:** EXOS GLOBAL PRIVATE LIMITED (CIN: `U58200KA2026PTC229298`, GSTIN: `29AAKCE0450D1ZW`, Bengaluru, Karnataka, India)

---

## 1. Site Inventory at Baseline

- **23 HTML files** (`index.html`, `about.html`, `contact.html`, `support.html`, `docs.html`, `faq.html`, `security.html`, `cookie-policy.html`, `terms.html`, `refund.html`, `404.html`, `privacy.html`, `privacy-policy.html`, `privacy/index.html`, `time2go/privacy.html`, `time2go/terms.html`, `time2go/delete-account.html`, `transceiver-guide.html`, `wayfinder-guide.html`, `echo-guide.html`, `station-guide.html`, `fmradio-guide.html`, `time2go-guide.html`).
- **Discovery files:** `robots.txt`, `sitemap.xml` (20 URLs), `llms.txt`, `llms-full.txt`, `.well-known/security.txt`, `version.json`.
- **Downloadable installer:** `downloads/EXOS-GPS-Station-Setup-v0.17.exe` (`18,030,539` bytes, SHA-256 `A0CD1FA3DC804909BBBC03547445FCD97E91F0BF5809333FF7434702855B9450`).

---

## 2. Verified Source-Code Audit of All 7 EXOS Applications

Every application repository in `D:\EXOS\` was audited directly (`AndroidManifest.xml`, `build.gradle.kts`, `libs.versions.toml`, `installer.iss`, `requirements.txt`, `package.json`) to eliminate assumptions in privacy and product documentation:

| # | Product | Package ID / Target | Verified Version & Min OS | Verified SDKs & Network Endpoints | Verified Local-Only vs. External Data |
|---|---|---|---|---|---|
| 1 | **EXOS Transceiver** | `com.ritym.exosgps` | v1.2.0, Android 7.0+ (`minSdk 24`, `targetSdk 36`) | `billing-ktx:8.0.0`, `play-services-auth-blockstore:16.4.0`; **Zero Ads / Zero Firebase** | GNSS/NMEA coordinates strictly on-device & local Bluetooth SPP/BLE; internet used only for Google Play Billing & encrypted Blockstore license restore. |
| 2 | **EXOS Wayfinder** | `com.exos.wayfinder` | v1.2.9, Android 8.0+ (`minSdk 26`, `targetSdk 36`) | `play-services-location:21.3.0`, `billing-ktx:8.0.0`, `app-update-ktx:2.1.0`; optional tile downloads (`server.arcgisonline.com`), `exosgps.com/version.json`, user-triggered `SEND_SMS` SOS / share intents; **Zero Ads / Zero Firebase** | Waypoints, trails, MGRS/UTM calculations stored locally; optional pre-trip map tiles fetched on user demand; zero EXOS location servers. |
| 3 | **EXOS Echo** | `com.exos.mesh` | v1.2.1–1.2.3, Android 8.0+ | Dedicated 2.4 GHz Wi-Fi Direct P2P Mesh (`802.11`), 16 kHz IMA-ADPCM PTT (`RECORD_AUDIO`), AES-256-GCM E2EE, Google Play Billing (Pro sponsor passes), optional pre-trip tile cache (`server.arcgisonline.com`); **Zero Ads / Zero Firebase** | Voice frames and mesh chat transmitted strictly peer-to-peer over local Wi-Fi Direct radio; zero cloud voice servers or recording. |
| 4 | **EXOS GPS Station** | Windows Desktop (`EXOS-GPS-Station-Setup-v0.17.exe`) | v0.17, Windows 10/11 (x64) | Python (`PyInstaller`) + C# Windows Location Sensor helper (`ExosWindowsSensor.cs`), `pyserial`, `bleak`, `zeroconf`, optional Chrome/Edge MV3 browser bridge extension; **Zero Ads / Zero Telemetry** | Local Bluetooth SPP/BLE/COM NMEA processing only. *Audit note:* v0.17 `installer.iss` still declares `VersionInfoCompany=RITYM Technologies` and is currently unsigned (Authenticode pending). |
| 5 | **EXOS Watchout** | `exos.ritym.watchout.watchface` (WFF v1, v1.0.0) & `exos.ritym.watchout` (Companion/Compass, v1.1.0) | Wear OS 4/5 & Android 8.0+ (`minSdk 26`, `targetSdk 35`) | `play-services-wearable:18.2.0`; WFF v1 declarative XML watch face; **Zero Ads / Zero Firebase** | Inertial compass & Wear OS complications run strictly on watch/phone RAM; companion `INTERNET` permission used solely for Play Store listing links. |
| 6 | **EXOS FM Radio** | `com.exos.fmradio` | v1.1.5, Android 8.0+ (`minSdk 26`, `targetSdk 36`) | `media3-exoplayer:1.5.1` (HLS/stream), `usb-serial-for-android:3.8.0`, `play:app-update:2.1.0`, Radio Browser API (`api.radio-browser.info`), third-party audio streams & podcast RSS, `SCHEDULE_EXACT_ALARM` / `USE_FULL_SCREEN_INTENT` wake alarm; **Zero Ads / Zero Firebase / Zero Mic (`RECORD_AUDIO`)** | **Two distinct modes:** (a) Internet Streaming & Podcasts connects directly to third-party public broadcast servers (which observe device IP); (b) Optional EXOS USB-C / BLE FM hardware tuner operates 100% offline over analog FM (`87.5–108.0 MHz`). |
| 7 | **EXOS TIME2GO** | `com.exos.time2go` | v1.0.3 (v2.0 backend gateway), Android 8.0+ (`minSdk 26`, `targetSdk 36`) | **Google Maps Platform Routes API** (`routes.googleapis.com`), **Google Places API**, **Google Maps SDK**, **OSMDroid / OSRM / Photon / Nominatim** (Smart Traffic free fallback), **Google AdMob** + `AD_ID` + **Google UMP consent** (free tier), **Google Play Billing 8.3.0**, **Play In-App Updates**, EXOS TIME2GO Gateway Node.js ledger | Saved commutes & 30-day calendar stored locally (Room/DataStore). Live Traffic Checks send origin/destination transiently over HTTPS to EXOS Gateway -> Google Routes API (not retained in billing ledger). Cloud wallet stores pseudonymous UID & credit ledger. Free tier displays AdMob banner (removed for 90 days with any pack). |

---

## 3. High-Priority Deficiencies Identified at Baseline

1. **Privacy Architecture Contradictions:**
   - Homepage `#privacy` section claimed *"the entire EXOS ecosystem is engineered from the bare metal up for strict offline data sovereignty"* and listed `"0 Bytes (None)"` for Transceiver, Wayfinder, and Echo without accurately disclosing Google Play Billing, Google Blockstore, optional Esri map tile caching, or FM Radio internet streaming connections.
   - `/privacy/` was a copy of the legacy offline privacy policy rather than a centralized **Privacy Centre** linking to all 7 individual app privacy policies (`/privacy/transceiver/`, `/privacy/wayfinder/`, `/privacy/echo/`, `/privacy/gps-station/`, `/privacy/watchout/`, `/privacy/exos-fm/`, `/privacy/time2go/`).
   - Several privacy pages asserted unqualified legal compliance (*"Compliant with Google Play Developer Policies..."*) instead of providing transparent disclosures paired with an owner legal review checklist.
   - `time2go/privacy.html` title still displayed `EXOS Global Private Limited & RITYM Technologies` as co-publishers.
2. **Corporate Identity & Brand Architecture Gaps:**
   - `EXOS SYSTEMS` technology division was missing across brand architecture, homepage, About page, footers, structured data, and `llms.txt`.
   - `about.html` referenced outdated hardware model `EXOS-25L29-T1` instead of current retail model `EXOS-X16OCLM2`.
3. **Missing Dedicated Pages & Documentation Architecture:**
   - **EXOS Watchout** had no dedicated product or documentation page (`index.html` schema pointed to `#watchout`).
   - Missing searchable `/docs/` Knowledge Centre and 7 structured product hubs (`/docs/transceiver/`, `/docs/wayfinder/`, `/docs/echo/`, `/docs/gps-station/`, `/docs/watchout/`, `/docs/exos-fm/`, `/docs/time2go/`).
   - Missing `/downloads.html` (dedicated Download Verification & Release Centre), `/grievance.html` (Grievance Redressal), `/warranty.html` (Warranty Policy), and `/hardware/` (Future Hardware Roadmap & reusable template).
4. **Technical Specification Drift:**
   - EXOS GPS Station was described as purely `"native C#"` instead of its actual **Python (PyInstaller) + C# Windows Location Sensor helper (`ExosWindowsSensor.cs`) + Bluetooth/BLE/COM + optional Chrome/Edge browser extension** architecture.
   - EXOS FM Radio version in JSON-LD was stale (`1.1.1` vs verified `1.1.5`), and internet streaming vs hardware FM tuner modes needed explicit separation.
   - EXOS GPS Station v0.17 Windows installer carries legacy `VersionInfoCompany=RITYM Technologies` metadata and is not yet Authenticode-signed.
5. **Security & External Infrastructure Gaps:**
   - `index.html` and legacy pages lacked Content Security Policy `<meta>` headers; contact/support forms lacked anti-spam honeypot fields and structured product feedback intake.
   - GitHub Pages does not support custom HTTP response headers (`HSTS`, `CSP`, `X-Frame-Options`, `X-Content-Type-Options`, `Permissions-Policy`); Cloudflare Free Tier proxy + `_dmarc.exosgps.com` DNS record remain owner-level infrastructure items.
   - Local `.git/config` contains a legacy plaintext PAT requiring owner revocation and migration to Git Credential Manager.
