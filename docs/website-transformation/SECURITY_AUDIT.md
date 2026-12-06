# 7. Cybersecurity & Website Hardening Audit

**Date:** 2026-12-06 | **Status:** Application-Layer Hardening Implemented; Infrastructure & Local Credential Actions Pending Owner

## 1. Security Findings & Implemented Controls
| Area | Finding / Control | Status |
|---|---|---|
| **TLS & HTTPS** | GitHub Pages Let's Encrypt TLS 1.3 SAN certificate (valid through 2027-02-24) with HTTP 301 &rarr; apex HTTPS. | **Verified Live** |
| **Content Security Policy (CSP)** | Added restrictive `<meta http-equiv="Content-Security-Policy">` across all 41 public HTML pages (strictly scoping scripts, styles, fonts, images, connect-src for GA4, and frame-src for click-triggered YouTube). | **Implemented & Verified (41/41)** |
| **Referrer & Link Safety** | `strict-origin-when-cross-origin` referrer policy and `rel="noopener noreferrer"` enforced on 100% of `target="_blank"` links (0 unsafe links). | **Implemented & Verified** |
| **Secret & Exposure Scan** | Automated scan across all 42 HTML files and public JS/JSON verified **zero exposed API keys, tokens, or private keys**. Previously exposed ADB UI XML dumps remain deleted. | **Verified Clean** |
| **Form Validation & Anti-Spam** | Static inquiry, support, feedback, and grievance forms (`contact.html`, `support.html`, `grievance.html`) include required-field validation, hidden anti-spam honeypot field (`hpWebsite`), and clipboard fallback. | **Implemented & Verified** |
| **Download Integrity** | Published verified SHA-256 checksum (`A0CD1FA3DC804909BBBC03547445FCD97E91F0BF5809333FF7434702855B9450`) + PowerShell/CertUtil commands on `/downloads.html`; honestly disclosed unsigned `v0.17` Authenticode status. | **Implemented & Verified** |
| **Responsible Disclosure** | Published `/security.html` and RFC 9116 `/.well-known/security.txt` (served via `.nojekyll`). | **Implemented & Verified** |
| **Internal Audit Docs Isolation** | Disallowed `/docs/website-audit/` and `/docs/website-transformation/` in `robots.txt`; zero secrets written into repo docs. | **Implemented & Verified** |

## 2. Remaining Infrastructure & Owner Security Items (Not Implementable Inside Static Repo)
1. **P0 — Local Git Credential Hygiene:** Rotate/revoke any plaintext GitHub PAT stored in local `.git/config` and switch the local remote URL to `https://exosgps@github.com/exosgps/exosgps.github.io.git` using Windows Git Credential Manager.
2. **P1 — HTTP Security Response Headers (`HSTS`, `X-Frame-Options`, `X-Content-Type-Options`, `Permissions-Policy`):** GitHub Pages does not allow custom HTTP response headers. Placing `exosgps.com` behind **Cloudflare Free Tier** with Response Header Transform Rules enables full A+ HTTP headers without changing GitHub Pages hosting.
3. **P1 — Email Authentication (`_dmarc.exosgps.com`):** Add a DMARC TXT record (`v=DMARC1; p=quarantine; rua=mailto:support@exosgps.com; adkim=r; aspf=r`) in GoDaddy DNS alongside existing Zoho Mail SPF/MX records.
4. **P2 — Windows Authenticode Code Signing:** Sign future Windows EXOS GPS Station releases (`v0.18+`) with an OV/EV Authenticode certificate under `EXOS GLOBAL PRIVATE LIMITED` to eliminate Windows SmartScreen warnings.
