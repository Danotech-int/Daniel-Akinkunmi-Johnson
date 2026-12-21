# Daniel Johnson portfolio — complete Codex brief

Use this folder as the source of truth for replicating Daniel Akinkunmi Johnson’s approved React portfolio. Deliver a running React and Vite website with the included local assets. Start by reading this prompt, README.md, src/main.jsx, src/style.css, src/CircularGallery.tsx, src/Certificates.jsx, and src/Contact.jsx.

The supplied implementation is the approved starting point. Preserve its actual artwork, content, interactions, theme behavior, and responsive layout while fixing any verified defects you encounter. The full source is included so reproduction does not depend on access to a ChatGPT preview.

## Goal and audience

This is a professional portfolio for general software engineering applications, recruiters, collaborators, and people visiting Daniel’s social profiles. It tells the story of a Nigerian software engineering student who turns ideas into usable products. Show breadth through web development, Flutter, full-stack integration, quality assurance, and agentic coding. Use specific project contributions and plain first-person language.

The page order is Hero, Selected work, About me with Education and How I work, Certificates, Contact, Footer. Keep all main sections in one document. The existing /certificates/ entry redirects to /#certificates.

## Run the supplied application

Use Node.js 22.12+ or 24 LTS and npm. Run npm ci, then npm run dev. npm run build produces dist/. The package lock captures the dependencies used by this project. Reuse the supplied React, React DOM, Vite, JSX components, and TypeScript gallery. Vite compiles the TSX component.

The folder is portable. Choose the requested deployment platform and serve dist/ as the static output. Configure production deployment only when the user requests it. Hosting credentials and platform-specific project bindings are intentionally absent.

## Approved visual direction

A warm sunset landscape, peach and coral light, deep burgundy shadows, cream content surfaces, and restrained motion. Keep the opening landscape full screen. Daniel’s introduction is on the left and the scenery extends across the right. Maintain this composition.

The exact styling is in src/style.css. Reuse it rather than approximating the design from this text.

Light theme tokens:
- Paper #F6F2E8
- Main text #24251C
- Accent #9A422B
- Border #D6CDBB
- Muted text #58564A
- Contact surface #EFE5D6
- Preview surface #E9DFCE

Dark theme tokens:
- Paper #17191F
- Main text #F5E8DB
- Accent #FFB28A
- Border #41434D
- Muted text #B7B8C4
- Contact surface #12151C
- Preview surface #262A34

Landscape:
- Sky gradient #AC685E → #E4876D → #FFB88C → #FFE1AF
- Sun #FFE2A6 with warm glow
- Distant mountains #FFC4A2 → #D77C6F → #955361
- Near mountains #CA6F65 → #863A46 → #59303C
- Forest #321B29 and #2B1826
- Warm hero text #FFF5E1 and accent #FFBE92

Typography:
- Inter, Segoe UI, sans-serif stack for interface and main text. Inter is declared as a preference, with system fallbacks available locally.
- Georgia italic for “I build solutions.”
- Gallery labels use bold Arial at 30px before the component’s responsive scaling.
- Preserve the clamp-based sizes, line heights, and spacing from the CSS.
- Main content shell is capped at 1120px. Desktop gutters are 32px, with 16px at phone widths.

## Glass navigation and themes

The fixed rounded navbar contains DJ., Work, About, Certificates, Contact, and the theme control. Use a translucent burgundy fill, thin translucent warm border, subtle shadow, backdrop blur of 22px, and saturation of 145%. Maintain a legible solid fallback.

Highlight the active section as the visitor scrolls. Same-page navigation must account for the fixed navbar. Keep accessible labels and visible keyboard focus.

The light/dark switch must update the entire interface, including project labels, modals, contact composer, certificate surfaces, borders, and text. Honor the initial system preference, persist explicit selection using localStorage key portfolio-theme, and apply the initial preference before React renders. Handle unavailable storage gracefully. The sunset keeps its warm identity in both themes.

## Hero and scroll exploration

Hero copy:
Daniel Johnson
Software engineer
I build solutions.

Supporting copy:
“From a user story to a working product. Web, mobile, and everything that connects them.”

Buttons:
- Explore my work → #work
- Download CV → /documents/Daniel_Johnson_CV.pdf, with download behavior

The scenery is procedural HTML/CSS artwork included in the source, using clipped mountain layers and pine silhouettes. It requires no video, external mountain image, or WebGL. Keep the source’s layer geometry, gradients, transform origins, and relative movement speeds.

