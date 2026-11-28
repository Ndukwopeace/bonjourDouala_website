# BD-P010 — Localized SEO page matrix

**Evidence** Live HTTPS apex HTML, 28 November 2026, Africa/Douala. Every path below is relative to `https://bonjourdouala.com`. Titles show the live prefix and all end in ` | Bonjour Douala`. Headings are scoped to main content. See the [audit report](SEO_AUDIT_REPORT.md) for host behavior and reproducible commands.

## French pages

| Path | Title prefix and exact meta description | Main heading hierarchy | Search intent and page assessment | Images and contextual links |
| --- | --- | --- | --- | --- |
| `/fr/` | **Accueil**. « Bonjour Douala est une boulangerie à Douala, au Cameroun. » | H1 Votre satisfaction fait notre succès. H2 Nos produits, Notre histoire, Vous êtes revendeur ? Six catalogue H3s under Nos produits. | General/local bakery discovery. Description names city but matches About exactly. Hero introduction misses Nyalla Pariso and uses the slogan as its H1. Keep slogan and give nearby text clearer local context. | Responsive `hero[-mobile].webp`, four catalogue photos, `story.webp`. Descriptive French alt text. “Découvrir nos produits” and “Voir tout le catalogue” are clear. “À propos” could describe the bakery story. Links to Wholesale and About; Contact in navigation/footer. |
| `/fr/produits/` | **Produits**. « Découvrez les six produits de la boulangerie Bonjour Douala et contactez-nous pour en savoir plus. » | H1 Nos produits. Six product-name H2s and H2 Besoin d’aide pour choisir un produit ? | Catalogue exploration. Approved names give little product-specific context. Add verified descriptions when supplied. | `big-bread.webp`, `small-sliced-bread.webp`, `small-round.webp`, `big-round.webp` use descriptive localized alt text. Kumba and Banana are name-only. Clear illustrative disclosure and “Nous contacter” CTA. |
| `/fr/a-propos/` | **À propos**. « Bonjour Douala est une boulangerie à Douala, au Cameroun. » | H1 À propos de Bonjour Douala. H2 Les débuts de Bonjour Douala, Notre vision, Vous souhaitez en savoir plus ? | Branded trust and story. Distinct body with a short story overlap on Home. Differentiate description with approved origin and family bakery vision. | `story.webp`, “Des mains saupoudrent de farine une pâte à pain”; “Nous contacter” links to Contact. |
| `/fr/revendeurs/` | **Revendeurs**. « Contactez la boulangerie pour toute demande de distribution ou d’approvisionnement en gros. » | H1 Distribution et revente. H2 Comment nous contacter and Parlons de votre projet. Three H3 enquiry steps under first H2. | B2B bread supply, distribution and resale. Generic title and intro omit Douala; entry steps are useful. Discuss only confirmed coverage and service terms. | `wholesale.webp`, “Pains présentés dans un panier en boulangerie”; WhatsApp and Courriel link directly. Add a relevant catalogue link in the enquiry context. |
| `/fr/contact/` | **Contactez-nous**. « Contactez la boulangerie Bonjour Douala par WhatsApp ou par courriel. » | H1 Contactez-nous. H2 WhatsApp, Courriel, Notre adresse. | Branded contact and directions. Visible address is Nyalla Pariso, Douala. Include the neighborhood in the snippet and add verified directions if approved. | Brand mark and decorative menu icon only. Semantic address and explicit messaging/email CTAs. |

## English pages

