// Site content for Xenxz Novel Reader (carried over from the previous design).
export const features = [
  {
    "icon": "globe",
    "title": "Plugin sources",
    "description": "Run LNReader-compatible plugins in-app. Browse popular and latest novels, search across sources, and download chapters for offline reading.",
    "order": 0
  },
  {
    "icon": "book",
    "title": "Local books, offline",
    "description": "Open your own EPUB, PDF and MOBI files with no connection at all. Local books sit in the same library as plugin novels.",
    "order": 1
  },
  {
    "icon": "activity",
    "title": "Listen with TTS",
    "description": "Full text-to-speech with Edge, Google, Device and downloadable offline AI voices — Mesm (10 voices, first download about 6-10 MB) and Kokoro (28 voices, first download about 97 MB), no voice model inside the APK. Hear a voice before you download it, pause and resume downloads, and browse every engine in one premium voice card with All, Female and Male tabs and search. Plus a resizable lockable player, media controls, speed that stays where you set it, and pronunciation editing — including silent entries for symbols you never want spoken.",
    "order": 2
  },
  {
    "icon": "globe",
    "title": "Built-in translation",
    "description": "Translate chapters with 12 engines — Google ML Kit offline, Google Translate (Free), Gemini Nano, LibreTranslate, Free AI, or AI engines like Gemini, Claude, OpenAI, DeepSeek, OpenRouter, NVIDIA NIM and Ollama with your own key. Models load automatically, no model name to type. Chapter auto-translate is off by default with an on/off switch in reader More. Novel and chapter titles, synopsis, genre, tags and the whole chapter list auto-translate with Google, translated chapters stay saved, and bulk translation (Next 5, Next 10, All or a custom From–To range) runs in the background Task Queue.",
    "order": 3
  },
  {
    "icon": "palette",
    "title": "Themes & icons",
    "description": "Light and dark presets, pure black, a custom colour seed, and an app icon picker — make the reader look like yours.",
    "order": 4
  },
  {
    "icon": "apps",
    "title": "Library & downloads",
    "description": "Premium Sort & filter for your library and chapter lists, multi-select, categories and history, a reading streak widget, novel-page download progress with pause and cancel, a Task Queue for downloads, backup and restore, a storage manager, and one-tap plugin updates with Update all.",
    "order": 5
  },
  {
    "icon": "shield",
    "title": "Backup & restore",
    "description": "Back up your library, statistics and every settings preference with progress shown, restore merge-safe on a new phone so nothing goes backwards, and migrate novels between plugins when a source moves.",
    "order": 6
  },
  {
    "icon": "code",
    "title": "Custom code",
    "description": "Restyle chapter pages with Custom CSS, fix recurring text with ordered Find & Replace rules, or transform chapters with sandboxed Custom JS — Listen follows what is displayed.",
    "order": 7
  },
  {
    "icon": "users",
    "title": "Leaderboard & profiles",
    "description": "Optional username account for the Leaderboard — display name and bio, preset, anime or uploaded avatars, admin-granted premium frames, books read, chapters, reading time and streak, updated every 30 minutes with a recovery code for forgot-password — plus AniList and MyAnimeList sync and LNReader backup import.",
    "order": 8
  },
  {
    "icon": "key",
    "title": "Suggestions & search",
    "description": "Discover similar novels with built-in Suggestions, search every installed plugin at once, pin favourite sources to the top, and search or jump straight to any chapter number.",
    "order": 9
  }
] as const
export const steps = [
  {
    "title": "Download the APK",
    "description": "Tap a Download button on this page. You get Xenxz-Novel-Reader-v1.5.8.apk (46.0 MB) directly — no zip, no store.",
    "command": "https://xznreader.pages.dev/download/Xenxz-Novel-Reader-v1.5.8.apk",
    "order": 0
  },
  {
    "title": "Install on Android",
    "description": "Open the downloaded .apk file and tap Install. If Android asks, allow installs from your browser first.",
    "command": "Open Downloads, then Xenxz-Novel-Reader-v1.5.8.apk",
    "order": 1
  },
  {
    "title": "Add your sources",
    "description": "The Cursed Bangla and official LNReader repositories are both pre-added. For more sources, open Settings, then Repositories, and paste a repository URL.",
    "command": "https://raw.githubusercontent.com/CursedXenxz/cursed-bangla-plugins/plugins/.dist/plugins.min.json",
    "order": 2
  }
] as const
export const plugins = [
  {
    "title": "Cursed Bangla",
    "description": "Pre-added in the app, so its sources are ready on first launch. To add it again manually, paste this URL in Settings, then Repositories, then Add repository.",
    "language": "text",
    "code": "https://raw.githubusercontent.com/CursedXenxz/cursed-bangla-plugins/plugins/.dist/plugins.min.json",
    "href": "https://github.com/CursedXenxz/cursed-bangla-plugins",
    "order": 0,
    "package": "Cursed Bangla repository"
  },
  {
    "title": "Official LNReader repo",
    "description": "The official LNReader plugin repository is pre-added next to Cursed Bangla. Its plugins run in Xenxz Novel Reader unchanged.",
    "language": "text",
    "code": "Settings → Repositories (pre-added)",
    "href": "https://www.lnreader.app/plugins",
    "order": 1,
    "package": "Official plugin list"
  },
  {
    "title": "Your own repository",
    "description": "Any LNReader-format repository works. Paste its plugins.min.json URL, enable it, and its plugins appear in the install list. Disable a repository any time without losing installed plugins.",
    "language": "text",
    "code": "Settings → Repositories → Add repository → paste URL",
    "href": "https://xznreader.pages.dev/#plugins",
    "order": 2,
    "package": "How repositories work"
  },
  {
    "title": "Local books",
    "description": "No plugin needed for books you already own. Import EPUB, PDF or MOBI files and read them fully offline, with the same themes, progress and TTS.",
    "language": "text",
    "code": "Library → add a local book (EPUB, PDF or MOBI)",
    "href": "https://xznreader.pages.dev/#features",
    "order": 3,
    "package": "Reader features"
  }
] as const
export const faq = [
  {
    "question": "How do I install Xenxz Novel Reader?",
    "order": 0,
    "answer": "Download the .apk file from this page, open it on your Android phone, and tap Install. If Android asks, allow installs from your browser — that prompt is normal for apps installed outside an app store. The current release is v1.5.8 and the file is 46.0 MB."
  },
  {
    "question": "Where do novels come from?",
    "order": 1,
    "answer": "From plugin sources you choose. The Cursed Bangla repository and the official LNReader repository are both pre-added. You can also add any other LNReader-format repository by URL, or read your own local EPUB, PDF and MOBI books offline."
  },
  {
    "question": "Can I add my own plugin sources?",
    "order": 2,
    "answer": "Yes. Add any LNReader-format repository by pasting its URL in Settings, then Repositories. You can enable or disable repositories, install only the plugins you need, and update them from the Plugins screen."
  },
  {
    "question": "Does it work offline?",
    "order": 3,
    "answer": "Local books work fully offline, and chapters you download from plugins stay available without a connection. Text-to-speech with device voices also works offline, and the downloadable Mesm and Kokoro offline AI voices work fully offline once downloaded in the app."
  },
  {
    "question": "Can I listen instead of reading?",
    "order": 4,
    "answer": "Yes. Built-in text-to-speech reads chapters aloud with adjustable speed and pronunciation editing for character and place names. Choose Edge, Google or Device voices, or download offline AI voices in the app — Mesm (10 voices, first download about 6-10 MB) or Kokoro (28 voices, first download about 97 MB) — hear a voice before downloading, and pause or resume the download any time. Once downloaded they work with no connection."
  },
  {
    "question": "Is Xenxz Novel Reader affiliated with the novel sites?",
    "order": 5,
    "answer": "No. Xenxz Novel Reader is a reader app and is not affiliated with any content provider. Plugins are community-maintained sources that you add yourself; what you read through them is up to you."
  },
  {
    "question": "How do I get app updates?",
    "order": 6,
    "answer": "The app checks this website for a newer version and shows an update message with a Download button when one is available. You can also check any time in Settings, then About, then Check for updates. Install the new APK over the old one — do not uninstall, so your library and settings stay."
  },
  {
    "question": "Can it translate novels?",
    "order": 7,
    "answer": "Yes. Turn on Translation in Settings and choose from free, offline and AI engines. Chapters translate with loading progress and stay saved, novel and chapter titles, synopsis, genre, tags and chapter lists auto-translate with Google, and bulk translation can run in the background for the next 5, next 10, all, or a custom chapter range. AI engines use your own API key and load their model list automatically."
  }
] as const
export const versions = [
  {
    "date": "23 December 2026",
    "features": [
      "Chapter auto-translate is off by default: a chapter opens in the original, and reader More > Auto-translate chapter turns automatic translation on or off. Manual Translate applies to the current reading session only. Settings Translation also stays off by default on fresh installs.",
      "Sort & filter premium redesign in Library and the chapter list, with gradient header and selected option cards.",
      "Certificate fix: the public DigiCert TLS RSA4096 Root G5 is bundled beside your phone system certificates, so Parabaas and any other plugin site chaining to that root opens even when the phone trust store lacks it. Certificates are still fully verified.",
      "About cleaned up and Details text arranged readable, with larger type and clear paragraph separation."
    ],
    "file": "Xenxz-Novel-Reader-v1.5.8.apk",
    "latest": true,
    "sizeBytes": 45978084,
    "version": "1.5.8",
    "versionCode": 59
  },
  {
    "date": "23 December 2026",
    "features": [
      "Built-in translation, rebuilt: 12 engines - Google ML Kit offline, Google Translate (Free), Gemini Nano offline, LibreTranslate and Free AI, plus AI engines Gemini, Claude, OpenAI, DeepSeek, OpenRouter, NVIDIA NIM and Ollama with your own API key. AI Integration loads the provider model list automatically, so there is no model name to type, with Test API and a custom translation prompt.",
      "Novel titles, chapter titles, synopsis, genre, tags and the whole chapter list auto-translate with Google. Translated chapters stay saved and reopen instantly, with Re-translate in reader More and a loading progress animation while translating.",
      "Bulk translation fixed: Next 5, Next 10, All or a custom From-To chapter range, running in the background in the Task Queue even if you leave the page.",
      "Offline AI voices, downloaded inside the app - no voice model is inside the APK. Mesm brings 10 voices (first download about 6-10 MB) and Kokoro brings 28 voices (first download about 97 MB). Hear a voice before downloading, pause and resume downloads, and browse Edge, Google, Device, Mesm and Kokoro in one premium voice card with All, Female and Male tabs and search.",
      "Novel page redesigned with a unique info card - Source, State and Chapters - with the author under the title and Add to library and WebView in the header.",
      "Smooth everywhere: tab animation is always on and smooth, and lag is fixed across translation, Listen, Library, novel search and all scrolling."
    ],
    "file": "Xenxz-Novel-Reader-v1.5.7.apk",
    "latest": false,
    "sizeBytes": 45966832,
    "version": "1.5.7",
    "versionCode": 58
  },
  {
    "date": "22 December 2026",
    "features": [
      "Swipe between the bottom tabs with your finger (turn it off in Settings for instant taps), with a full lag-free pass so swiping and scrolling stay smooth.",
      "Premium frames now come live from the server: new frames appear without an app update, animated frames play with a soft glow, and if you own more than one frame you can choose which to wear or turn it off in Edit profile. Edit profile shows only the frames granted to you.",
      "Changing your frame now updates everywhere at once - ranking row, your card, expanded profile and bio colour - and stays after reopening the app. Long bios expand and collapse with a tap.",
      "Listen player: buttons fixed, the card no longer lets taps through to the reader, and you can move the card anywhere - unlock it in Speech, Customize player (locked at its usual place by default).",
      "Reader settings sheet lines and borders are deeper and easier to see on every tab, light and dark.",
      "Details manual premium redesign, Task Queue grouped by novel, Incognito pill at the top, Plugins repository tabs (All, Cursed Bangla, LNReader Official), and double-tap the History tab to open your most recent chapter."
    ],
    "file": "Xenxz-Novel-Reader-v1.4.5.apk",
    "latest": false,
    "sizeBytes": 31124364,
    "version": "1.4.5",
    "versionCode": 50
  },
  {
    "date": "21 December 2026",
    "features": [
      "Listen fix: text-to-speech no longer reads the chapter title and then jumps straight to the next chapter. If a voice cannot actually read the chapter's language, playback now pauses on that paragraph with a message to pick a matching voice in Speech settings, instead of silently skipping the whole chapter.",
      "A chapter with only a title (locked or truncated) now stops with a message instead of chaining to the next chapter, auto-continue keeps the translated text and target-language voice when translation is on, and image paragraphs are no longer read out as marker text.",
      "Force translation: re-translate the current chapter ignoring cache, even English or already-translated chapters, with loading progress; long-press the floating translation button for Force translation, original/translated toggle and settings.",
      "Your chosen translation engine is forced first for chapters, titles, synopsis, selected text, bulk and pre-translate everywhere in the app; another engine is used only if it fails, and the fallback is shown.",
      "Translation and bottom-tab animation are off by default on fresh installs (existing choices kept), the tab animation is smoother when on, and Settings, About now has a GitHub link with icon.",
      "Translation: translate chapters from the reader More menu with a searchable 133-language Translate-to selector (Bangla default), Google, Microsoft, LibreTranslate, DeepL and Yandex free engines with automatic fallback, a floating button while translation is on, and a Settings, Translation master switch that hides or shows all translation app-wide.",
      "Dual view shows original and translated text together; selected text, chapter titles and the synopsis can be translated, the next chapter pre-translates, and bulk translate downloads chapters already in your language for offline reading.",
      "Listen: the Edge voice switches to the translation target language automatically, and Edge cloud voices no longer skip sentences.",
      "Premium frames redrawn full-HD, bigger and thicker with stronger coloured glow that no longer tints your avatar, a premium bio quote card matching your frame colour, and your own ranking card layout fixed so the bio no longer squeezes your username.",
      "Filters open as a half-screen sheet you can drag to full, with Reset, Cancel and Apply at the top and collapsed sections; premium novel cover and title card.",
      "Faster WebView with prewarm and pooling, and the Statistics range renamed to All."
    ],
    "file": "Xenxz-Novel-Reader-v1.4.0.apk",
    "latest": false,
    "sizeBytes": 31058828,
    "version": "1.4.0",
    "versionCode": 45
  },
  {
    "date": "21 December 2026",
    "features": [
      "Force translation: re-translate the current chapter ignoring cache, even English or already-translated chapters, with loading progress on the button; long-press the floating translation button for Force translation, original/translated toggle and settings.",
      "Your chosen translation engine is forced first for chapters, titles, synopsis, selected text, bulk and pre-translate everywhere in the app; another engine is used only if it fails, and the fallback is shown.",
      "Translation and bottom-tab animation are off by default on fresh installs (existing choices kept), the tab animation is smoother when on, and Settings → About now has a GitHub link with icon.",
      "Translation: translate chapters from the reader More menu with a searchable 133-language Translate-to selector (Bangla default), Google, Microsoft, LibreTranslate, DeepL and Yandex free engines with automatic fallback, a floating button while translation is on, and a Settings → Translation master switch that hides or shows all translation app-wide.",
      "Dual view shows original and translated text together; selected text, chapter titles and the synopsis can be translated, the next chapter pre-translates, and bulk translate downloads chapters already in your language for offline reading.",
      "Listen: the Edge voice switches to the translation target language automatically, and Edge cloud voices no longer skip sentences.",
      "Premium frames redrawn full-HD, bigger and thicker with stronger coloured glow that no longer tints your avatar, a premium bio quote card matching your frame colour, and your own ranking card layout fixed so the bio no longer squeezes your username.",
      "Filters open as a half-screen sheet you can drag to full, with Reset, Cancel and Apply at the top and collapsed sections; premium novel cover and title card.",
      "Faster WebView with prewarm and pooling, and the Statistics range renamed to All."
    ],
    "file": "Xenxz-Novel-Reader-v1.3.9.apk",
    "latest": false,
    "sizeBytes": 31042444,
    "version": "1.3.9",
    "versionCode": 44
  },
  {
    "date": "21 December 2026",
    "features": [
      "Accounts and Leaderboard: username account with display name, 160-character bio, preset, anime and uploaded avatars with crop, guest leaderboard without logging in, and recovery-code forgot-password.",
      "Premium frames: 11 exact-art avatar frames (Gold, Diamond, Royal, Flame, Emerald, Moon, Life, Dark Lord, Evil, Ice, Lightning) granted by the admin — ring in the ranking, small badge in the expanded profile card.",
      "Bigger expanded profile cards with books read, chapters, reading time and streak in full, ADMIN and MOD tags with icons, and profile, avatar and tag auto-reload.",
      "Reading: exact-paragraph resume from History and Continue, fullscreen mode, light and dark themes remembered separately, redesigned reader settings, bookmarks with notes, search in chapter, and a floating selection toolbar with Bookmark.",
      "Listen: redesigned resizable player with lock and reset, English-first voice lists in every engine, Google voice retry with clear rate-limit errors and an optional own API key.",
      "Statistics: premium redesign with books read, streak and a 7 / 30 / All activity chart — counts come from real reading and cannot be edited.",
      "Backup and restore carry statistics and all settings preferences merge-safe, with progress in a Task Queue; incognito chapter cache auto-deletes when you leave.",
      "Also since v1.2.6: Beyonder reading theme and Alegreya font, wider Contents drawer, draggable chapter scrollbar, premium novel headers, Edit profile redesign, and fresh installs starting on Dynamic theme with system light/dark."
    ],
    "file": "Xenxz-Novel-Reader-v1.3.4.apk",
    "latest": false,
    "sizeBytes": 26467024,
    "version": "1.3.4",
    "versionCode": 39
  },
  {
    "date": "20 December 2026",
    "features": [
      "Expandable novel cover: tap the cover on the novel page to view it fullscreen with pinch zoom, pan, double-tap zoom, and save or share the cover.",
      "Copyable novel title by long-press, and a selectable synopsis so you can copy just the part you need while tap still expands and collapses it.",
      "Floating text-selection toolbar in the reader — Copy, Share, Select all, Web search and more — with draggable handles across paragraphs.",
      "Web search opens in an in-app popup sheet over the reader, so you can check a word or name without leaving the chapter.",
      "Categorized crash logs: repeated crashes are grouped with counts and sorted into categories, with search, filters, copy, share and delete."
    ],
    "file": "Xenxz-Novel-Reader-v1.2.6.apk",
    "latest": false,
    "sizeBytes": 23833530,
    "version": "1.2.6",
    "versionCode": 31
  },
  {
    "version": "1.2.4",
    "versionCode": 29,
    "date": "19 December 2026",
    "sizeBytes": 23751194,
    "latest": false,
    "file": "Xenxz-Novel-Reader-v1.2.4.apk",
    "features": [
      "Official LNReader repository pre-added next to Cursed Bangla, so both plugin sources are ready on first open.",
      "Smoother reading and scrolling, with steadier auto-scroll.",
      "Next chapters prefetch on Wi-Fi, so tapping Next opens instantly.",
      "Smart Library filters: Unread updates, Not started, Finished and Downloaded.",
      "Reading streak widget for your home screen.",
      "Plugin health check, source pull-to-refresh and long-press quick actions, a backup reminder, and novel pages tinted from the cover colour."
    ]
  },
  {
    "version": "1.2.3",
    "versionCode": 28,
    "date": "19 December 2026",
    "sizeBytes": 23716466,
    "latest": false,
    "file": "Xenxz-Novel-Reader-v1.2.3.apk",
    "features": [
      "New slim glass and gradient headers across Library, History, Browse, Leaderboard and More, matched to your theme.",
      "Lag fixes: faster Library and History loading, lighter cover images and smoother scrolling.",
      "Suggestions on the novel page now always start from the first card.",
      "In History, Downloads and Updates, tapping a cover opens the novel page and tapping the text opens the chapter."
    ]
  },
  {
    "version": "1.2.2",
    "versionCode": 27,
    "date": "19 December 2026",
    "sizeBytes": 23700082,
    "latest": false,
    "file": "Xenxz-Novel-Reader-v1.2.2.apk",
    "features": [
      "The Leaderboard can now be viewed without logging in — log in or register to join the ranking.",
      "Compact tab headers, so more of your novels fit on screen."
    ]
  },
  {
    "version": "1.2.1",
    "versionCode": 26,
    "date": "19 December 2026",
    "sizeBytes": 23700082,
    "latest": false,
    "file": "Xenxz-Novel-Reader-v1.2.1.apk",
    "features": [
      "Every Settings screen redesigned with section cards, icon rows and pill controls.",
      "Storage manager with a total bar, per-novel sizes and accurate cache numbers.",
      "Reader settings with font cards in each typeface and theme swatches in their real colours.",
      "Leaderboard accounts moved to the new server with a recovery code for forgot-password — register again once and save your recovery code.",
      "Sharper avatar photos on the Leaderboard."
    ]
  },
  {
    "version": "1.1.0",
    "versionCode": 24,
    "date": "19 December 2026",
    "sizeBytes": 24604433,
    "latest": false,
    "file": "Xenxz-Novel-Reader-v1.1.0.apk",
    "features": [
      "Choose your startup tab — the app opens on Library by default.",
      "Leaderboard updates every 30 minutes, with a manual Update button and pull-to-refresh.",
      "Import an LNReader backup: library, categories, progress, history and repositories merge in without deleting anything."
    ]
  },
  {
    "version": "1.0.19",
    "versionCode": 23,
    "date": "19 December 2026",
    "sizeBytes": 24555289,
    "latest": false,
    "file": "Xenxz-Novel-Reader-v1.0.19.apk",
    "features": [
      "Leaderboard with avatars and display names, on its own bottom tab.",
      "Crop and preview your avatar photo before saving it.",
      "Announcements from the developer, with history kept in the app.",
      "Fresh starts land on the main tabs, duplicate chapter titles are shown once, and the reader bars and tab pill were polished."
    ]
  },
  {
    "version": "1.0.13",
    "versionCode": 17,
    "date": "19 December 2026",
    "sizeBytes": 19061942,
    "latest": false,
    "file": "Xenxz-Novel-Reader-v1.0.13.apk",
    "features": [
      "In-app update message when a newer version is on this website.",
      "Listen media controls with novel cover, progress bar and playback speed.",
      "Plugin pinning, Library multi-select with sort and filters, and a download notification with pause and resume.",
      "Continue-reading widget and app shortcuts.",
      "Chapter search, volume-key scrolling, auto-scroll, storage manager, Settings search and an incognito indicator.",
      "Crash fix for silent pronunciation entries."
    ]
  },
  {
    "version": "1.0.10",
    "versionCode": 14,
    "date": "18 December 2026",
    "sizeBytes": 18941150,
    "latest": false,
    "file": "Xenxz-Novel-Reader-v1.0.10.apk",
    "features": [
      "Fixes a reader crash when changing chapter while the top bar was sliding away."
    ]
  },
  {
    "version": "1.0.9",
    "versionCode": 13,
    "date": "17 December 2026",
    "sizeBytes": 18941158,
    "latest": false,
    "file": "Xenxz-Novel-Reader-v1.0.9.apk",
    "features": [
      "First version published on this website.",
      "Novel page header with the cover blurred behind the title.",
      "Repositories managed in Settings, with plugin update checks on app open.",
      "Browse shows installed plugins, with Search all and Downloads at the top."
    ]
  }
] as const
