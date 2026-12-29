# CLAUDE.md — saadsafdar.dev portfolio

## 1. Project overview

Personal portfolio (home page plus one case study page) for Rana Saad Safdar (AI & Automation Engineer), live at https://saadsafdar.dev/. It is authored in React but shipped as **static, prerendered HTML + CSS**: React runs only in dev and at build time, and production visitors get no React bundle, just small plain-DOM scripts (the `<details>` mobile menu, the illustrated stories, the rotating reviews, scroll reveals, and the screenshot lightbox). The page is a dark, calm, product-launch layout (one accent color, Inter only, one soft hero glow, no WebGL or animation library). The repo folder is still called `3D_portfolio` from an older Three.js version, which is archived and not used.

## 2. Tech stack and commands

- **Framework:** React 18 (authoring only), Vite 7, plain CSS (no Tailwind, no CSS modules, no UI library).
- **Runtime deps:** `react`, `react-dom`. **Dev deps:** `vite`, `@vitejs/plugin-react`, `@types/react*`. No lint/test/format tooling is configured.
- **Node:** `^20.19.0 || >=22.12.0`.
- **Hosting:** Vercel (project `3-d-portfolio`, linked in the gitignored `.vercel/`). No `vercel.json`: Vercel uses the `build` script and serves `dist/`. Custom domain `saadsafdar.dev`. Vercel Web Analytics is loaded from `/_vercel/insights/script.js` in `index.html`. This 404s in local dev; that is expected. Umami (`cloud.umami.is/script.js`, in `index.html`) records page views and the click events; its `data-domains` limits it to the live domain, so previews and local runs are never counted.

| Task | Command |
|---|---|
| Install | `npm install` |
| Dev server | `npm run dev` → http://127.0.0.1:5173 (full React app, HMR) |
| Production build | `npm run build` (runs `scripts/build.mjs`) |
| Preview build | `npm run preview` → http://127.0.0.1:4173/ |
| Deploy | Push to the Git branch Vercel tracks (normally `main`; verify in Vercel project settings), or run `vercel --prod` with the Vercel CLI. Confirm with the owner before deploying. |

