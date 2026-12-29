import { defineConfig } from "zfb/config";
import { zudoDoc } from "@takazudo/zudo-doc/config";

// zudo-doc 4.x single-entry config API (epic zudolab/zudo-doc#2651): the whole
// site configuration is one `zudoDoc({...})` call. It shallow-merges these
// fields over the package defaults and returns a complete ZfbConfig — the host
// spreads nothing. Only non-default fields are set below; everything omitted
// keeps its documented @default (see @takazudo/zudo-doc/config). The canonical
// seven directives (note/tip/info/warning/danger/caution/details) are the
// package default, so `directives` is omitted.
export default defineConfig(
  zudoDoc({
    // ── Deploy shell ──────────────────────────────────────────────────────
    // Cloudflare adapter — required for the Workers deploy. Bindings live in
    // cloudflare.config.ts. zfb 9 packages the build and previews it with Workerd.
    adapter: "@takazudo/zfb-adapter-cloudflare",
    // Pin the dev/preview port — the generated CLAUDE.md and the Tauri dev
    // wrappers assume 4321 (also the package default).
    port: 4321,

    // ── Site identity ─────────────────────────────────────────────────────
    siteName: "zudo-tauri-wisdom",
    siteDescription: "Takazudo's Tauri dev notes for me and AI agents",
    // Must be set explicitly: zudo-doc's `logo` defaults to "auto" (4.4.0+),
    // which renders a generated placeholder mark over this site's own banner.
    // Omitting this line silently loses the brand asset, with a green build.
    logo: "/img/logo.svg",
    githubUrl: "https://github.com/Takazudo/zudo-tauri-wisdom",
    siteUrl: "https://zudo-tauri-wisdom.takazudomodular.com",
    metaTags: {
      description: true,
      keywords: "",
      ogImage: "/img/ogp.png",
      ogSiteName: true,
      twitterCard: "summary_large_image",
      twitterCreator: "@Takazudo",
    },
    // Site webfont — Noto Sans JP for JA + Latin body text. Emitted as real
    // <head> links (preconnect + async-loaded stylesheet). Never load the font
    // via global.css @import: Tailwind v4 bundling can push it past the first
    // style rule, making the browser silently drop it.
    head: {
      preconnect: [
        { href: "https://fonts.googleapis.com" },
        { href: "https://fonts.gstatic.com", crossorigin: "anonymous" },
      ],
      stylesheets: [
        {
          href: "https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@300;400;500;700&display=swap",
          async: true,
        },
      ],
    },

    // Wide home grid on `/` and every locale home. Replaces the former
    // hand-reconstructed pages/index.tsx, which existed only because zudo-doc
    // 4.2.1 had no toggle for this (zudolab/zudo-doc#2959). 4.4.x added
    // `home.wide`, so the package-owned route is used again and index.tsx is
    // back to the locked 1-line re-export.
    home: { wide: true },
    // Graphite, the current default. create-zudo-doc writes `themePack` only
    // when the choice differs from the pack omission resolves to. On a
    // light/dark site that pack is Graphite, so the field stays unset.

    // ── Locales (bilingual EN default + JA) ───────────────────────────────
    locales: {
      ja: { label: "JA", dir: "src/content/docs-ja" },
    },

    // ── Features ──────────────────────────────────────────────────────────
    // Must be set explicitly: zudo-doc's `sitemap` defaults to false, and the
    // disabled state is not "no sitemap" — the route is still emitted, as an
    // empty <urlset>. That is a positive "this site has no indexable pages"
    // signal to crawlers, produced by a fully green build (#78). robots.txt
    // reads the same flag, so its `Sitemap:` line disappears along with it.
    sitemap: true,
    docMetainfo: true,
    llmsTxt: true,
    cjkFriendly: true,
    docHistory: true,
    bodyFootUtilArea: {
      docHistory: true,
      viewSourceLink: false,
    },
    sidebarResizer: true,
    sidebarToggle: true,
    imageEnlarge: true,
    // Replaces claudeResources (removed in zudo-doc 14). Generated pages live
    // under /docs/claude/{instructions,commands,skills,agents}/. The authored
    // Japanese stub at docs-ja/claude/index.mdx stays; the prefix below keeps
    // the generator from writing a locale index over it.
    docSources: [{ id: "claude", preset: "claude-code", root: ".claude" }],
    defaultLocaleOnlyPrefixes: ["/docs/claude/"],

    // ── Chrome: footer + header nav ───────────────────────────────────────
    footer: {
      links: [],
      copyright: `Copyright © ${new Date().getFullYear()} <a href="https://x.com/Takazudo" rel="nofollow noreferrer noopener" target="_blank">Takazudo</a>. Built with <a href="https://zudo-doc.takazudomodular.com/" rel="nofollow noreferrer noopener" target="_blank">zudo-doc</a>. Enjoy synth on <a href="https://takazudomodular.com/" rel="nofollow noreferrer noopener" target="_blank">Takazudo Modular</a>.`,
    },
    chromeBindingsModule: "./src/chrome-bindings.tsx",
    headerNav: [
      { label: "Overview", path: "/docs/getting-started", categoryMatch: "getting-started" },
      { label: "Architecture", path: "/docs/architecture", categoryMatch: "architecture" },
      { label: "Rust Backend", path: "/docs/rust-backend", categoryMatch: "rust-backend" },
      { label: "Frontend", path: "/docs/frontend", categoryMatch: "frontend" },
      { label: "Dev Server", path: "/docs/dev-server", categoryMatch: "dev-server" },
      { label: "Deployment", path: "/docs/deployment", categoryMatch: "deployment" },
      { label: "Mobile", path: "/docs/mobile", categoryMatch: "mobile" },
      { label: "Recipes", path: "/docs/recipes", categoryMatch: "recipes" },
      { label: "Claude", path: "/docs/claude", categoryMatch: "claude", versioned: false },
    ],
    headerRightItems: [
      { type: "component", component: "github-link" },
      { type: "component", component: "theme-toggle" },
      { type: "component", component: "search" },
      { type: "component", component: "language-switcher" },
    ],
  }),
);
