# website

Multi-product website for the FoxTerm studio family: **FoxTerm**, **FoxGit**, and **UChat AI**.

- Homepage: three-product overview, shared standards, technical advisory promo, studio story
- Product pages: `/foxterm`, `/foxgit`, `/uchat` (FoxTerm uses brand visuals; FoxGit and UChat AI add macOS App Store preview galleries)
- FoxGit product page: local AI model recommendations sourced from the app's built-in GGUF catalog
- Preview galleries: FoxGit and UChat AI show only macOS captures; `zh-hans` uses the Chinese App Store set, every other language uses the English set
- About: three-product family, origin story, shared standards, stack and developer profile
- Shared legal pages: privacy policy and terms of service, with UChat AI and FoxGit appendices
- Localized in English, Simplified Chinese, Traditional Chinese, Japanese, German, Russian, Spanish, French, Korean, and Brazilian Portuguese
- Static build: EJS templates + i18n JSON → `out/`, with sitemap.xml, robots.txt, and SEO metadata

Product routing, artwork, and App Store IDs live in `config/site.json`.
