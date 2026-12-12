# Autism Hero (Next.js 16)

Arabic (default, RTL) and English (LTR) with next-intl. Built from Design Pack V2.

## Run
    npm install
    npm run dev          # http://localhost:3000  (redirects to /ar). Development: no offline mode, no service worker.
    npm run pwa          # builds and starts production on http://localhost:3000. Use this to test install and offline.
    (same as: npm run build && npm start)

Requires Node 20.9+ (tested on Node 22). The first `npm run dev`/`build` downloads the Noto Sans Arabic and Inter fonts from Google Fonts (internet needed once).

## Languages
- `/ar/...` Arabic, default, `dir="rtl"`. `/en/...` English, `dir="ltr"`. `/` redirects to `/ar`.
- Text lives in `messages/ar.json` and `messages/en.json` (UI) and under `pages.<id>` (titles and section names of the 40 design-pack pages).
- Routing: `src/i18n/routing.ts`, proxy: `src/proxy.ts` (Next 16 name for middleware).

## Talking cards (AAC)
- Board: `/app/communication`. Tap a card and it speaks the word, and adds it to the sentence strip. "Speak sentence" plays them in order. Speech language switch (Arabic/English) is on the board.
- Child schedule view `/app/schedules/play` and the listen-and-choose game `/app/activities` also speak.
- Vocabulary: `src/lib/words.ts` (id, symbol, Arabic, English, category).
- Audio: recorded files in `public/audio/ar/<id>.mp3` (Egyptian Arabic, voice ar-EG-SalmaNeural) and `public/audio/en/<id>.mp3` (en-US-JennyNeural). If a file is missing or blocked, the browser's built-in speech is used (`src/lib/speech.ts`).
- Add or change words: edit `src/lib/words.ts`, then `pip install edge-tts` and `npm run audio` (adds missing files, `--force` redoes all). You can also drop your own recorded mp3 files in with the same names.
- Symbols are emoji placeholders. Swap for a licensed symbol set (for example ARASAAC) before launch.

## Brand
- `public/brand/logo.png` is the official transparent logo from the design pack. Header, footer and home use it.
- Hero photo: put an image at `public/brand/hero.jpg` and the home page uses it automatically (none was in the design pack).
- Tokens (V2 palette) are CSS variables at the top of `src/app/globals.css`.

## What works
Home, parent dashboard, communication board, picture schedule builder + child view (saved in localStorage), listen-and-choose activities, observation notes (localStorage), contact, sign in, sign up (demo forms, nothing sent), and all other design-pack routes as structured pages (titles and sections, content pending). No backend, accounts, payments or database yet.

## Install and offline (PWA)
- Manifest: `/ar/manifest.webmanifest` and `/en/manifest.webmanifest` (name, standalone, theme #007D76, icons 192/512 + maskable, start_url on the matching language). Icons in `public/icons` are an unaltered crop of the official logo's child figure.
- Service worker: `scripts/sw.template.js`. `npm run build` runs `scripts/make-sw.mjs`, which writes `public/sw.js` with the build version and the list of files to precache (app code, fonts, all audio, icons, the 40 page routes in both languages). On first visit the whole app is saved; after that it opens and speaks with no network. Each rebuild gets a new cache version and the old cache is deleted.
- Pages not saved yet show `/ar/offline` or `/en/offline` when offline. Notes and schedules are kept in the browser (localStorage).
- Install page: `/ar/install` and `/en/install` (steps and status). The Install button appears in the header when the browser allows installing.
- HTTPS is required for install and offline on a real domain. `http://localhost` also works on the same machine. A phone opening `http://192.168.x.x` will not install.
- Service workers only run in the production build (`npm run pwa`), not in `npm run dev`.

### Install steps
- Android (Chrome): open the site, tap Install app (or menu ⋮, Install app / Add to Home screen).
- iPhone (Safari only): Share button, Add to Home Screen, Add.
- Desktop (Chrome/Edge): install icon at the end of the address bar, or the Install app button on the site, then Install.
- Then open it once online and wait for "Ready to work offline" on the install page.
