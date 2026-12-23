# Xenxz Novel Reader website

Astro + Tailwind CSS + Preline site (ScrewFast design, MIT), deployed to
Cloudflare Pages project `xznreader` from GitHub `CursedXenxz/xenxz-novel`.

- Content lives in `src/content/`; pages in `src/pages/`.
- `functions/` holds the download counter, reviews API and split-APK streaming.
  Do not break `/api/download`, `/api/download-count`, `/api/reviews`,
  `/download/*.apk` or `public/update.json`.
- `src/content/faq/8.md` is held by the owner: never commit or publish it.
- Publish only on the owner's explicit yes, signed as CursedXenxz.
