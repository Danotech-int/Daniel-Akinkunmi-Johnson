# Portfolio verification

Verified locally on 21 December 2026 using Node.js 22.22.1, npm, Playwright, and Google Chrome.

## Installation and production output

- `npm ci` completed successfully, with zero reported vulnerabilities.
- `npm run build` completed successfully with Vite 8.3.8.
- Production output is in `dist/`; `npm run preview` serves it locally.
- The production homepage, generated JavaScript and CSS, favicon, all credentials, and CV returned successful responses.
- All 16 supplied artwork/document files retain their original SHA-256 hashes. Public files copied to `dist/` match the originals byte for byte.
- The website CV contains no GPA text.
- `/certificates/` redirects to `/#certificates` in development and production preview.

## Browser checks

| Flow | Result |
| --- | --- |
| Sunset journey | Native scrolling reached 0%, 29%, the 58% hold, and 100%; upward scrolling reversed the sequence. |
| Curved gallery | WebGL2 rendered the supplied screenshots and labels using Chrome’s ANGLE SwiftShader renderer. |
| Gallery controls | Autoplay, Pause/Play, hover pause, keyboard pause, previous/next, arrows, Home/End, mouse drag, touch drag, and touch opening worked. Pause allows existing easing to settle. |
| Project dialogs | Opened all five projects; checked screenshot loading, copy and CTA destinations, close button, Escape, focus containment, and return focus. |
| WebGL fallback | With WebGL disabled, cards remained readable and scrollable; selection followed scrolling. Previous, keyboard navigation, and all five touch dialogs worked. Losing an existing WebGL context also switched to the fallback. |
| Certificates | Navigated all five credentials forward and backward at every viewport below. Details, counters, links, and visible previews matched. Headings, controls, and preview frames stayed usable below navigation. |
| Themes | Checked light/dark switching and reload persistence. System preference applies before React, including when storage throws. Automatic system selection is not stored as an explicit choice. |
| Reduced motion | Static sunset without extended travel, no autoplay, discrete certificate updates, and working gallery navigation. Changing the preference during a session also worked. |
| Contact composer | Compose focused email; required fields blocked an empty draft. Subject and multiline message with reserved characters were correctly encoded with the reply email. Entered values remained intact. |
| Browser errors | No runtime or console errors in the checked WebGL, fallback, and production flows. |

Viewport checks: **360×800, 375×812, 390×844, 768×1024, 1440×1000, 667×375, and 812×375**. Main sections had no page-level horizontal overflow or navigation text collisions. Phone contact sections stack; project dialogs scroll within the viewport. Light/dark screenshots were visually inspected.

## Scope and remaining dependencies

The app is static: project data and documents are local, and there is no email backend. Gmail’s draft URL was intercepted and checked without sending mail or accessing an account. External demo and social destinations were checked against the supplied data; their live availability was not audited.

The curved renderer was checked with software WebGL, rather than a physical GPU or physical mobile device. Touch gestures were exercised through Chrome automation. Excelerate retains the supplied email demo request because no public APK or walkthrough was supplied.

No production deployment or hosting account binding was created. Deployment instructions are in `README.md`.

## Updated package — 22 December 2026

Merged only the approved content, assets, and layout additions. The existing theme bootstrap, package/dependency files, navigation, sunset journey, gallery engine, certificate component, and contact component remain unchanged. The previous CSS is retained; the update’s case-study/About/process CSS is appended. Featured cards use the existing dialog-opening helper so focus returns to the actual card.

Checks completed for this update:

- `npm ci` and `npm run build` passed; the install reported zero vulnerabilities.
- The three featured cards and all five curved-gallery projects opened their shared dialogs. The first three contain the supplied case-study sections; Tall Bridge’s four walkthrough screenshots loaded with their captions and demonstration-data note.
- Checked close button, Escape, backdrop dismissal, Tab containment, scrolling within the dialog, and return focus to each gallery/card opener.
- Visually inspected the desktop portrait/About and process composition, the phone portrait/About layout, and dark featured cards. All eight new WebP files and the supplied case-study copy match the updated package exactly. Existing photos/screenshots, credentials, and CV are unchanged.
- Checked 360×800, 375×812, 390×844, 768×1024, 1440×1000, and 667×375. Featured cards and About columns stack at the supplied 800px breakpoint; no page-level horizontal overflow was observed. All five certificates navigated forward and backward at each size.
- Confirmed dark-theme reload persistence, initial system preference with storage blocked, CV/four certificate PDF downloads, and the existing validated/encoded Gmail draft without sending mail.
- Checked WebGL2 rendering with software ANGLE SwiftShader, plus all five touch dialogs and selection/navigation with WebGL disabled. Production preview rendered React, retained the short-screen certificate layout, and redirected `/certificates/` correctly. No runtime or console errors were observed in the checked development flows; production preview reported no runtime errors.

- Confirmed the sunset entry/58% hold/exit/reverse sequence with the taller Work section, plus autoplay, Pause, keyboard/hover pause, live reduced-motion updates, featured-card reveal/lift preferences, and context-loss fallback opening the expanded case study.

The limitations above still apply: external project availability, physical GPU/device behavior, and Gmail account interaction are outside these local checks. No hosting deployment or email backend was added.
