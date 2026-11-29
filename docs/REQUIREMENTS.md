# Bonjour Douala launch requirements

Follow the latest owner-confirmed requirements. Retain the [Project Book](Bonjour_Douala_Website_Project_Book.docx) as a historical reference. Launch includes English and French, the six confirmed products and direct WhatsApp and email actions. A submitted website form is outside this release. See [AGENTS.md](../AGENTS.md) for the brand palette, development conventions and scope exclusions.

## Business information supplied

On 29 November 2026 the owner confirmed the SVG `BONJOURDOUALA-LOGO-V1.svg` as the official logo master, and asked that it be visible and noticeable. Use the original artwork, including the wheat emblem and “Sarl” wordmark, in the site navigation and footer. The earlier `BONJOURDOUALA-LOGO-V4.png` and [Logos.pdf](Logos.pdf) are retained as historical references. See the [asset register](IMAGE_SOURCES.md) for the master and derivatives.

**Confirmed manufacturing scope.** Bonjour Douala makes soft white bread varieties known locally as gâteau, Kumba and Agege bread. French-style crusty bread, baguettes, confectionery cakes and pastries are outside the manufacturing scope. Keep these exclusions out of commercial keyword targets, public imagery, metadata and structured data. Retain the six approved catalogue names until their mapping to the local bread terms is confirmed. See the [local keyword research](seo/LOCAL_BREAD_KEYWORD_RESEARCH.md).

**Confirmed launch catalogue**

- BIG bread
- Small Sliced bread
- Kumba
- Small round
- Big round
- Banana

**Business contact details**

- Approved public WhatsApp — `+237 674 438 236`. Generate every WhatsApp action from the centralized business configuration.
- Email — `contact@bonjourdouala.com`
- Bakery address — Nyalla Pariso
- Voice calls are excluded from this release. Opening hours are omitted unless approved.

**Company story.** Bonjour Douala began with a vision from God during prayer and meditation. The bakery faced many difficulties at the start and credits God with helping it through them. Use these facts as the basis for owner-approved English and French copy.

## Functional requirements

| ID | Requirement | Priority | Acceptance criteria | Dependencies or missing inputs |
| --- | --- | --- | --- | --- |
| FR-001 | Home introduces the bakery and highlights products. | Must Have | In each language, the page shows an introduction, brand promise and approved product highlights, with working links to Products and Contact. | Approved introduction, slogan treatment and featured products. |
| FR-002 | Products presents the six approved catalogue entries, preserving their names and approved imagery or neutral treatment. | Must Have | Both locales show the approved catalogue and publish only verified product details. | Owner approved the current catalogue and representative photography. |
| FR-003 | About explains the bakery’s identity. | Must Have | The page presents the approved bilingual story and values. | Bilingual website content approved. |
| FR-004 | Wholesale / Reseller gives business buyers a direct enquiry path. | Must Have | From the main navigation in either language, a visitor can open the page, find sections on bulk supply and distribution enquiries, and reach an approved direct contact channel without filling in a website form. Any commercial terms shown are approved. | Current wholesale copy and public enquiry destinations are approved. Verify live routing. |
| FR-005 | Contact lists verified business details and direct WhatsApp and email actions. | Must Have | Both locales show the approved address and labelled WhatsApp and email links. Hours appear only when verified and approved. | Voice calls are outside release scope. |
| FR-006 | Direct contact actions open the correct external handler. | Must Have | WhatsApp opens the approved chat and email opens a compose window with the approved recipient on a supported device. | Live handoff verification pending. |
| FR-007 | Shared header and footer provide consistent navigation. | Must Have | All five pages in both languages render a consistent header and footer. The header links to all five pages on desktop and through a visible, operable mobile menu. The current page is identifiable, links stay in the active language and the footer links to Contact. | Use the approved PDF logo and translated navigation labels. |
| FR-008 | Visitors can switch between English and French on every page. | Must Have | Each page exposes both language choices. Switching opens its counterpart, including after a direct visit or reload. Each version has its own shareable URL and sets the document language to match page copy, controls and labels. | Reviewed translations and a default language for the bare domain. |
| FR-009 | Search engines can discover both language versions. | Must Have | All ten localized pages return HTTP 200, expose indexable main content with localized titles and descriptions, and declare self-referencing canonicals and reciprocal English/French alternate links. The production sitemap lists all ten canonical URLs and production crawl rules allow access. | Verify crawl configuration after separate public release authorization. |

