# Xenxz Novel Reader website

VitePress site based on the Mihon website code (MPL-2.0, see `LICENSE`),
deployed to Cloudflare Pages project `xznreader` from GitHub
`CursedXenxz/xenxz-novel-reader-website`.

- Pages in `src/`; theme in `src/.vitepress/`; content in
  `src/.vitepress/theme/data/site.ts` and `src/index.md`.
- `functions/` holds the download counter, reviews API and split-APK streaming.
  Do not break `/api/download`, `/api/download-count`, `/api/reviews`,
  `/download/*.apk` or `public/update.json`.
- The held tracking FAQ is not in this repo: never add or publish it
  without the owner saying so.
- Publish only on the owner's explicit yes, signed as CursedXenxz.
