# BD-P007 requirements traceability

The scope is the static export at `web/out`. PASS applies only to the named check. Production access, content sign-off and external app handoffs require separate evidence.

| Requirement | Evidence or check | Status |
| --- | --- | --- |
| FR-001 Home | Localized slogan, six product highlights, catalogue and reseller actions, and shared Contact link | PASS |
| FR-002 Products | Exact six names and order verified. Owner approved the current catalogue and representative photography. | PASS |
| FR-003 About | Owner approved the current bilingual story and values. | PASS |
| FR-004 Wholesale | Three enquiry steps and exact configured WhatsApp and email destinations. No form or commercial terms. Current bilingual copy is approved. Live routing verification remains pending. | BLOCKED |
| FR-005 Contact | Approved address, WhatsApp and email appear. Voice calls are outside scope. Hours are omitted. | PASS |
| FR-006 Contact handlers | Configured WhatsApp and email URLs verified locally. Independent-device handoffs remain pending. | BLOCKED |
| FR-007 Navigation | Header and footer routes, fixed positioning, active state and mobile navigation | PASS |
| FR-008 Localization | Ten directly accessible pages, refresh, language attribute and same-page language switch | PASS |
| FR-009 Search discovery | Titles, descriptions, canonical URLs, hreflang, sitemap, robots, favicon and social metadata. Draft noindex remains in effect. | BLOCKED |
| NFR-001 Responsive | All ten routes at 320, 390, 768, 1024, 1440 and 1920 CSS px. Check fit, fixed header offsets, image loading and mobile menu. | PASS |
| NFR-002 Accessibility | WCAG 2.2 AA axe tag scan and keyboard checks. Zero automated violations on all ten routes after settling motion. Full assistive-technology and manual WCAG audit separately required. | PASS |
| NFR-003 Performance | English About (88) and French Wholesale (89) remain below the ≥90 target. The owner accepted both exceptions for this release. Maximum 390 px transfer was 255,019 B. [Performance remediation](PERFORMANCE_REPORT.md) | FAIL |
| NFR-004 Security and privacy | Production dependency audit, local asset scan, cookie and third-party request checks. Live HTTPS and response headers require hosting access. | BLOCKED |
| NFR-005 Brand | Official logo, approved palette, Nunito Sans and recorded image rights. Owner approved current site content and photography. | PASS |
| NFR-006 Maintainability | Central contact config, locale files, stock photo mapping and shared navigation | PASS |
| NFR-007 Content | Current site content and catalogue approved. Export checked for visible unfinished placeholder copy. | PASS |
| NFR-008 Launch verification | Static build and verification can run locally. DNS access is confirmed. AWS access, live DNS and TLS checks, and separate-device verification remain pending. | BLOCKED |

## Additional acceptance checks

| Check | Expected evidence | Status |
| --- | --- | --- |
| Invalid route | Missing localized route has HTTP 404 and exported `404.html` exists | PASS |
| Browser errors | No unexpected console or page errors on valid routes | PASS |
| Production isolation | No Next.js development indicator, development preview routes, backend/API endpoints or unsolicited remote requests | PASS |
| Screen-reader manual testing | VoiceOver or another supported screen reader with keyboard and touch | NOT TESTED |
| Live browser and hosting | Amplify response status, security headers, root redirect, HTTPS, DNS and device contact handoffs | BLOCKED |