## Non-functional requirements

The viewport sizes, contrast thresholds and performance budgets below are proposed acceptance targets for owner review.

| ID | Requirement | Priority | Acceptance criteria | Dependencies or missing inputs |
| --- | --- | --- | --- | --- |
| NFR-001 | Support mobile, tablet and desktop layouts. | Must Have | Check all ten localized pages at widths of 320, 768 and 1440 CSS pixels. Content fits without horizontal page scrolling, clipping or overlap, and navigation and enquiry actions remain reachable. | — |
| NFR-002 | Make content and controls accessible. | Must Have | On both language versions, verify keyboard operation including menu and switcher, visible focus and no keyboard traps. Check meaningful heading order, accessible control names, and text alternatives for informative images. Verify text contrast of at least 4.5:1 for normal text and 3:1 for large text. | Approved localized labels and image descriptions. |
| NFR-003 | Keep initial page loads lightweight. | Should Have | On the production build, measure each localized page on a cold load at a 390 CSS pixel viewport. Initial transferred resources through the load event total at most 1 MB. Below-the-fold catalogue images load as visitors approach them. | Optimized production images and a repeatable browser test setup. |
| NFR-004 | Protect visitor privacy and production traffic. | Must Have | HTTP redirects to HTTPS, pages have no mixed content, and review finds no credentials in versioned files or shipped assets. The site sets no tracking cookies and sends no visitor enquiry data to a site endpoint. Resolve material security findings before launch. | Production TLS and access to the release build for review. |
| NFR-005 | Apply approved branding consistently. | Must Have | Review all ten pages against the approved logo, slogan treatment and palette in AGENTS.md. Verify primary, secondary and accent roles against the three official colors, with white used as a functional neutral. Verify consistent typography and action styling and confirm rights for every published image. | Current logo, bilingual site content and representative photography are approved. |
| NFR-006 | Make routine content changes easy to review. | Must Have | A reviewer can locate versioned content for both languages, update a product without editing page templates, and update an enquiry destination once so that every corresponding link uses the new value. All WhatsApp actions read from one centralized configuration file. Changing the configured number there updates every WhatsApp link in both languages. Shared navigation changes apply across all pages. | Agreed repository structure after stack selection. |
| NFR-007 | Publish approved, accurate content only. | Must Have | The owner approves the final bilingual copy and verifies catalogue facts, enquiry destinations and business claims against source material. Any development placeholders are clearly marked and a production review finds none, along with zero broken images or internal links. | Current content approved in both languages. Release verification remains pending. |
| NFR-008 | Verify the production release on the intended domain. | Must Have | The production build succeeds and lint and available tests run with results recorded. After owner deployment approval, DNS resolves, TLS is valid for `bonjourdouala.com`, and a separate browser or device passes the live product and wholesale enquiry journeys in both languages. | AWS Amplify approved. DNS management access is confirmed. AWS access, deployment approval and a live smoke test are pending. |

## BD-P007-C owner acceptance

The owner approved the current French and English website content, the six-product catalogue and the representative photography. The confirmed public enquiry channels are WhatsApp at +237 674 438 236 and email at contact@bonjourdouala.com. DNS management access is confirmed. AWS account access is pending.

## Launch gates and development inputs

- **Required before launch.** Obtain AWS access and explicit deployment and public release authorization. Confirm wholesale enquiry routing if separate routing is needed, and verify the configured WhatsApp and email handoffs on a supported device. Verify DNS, HTTPS and production behavior before release.
- **Approved for BD-P006.** Use licensed Unsplash photographs for the hero, catalogue and supporting sections. Select images consistent with a family-oriented bakery and match product appearance where known. Label stock photographs as illustrations and serve optimized local files with localized alternative text. [Image sources](IMAGE_SOURCES.md) records the photographer, source and licence for each photograph. Kumba, Big round and Banana use neutral branded cards pending verified product imagery.
- **Hosting and language.** Use the existing Next.js, TypeScript and Tailwind CSS app with AWS Amplify static hosting. English is the owner-approved default language. The neutral root directs to `/en/` and each locale pair uses its English URL as `x-default`. Preserve all French routes and French-market targeting. Infrastructure provisioning and deployment are pending access and approval.
