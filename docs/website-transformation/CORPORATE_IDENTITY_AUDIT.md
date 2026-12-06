# 3. Corporate Identity & Brand Architecture Audit

**Date:** 2026-12-06 | **Status:** Implemented & Locally Verified

## 1. Standardized Four-Layer Corporate Identity
Verified against official MCA Certificate of Incorporation (`2026-10-06`), GST REG-06 Certificate, and corporate records:

| Layer | Standardized Name | Verified Scope & Presentation |
|---|---|---|
| **Legal Operating Entity** | **EXOS GLOBAL PRIVATE LIMITED** | CIN `U58200KA2026PTC229298`, GSTIN `29AAKCE0450D1ZW`, Registered Office: `K-441, Brigade Lakefront, EPIP Zone, Whitefield, Hoodi, Bengaluru – 560048, Karnataka, India`. Directors: Sinu Thomas Chacko (Director & Grievance Officer), Anju Alex. |
| **Primary Product Brand** | **EXOS GPS** (`https://exosgps.com/`) | Seven consumer & professional navigation, positioning, mesh radio, audio, and commute software platforms. |
| **Technology Division** | **EXOS SYSTEMS** | Software architecture, technical documentation (`/docs/`), and connected companion hardware engineering (`/hardware/`). |
| **Corporate & Hardware Portal** | **EXOS GLOBAL** (`https://exosglobal.in/`) | Parent corporate portal and currently shipping PCIe 4.0 OCuLink hardware (Model `EXOS-X16OCLM2`). |
| **Legacy Engineering Identity** | *RITYM TECHNOLOGIES* | Strictly identified as a legacy engineering namespace preserved on early Play Store packages (`com.ritym.exosgps`, `exos.ritym.watchout`, `exos.ritym.watchout.watchface`) and Windows v0.17 installer metadata for update continuity. **Never presented as a separate current operating company.** |

## 2. Issues Resolved
- Removed co-publisher wording (`EXOS Global Private Limited & RITYM Technologies`) from `time2go/privacy.html`, `time2go/terms.html`, and `time2go/delete-account.html`.
- Standardized Top Corporate Bar, Navigation, 5-Column Footer, About page, Privacy Centre, and Schema.org `Organization` (`brand`: `EXOS GPS`, `EXOS SYSTEMS`, `EXOS GLOBAL`).
- Synced cross-portal hardware reference on `about.html`, `index.html`, `hardware/`, and `llms-full.txt` to current retail model `EXOS-X16OCLM2`.
- **Remaining Owner Action:** Update `VersionInfoCompany` and `MyAppPublisher` inside Windows `installer.iss` from `RITYM Technologies` to `EXOS GLOBAL PRIVATE LIMITED` in the next Windows release (`v0.18+`).
