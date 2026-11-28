# Home Personalization Implementation Plan

> **For agentic workers:** Apply the bounded tasks below; parent owns integration and verification.

**Goal:** Personalize the existing Latent Space homepage with an accessible AI learning identity.

**Architecture:** Keep Butterfly, inject a server-rendered homepage section through Hexo's HTML filter, and load isolated CSS through theme configuration.

**Tech Stack:** Hexo 8, Butterfly 5.7.2, Node.js, CSS, SVG, Markdown, YAML.

**Spec:** ../specs/2026-11-28-home-personalization-design.md

## Global Constraints

- No dependency or installed theme edits, fabricated personal facts, or production deployment.
- Preserve existing avatar, article bodies and downloadable experiments.
- Use semantic links, responsive layout, reduced-motion support, and visible keyboard focus.

## Review Focus

- Render the hero only on the home index, including with JavaScript disabled.
- Escape configurable text and construct links through Hexo's URL helper.
- Check mobile layout, dark mode, article navigation and missing local resources.

## Tasks

- [x] Add build-time hero, configurable homepage copy, network artwork and stylesheet.
- [x] Update theme identity, navigation, author details, typography and colors.
- [x] Add about, tags and categories; classify CNN article; hide starter example.
- [x] Generate site, inspect local links and assets, and check desktop/mobile in Edge.
- [x] Obtain an independent implementation review and resolve material findings.

Verification uses the actual generated site and browser, rather than tests that repeat static presentation markup. This workspace has no root Git repository; no branch or commit is required.

## Verification results

`npm run build` passed. All 12 generated pages have valid local link/resource targets, the homepage has exactly one server-rendered hero and one notebook heading, and the primary CTA links to the published CNN article.

Headless Edge checks passed at 1440px, 700px and 390px: no horizontal overflow, full-width stacked tablet cards, all homepage images loaded, working article navigation, dark-mode toggle, mobile menu and About page, and zero runtime exceptions. Screenshots are in `output/homepage-{desktop,dark,mobile}.png`.

Review fixes: match attributes independently of order; target the actual footer structure; align stacked card widths with the theme's 768px breakpoint; use theme-aware content-link colors. Runtime diagnostics confirmed that the HTML filter receives the output route `index.html`, not the Pug source path.

To edit copy, use `source/_data/home.yml`; appearance lives in `source/css/personal.css`. Rebuild with `npm run build` or preview with `npm run server`. No deployment was performed.