The landscape fills 100svh and stays pinned through the exploration:
1. Native downward scrolling moves and scales the scene, with foreground trees moving faster than distant mountains.
2. The introduction fades and lifts gently as the camera moves.
3. The camera reaches 58% of the full journey as Selected work enters.
4. The camera holds while visitors explore Work.
5. Scrolling beyond Work resumes the zoom toward 100%, then releases into About.
6. Upward scrolling reverses the sequence.

Desktop entry travel is clamp(220px, 56svh, 480px). Phone travel is clamp(150px, 37svh, 300px). The trailing exit distance is 100svh. The implementation derives camera progress from section geometry and updates one CSS property using requestAnimationFrame.

Maintain native scrolling and direct anchor navigation. Respect prefers-reduced-motion by providing a static scene without extended animation travel.

## Selected work and bowl gallery

Use src/CircularGallery.tsx. It is the supplied custom Circular Gallery implementation. It renders a curved bowl with the actual project images and labels.

Configuration:
- bend 2.2
- wave 0.35
- itemAspect 1.65
- itemSize 0.9
- autoScroll 1 while autoplay is enabled
- intro false
- Internal openOnClick false because the outer React component opens an accessible project dialog instead
- Theme-aware label color

Autoplay must pause for explicit Pause, keyboard interaction, mouse interaction, open dialogs, and reduced motion. Include previous and next buttons, touch dragging, and keyboard support. The source includes a horizontal card fallback for unavailable WebGL or renderer failure. Verify the WebGL presentation and fallback separately where supported.

Click or tap a project to open a dialog with:
- The full screenshot, retaining aspect ratio
- Project name and type
- Project description
- My role
- Technologies where known
- Live project link, live demo, or Excelerate demo request
- Clear close button, Escape dismissal, backdrop behavior, focus containment, and focus restoration

Use the five source data objects and local images as authoritative.

### Tall Bridge Institute
Asset: src/assets/tall-bridge.png
Type: Freelance · Full-stack web development
Live: https://www.tallbridgeinstitute.com/
A platform connecting ESL teachers with clients, with learning paths in ESL teaching, project management, and voice-over work.
Daniel mapped user stories before implementation, built frontend and backend, and integrated Paystack.
Technologies: React, TypeScript, JavaScript, Bootstrap, Node.js, Supabase, Paystack.

### Excelerate Talent Hub
Asset: src/assets/excelerate.png
Type: Team project · Flutter development
Students complete courses, earn badges, view jobs, and apply. Recruiters can review learning history with applications.
Daniel set up the Flutter project structure, worked on registration and learner/admin dashboards, and integrated Firebase to replace local JSON. He worked with an international team across five one-week sprints.
Technologies: Flutter, Dart, Firebase.
Current CTA: Request an app demo.
Destination: mailto:johnsonakinkmi@gmail.com?subject=Excelerate%20Talent%20Hub%20demo%20request
The original APK required owner access and is not bundled. Add a public walkthrough or distributable build once supplied by Daniel.

### ComplaintsHQ
Asset: src/assets/complaints-hq.png
Type: TS Academy capstone · Frontend development
Live: https://ts-capstone-project.vercel.app/
A complaint management portal for reporting, tracking, and resolving issues.
Daniel worked with a teammate on landing, dashboards, authentication, loading states, and frontend API integration.

### Angles Communication Ventures
Asset: src/assets/angles.png
Type: Client website
Live: https://angles-communication.vercel.app/
A technical services website covering CCTV, power, networking, home automation, and entertainment installations.
Daniel organized services, project information, and the direct WhatsApp contact path.

### Where Is My Rider
Asset: src/assets/where-is-my-rider.png
Type: Hackathon · Team project
Live: https://where-is-my-rider.vercel.app/
A delivery-tracking prototype with waybill lookup, delivery status, and estimated arrival time.
Daniel worked on frontend and pitch deck in a three-person team during a one-day hackathon.

The GitHub profile provides access to repositories. Add individual repository links only when their exact mapping has been confirmed.

## About, education, and approach

Use the current source copy and keep it personal:
“I’m Daniel Akinkunmi Johnson, a software engineering student at Miva Open University in Nigeria. I like being the bridge between an idea and something people can use. That has taken me from building Tall Bridge independently to shipping Flutter features with an international team across five weekly sprints.”

Education:
Miva Open University
Software Engineering undergraduate

Omit GPA, including in the bundled website CV. The supplied website CV already has the GPA removed.

