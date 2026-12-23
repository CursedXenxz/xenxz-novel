# Xenxz Novel Reader — website

Official landing page for **Xenxz Novel Reader**, an Android novel reader with
LNReader-compatible plugins and community sources, local EPUB/PDF/MOBI
books, themes, text-to-speech with downloadable offline AI voices, and built-in translation.

Live site: https://xznreader.pages.dev
APK download: https://xznreader.pages.dev/download/Xenxz-Novel-Reader-v1.5.7.apk

Built with VitePress on the [Mihon website](https://github.com/mihonapp/website)
code (MPL-2.0 licence, see `LICENSE`), recolored purple-black with
Xenxz Novel Reader branding and content. No Mihon name, logo or content
is used on the site.

## Develop

Requires Node.js 22 or newer.

```sh
npm ci
npm run dev
```

Pages live in `src/` (`index.md`, `download/`, `versions/`), the theme in
`src/.vitepress/`, and site content (features, steps, plugins, FAQ,
versions) in `src/.vitepress/theme/data/site.ts` and `src/index.md`.

## Build

```sh
npm run build
```

## APK hosting

The release APK is served at `/download/Xenxz-Novel-Reader-v1.5.7.apk`.
At 46.0 MB it exceeds the 25 MiB Cloudflare Pages asset limit, so it is
stored as two halves in `public/download/parts/` and streamed back as one
exact file by `functions/download/[[path]].js` (other `*.apk` files stay
gitignored).
Previous published versions stay in `public/download/` too and are listed
with their feature notes on the Old versions page (`/versions/`, content in
`src/.vitepress/theme/data/site.ts`); their direct download links do not add to the
download counter, which counts only the home-page Download button.
For a new version, add the new `.apk` to `public/download/` (keep the old
ones), add a versions entry in `src/.vitepress/theme/data/site.ts` and move the
`latest` flag to it, update every version/size string and download link
(hero and features in `src/index.md`, navbar, download page, FAQ and steps
in `site.ts`, `functions/api/download.js`, and this README), and bump
`public/update.json` (`versionName`, `versionCode`, `downloadUrl`,
`notes`) in the same commit — the in-app update message reads that file,
so it must never point at an APK that is not on the site yet.
`public/_headers` sets the Android package content type and attachment
disposition for `/download/*`.

## Announcements (message to all app users)

The app (v1.0.14+) checks `public/announcement.json`, served at
`/announcement.json`, on open and about hourly in the background. To
send a message to everyone using the app, edit that file, commit and
push — no new APK needed:

```json
{
  "id": "2026-12-19-hello",
  "title": "Hello",
  "message": "Text shown to every user, in any language.",
  "buttonText": "Join",
  "buttonUrl": "https://t.me/example",
  "expiresAt": "2026-12-31",
  "enabled": true
}
```

- `id` must be new/unique for every message — each id shows once per
  user (one notification + one in-app dialog). Reusing an id will not
  re-show it to anyone who already dismissed it.
- `title` and `message` are required in practice (`title` falls back
  to "Announcement"); keep the title short, the message scrolls.
- `buttonText` + `buttonUrl` are optional; the URL must be `https://`
  or the button is dropped.
- `expiresAt` is optional: an ISO date (`2026-12-31`, valid through
  that day UTC) or datetime (`2026-12-31T18:00:00Z`).
- Set `"enabled": false` (or let it expire) to withdraw/stop a
  message. The placeholder in the repo is disabled, so nothing shows.

Delivery: messages also go out as instant push (Firebase Cloud
Messaging, topic `announcements`) — send a **data** message with
fields `id`, `title`, `message` and optionally `buttonText`,
`buttonUrl`, `expiresAt`, using the same `id` as in
`announcement.json`. Push and the file check dedup by `id`, so users
see one notification + one dialog either way. The file check (on
open, ~15-minute throttle; hourly in the background) is the backup
if push is delayed by Android battery saving. Turning announcements
off in the app unsubscribes from the topic and stops the checks.

## Deploy

Cloudflare Pages project `xznreader`, connected to this GitHub
repository: every push to `main` builds and deploys automatically.

- Production branch: `main`
- Build command: `npm run build`
- Build output directory: `dist`
- Environment variables: `PUBLIC_SITE_URL=https://xznreader.pages.dev`,
  `NODE_VERSION=22`

## Credits

- Website code based on the [Mihon website](https://github.com/mihonapp/website) — MPL-2.0 (see `LICENSE`)
- VitePress and Vue
