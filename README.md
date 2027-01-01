# website

Multi-product website for the FoxTerm studio family: **FoxEditor**, **FoxTerm**, **FoxGit**, and **UChat AI**.

- Homepage: product-family overview with a leading full-width featured FoxEditor row, the three regular brand-mark cards, an end-to-end workflow strip, a vector-geometry and iconography showcase for the four marks, App Store and coming-soon CTAs, pricing labels, shared standards and trust metrics, technical advisory promo, studio story
- Product pages: `/foxterm`, `/foxgit`, `/foxeditor`, `/uchat` (FoxTerm uses brand visuals; FoxGit and UChat AI add macOS App Store preview galleries)
- The homepage and product pages carry a floating anchor navigation: a hover-expanding dot rail on wide screens and a bottom-right page-nav sheet on narrow screens, with scroll spy over each page's sections (overview, apps/features, design/guides, standards, FAQ, download and so on)
- FoxEditor: featured pre-release product, shown as the leading full-width row above the three-card lineup. It combines the full UChat AI assistant and the full FoxGit Git workflow in one native macOS editor. It is marked coming soon, has no gallery or screenshots, and uses the App Store Connect ID from `config/site.json` only when its storefront link is enabled. Its page carries a models section with recommended local Qwen2.5-Coder models for the AI assistant and inline FIM completion, a 28+ cloud provider list, and an import/licence note. It also has a language-services section (LSP 3.17 hosted by Development Companion — the sandboxed editor ships and runs no language servers; one-command server install, user overrides) and a standalone Development Companion section (local use: macOS, arm64 and amd64; a Linux build for remote development is in development), with a three-step install/start/connect guide: Homebrew or one-line install, background service, token/URI connection, plus links to the full install guide on GitHub. Remote development (Linux) is in development and not available yet. Its page also has an architecture section: a side-by-side Web-stack vs Swift + Core Text comparison, the shared memory/latency story, and the NSTextView-to-Core Text editing-surface account.
- Product ordering: FoxEditor leads the home product lineup, product-page cross-links and home JSON-LD. Top navigation, mobile menu and footer product links use each product's `navOrder` in `config/site.json` (FoxTerm, FoxEditor, FoxGit, UChat AI).
- FoxGit and UChat AI: currently marked coming soon. Their product pages keep their preview galleries, but App Store CTAs, download URLs, and purchase offers are hidden until `comingSoon` is cleared in `config/site.json`
- FoxGit product page: local AI model recommendations sourced from the app's built-in GGUF catalog
- Preview galleries: FoxGit and UChat AI show only macOS captures; `zh-hans` uses the Chinese App Store set, every other language uses the English set
- About: studio story, shared standards, stack and developer profile
- Shared legal pages: privacy policy and terms of service, with UChat AI and FoxGit appendices
- Localized in English, Simplified Chinese, Traditional Chinese, Japanese, German, Russian, Spanish, French, Korean, and Brazilian Portuguese
- Static build: EJS templates + i18n JSON → `out/`, with sitemap.xml, robots.txt, hreflang alternates, and SEO metadata
- Homepage JSON-LD: `Organization`, `WebSite`, and localized `SoftwareApplication` nodes for every product. Available apps include platform, offer, and App Store download data; pre-release products are emitted without offers, download URL, or screenshots
- App Store rating in the homepage trust strip is opt-in through `socialProof.rating.enabled` in `config/site.json`; leave it off until a verified storefront rating is available

Product routing, artwork, and App Store IDs live in `config/site.json`.
