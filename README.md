# website

Multi-product website for the FoxTerm studio family: **FoxTerm**, **FoxGit**, and **UChat AI**.

- Homepage: three-product overview with brand-mark cards, an end-to-end workflow strip, App Store CTAs, pricing labels, shared standards and trust metrics, technical advisory promo, studio story
- Product pages: `/foxterm`, `/foxgit`, `/uchat` (FoxTerm uses brand visuals; FoxGit and UChat AI add macOS App Store preview galleries)
- FoxGit product page: local AI model recommendations sourced from the app's built-in GGUF catalog
- Preview galleries: FoxGit and UChat AI show only macOS captures; `zh-hans` uses the Chinese App Store set, every other language uses the English set
- About: three-product family, origin story, shared standards, stack and developer profile
- Shared legal pages: privacy policy and terms of service, with UChat AI and FoxGit appendices
- Localized in English, Simplified Chinese, Traditional Chinese, Japanese, German, Russian, Spanish, French, Korean, and Brazilian Portuguese
- Static build: EJS templates + i18n JSON → `out/`, with sitemap.xml, robots.txt, hreflang alternates, and SEO metadata
- Homepage JSON-LD: `Organization`, `WebSite`, and three localized `SoftwareApplication` nodes with platform, offer, and App Store download data
- App Store rating in the homepage trust strip is opt-in through `socialProof.rating.enabled` in `config/site.json`; leave it off until a verified storefront rating is available

Product routing, artwork, and App Store IDs live in `config/site.json`.
