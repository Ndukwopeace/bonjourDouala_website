# BD-P007 defect register

| ID | Severity | Finding | Correction or disposition | Status |
| --- | --- | --- | --- | --- |
| QA-01 | High | The language switcher exposed “Français” and “English” as its accessible names while displaying “FR” and “EN.” Axe flagged both links across the site. | Accessible names now start with the visible abbreviation and include the full language name. | PASS |
| QA-02 | Medium | The static export had no favicon, which produced a browser 404. The site was also missing robots.txt and Open Graph metadata, and Home and Contact titles were duplicated across locales. | Exported a favicon from the approved logo and added crawl discovery, localized social metadata and distinct titles. | PASS |
| QA-03 | Medium | Cold loads of both homepages at 390 px exceeded the 1,000,000-byte target in baseline Chrome runs. | Added a smaller source for the existing hero image on narrow viewports. The desktop asset, crop and licensing remain in place. All ten corrected routes met the transfer target. | PASS |
| QA-04 | High | Bilingual website content, catalogue and imagery required owner sign-off. | Owner approved the current content, catalogue and representative photography, including the current neutral presentations. | PASS |
| QA-05 | High | Production contact handoffs remain unverified. | Owner confirmed WhatsApp and email and excluded voice calls. Verify live WhatsApp and email handoffs on a supported device. | BLOCKED |
| QA-06 | High | Draft noindex is active. | DNS management access is confirmed. AWS account access, release authorization, hosting rules, headers, live DNS and TLS verification remain pending. | BLOCKED |
| QA-07 | Low | A custom branded or bilingual 404 page remains a possible enhancement. | Keep the framework 404 artifact for the initial release, provided the host serves it with the proper HTTP status. | NOT TESTED |
| QA-08 | High | Mobile Lighthouse performance and LCP missed the BD-P007 targets. | Eliminated hydration and pre-paint synchronous layout on the localized export. English About scored 88/100 and French Wholesale scored 89/100 against the unchanged ≥90 target. The owner explicitly accepted these two exceptions for this release. Preview GO is conditional on no new blockers. [Release checklist](RELEASE_CHECKLIST.md) | FAIL |
