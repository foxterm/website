# website

Multi-product website for the FoxTerm studio family: **FoxTerm**, **FoxGit**, **FoxEditor**, and **UChat AI**.

- Homepage: product-family overview with brand-mark cards, a full-width featured FoxEditor row, an end-to-end workflow strip, a vector-geometry and iconography showcase for the four marks, App Store and coming-soon CTAs, pricing labels, shared standards and trust metrics, technical advisory promo, studio story
- Product pages: `/foxterm`, `/foxgit`, `/foxeditor`, `/uchat` (FoxTerm uses brand visuals; FoxGit and UChat AI add macOS App Store preview galleries)
- The homepage and product pages carry a floating anchor navigation: a hover-expanding dot rail on wide screens and a bottom-right page-nav sheet on narrow screens, with scroll spy over each page's sections (overview, apps/features, design/guides, standards, FAQ, download and so on)
- FoxEditor: featured pre-release product, shown as its own full-width row beneath the regular card lineup. It combines the full UChat AI assistant and the full FoxGit Git workflow in one native macOS editor. It is marked coming soon, has no gallery or screenshots, and uses the App Store Connect ID from `config/site.json` only when its storefront link is enabled. Its page also carries a models section with recommended local Qwen2.5-Coder models for the AI assistant and inline FIM completion, a 28+ cloud provider list, and an import/licence note. It also has language-services (LSP 3.17 hosted by FoxEditorAgent — the sandboxed editor ships and runs no language servers; one-command server install, user overrides) and remote-development (FoxEditorAgent: QUIC/TLS 1.3, workspace files and watching, remote LSP, PTY terminals, streamed tasks, TCP port forwarding, session resume, token/mDNS security) sections, plus a standalone FoxEditorAgent section (macOS and Linux, arm64 and amd64) covering local development (same Mac, loopback endpoint) and remote development, with a three-step install/start/connect guide: Homebrew or one-line install, background service with automatic sudo on Linux, token/URI connection, mDNS LAN discovery and firewall notes, plus links to the full install guide on GitHub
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