How I work:
- Start with the user. Explain Tall Bridge’s teachers, clients, and learner user stories.
- Build across the stack. Explain the Paystack integration and Excelerate’s Firebase migration.
- Test what can go wrong. Describe unit, system, and negative testing.
- Building with AI, thinking for myself. Explain using Codex and Claude, reviewing implementation, tracing integrations, testing outcomes, Git branches, sprint discussions, and shared API contracts.

Use the current dark burgundy About treatment and warm type. Animate content with restrained 22px upward reveals over 600ms when it enters view. Content must stay visible with reduced motion. The certificate path uses a thin vertical line and a direct Explore my certificates anchor.

## Certificates

Include the five credentials inline at #certificates. Keep the panel pinned while the previews slide downward in response to scroll. The details, counter, and file link must correspond to the active item. Update the counter from 01 / 05 through 05 / 05. Support upward scrolling and previous/next controls.

The source uses a reversed vertical flex strip and a scroll-derived percentage transform. Keep each image contained within its preview frame. Reduced-motion visitors get discrete updates.

Order and assets:
1. Software Development — TS Academy — October 2026
   /credentials/ts-academy.jpg
   /credentials/ts-academy.pdf
2. AI Data Harness Solution Developer — Zetaris · Open Agent Hackathon — 2026
   /credentials/zetaris-badge.png
3. Understanding Artificial Intelligence — DataCamp — September 2026
   /credentials/datacamp-ai.jpg
   /credentials/datacamp-ai.pdf
4. Basics of Python — UniAthena · Cambridge International Qualifications — March 2026
   /credentials/uniathena-python.jpg
   /credentials/uniathena-python.pdf
5. 10Alytics Global Hackathon — Certificate of participation — November 2025
   /credentials/10alytics-hackathon.jpg
   /credentials/10alytics-hackathon.pdf

Use the original PDFs and badge, retaining their original content. Desktop places details beside the preview. Phone widths stack them. Check small-height screens for usable controls and readable previews.

## Contact

Contacts on the left, Gmail-style composer on the right, stacked on phones. Preserve the recognizable social icons and current light/dark composer styling.

Email: johnsonakinkmi@gmail.com
Phone display: +234 805 247 6117
Phone link: tel:+2348052476117
GitHub: https://github.com/Danotech-int?tab=repositories
Instagram: https://www.instagram.com/d_astronaut001/
LinkedIn: https://www.linkedin.com/in/daniel-johnson-360087297
X: https://x.com/DanielJohn78975

The composer has a Gmail header, Compose action, fixed recipient, required visitor email, subject, message, and Continue in Gmail. Compose focuses the email field.

Submission opens https://mail.google.com/mail/ with view=cm, fs=1, to, su, and body encoded using URLSearchParams. Append the visitor’s email as Reply email in the body. The visitor reviews and sends from their own Gmail account. Explain that behavior in the UI. Keep validation, user-entered values, and escaping intact. There is no email backend or credential dependency.

## Interaction, accessibility, and responsiveness

Preserve the sunset, gallery, certificates, dialog entrance, section reveals, active navigation, and theme switch. Keep motion subtle and tied to navigation or content.

- Test at 360, 375, 390, 768, and desktop widths, plus short landscape screens.
- Maintain the fixed glass navbar without text collisions.
- Ensure there is no page-level horizontal overflow.
- Keep all project details reachable by keyboard and touch.
- Make the dialog scroll within the viewport.
- Check light/dark contrast for controls, labels, and composer text.
- Persist theme choice and handle localStorage exceptions.
- Respect reduced motion and preserve native scroll.
- Keep the supplied screenshots and certificate artwork sharp.
- Preserve the favicon and social metadata from index.html.
- Keep image loading and JavaScript efficient, stopping work when the relevant animation is inactive.
- Use meaningful status feedback and explicit labels.

## Verification and delivery

Run npm ci and npm run build from this folder. Verify actual files are bundled, including the CV and four certificate PDFs. Check local URLs and anchor destinations. Open each project dialog and navigate all certificates forward and backward. Test theme changes, reload persistence, reduced motion, mobile overflow, and the Gmail draft without sending mail.

The original test browser lacked WebGL. The fallback was exercised, while the curved renderer needs a visual check in a WebGL-enabled browser. Report that distinction if your environment has the same limit.

Use the supplied source as the implementation reference. If a source behavior fails these requirements, fix the concrete problem while preserving the approved design. Report changed behavior and any remaining blocker. Deliver the working application and concise run/deployment instructions.


