# Daniel Johnson Portfolio

Daniel Akinkunmi Johnson’s React/Vite portfolio, using the supplied sunset artwork, project screenshots, credentials, and CV.

## Start

Use Node.js 22.12+ or 24 LTS and npm:

```sh
npm ci
npm run dev
```

Vite prints the local URL (normally http://localhost:5173/).

## Production build and hosting

```sh
npm run build
npm run preview
```

The build produces `dist/`; preview serves that build locally. For static hosting, use `npm ci` to install, `npm run build` as the build command, and `dist` as the output directory. Serve the entire directory at the domain root, including `credentials/`, `documents/`, and the `/certificates/` compatibility page. No environment variables or email service credentials are required. No production hosting account is configured by this project.

## Fixes to the supplied implementation

- Kept pinned certificate headings below navigation and made previews and controls fit short landscape screens.
- Corrected fallback gallery card widths, synchronized selection after swiping, and added arrow/Home/End keys.
- Restored focus to the selected project after dialogs close and kept Tab navigation inside open dialogs.
- Corrected the curved gallery’s Home/End focus, live reduced-motion handling, and context-loss fallback.
- Applied the system theme before React even when storage is blocked; only explicit theme selections are persisted.
- Added a solid navigation background for browsers without backdrop blur.

See `VERIFICATION.md` for the checks and their limits. The supplied design, copy, screenshots, credential artwork, and CV are retained.

## Included

- Full React and Vite source, including the TSX Circular Gallery.
- Light and dark theme styles, glass navigation, CSS sunset, and scroll interactions.
- Five project screenshots.
- Two original photos of Daniel and the updated Tall Bridge cover and walkthrough screenshots.
- Three featured case-study cards with expanded project dialogs.
- Four original certificate PDFs, four preview JPGs, and one badge PNG.
- Downloadable software engineering CV with GPA removed.
- Favicon and social metadata.
- package-lock.json for reproducible installation.
- ASSET_MANIFEST.json with current file paths, sizes, and SHA-256 hashes.

## File layout

- src/main.jsx — sections, projects, modals, theme state, scroll journey.
- src/CircularGallery.tsx — curved gallery renderer and interaction engine.
- src/Certificates.jsx — pinned credential slide and counter.
- src/Contact.jsx — social icons, contacts, Gmail draft composer.
- src/style.css — complete design and responsive styles.
- src/assets/ — project images.
- public/credentials/ — original PDFs and preview artwork.
- public/documents/Daniel_Johnson_CV.pdf — website CV.
- public/favicon.svg — DJ icon.
- certificates/index.html — compatibility redirect.
- index.html, vite.config.mjs — app and build entry points.

## Current limitations and dependencies

The website uses local assets and requires npm package access for installation. External project demos, social profiles, and Gmail open on their respective services.

Excelerate currently offers an email demo request. Its original owner-only Android build is not included. The portfolio is usable without that APK. The supplied suit portrait, candid photo, and Tall Bridge screenshots are included. Optional walkthrough videos may be added later.

The sunset is CSS artwork. Reference videos are not required to run it.

The composer opens a Gmail draft. It does not submit email from a server. Visitors review and send themselves.

The gallery includes a horizontal fallback when WebGL is unavailable or its context is lost.

Git history, node_modules, generated build output, deployment bindings, and credentials are excluded. Build dist/ locally before hosting.

Live reference:
https://daniel-akinkunmi-johnson.hollowchest4.chatgpt.site/

## 22 December 2026 update

Merged the updated package’s “Ideas, made usable.” heading, three featured cards, expanded case studies, Tall Bridge screenshot sequence, portrait, experience strip, and process photo/layout. Copy and imagery come directly from the supplied update. Existing navigation, gallery/fallback, theme, certificate, contact, and accessibility fixes are retained. `CODEX_PROMPT.md` contains the updated brief; `VERIFICATION.md` records the checks.
