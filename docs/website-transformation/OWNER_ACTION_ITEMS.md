# 12. Outstanding Owner Action Items & Decisions

**Date:** 2026-12-06

The following items require business-owner credentials, external platform access, DNS changes, software build signing, or qualified legal review and were intentionally **not** executed without owner authorization:

## P0 — Immediate Security & Deployment Actions
1. **Revoke Legacy GitHub PAT & Migrate Local `.git/config`:** Revoke any plaintext GitHub Personal Access Token previously saved in local `.git/config`, then switch the remote URL to `https://exosgps@github.com/exosgps/exosgps.github.io.git` so pushes use Windows Git Credential Manager cleanly (matching `exosglobal.in`).
2. **Review & Approve Push to Production (`main`):** All changes are validated locally (`0` errors, `0` warnings, `51/51` HTTP 200 OK) and committed cleanly to local Git. Confirm when ready to push live to `exosgps/exosgps.github.io`.

## P1 — External Search Engine, DNS & HTTP Security Infrastructure
3. **Google Search Console & Bing Webmaster Tools:** Verify `exosgps.com` and submit `https://exosgps.com/sitemap.xml`. Never assume indexing until confirmed inside Search Console / Bing reports.
4. **Add `_dmarc.exosgps.com` TXT Record (GoDaddy DNS):** Add `v=DMARC1; p=quarantine; rua=mailto:support@exosgps.com; adkim=r; aspf=r` to protect domain email reputation alongside Zoho Mail MX/SPF records.
5. **Cloudflare Free Tier Proxy (Recommended for A+ HTTP Security Headers):** Configure Cloudflare Transform Rules for `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy`, `Permissions-Policy`, and HTTP-level `Content-Security-Policy` (GitHub Pages does not support custom HTTP response headers).
6. **Confirm `support@exosgps.com` Zoho Mailbox:** Send a live test message to verify inbound delivery and reply handling.

## P1 — Software Release & Play Console Alignment
7. **Update Windows Installer v0.18 Metadata & Authenticode Signing:** Update `MyAppPublisher` and `VersionInfoCompany` in `clients\windows-desktop\installer.iss` from `RITYM Technologies` to `EXOS GLOBAL PRIVATE LIMITED`, sign the executable with an OV/EV Authenticode certificate, and update the SHA-256 checksum on `/downloads.html`.
8. **Align Google Play Console Privacy URLs & Data Safety Forms:** Optionally point each app's Play Console Privacy Policy URL to its dedicated `/privacy/<app>/` page (legacy `/privacy.html` and `/time2go/privacy.html` remain live for zero disruption) and verify Play Console Data Safety declarations match our source-code-audited policies.

## P2 — Legal Review, Brand Authority & Post-Deploy Testing
9. **Qualified Legal Review:** Have legal counsel review the Privacy Centre, DPDP Act / IT Act disclosures, Grievance Redressal SLA, Terms, Refund, and Warranty policies (see checklist in `PRIVACY_AND_DATA_GOVERNANCE_AUDIT.md`).
10. **Official Social / Brand Profiles (`sameAs`):** Share verified LinkedIn, YouTube, and public GitHub URLs once live so they can be added to `Organization.sameAs`.
11. **Independent Post-Deploy External Verification:** After pushing live, run Google Rich Results Test, PageSpeed Insights, SSL Labs, SecurityHeaders.com, and live device checks on Android, iOS, and Windows.