## LATEST APPROVED UPDATE — 22 December 2026

This section supersedes any conflicting earlier instructions. The supplied source is the latest deployed version, commit 696f01bfa94abe9a55ea217650eba2b4543cb8b0. Preserve the implementation and use its exact CSS and copy. All new photos and screenshots are included locally; no retrieval from chat is needed.

### Work and case studies
The heading is “Ideas, made usable.” Keep the automatic curved bowl gallery, zoom/pause journey, and five projects. Beneath the gallery, three featured cards for Tall Bridge, Excelerate, and ComplaintsHQ open the same accessible native dialog as the gallery. Preserve close button, Escape, backdrop dismissal, focus return, internal scroll, and project/demo links.

The first three dialogs contain overview, My role, The problem, Engineering decisions, Result & current stage, and What I took from it. The authoritative copy is the projects and caseStudies arrays in src/main.jsx.

Tall Bridge: independently developed by Daniel from user stories through frontend/backend and Paystack integration. It collects tutor applications and learner registrations so the organization can onboard and connect them. Backend security in preparation for payments was a significant challenge; do not invent particular controls, audits, certifications, or guarantees. The new design migration is ongoing and preserves existing account/integration behavior. The old project name is Tall Bridge Institute; the new interface says Tall Bridge Education. The expanded screenshot sequence shows role selection, tutor application, email verification, and language selection. Screenshots contain demonstration data.

ComplaintsHQ: team capstone. Describe timestamp ordering with oldest complaints first and newer complaints below, unique complaint reference IDs, admin responses, and status changes reflected on the user side. Attribute Daniel’s contributions within his team; do not claim sole authorship.

Excelerate: Flutter and Firebase contributions within an international team across five weekly sprints. Daniel created the app foundation, worked on registration and student/admin dashboards, and replaced local JSON with Firebase. Preserve this team credit unless Daniel clarifies otherwise: a later spoken description was ambiguous about sole authorship. Explain courses, progress, badges, job openings, student applications, and partner/admin review to inform assessments and interviews. No automated hiring claims. Keep the email “Request an app demo” CTA; the private APK is excluded.

Do not invent customer counts, impact percentages, employment positions, dates, testimonials, or security certifications.

### Photography and new local assets
Use the real supplied photos without changing facial features. Suit portrait belongs in About; seated candid belongs beside How I work. Do not invent an employer or event for the candid.
All paths below are under src/assets/:
- daniel-portrait.webp — navy suit portrait.
- daniel-at-work.webp — seated candid.
- tallbridge-home.webp — redesigned home, used as Tall Bridge gallery/card cover.
- tallbridge-language.webp — language selection.
- tallbridge-roles.webp — learner/tutor paths.
- tallbridge-learner.webp — learner verification, available for additional use.
- tallbridge-tutor.webp — tutor application.
- tallbridge-verification.webp — tutor email verification.
Other project screenshots and all certificate PDFs/previews, badge and GPA-free CV are included. Do not follow earlier statements that no portrait is supplied.

### About and process layout
Keep the sunset hero open on the right. About has the portrait/caption on the left and introduction/education on the right. Experience strip: independent Tall Bridge work, international Excelerate collaboration, capstone/hackathon delivery. These describe project experience, not invented jobs. The process introduction pairs the candid photo with text. Retain practices covering user stories, implementation/integrations, and testing failure paths; retain the AI-assisted development explanation and certificate transition.

Reuse the new CSS rather than approximate it: three featured columns with 18px corners, contained preview images and restrained 5px hover lift; About columns .75fr / 1.5fr; portrait max-height 520px with rounded upper corners; experience strip three columns; process columns 1.3fr / 1fr. At 800px and below these stack, with portrait max-width 340px. Dialog max-height 90svh, vertical scrolling. Reduced-motion disables card lift and reveal transitions. Existing theme tokens, glass navigation, certificate behavior and Gmail composer remain unchanged.

### Verification
The source passed production build. Desktop About composition, Tall Bridge case-study opening and Escape dismissal were browser-checked. WebGL fallback displayed in the test browser; verify the curved bowl on a WebGL-enabled device. Check widths 360px, 390px, 768px and desktop, theme persistence, all cards/dialogs, screenshot loading, certificate navigation, CV download and Gmail draft. Fix observed defects while preserving content and imagery.

Gmail opens a draft for the visitor to review and send. There is no email delivery backend and no service credentials in this package.
