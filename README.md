# Xenxz Novel Reader — website

Official landing page for **Xenxz Novel Reader**, an Android novel reader with
LNReader-compatible plugins, Bangla and English sources, local EPUB/PDF/MOBI
books, themes and text-to-speech.

Live site: https://xenxz-novel-reader.pages.dev
APK download: https://xenxz-novel-reader.pages.dev/download/Xenxz-Novel-Reader-v1.0.10.apk

Built with the [Landpack](https://github.com/lauroguedes/landpack) Astro
template (MIT licence, see `LICENSE`) and Lumos for Astro. Template copyright
and licence notices are preserved.

## Develop

Requires Node.js 22.12 or newer.

```sh
npm ci
npm run dev
```

Content lives in `src/content/` (`project/main.yaml`, `features/`, `steps/`,
`integrations/`, `faq/`).

## Build

```sh
PUBLIC_SITE_URL=https://xenxz-novel-reader.pages.dev npm run build
npm run seo:check
```

## APK hosting

The release APK is served from `public/download/` at
`/download/Xenxz-Novel-Reader-v1.0.10.apk` and is committed to this repo so
the Cloudflare Git build can serve it (other `*.apk` files stay gitignored).
For a new version, replace the `.apk` in `public/download/` and update the
version/size strings in `src/content/project/main.yaml` and the download
links. `public/_headers` sets the Android package content type and
attachment disposition for `/download/*`.

## Deploy

Cloudflare Pages project `xenxz-novel-reader`, connected to this GitHub
repository: every push to `main` builds and deploys automatically.

- Production branch: `main`
- Build command: `npm run build`
- Build output directory: `dist`
- Environment variables: `PUBLIC_SITE_URL=https://xenxz-novel-reader.pages.dev`,
  `NODE_VERSION=22`

## Credits

- Landpack template by Lauro Guedes — MIT (see `LICENSE`)
- Lumos for Astro by Timothy Ricks
- Astro