| Path | Title prefix and exact meta description | Main heading hierarchy | Search intent and page assessment | Images and contextual links |
| --- | --- | --- | --- | --- |
| `/en/` | **Home**. “Bonjour Douala is a bakery in Douala, Cameroon.” | H1 Your satisfaction is our success. H2 Our products, Our story, Are you a reseller? Six catalogue H3s under Our products. | General/local bakery discovery. Description matches About exactly; visible opening copy omits Nyalla Pariso. Preserve the slogan and place a location sentence nearby. | Same image files as French Home with localized alt text. “Explore our products” and “View the full catalogue” are clear. Improve “About” story anchor. Contact is in navigation/footer. |
| `/en/products/` | **Products**. “Explore the six products from Bonjour Douala bakery and contact us to learn more.” | H1 Our products. Six product-name H2s and H2 Need help choosing a product? | Catalogue exploration. Same approved product names and minimal item detail as FR. Add verified English descriptions with equivalent meaning. | Same four catalogue images with localized alt; Kumba and Banana name-only. Clear illustrative disclosure and “Contact us” CTA. |
| `/en/about/` | **About**. “Bonjour Douala is a bakery in Douala, Cameroon.” | H1 About Bonjour Douala. H2 How Bonjour Douala began, Our vision, Want to learn more about Bonjour Douala? | Branded trust and story. Meaning aligns with French. Give the snippet distinct story/vision context. | `story.webp`, “Hands dusting bread dough with flour”; “Contact us” links to Contact. |
| `/en/wholesale/` | **Wholesale**. “Contact the bakery about distribution or bulk supply enquiries.” | H1 Wholesale and resellers. H2 How to enquire and Tell us about your plans. Three H3 enquiry steps under first H2. | B2B bread supply. Clarify bread and the Douala market in title/intro. Link the range in the buyer journey. | `wholesale.webp`, “Bread arranged in a bakery display basket”; WhatsApp and Email link directly. |
| `/en/contact/` | **Contact us**. “Get in touch with Bonjour Douala bakery by WhatsApp or email.” | H1 Contact us. H2 WhatsApp, Email, Our address. | Branded contact and directions. Address is visible. Add neighborhood context to the snippet and an approved directions link if available. | Brand mark and decorative menu icon only. Semantic address and explicit messaging/email CTAs. |

The six Home H3s and Products H2s in both languages are **BIG bread, Small Sliced bread, Kumba, Small round, Big round and Banana**. English product labels in the French catalogue are the approved names. Preserve them until the owner approves descriptive French equivalents or supplementary labels. The bilingual review found no conflicting location, enquiry channel, catalogue, story or wholesale claims. Repeated product names and story excerpts across Home and interior pages serve different levels of detail. No identical full-page content was identified within a locale.

All audited pages use `header`, `nav`, `main` and `footer`; catalogue entries use list markup, wholesale steps use an ordered list and Contact uses `address`. All editorial photos have localized alt text. Generic role-based filenames are a minor concern and product filenames are already descriptive. Existing global navigation and the language switcher make all URLs discoverable. Contact links match the approved WhatsApp and email destinations. Mobile Chrome found no unresolved same-document anchors.

## International and indexability checks per route

Each FR/EN pair shares the same two absolute hreflang targets in HTML and the sitemap. The URL in each Canonical column is the corresponding HTTPS apex URL. `x-default` is absent for all five pairs. All ten return HTTP 200, have the locale indicated by their prefix, and fail public indexing eligibility due to `noindex, nofollow`.

| Group | French canonical path | English canonical path | Language, canonical and reciprocity | Public index eligibility |
| --- | --- | --- | --- | --- |
| Home | `/fr/` | `/en/` | PASS | FAIL |
| Products | `/fr/produits/` | `/en/products/` | PASS | FAIL |
| About | `/fr/a-propos/` | `/en/about/` | PASS | FAIL |
| Wholesale | `/fr/revendeurs/` | `/en/wholesale/` | PASS | FAIL |
| Contact | `/fr/contact/` | `/en/contact/` | PASS | FAIL |

Language codes `fr` and `en` fit the current language-based structure. No country-specific URL variants are needed for this release. The owner-approved English root and per-pair English `x-default` supersede this historical audit’s language fallback observations. See the [brand and locale report](BRAND_IDENTITY_AND_LOCALE_REPORT.md). [Google localized versions guidance](https://developers.google.com/search/docs/specialty/international/localized-versions)
