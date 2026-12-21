# ZUDO_DEPS_PINS

Provenance for artifacts vendored or generated from first-party (takazudo/zudolab) upstreams.
Updated by /dev-bump-zudo-deps on every sync — keep `pinned:` accurate.

## create-zudo-doc scaffold

- repo: zudolab/zudo-doc
- what: generated doc-site scaffold, selectively customized and drift-gated
- files: pages/docs/[[...slug]].tsx, pages/index.tsx, pages/[locale]/docs/[[...slug]].tsx, public/favicon-16x16.png, public/favicon-32x32.png, public/favicon.ico, public/favicon.svg, scripts/check-links.js, scripts/setup-doc-skill.sh, src/styles/global.css, tsconfig.json
- source: packages/create-zudo-doc/templates/base/ -> repo root; packages/create-zudo-doc/templates/features/i18n/files/ -> repo root; both doc-route stubs are then rewritten by the docHistory feature transformer (packages/create-zudo-doc/src/features/doc-history.ts, shipped as dist/features/doc-history.js), so their tracked copies are the PATCHED output, not the raw templates
- track: releases
- pinned: b0f0fb050e16a83dac27368819f80029cb735ed2 (v19.1.1; peeled tag, also create-zudo-doc@19.1.1 gitHead)
- updated: 2026-12-21
- notes: Reconciled published create-zudo-doc 17.0.1 → 19.1.1 tarball bytes. Template files and the doc-history transformer are unchanged from 17.0.1. index.tsx, tsconfig.json, check-links.js, and favicons still match the 19.1.1 templates. global.css package imports are unchanged; keep the Noto Sans JP/Futura overrides, normal title/logo weights, a[data-header-logo], and html:root[data-theme-pack]. Route stubs match the 19.1.1 templates after the doc-history patch (createChromeLoader, getDocPageStaticProps, DocHistoryBoundary via defineChromeBindings). Theme stays Graphite by omitting themePack. Preserve the local setup-doc-skill.sh fork (short tauri-wisdom name, Claude/Codex targets, fixed EN/JA dirs, pnpm format:md). Its porcelain worktree parser matches 19.1.1. It still skips the AUTHORING.md essay, config-based locale discovery, symlink-overwrite refusal, and Bash 3.2 support. This host sets the Cloudflare adapter without the MCP preset, so preview and deploy follow the zfb 10 adapter path (cloudflare.config.ts, `cf` 1.1.0) rather than the static-scaffold no-op. The 19.1.1 scaffold pins `cf` 1.2.0 only for the MCP preset. docSources replaces claudeResources. zdtp is not installed; the design-token panel is off. Node engines are >=26.15.0. pnpm-workspace.yaml excludes `@takazudo/*` from trust-policy downgrade checks, matching the 19.1.1 scaffold. zudo-doc 19 publishes without gitHead; the pin is the peeled v19.1.1 tag.