**What `npm run build` does** (`scripts/build.mjs`):
1. Regenerates `public/robots.txt` and `public/sitemap.xml` from `site.url`. It stamps today's date as `<lastmod>`, so **every build changes the tracked `public/sitemap.xml`**.
2. Runs `vite build`. The `portfolio-metadata` plugin in `vite.config.js` fills in `%SITE_TITLE%`, `%SITE_DESCRIPTION%`, `%SITE_URL%` and injects the JSON-LD.
3. SSR-renders each page in `src/entry-server.jsx` (`home`, `caseStudy`) into the built shell: `dist/index.html` and `dist/work/black-rock-electric/index.html`. The case study page gets its own title, description, canonical, OG/Twitter text and JSON-LD (`caseStudyHead`; the build fails if a tag it swaps is missing). The sitemap lists both URLs.
4. Writes `dist/llms.txt` (an [llms.txt](https://llmstxt.org) summary for AI assistants: offer, Book a call, flagship, projects, experience) from `site.js` and `src/constants/index.js`. Published content only; it never reads `docs-private/`. It is written to `dist/` only, so it is not tracked.

Because production is static HTML, **React state, effects, and event handlers do not run for visitors**. Any interactivity has to be native HTML (`<details>`, radio groups, links, CSS) or plain DOM JS initialized in `src/main.jsx` (prod) and `src/development.jsx` (dev).

## 3. File structure

```
index.html              HTML shell: meta/OG/Twitter tags, favicons, font preload, Vercel analytics, JSON-LD placeholder
vite.config.js          Vite config + metadata/JSON-LD injection plugin; dev port 5173, preview 4173
package.json            Scripts (dev/build/preview), deps, Node engine range
scripts/build.mjs       Build: writes robots/sitemap, vite build, SSR prerender into dist/index.html
README.md               Human-facing project notes (content, build, image provenance)
CLAUDE.md               This file

src/
  main.jsx              Entry. DEV: loads development.jsx (client React). PROD: runs the initialize*() enhancements below
  carousel.js           Plain-DOM enhancement for [data-carousel]: prev/next, "2 / 5" counter, arrow/Home/End keys, resize re-align
  reveal.js             Scroll reveals (fade + rise, IntersectionObserver). Only elements below the first screen; off under reduced motion
  hoverloop.js          Hover loop for [data-hover-video] frames (8K AI Films card): desktop pointers only, off under reduced motion, video fetched on first hover
  motion.js             One mover at a time: stories and rotators register here; only the visible one nearest the screen centre gets the turn
  story.js              Illustrated stories ([data-story]): plays the scenes once in view, pause / play again, click a step to pick a scene
  rotator.js            Rotating reviews ([data-rotator]): every 7s, soft fade, pause on hover/focus/button, still under reduced motion
  analytics.js          Click tracking (Book a call, Resume, Fiverr, email) as Umami events with the page section
  zoom.js               Tap-to-enlarge: turns a[data-zoom] screenshot links into a native <dialog> lightbox (link opens the image without JS)
  development.jsx       Dev-only createRoot render of <App/> (StrictMode)
  entry-server.jsx      render() via renderToString, used by the build prerender
  App.jsx               Home page section order (skip link, Navbar, main sections, Footer)
  navigation.js         Progressive enhancement: closes mobile <details> menu on link click / Escape;
                        opens a collapsed <details> when the URL hash targets it (e.g. #black-rock-electric)
  site.js               Site config (name, title, description, url, email, socials, resume, calendly) + asset() helper
  index.css             ALL styles: @font-face, tokens, components, breakpoints, reduced-motion
  icons.js              The Lucide icons the site uses (ISC; copied as [tag, attrs] nodes, see §6 "Icon flows")
  constants/index.js    ALL content data: blackRockCaseStudy, fxTradingAgent, aiProducts, clientProjects (web builds),
                        buildingNow, projects, experiences, reviewSummary, heroReviews, reviewCards
  components/
    Navbar.jsx          Sticky header: wordmark, desktop links (`navigation` array), Book a call button (Calendly), <details> mobile menu (adds Resume)
    Hero.jsx            Fills the first screen alone: H1, subline, CTA row, portrait beside one rotating review, star rating linked to Fiverr
    CaseStudy.jsx       01 Flagship launch (Black Rock Electric, #black-rock-electric): title, one line, chips, piece switcher + devices, "From leak to help" story,
                        link to the case study page, short Read more
    AISystems.jsx       02 AI Systems: FX agent as an illustrated story, HealthPrep as a wide WorkCard
    Carousel.jsx        Static scroll-snap screenshot carousel (not rendered at the moment; kept for future galleries)
    WebBuilds.jsx       03 Web builds: three WorkCards (browser-frame screenshot, lightbox; second shot in Read more)
    BuildingNow.jsx     04 Building now: max 3 full-width rows (picture | status, problem, what it does, works today, what’s next), alternating sides
    BuildingArt.jsx     Drawings for the Building now rows
    IconFlow.jsx        Icon flow (left-to-right icon steps with arrows, vertical on phones) + Icon
    WorkCard.jsx        Visual-first project card (visual, title, one line, ≤3 chips, link) + ReadMore (<details>)
    Testimonials.jsx    Reviews (#reviews): three cards (`reviewCards`) that rotate together, only while on screen
    Process.jsx         How it works (#process): three steps (`processSteps`) and the second Book a call button
    Works.jsx           05 Engineering Projects: one picture and one line per project (photo or drawing)
    Experience.jsx      06 Experience timeline
    About.jsx           07 About: portrait and two sentences (copy is inline)
    Contact.jsx         08 Contact: big headline, mailto, Calendly button, socials
    Footer.jsx          Copyright (year fixed at build time), back-to-top
    CaseStudyPage.jsx   The full Black Rock case study page (/work/black-rock-electric/)
    BlackRockParts.jsx  Screen (device screenshots) and LaunchFlow (diagram), shared by the home section and the page
    Story.jsx           Illustrated story shell (picture left, clickable steps right, stacked on phones); radios + CSS, works without JS
    AlertScenes.jsx     The four "From leak to help" drawings
    FxScenes.jsx        The five FX agent drawings
    EngineeringArt.jsx  Drawings for engineering projects without a photo
    Shared.jsx          Arrow icon, ExternalLink, SocialLinks, SectionHeading, Rating (five stars + "5.0 rating on Fiverr"), RotatorToggle

public/                 Copied verbatim to dist/
  images/               Optimized WebP previews (see §5 for naming)
    web/                Web build screenshots: <slug>-{hero,inner}-{640,800,1280}.webp (16:10)
    hydroponics/        Hydroponics card photo (prototype); the other photos are kept in src/assets/projects/hydroponics
    black-rock/         Black Rock launch screens, redacted copies: laptop screens 16:10 (640/800/1280), phone 5-mobile-phone-{348,696}
  video/                8k-ai-films-loop.mp4 (6s muted hover loop, 720px wide, ~210 KB)
  fonts/                inter-latin.woff2 (variable 100–900) + OFL.txt
  og-image.png          1200×630 social share image
  favicon.svg, favicon-32.png, apple-touch-icon.png
  Saad_Resume.pdf       Resume linked from nav, hero, socials
  robots.txt, sitemap.xml  Generated by the build; do not hand-edit

docs-private/           (gitignored, local only) Project facts, client content rules, image provenance. The repo is public: private details live here, never in tracked files
                        docs-private/concepts/: the hero + first-scroll design concepts A/B/C (static HTML, reference only, not tracked, built or deployed)
.impeccable/config.json Shared settings for the Impeccable design hook (Inter is recorded as an intentional choice). hook.cache.json beside it is gitignored
src/assets/projects/    Retained images. NOT imported or shipped. Hydroponics gallery photos + provenance README
archive/                (gitignored) Legacy 3D site build + source images (incl. the original automation WhatsApp JPEGs)
review.local/           (gitignored) Older audit screenshots/reports and verify scripts
audit/                  (gitignored) Playwright screenshots: roast/, concepts/, redesign-before/, redesign-after/, capture/, work/
.playwright-mcp/        (gitignored) Playwright MCP logs
.agents/, .codex/       (gitignored) Local AI-tooling config (skills, hooks), not part of the site
.env                    (gitignored) legacy, unused by the current build
```

## 4. Section order

Defined in `src/App.jsx`. The number in the heading eyebrow is hard-coded per component.

| # | Section | Anchor `id` | Component | Data source |
|---|---|---|---|---|
| — | Header / nav | — | `Navbar.jsx` | `site.js` |
| — | Hero | `#top` | `Hero.jsx` | `site.js`, `heroReviews`, `reviewSummary` |
| 01 | Flagship launch: Black Rock Electric | `#black-rock-electric`; its heading is `#work` (nav target) | `CaseStudy.jsx` | `blackRockCaseStudy` |
| — | Reviews (three rotating cards) | `#reviews` | `Testimonials.jsx` | `reviewCards`, `reviewSummary` |
| — | How it works + Book a call | `#process` | `Process.jsx` | `processSteps`, `site.js` |
| 02 | AI Systems (with the flagship, the proof for the hero's "repeat work") | `#ai-systems` (FX `#fx-trading-agent`) | `AISystems.jsx` | `fxTradingAgent`, `aiProducts` (published only) |
| 03 | Web builds (three cards) | `#client-work` | `WebBuilds.jsx` | `clientProjects` |
| 04 | Building now (own products in progress, max 3 rows) | `#building-now` | `BuildingNow.jsx` | `buildingNow` |
| 05 | Engineering Projects | `#technical-work` | `Works.jsx` | `projects` |
| 06 | Experience | `#experience` | `Experience.jsx` | `experiences`, `experienceNote` |
| 07 | About | `#about` | `About.jsx` | inline copy |
| 08 | Contact | `#contact` | `Contact.jsx` | `site.js` |
| — | Footer | — | `Footer.jsx` | inline |

Nav links (`navigation` array in `Navbar.jsx`): Work `#work` (the flagship heading, start of the case study and project sections), Experience `#experience`, About `#about`, Contact `#contact`, plus the Book a call button (Calendly). They fit inline down to 768px; at ≤767px the nav uses the `<details>` menu (panel at `top: 70px`), which also carries Resume. Hero: Book a call (filled button), Resume ↗ (text link), portrait + rotating review + five stars and "5.0 rating on Fiverr" (links to the Fiverr profile). On the case study page the nav links point back to the home sections (`home` prop). Book a call appears in the header, hero, alert story, process, contact and at the end of the case study page. Social links live in Contact and the footer, not the hero. A hash that targets a section containing a `<details>` opens it (`src/navigation.js`). If you add or reorder a numbered section, renumber the `number=` props, the case study eyebrow (hard-coded `01` in `CaseStudy.jsx`), and the Contact eyebrow (`08 / Let's talk` in `Contact.jsx`).

## 5. Adding a project card

### A. Every project card (visual-first, `WorkCard`)

Every project card has the same shape: **one visual** (an icon flow, a framed screenshot or a photo), the title, a **one-line plain-English outcome** (`outcome`), **at most 3 chips** (`chips`), an optional link, and a **Read more** `<details>` holding everything else. The visible text outside the visual (title, status, outcome, chips, link, "Read more") stays **within 20 words**; icon labels belong to the visual. Cut words or move them into Read more, never shrink the type. Engineering, AI product and web build cards all follow it; the n8n automation section was removed on 2026-12-11.

**Read more rule:** at most 40 words of plain English (`plain`), then a "For engineers" box (`ForEngineers` in `WorkCard.jsx`) with the stack and a diagram. Web builds keep their older Read more (owner decision).

**Engineering projects** (`projects`): one picture and one line each. Fields: `name`, `line` (visible), `image` + `alt` (real photo, `<image>.webp` + `-400`) **or** `art` (a key in `EngineeringArt.jsx`), `description` (llms.txt only), optional `url` + `linkLabel`.

### A0. Flagship case study (`blackRockCaseStudy`, section 01)

**Home section:** eyebrow, title, `outcome`, `chips`, the piece switcher with the device stage, the "From leak to help" story, a link to the full case study, and a Read more (`plain`, ≤40 words, plus For engineers). **The full case study is its own page** (`CaseStudyPage.jsx`, path and meta in `site.caseStudy`): problem, every piece with its screens and notes, stacks, key features, diagram, facts.

One object: `name`, `slug` (also the section id), `category`, `status`, `outcome`, `chips`, `summary`, `role`, `url`/`domain` (public site only), `problem`, `hosting` (label of the group that wraps the hosted pieces), `features[{ group, items[] }]`, and `pieces` in display order:

`pieces[{ key, name, line, detail, stack?: string[], hosted?, status?, screens[{ key, label?, frame: "laptop"|"phone", src, caption, alt }] }]`, plus `hostingLabel` (short map label) and `hosting` (full sentence, shown in the full case study)

- A piece with `screens` becomes a radio in the piece map (`#piece-<key>`); the first is checked by default. CSS `:checked` rules in `index.css` show `.view-<key>`, so a new piece key needs matching selectors there.
- A piece with no screens (3D rooms) renders as a non-interactive "Planned" item, never selectable.
- `portal` renders its screens with a small Schedule/Estimate switch; a piece with two screens renders laptop + phone together; one screen renders a single laptop.
- The switcher shows piece names only (`hosted: true` pieces first). `line` feeds `llms.txt` and the diagram; `stack` is listed per piece in Read more.
- Laptop screens: `<src>-{640,800,1280}.webp` at 16:10. Phone screens: `<src>-{348,696}.webp` (portrait, 348×756). Every screen links to its largest file (`data-zoom`).
- `defaultPiece` (piece key) picks the radio that starts checked: `monitoring`, so the strongest screen shows first.
- `screens[].callouts: [{ x, y, text }]`: the `text` of each is listed under its piece on the case study page. Markers are no longer drawn on the screenshots (`x`/`y` are kept for a possible return). Describe only what is visible and backed by docs-private.
- `flow` drives the static "How the pieces fit together" diagram (`.launch-flow*`) inside Read more: the website on its own, and one Crew portal box (one app, one sign-in) holding Field work ⇄ Building monitoring, with 3D rooms dashed below as Planned. Only draw connections docs-private states (`docs-private/black-rock-system-notes.md`): alerts never create jobs and the website form does not feed the portal.
- `alertStory` (`title`, `scenes[{ caption }]`, `cta`) drives the illustrated story; the drawings are in `AlertScenes.jsx`, in the same order. No technical words in captions. The phone shows the app's real wording ("Act now", "I'm on it").
- `hostingLabel` is plain language for founders ("Runs on the client’s own server"); it and the technical `hosting` sentence show in Read more and label the diagram's server column.
- Facts come only from `docs-private/`; check `docs-private/client-rules.md` before editing (it lists wording rules for this client).

### A2. AI product card (`aiProducts`, section 02)

Every published product renders as a `WorkCard` in a 2-column grid (1 column at ≤1023px), after the FX agent card.

1. Add the facts to `docs-private/projects-inventory.md` first, then an object to `aiProducts` in `src/constants/index.js` (array order = display order).
2. Fields: `name`, `slug` (unique key and card id), `published` (**must be `true` to render**), `outcome`, `chips` (≤3), `flow` (icon flow on the card), `plain` (Read more, ≤40 words), `engineerFlow` + `stack` (For engineers), `url` + `domain`.
3. **Missing link, stack or flow fact:** omit the field and leave a `// TODO(owner): …` comment. Never publish placeholder text. Pending approval → `published: false`.
4. **Private screenshots** (if a product ever gets one): redacted copies only (blur customer/staff names, addresses, emails, phones, codes, revenue), approved by the owner from a before/after contact sheet; never modify the source folders. Record provenance in `docs-private/image-provenance/<project>.md`, never in `public/` or other tracked files.
5. The FX agent (`fxTradingAgent`): `scenes[{ caption, note?, highlight? }]` for the illustrated story (drawings in `FxScenes.jsx`; the Safety check is `highlight: true`: accent frame and caption, wider bar, longer on screen), `plain`, `flow` + `tags` (For engineers), `summary` (llms.txt). Client work under NDA: no link, never performance numbers or client names.

### A3. Building now (`buildingNow`, section 04)

The owner's own products in progress: **max 3** full-width rows, picture and text alternating sides (stacked on phones, picture first). Fields: `name`, `status` (short pill), `problem`, `does`, `works` (true today), `next` (**max 60 words together**, plain English), `art` (a key in `BuildingArt.jsx`), optional `url` ("Try it"; only once the public site has been tested logged out on desktop and phone). Each row fits one 1280×567 screen under the header. Text changes need owner approval. Approved list and facts: `docs-private/phase1-discovery-2026-12-11.md`. Rules: EIDOPHOR Voice never shows backend or client data, and any call animation shown must be labelled "Scripted demo"; EIDOPHOR Films never uses the reference image of a real brand's ad; projects not on the approved list stay out of tracked files (list in docs-private).

### B. Web build card (`clientProjects`, section 03)

1. Append to `clientProjects` in `src/constants/index.js` (array order = display order). Fields: `name`, `slug`, `url`, `domain` (shown in the frame bar), `outcome` (the one line), `chips` (≤3, from the category), `category`, `description` and `contribution` (owner-provided; both in Read more), `shots` (`[{ key, label, alt }]`: the first is the card's visual, the rest show inside Read more), optional `loop` (path under `public/` to a short muted MP4 played on hover).
2. Images: for each shot, `public/images/web/<slug>-<shot.key>-{640,800,1280}.webp` at **16:10** (640×400, 800×500, 1280×800), WebP quality ≈80. Capture at 1440×900 with the scrollbar and any chat widget or cookie banner hidden. OCR every capture and avoid sections that show real people's names, emails or phones.
3. The grid is 3 columns on desktop and one column at ≤1023px. Three cards fill the desktop row; a fourth would need a layout decision.
4. Hover loop (`loop`): keep it under 1.5 MB, no audio. `src/hoverloop.js` only creates the `<video>` on the first hover, on desktop pointers at ≥1024px and never under `prefers-reduced-motion`, so phones never request the file.

### C. Reviews

`heroReviews` (hero, short and typo-free) and `reviewCards` (three lists, one per card, same length). Text is word for word from the owner's Fiverr profile; cut only at whole sentences and **never edit a quote**: leave it out instead. `gig` is optional, never guessed.

### Image conversion (example)

```sh
python -c "from PIL import Image; im=Image.open('src.png').convert('RGB'); \
[im.resize((w, round(im.height*w/im.width)), Image.LANCZOS).save(f'public/images/name{s}.webp','WEBP',quality=82,method=6) for w,s in [(800,''),(400,'-400')]]"
```
(or `cwebp -q 82 -resize 800 0 src.png -o name.webp`). Strip EXIF and orient first for photos. Record the source in `docs-private/image-provenance/` when provenance matters.

## 6. Design tokens and conventions

**Colors** (`:root` in `src/index.css`):

| Token | Value | Use |
|---|---|---|
| `--bg` | `#111113` | Page background, header, review cards (also `theme-color`) |
| `--surface` | `#1c1c1f` | The one card surface: FX case, product sheets/cards, technical cards, review cards, the launch stage. The page itself is one tone (`--bg`); there are no muted bands |
| `--text` | `#f0efed` | Primary text |
| `--muted` | `#a7a6ad` | Secondary text, eyebrows, nav links |
| `--accent` | `#b79aee` | Lavender: highlights, categories, focus rings, primary button, selection |
| `--line` | `#303034` | Hairline borders / dividers |

Hard-coded supporting shades (not tokenized): image wells `#202023`, caption bar `#252528`, hover well `#29282d`, button hover `#242327`, button border `#4a494e`, accent hover `#c7b0f3`, text on accent `#17121f`, hero description `#bdbcc2`, tag text `#c4c2ca` / border `#38373d`, link underlines `#626067` / `#65616e`, preview border `#414046`. Reuse these. Don't invent new grays or colors.

**Typography:** Inter only (self-hosted variable woff2, `font-display: swap`, preloaded). Fallback `Arial, sans-serif`.
- **One scale sitewide** (`:root`): `--type-label` 14px (eyebrows, chips, badges, diagram labels), `--type-small` 16px (meta, footer), `--type-body` 18px (all running text, nav, buttons), `--type-lead` 20px (intros), `--type-sub` clamp(24px, 1.95vw, 28px) (hero subline; 20px on phones, max 2 lines). **Nothing below 14px, running text never below 18px, phones included.** Headings keep their clamp sizes (hero H1 largest; section H2 never above the launch title; card H3 22–24px).
- Eyebrow (`.eyebrow`): 14px, weight 500, uppercase, `letter-spacing: 0.15em`, muted; a `<span>` inside is accent.
- The accent color on part of a heading (`.hero h1 span`) is the only text emphasis device.

**Spacing / layout:**
- Container: `min(1200px, 100% − 80px)`. ≤1023px: `100% − 56px`. ≤767px: `100% − 40px`. ≥1920px: max 1320px.
- Section padding: 104px → 80px (≤1023) → 64px (≤767). `.section-compact` = 0.8×.
- Section heading bottom margin 52px (34px mobile). Card padding 28px (24px mobile). Grid gap `36px 28px`.
- Radius: 6px cards/previews, 5px buttons, 3px tags/chips, 4px small controls. Borders are always 1px.
- One page tone: every section sits on `--bg`, separated by spacing only (no bands, no band edges). Cards are the only `--surface` step.
- The hero and the flagship launch are centred; every other section is left-aligned.
- About: heading across the top, then portrait (0.38fr, radius 10px) | copy (lead `clamp(22px, 2.2vw, 30px)`, body 16px `#bdbcc2`, facts in two columns, note), all text capped at 640px.
- Min hit target 44px (`.text-link`, `.button-small`, menu button). Buttons 48px.

**Breakpoints** (desktop-first `max-width`): `1023px` (tablet), `767px` (mobile: single column, menu becomes `<details>`), `359px` (very small). `min-width: 1440px` (taller hero) and `1920px` (wider container).

**Motion:** calm. Scroll reveals (`src/reveal.js`): fade + rise 24px, 560–620ms, `--ease-out: cubic-bezier(0.2, 0.7, 0.2, 1)`, 70ms sibling stagger (max 280ms), once; only for elements below the first screen, never nested, off under reduced motion; anything at or above the viewport is shown on scroll (fast scrolls, End key, hash jumps never leave hidden content) and everything is shown in print; the device stage only rises (transform, 14px, 500ms) so it is never hidden. Piece switch: 450ms transform-only. Hover/press: 0.18–0.2s color/background, `scale(0.985)` on map pieces. Other transitions: 0.18–0.2s `ease` color/border/background. Client preview lifts `translateY(-3px)` on hover. Text-link arrows nudge `translate(2px,-2px)`. **Only one story or review rotation moves at a time** (`src/motion.js`). Stories play once in view, then offer Play again. Reviews change every 7s with a soft fade at a fixed height, and pause on hover, focus or the button. Everything is still under reduced motion. `prefers-reduced-motion` disables all animation/transition and smooth scroll. No JS animation.

**Carousel:** `.carousel` (column: viewport, controls), `.carousel-viewport` (scroll-snap x mandatory, `scroll-snap-stop: always`, hidden scrollbar, focusable with accent focus ring, smooth scroll only under `prefers-reduced-motion: no-preference`), `.carousel-frame` (16:10, `#202023`), `figcaption` 13px muted, `.carousel-controls` hidden until `.is-ready`, `.carousel-button` 44×44 with the button border `#4a494e` / hover `#242327` / active `#29282d`, disabled at 0.35 opacity, counter in tabular numerals. A global `.visually-hidden` utility now exists. 

**Hero:** fills the first screen exactly (`100svh`) and everything in it, rating included, must fit without scrolling at 1097×486, 1280×567, 1366×650, 1536×730 and 1440×900. Type and spacing follow the height (`svh`) as well as the width; the headline shrinks first and text stays ≥16px. The flagship starts below the fold. The glow must fade out on every side with no visible edge.

**Hero reviews:** `.hero-reviews` (portrait 72px, 56px on phones | rotating review, build work first), `.hero-reviews-foot` (`.rating` and the pause button). `.hero-wide` is the part of the subline dropped on phones to keep it on two lines.

**Reviews + process:** `.review-grid` (3 columns; swipe row at ≤767px), `.review-card` (surface, 1px border). `.process-layout` (heading + button in a 320px left column, `.process-steps` on the right; ≤1023px heading and button share a row above the steps; ≤767px heading, steps as rows, full-width button), `.process-step` (1px top hairline, accent `.process-number`, h3 20px, 14px muted line). These two sections have no eyebrow and use reduced section padding so the page did not grow. `.experience-note` is the one-line footer of the experience list.

**Scrollbar:** thin, `--bg` track, `#3a3940` thumb with a 3px `--bg` border, lavender on hover (`::-webkit-scrollbar*`). Firefox gets `scrollbar-color` inside `@supports (-moz-appearance: none)` only, because a standard `scrollbar-color` overrides the WebKit pseudo-elements in Chrome 121+.

**Hero glow:** `.hero::before`, a radial lavender at 17% opacity, blurred 40px. It is the page's only gradient: no gradient text, no glow behind devices.

**Launch components:** `.launch-head` (centred eyebrow, `.launch-title`, `.launch-value` = the outcome, `.launch-chips`), `.launch-system` (grid: `.piece-map` 0.31fr, min 270px | `.launch-stage` 1fr; ≤1023px the map becomes a horizontal pill row above the stage). The piece map is a plain list of names with no boxes: `.map-piece` (`.map-name`, muted, brighter on hover/focus, 44px); selected = `#1b1b1e` fill + 2px lavender inset bar + white title. `.map-piece-planned` (3D rooms) is dimmed with a `.map-status` "Planned" tag, never interactive. `.launch-stage` (`#1a1a1d`, radius 20px), `.device-laptop` / `.device-phone` (`#0b0b0c` bezel, 1px `#2c2c30` inner line, soft shadow), `.screen-switch` (pill), `.lightbox` (native dialog). Read more: `.case-details`, `.case-block`, `.case-pieces` / `.case-piece` (2 columns, 1 on phones), `.launch-flow`, `.launch-facts`.

**Web builds components:** `.web-grid` (3 columns), `.web-card` (a `.work-card`; the screenshot sits flush in `.work-visual`), `.web-frame-bar` (three dots + domain), `.web-shots` (fixed 16:10), `.web-loop` (hover video, fades in once playing), `.read-more-shot` (the second screenshot, inside Read more).

**Stories:** `.story` (grid: `.story-stage` picture | `.story-side` with `.story-steps` and the toggle; one column at ≤767px). Radios + CSS `:checked`; `is-live`, `is-playing`, `has-turn` set by `story.js`. The active `.story-step` gets the surface fill, a 2px accent bar and the progress bar (the clock). The picture width is capped by the screen height so heading, picture and steps fit one laptop screen. `.story-highlight` / `.story-step-highlight` mark the FX safety check. Flat drawings in site colours plus the icon-flow tints. `.for-engineers` (box inside Read more), `.engineering-grid`, `.work-card-wide`. **Case study page:** `.case-page`, `.case-head`, `.case-block`, `.case-shot`, `.case-stack`, `.case-features`, `.case-end`.

**Icon flows** (`IconFlow.jsx`, `.icon-flow`): Lucide icons (ISC, `src/icons.js`) in soft tinted circles, left to right with arrows, stacking into a vertical list with down arrows at ≤767px. **Fixed 4-colour palette by step type, consistent across the site** (owner-approved exception to the single-accent rule, 2026-12-11; muted tints, used only in icon flows): `input` (input/data) `--flow-input` `#8fb3d6`, `ai` (AI/logic) `--flow-ai` `#b79aee` (the accent), `people` `--flow-people` `#d6b47e`, `output` `--flow-output` `#86c2a0`. Circle = `color-mix(type 14%, --surface)` with a 1px 30% ring; the icon takes the type colour; labels and details use the type scale. A `gate: true` step gets a 1px outline ring, never a new colour. Never use these colours outside icon flows, and never pick a step's colour for looks: the type decides it. To add an icon, copy its node data from the `lucide-static` package into `src/icons.js`.

**Cards:** `.work-grid` (2 columns, 1 at ≤1023px; cards line up at rest, size independently once a Read more opens), `.work-card` (surface, 1px border, radius 6px), `.work-visual` (`--bg` band for icon flows, flush for screenshots/photos), `.work-body` (h3 22px, `.work-outcome` 15px `#bdbcc2`, `.tags`, link), `.read-more` (native `<details>`, 44px summary pinned to the card bottom, label swaps Read more / Show less, chevron turns), `.read-more-body` / `.read-more-facts` / `.read-more-steps`, `.work-card-photo` (photo | copy). `.building-rows` / `.building-row` (`.building-picture` | `.building-copy` with `.building-facts`; even rows swap sides; one column at ≤767px). `.status-badge` (11px accent text, 1px 45%-accent border, 3px radius, nowrap). `color-scheme: dark` is set on `:root`.

**Components/patterns:** `SectionHeading` (eyebrow + H2 + optional intro; optional `label` sets a short eyebrow so it does not repeat the H2, e.g. About), `ExternalLink` (always `target=_blank rel="noopener noreferrer"` with an "(opens in a new tab)" aria-label), `.button` / `.button-primary` / `.button-quiet` / `.button-small`, `.tags`, `.text-link`. Use `asset("images/…")` from `site.js` for public paths.

## 7. SEO setup

- `index.html`: `<title>`, description, canonical, `og:*` (type `profile`, image `og-image.png` 1200×630 with alt), Twitter `summary_large_image`, `theme-color`, SVG/PNG favicons, apple-touch-icon.
- Values come from `src/site.js` (`title`, `description`, `url`) through the Vite plugin. **Change SEO text in `site.js`, not `index.html`.**
- JSON-LD (`vite.config.js`): `ProfilePage` → `mainEntity` `Person` (name, jobTitle "AI & Automation Engineer", description, url, `sameAs` = GitHub, LinkedIn, Fiverr).
- JSON-LD also has `hasPart`: a `CreativeWork` for the case study page (`site.caseStudy`).
- `robots.txt` (allow all + sitemap) and `sitemap.xml` (home and case study page) are generated by the build. To add a page: a component in the `pages` map in `entry-server.jsx`, its head swaps and output file in `scripts/build.mjs`, a sitemap URL, and the path check in `development.jsx`.
- Full content is prerendered HTML, so it is crawlable without JS.

## 8. Content inventory (as of 2026-12-11)

**Flagship launch** (`blackRockCaseStudy`): Black Rock Electric, home section `#black-rock-electric` and the full case study at `/work/black-rock-electric/`; "In active development"; https://blackrockelectric.pro/ (public site only).

**AI Systems** (`fxTradingAgent`, `aiProducts`). Full detail and TODOs are in `docs-private/projects-inventory.md` (local only).
| Project | Rendered | Live link |
|---|---|---|
| News-Driven FX Trading Agent (case study, NDA) | yes | none (client work under NDA) |
| HealthPrep AI (icon flow; Read more: highlights + stack) | yes | https://www.healthprep-ai.com/ |
| EIDOPHOR Voice / MyVoiceAgent | no (`published: false`; shown in Building now instead) | none yet |

**Web builds** (`clientProjects`, section 03; hero screenshot on the card, inner screenshot in Read more)
| Project | Category | Live link |
|---|---|---|
| 8K AI Films (hover loop) | AI / Digital media | https://8kaifilms.com/ |
| SusuKonnect | Fintech / Community savings | https://susukonnect.com/ |
| AI InterConnect | AI / B2B growth | https://www.aiinterconnect.com/ |

**Building now** (`buildingNow`, section 04)
| Project | Status pill | Link |
|---|---|---|
| SiliconPrep | Live pilot | https://siliconprep.vercel.app/ |
| EIDOPHOR Voice | Prototype | none |
| EIDOPHOR Films | Pre-launch | none |

**Engineering Projects** (`projects`): Hydroponics (photo, no link), Fighter Jet CNN Classifier, Chicago Crime ETL Pipeline, End-to-End AWS Data Solution, Game Bidding Platform, Enterprise Network Architecture (drawings; links in the data).

**Other content:** 3 experience entries (AI Engineer at Black Rock Electric first, Data Pilot, ACM UET Lahore) plus one line for the two campus ambassador roles (`experienceNote`). Fiverr reviews quoted verbatim (summary: "5.0 on Fiverr", never a review count (owner decision); `reviewSummary` holds it, and `index.html` image alt + `og-image.png` repeat it). Process steps (`processSteps`) are owner-provided: free 30-minute call, fixed-scope build, launch and support. Socials, resume, and Calendly are in `site.js`.

## 9. Rules

- **Visual-first cards.** Every project card: one visual, a one-line outcome, max 3 chips, a link, everything else in Read more; ≤20 visible words outside the visual. The hero subline stays at most two lines.
- **Keep the existing visual style.** Dark palette, the single lavender accent (the four icon-flow tints are the one sanctioned exception, inside icon flows only), Inter only, hairline 1px borders, small radii, uppercase eyebrows with `NN / Title`, restrained motion. Reuse the existing tokens, shades, and component classes. No new fonts, gradients, glows, shadows, or color families, and no rebrand.
- **Images:** WebP only for site imagery. Provide the size variants in §5, set `width`/`height`, use `loading="lazy"` + `decoding="async"` below the fold, and write meaningful `alt` text. Keep originals out of `public/` unless they are intentionally linked.
- **Responsive:** check 1440, 1024, 768, 390, and 360 px. There must be no horizontal scroll on mobile, and hit targets must stay ≥44px.
- **Accessible:** semantic sections with `aria-labelledby`, one H1, proper heading order, visible focus rings (accent outline), the "(opens in a new tab)" label on external links, honor `prefers-reduced-motion`, and keep AA contrast against `--bg`/`--surface`.
- **Static-first:** no client-side React features (state, effects, handlers) in components; they won't run in production. Prefer native HTML (`<details>`, anchors) and CSS.
- **Content honesty:** descriptions must not claim unverified stack, outcomes, or responsibilities (see README). Client contribution text is owner-provided.
- **Data lives in `src/constants/index.js`**, with facts mirrored in `docs-private/projects-inventory.md`. Add content there rather than hard-coding it in components.
- **No placeholders, no guessed facts.** Missing link, stack, or image → `TODO(owner)` comment and the field omitted. Unapproved projects stay out of tracked files entirely (list them in `docs-private/`). FX agent: never show performance numbers. Per-client content rules (wording, what never to mention, which links are private) are in `docs-private/client-rules.md`; read it before touching a client card.
- **The GitHub repo is public.** Never put client-private details in tracked files: no private hostnames, unreleased features, unreleased projects, end-client names, source folder paths, or internal decision history. Put them in `docs-private/` and refer to that folder.
- **Private screenshots:** work on copies only, exclude third-party product UI (e.g. the client's previous CRM), blur personal and client data, and get owner approval on a before/after contact sheet before anything enters `public/`.
- **Don't run `npm run build` casually.** It rewrites the tracked `public/sitemap.xml` (lastmod). If you must, run `git checkout public/sitemap.xml` afterwards unless a sitemap change is intended.
- SEO text belongs in `src/site.js`. Never hand-edit `public/robots.txt` / `public/sitemap.xml`.
- **OUTPUT.txt:** every reply Claude gives in this project is also written to `OUTPUT.txt` at the repo root, replacing the previous one. A Stop hook does this automatically (`.claude/settings.json` → `.claude/hooks/write-output.py`); don't write it by hand. `OUTPUT.txt` is gitignored because replies can contain private details: never commit it, and never move it into `public/`.
- Update this file whenever sections, data shape, tokens, or commands change.

## Change log

- 2026-11-18: CLAUDE.md created from a full code read and Playwright audit. No site code changed.
- 2026-11-18: New section 01 **AI Systems & Products** (`AISystems.jsx`): FX Trading Agent flagship case study with a safety-gated pipeline, product cards, and client websites moved into a collapsed **Web builds** row (`ClientWorks.jsx` → `WebBuilds.jsx`; `#client-work` auto-opens it). Nav gained Automation and Engineering. A lone last card in the Automation/Engineering grids spans the row (`isOrphan`). WhatsApp source JPEGs removed from `public/`. README live-site note. `audit/`, `.playwright-mcp/`, `.agents/`, `.codex/`, `docs-private/` gitignored.
- 2026-11-18: HealthPrep AI and Black Rock Electric became feature rows. Black Rock gained a 5-slide scroll-snap carousel (`Carousel.jsx` + `src/carousel.js`) of owner-approved redacted screenshots and a "What’s in it" list. HealthPrep is text-only until an inside-product screenshot exists.
- 2026-11-18: Public-repo scrub. Client facts, content rules, unreleased projects, and image provenance moved to the gitignored `docs-private/`; tracked files only reference it. Building names blurred in carousel slides 4 and 5.
- 2026-11-18: Restructured around one flagship case study. New section 01 `CaseStudy.jsx` (Black Rock Electric, in-page `#black-rock-electric`: carousel card + native `<details>` with Problem, What I built, inline SVG `SystemDiagram.jsx`, Key features, Stack, Status). Order: hero → case study → AI Systems (02, muted) → Automation (03) → Engineering (04, muted) → Web builds (05, own section) → Experience (06) → Reviews → About (07) → Contact (08). Hero sub-line leads with systems; CTAs View case study + Resume. Nav adds Case study and uses the menu below 1024px. `flagshipSystem` → `fxTradingAgent`, `.flagship*` → `.fx-case*`. SEO: new description, JSON-LD `hasPart` for the case study. No sitemap change (in-page anchor).
- 2026-11-18: Visual redesign (branch `redesign`). Roast, then concepts in `concepts/` (now local only in `docs-private/concepts/`) (A cinematic, B calm, C system map); owner chose a mix. Hero: centred and compact with one soft glow, so the flagship title and device top land in a 1440×900 first screen. Flagship: full-width launch (big title, one line) with a piece map (CSS radio group, Crew portal first, 3D rooms a non-interactive "Planned" item, stacks inside the map) driving CSS-drawn laptop/phone frames, tap-to-enlarge (`zoom.js`). Removed `SystemDiagram.jsx`, the separate Stack and Status blocks, and the 16:10 mobile slide; phone screen is `5-mobile-phone-{348,696}`. Display type scale, 12px eyebrows (11px mobile), `--surface` #19191c, scroll reveals (`reveal.js`). Slide 1's town name blurred.
- 2026-11-18: Final pass. Staff initials blurred in the phone screen (all sizes and the concept copy). AI products without screenshots render as product sheets with FX-card weight (HealthPrep complete; EIDOPHOR Voice waits on highlights, stack and link). Duplicate Automation chips dropped; architecture arrows no longer dangle. About relaid out (portrait | copy, facts row). Polish: cards on muted bands one tone step up, scroll reveals can no longer leave skipped content hidden, print shows everything.
- 2026-11-18: Hero copy (owner): "I build AI systems that run real businesses." (accent on "real businesses"), subline "From crew portals to live building monitoring, I design, build and ship the whole system.", plus a muted "Also coaching founders on Claude Code" link to #contact. Looser headline tracking. Hero and launch head tightened so the laptop top shows at 1440×800 and 1366×768. Styled scrollbar. Meta/OG description updated in `site.js`.
- 2026-11-18: Piece map simplified: no boxes, title + one short line per piece, selected = subtle fill + 2px lavender bar + white title, hosting shown as a small label and a vertical line, 3D rooms dimmed with a Planned tag. Stacks moved to chips under the stage (selected piece only); the full hosting sentence moved into the full case study.
- 2026-11-18: Hero and first screen simplified: hero = eyebrow, H1, subline, CTA (button + Resume text link), trust line; socials and the "What I build with" row removed (`Capabilities.jsx` deleted). Flagship title about 65% of the hero H1; section and card titles scaled under it. Nav: Work, Experience, About, Contact + Resume (Work → `#work` on the flagship heading; AI Systems is now `#ai-systems`; menu only ≤767px). One page tone, one card surface (`#1c1c1f`), no muted bands. Glow a little stronger.
- 2026-11-18: Cleanup. Customer-support screenshots re-cut without the browser address bar and with the mock customer's name blurred. EIDOPHOR Voice hidden (`published: false`) until it has highlights, a stack and a link.
- 2026-11-18: Web builds upgraded (branch `web-builds`): now section 03, open, directly under AI Systems (Automation → 04, Engineering → 05). Three small cards with fresh 1440×900 captures (hero + one inner section each, `public/images/web/`), a two-image CSS radio switch, the shared lightbox, and a hover loop on the 8K AI Films card (`src/hoverloop.js`, `public/video/`). The collapsed `<details>` row and the old 1280×900 previews are gone; `#client-work` stays as the section id.
- 2026-12-04: Conversion pass (branch `web-builds`), from a blind comparison against a clean-room build. Book a call is the primary action: hero button and header button (Resume stays as the hero text link and joins the phone menu). Hero copy: "AI that runs your repeat work." with a two-line subline; trust line gains one short build-work review. The auto-scrolling reviews row is gone: three still review cards sit directly under the flagship, followed by a three-step process block (`Process.jsx`, `processSteps`) and a second Book a call. Experience leads with AI Engineer at Black Rock Electric; the campus ambassador roles are one line. The Black Rock website slide has its location blurred in the eyebrow and headline. Page length is the same or shorter at every checked width.
- 2026-12-04: `concepts/` moved out of the repo to the gitignored `docs-private/concepts/`. `.impeccable/config.json` is tracked.
- 2026-12-10: Critique follow-up (founders first). Order: AI Automation is now 02 (right after the process block), AI Systems 03, Web builds 04. Hero subline drops "voice" (also in `site.js`). Rating shows "5.0 from Fiverr reviews" (no count). About lead: "a Computer Engineer". Flagship: Building monitoring opens first (`defaultPiece`), numbered callouts with notes (`callouts`), a 2D "How the pieces fit together" flow (`flow`), plain hosting label, accessible 3D rooms contrast, wrapping pills on tablet/phone. Plain-language first lines and inline jargon explanations for FX, HealthPrep and web builds; automation cards lead with the outcome and gain an In / Out row (`example`); separators unified to ` · `; every external site link reads "Visit site". Engineering distilled to Hydroponics + a compact list (no previews; Power BI claims removed where unverified). Hydroponics details use the case-study chevron. "Talk to me.", About eyebrow "07 / About", Process heading "How it works.". 
- 2026-12-10: Owner facts and signature piece. Diagram redrawn: Building monitoring inside the Crew portal (from a read-only code read, notes in `docs-private/black-rock-system-notes.md`), website separate, 3D rooms "3D room models with sensor tags" (Planned). New "Watch an alert arrive" replay (`alertReplay`, `src/alertreplay.js`). Build now writes `dist/llms.txt`. AWS stack EC2, S3, Lambda, RDS, Power BI; Chicago ETL shows 1.4M+ records (from its README); AI InterConnect "deployed on the client’s hosting platform (LeadEngine)". Unused `classifier*`, `chicago*`, `aws*` previews deleted.
- 2026-12-11: Share image and meta follow the hero. `og-image.png` regenerated (1200×630: "AI that runs your repeat work.", portrait, "5.0 from Fiverr reviews"); `site.description` leads with the headline; OG/Twitter image alt updated. "Verified on Fiverr" link is a 44px target (padding with a matching negative margin, so the line does not grow).
- 2026-12-11: Visual-first redesign (branch `visual-first`). The n8n Automation section is gone (component, data and images). Every project card is a `WorkCard`: one visual, a one-line outcome, max 3 chips, a link, and Read more for the rest (≤20 visible words). New icon-flow component (Lucide, ISC) with a fixed 4-colour palette by step type, documented as the one exception to the single accent; flows for Black Rock (the alert replay: Sensor → Alert → Phone → Crew), the FX agent, HealthPrep ("Subscribers only" = the paywall) and the new Building now strip (04: SiliconPrep, EIDOPHOR Voice, EIDOPHOR Films; no links). Sections renumbered: 02 AI Systems, 03 Web builds, 04 Building now. Hero subline shortened to two lines at every width. `llms.txt` drops automation and lists Building now.
- 2026-12-11: Flagship goes visual-first. Visible: title, a 15-word outcome, 3 chips (React, FastAPI, Supabase), the piece switcher (names only) with the devices, and the alert replay ending on Book a call. The diagram, piece details, screen notes (markers removed from the screenshots), stacks, features, hosting and facts moved into one Read more. Laptop still peeks into the first screen (172px at 1440×900, 56px at 1366×768).
- 2026-12-24: Rating reads "5.0 on Fiverr" everywhere, no review count (hero, reviews heading, `llms.txt`, image alt, `og-image.png`). Fiverr links go to https://www.fiverr.com/engnr_saad.
- 2026-12-24: Coherence pass (branch `coherence`). One type scale (14px minimum, 18px running text). Hero fills the first screen with the portrait beside a rotating verbatim review; the three client cards rotate too. Illustrated stories for the Black Rock alert ("From leak to help") and the FX agent (safety check highlighted), with `motion.js` allowing one mover at a time. Read more is ≤40 plain words plus For engineers. The full Black Rock case study moved to `/work/black-rock-electric/` (own meta, in the sitemap). Engineering: one picture and one line each; About: portrait and two sentences. Hydroponics gallery photos moved to `src/assets/projects/hydroponics`.
- 2026-12-25: Hero sized by height as well as width (fits short laptops down to 1097×486). Rating is five stars + "5.0 rating on Fiverr", linked to the profile; build reviews lead the hero. Stories are two columns: picture left, clickable steps right. New `analytics.js` click tracking (needs Vercel Pro to be recorded).
- 2026-12-25: Building now is three alternating picture-and-text rows (`BuildingArt.jsx`; status, problem, what it does, works today, what’s next); SiliconPrep is a live pilot with a "Try it" link. Click events go to Umami (live domain only); Vercel Analytics still counts page views. `icon-flow-compact` removed.
