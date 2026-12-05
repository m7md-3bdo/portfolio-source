# HANDOFF — Mohamed Abdelwahab Portfolio

> This file is the complete handover for this project. If you are an AI model picking this up, read it fully before changing anything. Everything here was decided with the owner; do not "improve" decisions that are listed as the owner's choices without asking.

---

## 0. TL;DR

| Item | Value |
|---|---|
| Live site | **https://m7md-3bdo.github.io/** (GitHub Pages, free, no domain) |
| GitHub repo of the live site | `m7md-3bdo/m7md-3bdo.github.io` (Public). It contains the **built output only** (contents of `dist/`), not the source |
| Source folder (local) | `D:\07 Personal Info\mohamed-portfolio` |
| Original photos / brief | `D:\07 Personal Info\portfolio-src\photos` and `Mohamed-Abdelwahab-Details.md` (the owner's brief) |
| Stack | React 19 + Vite 6, plain CSS, no UI libraries, no router |
| Languages | English (default) + Arabic (full RTL) with a switcher |
| Owner talks in | Egyptian Arabic. Reply to him in Egyptian Arabic, keep code/comments in English |
| Owner has | **No Git installed**, no `gh`. He uploads to GitHub manually through the browser |

---

## 1. Owner

- **Name:** Mohamed Abdelwahab (محمد عبد الوهاب)
- **Role:** Frontend Developer
- **City:** Tanta, Egypt
- **Education:** Faculty of Computers and Informatics, **Computer Science department**, Tanta University. Arabic wording he requires: **«كلية الحاسبات والمعلومات — قسم علوم الحاسب»**. Never write only «علوم حاسب».
- **Training:** DEPI — Digital Egypt Pioneers Initiative, Front-End Development track
- **React:** he has **finished learning React** — show it as a real skill. An older version said "learning"; that is obsolete.

### Public contacts (shown on the site)
| Channel | Value | Notes |
|---|---|---|
| WhatsApp (PRIMARY) | `01025478940` → international `201025478940` → display `+20 102 547 8940` | Owner's words: WhatsApp is the main contact because it's easier |
| WhatsApp link | `https://wa.me/201025478940?text=<encoded message>` | prefilled message per language (see §6) |
| Email (secondary) | `mohamed.eidalatony1744@gmail.com` | shown with a "copy" button |
| GitHub | https://github.com/m7md-3bdo | |
| LinkedIn | https://www.linkedin.com/in/mohamed-abdelwahab-dev/ | |

---

## 2. Rules the owner set (must keep applying)

1. **No fabrication.** No invented personal details, clients, testimonials, stats, years/dates, URLs, or skill percentages. If something essential is missing → **ask him**.
2. Project screenshots and his photos are the **source of truth**. Don't replace them with stock/AI images.
3. Palette is fixed: Deep Black `#101010`, Charcoal `#202020`, Off-White `#F4F1EB`, Lime `#C6FF5E`. Lime is used **sparingly** as the accent. **No gold** (his old logo was gold — not used).
4. Keep the **MA logo** (geometric MA monogram in a circular technical frame with code symbols).
5. Arabic must be natural (Egyptian-friendly, not machine-translated), full RTL.
6. Motion: tasteful, **no preloader**, respects `prefers-reduced-motion`.
7. Hero must stay **short** (few words). Details belong in About.
8. Logo must **not** sit on top of the portrait.
9. Footer text: **"Developed by Mohamed Abdelwahab"** (same in both languages).
10. Avoid large empty gaps between sections (he complained about it, especially under "Real interfaces…" / «واجهات حقيقية»).

---

## 3. Chronology of requests & decisions

1. Brief: premium, creative, editorial, dark portfolio; sections Hero, About, Skills, Projects, Journey, Contact; EN + AR RTL; SEO/social meta; accessible; responsive.
2. Switched to **React** (first build was vanilla HTML; it was deleted).
3. Components must be split into **`.jsx` files**.
4. New high-res portrait provided → `public/img/portrait.webp`.
5. Masroof Lite tech = React, Vite, Supabase, Cloudflare. Repos: masroof-lite, masroof-note. **No custom domain bought for any project.**
6. WhatsApp primary, email secondary.
7. Hero: more animation → **glass-shatter portrait** (splits into shards on hover, reassembles on leave); much less text.
8. Arabic faculty name fixed (see §1).
9. React = learned. **Masroof Note = client project.**
10. Added **DevFolio** (his 2nd portfolio, Bootstrap) to the Journey.
11. Footer "Developed by Mohamed Abdelwahab".
12. Reduced section spacing.
13. Publish free without a domain → GitHub Pages user site `m7md-3bdo.github.io`, uploaded manually.
14. Pages was set to "GitHub Actions" by mistake → fixed advice: **Settings → Pages → Source: "Deploy from a branch", Branch `main`, folder `/ (root)`**. Site verified live.
15. Asked for this handoff file.

---

## 4. Tech & tooling

- `package.json` deps: `react ^19.1.0`, `react-dom ^19.1.0`; dev: `@vitejs/plugin-react ^4.4.1`, `vite ^6.3.5` (installed 6.4.x).
- Scripts: `npm run dev`, `npm run build` (→ `dist/`), `npm run preview`.
- `vite.config.js`: `base: './'` (relative asset paths — required so it works on GitHub Pages), plugin react.
- Node + npm exist on the machine. **Git does not.** (winget exists if Git is ever wanted.)
- Shell is Windows PowerShell 5.1.
- Image processing was done with PowerShell `System.Drawing` (it **cannot read WebP**).

---

## 5. File map

```
mohamed-portfolio/
├─ index.html              SEO, OG/Twitter (absolute URLs to m7md-3bdo.github.io), favicons,
│                          Google Fonts, JSON-LD Person, pre-paint RTL script, <noscript> contacts
├─ vite.config.js          base './'
├─ package.json / package-lock.json
├─ README.md               short dev readme
├─ HANDOFF.md              this file
├─ public/
│  ├─ site.webmanifest     name, icons 192/512, theme #101010, start_url ./
│  └─ img/                 (see §9 assets)
├─ src/
│  ├─ main.jsx             StrictMode > LanguageProvider > App ; imports the 4 CSS files
│  ├─ App.jsx              useScrollReveal + useParallax; skip-link, Header, main(Hero, About,
│  │                       Skills, Projects, Journey, Contact), Footer
│  ├─ i18n/
│  │  ├─ LanguageContext.jsx
│  │  └─ translations.js
│  ├─ data/content.js      CONTACT, NAV_SECTIONS, SKILL_GROUPS, FEATURED_PROJECTS,
│  │                       MORE_PROJECTS, JOURNEY
│  ├─ hooks/useMotion.js
│  ├─ components/
│  │  ├─ common/   Rich, RevealLines, ArrowIcon, ExternalLink, SectionHead, Tags, WhatsAppIcon
│  │  ├─ layout/   Header, LanguageSwitch, MobileMenu, Footer
│  │  ├─ sections/ Hero, PortraitShatter, About, Skills, CodeCard, Projects, Journey, Contact
│  │  └─ projects/ BrowserMockup, FeaturedProject, MoreProject
│  └─ styles/  base.css, layout.css, sections.css, projects.css
├─ dist/                   last build output
└─ github-upload/          = dist minus 3 unused images (20 files). THIS is what was uploaded.
```

---

## 6. i18n

- `LanguageProvider` (React Context) exposes `{ lang, isRTL, setLang, toggle, t, pick }`. `useLanguage()` throws outside the provider.
- Initial language: `?lang=ar|en` URL param → `localStorage['ma-lang']` → `'en'`.
- On change: sets `<html lang>` and `dir`, `document.title = translations[lang].metaTitle`, saves to localStorage.
- `index.html` has an inline script that applies `lang="ar" dir="rtl"` **before first paint** (no LTR flash).
- `t('key')` → UI strings from `translations.js`. `pick({en, ar})` → bilingual data in `content.js`.
- **Markup convention:** text inside `*asterisks*` becomes `<em>` (lime, Instrument Serif italic in EN; normal weight in AR) via `<Rich/>`. Arrays of strings = headline lines animated by `<RevealLines/>`.

### Important copy (EN / AR)
| Key | EN | AR |
|---|---|---|
| heroEyebrow | Hi, I'm Mohamed Abdelwahab | أهلًا، أنا محمد عبد الوهاب |
| heroTitle | Building digital / experiences that / feel *different.* | أصمّم وأبني / تجارب رقمية / بإحساس *مختلف.* |
| heroTagline | Frontend Developer · Tanta, Egypt | مطوّر واجهات أمامية · طنطا، مصر |
| heroCta1 / heroCta2 | Explore my work / Let's connect (→ WhatsApp) | |
| shatterHint | Hover the glass | مرّر المؤشر على الزجاج |
| aboutP1 | …frontend developer from Tanta, Egypt, studying at the Faculty of Computers and Informatics (Computer Science department), Tanta University… | …مطوّر واجهات أمامية من طنطا، وطالب بكلية الحاسبات والمعلومات — قسم علوم الحاسب — بجامعة طنطا… |
| facts › Studying | Computers & Informatics — CS dept. | حاسبات ومعلومات — قسم علوم الحاسب |
| journeyBig | From first *<div>* to real products. | |
| contactTitle | Have an idea? / Let's make it *feel different.* | |
| waK | WhatsApp — fastest reply | واتساب — أسرع رد |
| waBtn | Chat on WhatsApp | كلّمني على واتساب |
| waMessage | Hi Mohamed, I saw your portfolio and I'd like to talk about a project. | أهلًا محمد، شفت البورتفوليو بتاعك وعاوز أتكلم معاك في مشروع. |
| emailK | Or by email | أو عبر البريد |
| footerMade | Developed by Mohamed Abdelwahab | (same) |
| navCta | Let's talk | |

Unused keys still present (safe to delete): `learning`, `hoverHint`.

---

## 7. Content data (`src/data/content.js`)

### Skills (no percentages, by design)
| Group | Items |
|---|---|
| Foundations | HTML5, CSS3, JavaScript |
| Layout & responsive | Responsive Web Design (AR: التصميم المتجاوب), Flexbox, Media Queries, Bootstrap |
| React apps | React, React Router, Vite |
| Also in my projects (soft style) | Supabase, PostgreSQL, Cloudflare Workers, Three.js, PWA, REST API, GitHub Pages |

### Featured projects
| # | Project | Type | Live | Code | Images | Tech |
|---|---|---|---|---|---|---|
| 01 (layout a) | **Masroof Lite** | Personal | https://masroof-app-bice.vercel.app/ | https://github.com/m7md-3bdo/masroof-lite | `masroof-lite.jpg` (1800×1022) + hover alt `masroof-lite-2.jpg` | React, Vite, Supabase, Cloudflare |
| 02 (layout b) | **AboEsmail / Online Coach** | Client | https://m7md-3bdo.github.io/abo_esmail/ | https://github.com/m7md-3bdo/abo_esmail | `aboesmail.jpg` (1800×1019) + alt `aboesmail-2.jpg` (pricing page) | React 19, Vite, Three.js, React Router, CSS3, GitHub Pages |
| 03 (layout c) | **Masroof Note** | **Client** | https://masroof-note.m7md-abdelwahab.workers.dev/ | https://github.com/m7md-3bdo/masroof-note | `masroof-note.jpg` (1800×1014) | React 19, Vite, Supabase, PostgreSQL, Cloudflare Workers, REST API |

Each has bilingual description + 4 bilingual features.

### More projects
| # | Project | Live | Code | Image | Tech |
|---|---|---|---|---|---|
| 04 (wide) | To-Do List «على القهوة النهارده» | https://m7md-3bdo.github.io/To-Do_LIst/ | https://github.com/m7md-3bdo/To-Do_LIst | `todo.jpg` | HTML, CSS, JavaScript |
| 05 | SoundWave | https://m7md-3bdo.github.io/SoundWave/ | https://github.com/m7md-3bdo/SoundWave | `soundwave.jpg` | HTML, CSS |

### Journey (no dates — none were given, don't invent)
1. Faculty of Computers and Informatics — Tanta University / Computer Science Department — tag *Studying* (live dot)
2. DEPI Front-End Development (Digital Egypt Pioneers Initiative) — tag *In training* (live)
3. My first portfolio — https://m7md-3bdo.github.io/Mohamed_3bdrlwahab_Portfolio/ + repo `m7md-3bdo/Mohamed_3bdrlwahab_Portfolio`
4. DevFolio — rebuilt with Bootstrap — https://m7md-3bdo.github.io/DevFolio-Portfolio/ + https://github.com/m7md-3bdo/DevFolio-Portfolio
5. From pages to interactions
6. Into React and real apps — Masroof Lite, Masroof Note, AboEsmail — tag *Now* (live)

Steps use `links: [{ href, label: {en, ar} }]`.

### Deliberately NOT used (with reasons)
- `Masroof Lite 3.png` — shows the email `masroof.app2007@gmail.com` (privacy).
- `AboEsmail Online Coach 2.png` — shows the coach's personal photo (third-party person).
- Old gold `logo.png` — gold is not in the palette.
- `Frist Prot.jpg` — reference only.
- "Masroof v5" Workers URL `https://masroof.masroof-app2007.workers.dev/` — not shown; the Vercel URL from the brief is used for Masroof Lite.

---

## 8. Design system

- **Tokens** (`base.css :root`): `--black #101010`, `--charcoal #202020`, `--off-white #f4f1eb`, `--lime #c6ff5e`, `--bg-2 #141414`, `--surface #181818`, `--line rgba(244,241,235,.1)`, `--line-strong .2`, `--muted .64`, `--faint .42`, `--lime-soft rgba(198,255,94,.12)`; `--container 1320px`, `--gutter clamp(16px,4vw,48px)`, `--header-h 76px`, `--radius 16px`; easing `--ease cubic-bezier(.2,.7,.1,1)`.
- **Fonts (Google Fonts):** EN display *Bricolage Grotesque*, body *Manrope*, italic accent *Instrument Serif*, mono *JetBrains Mono*. AR display *Alexandria*, body *IBM Plex Sans Arabic*. Arabic: `letter-spacing: 0` everywhere (tracking breaks joining), taller line-height.
- **RTL:** logical properties (`inset-inline-start`, `padding-inline`…); arrows flipped with `[dir='rtl'] .icon--arrow { transform: scaleX(-1) }`.
- Film-grain overlay on `body::before` (static SVG noise, opacity .035).
- Buttons: pill, fill sweeps up on hover; `.btn--lime`, `.btn--ghost`, `.btn--small`, `.btn--big`.
- Spacing (after the gap fix): sections `padding-block: clamp(3.5rem, 7vw, 6.5rem)`; section-head margin-bottom `clamp(1.75rem, 4vw, 3rem)`; `.work` margin-top `clamp(3rem,7vw,6rem)`; `.more` margin-top `clamp(3.5rem,8vw,6.5rem)`.
- Breakpoints: ≤1100 (header CTA hidden, project columns adjust), ≤960 (menu button / mobile menu), ≤860 (everything stacks; hero portrait first at aspect 16/11).

---

## 9. Motion & interactions

- **Scroll reveal:** IntersectionObserver adds `.is-in` to `.reveal` (stagger via `--d`). `.reveal--clip` = translateY(40px) scale(.96) → none. (It used `clip-path` before; replaced because mockups looked invisible on mobile.)
- **Headline lines:** `.line > span` slides up from 110% (`line-up` keyframes).
- **Parallax:** rAF on elements with `data-speed` (About photo uses `0.06`).
- **Tilt:** `useTilt(ref, strength)` sets `--rx/--ry/--mx/--my` (BrowserMockup + glare).
- **Active nav:** `useActiveSection` (rootMargin `-45% 0px -50% 0px`) → dot + `aria-current`.
- **Header:** hides when scrolling down past 480px.
- **Clock:** `useCairoClock` — Africa/Cairo time, updates every 15 s.
- **Glass-shatter portrait (`PortraitShatter.jsx`):**
  - 4 cols × 5 rows jittered grid, seeded PRNG (seed 42) → **40 triangular shards**, each a `<span>` with `clip-path: polygon(...)` holding its own copy of the image.
  - Per-shard CSS vars `--dx --dy --rot --shade --delay`; one state class drives everything: `is-scattered` → (setTimeout 120 ms; **not rAF**, rAF stalls in background tabs) → `is-whole` → `is-split` on mouse hover, toggled by tap on touch.
  - Base `<img>` (with real alt, `fetchPriority="high"`) is visible only when whole, to hide seams.
  - Reduced motion: starts assembled, never splits.
- **BrowserMockup:** a 2nd real screenshot slides up on hover (hidden on touch / ≤860).
- Contact: copy-email button (Clipboard API + select fallback) with a toast.
- Reduced motion: all animations/transitions ~0, everything visible.

---

## 10. Assets (`public/img/`)

| File | Use |
|---|---|
| `portrait.webp` (1536×1024, 120 KB) | Hero shatter portrait (the new hi-res photo); preloaded |
| `portrait-2.jpg` (900×1125) | About photo (from "about 2.jpg") |
| `portrait.jpg` | **old, unused** |
| `masroof-lite.jpg`, `masroof-lite-2.jpg`, `aboesmail.jpg`, `aboesmail-2.jpg`, `masroof-note.jpg`, `todo.jpg`, `soundwave.jpg` | project screenshots |
| `og-image.jpg` (1200×630) | social preview: logo, name, lime "Frontend Developer", tagline, **old portrait** |
| `brand/favicon-32/64/180/192/512.png` | favicons + manifest |
| `brand/ma-logo-256.png` | logo used in header/footer/hero caption |
| `brand/ma-logo-640.png`, `brand/ma-logo-dark.jpg` | **unused** |

The 3 unused images are excluded from `github-upload/`.

---

## 11. SEO / social

- Title: "Mohamed Abdelwahab — Frontend Developer"; meta description; author; theme-color `#101010`.
- Canonical + `og:url` = `https://m7md-3bdo.github.io/`.
- `og:image` / `twitter:image` = `https://m7md-3bdo.github.io/img/og-image.jpg` (absolute — required for WhatsApp/LinkedIn/Facebook previews). Card: `summary_large_image`. Locale `en_US`, alternate `ar_EG`.
- JSON-LD `Person` (Tanta, EG; Tanta University; sameAs GitHub + LinkedIn).
- `<noscript>` fallback with WhatsApp, email, GitHub, LinkedIn.

---

## 12. Deployment (how the live site works)

- GitHub Pages **user site**: repo name must be exactly `m7md-3bdo.github.io`, Public.
- **Settings → Pages → Build and deployment → Source: "Deploy from a branch" → Branch `main` / `/ (root)`.** (Not "GitHub Actions" — that broke it once.)
- The repo root must contain `index.html`, `assets/`, `img/`, `site.webmanifest` directly (not inside a `dist/` folder).

### Update procedure (manual, no Git)
1. Edit the source in `D:\07 Personal Info\mohamed-portfolio`.
2. `npm run build` → new `dist/`.
3. On GitHub, **delete the old `assets/` folder** in the repo (the JS/CSS filenames contain hashes, e.g. `index-CjMVlvej.js`; old ones would pile up).
4. Repo → *Add file → Upload files* → drag **the contents** of `dist/` (not the folder) → Commit.
5. Wait ~1 min, open the site with **Ctrl+F5**.
6. Facebook/WhatsApp cache previews; use https://developers.facebook.com/tools/debug/ to refresh if og changes.

Last build hashes: `assets/index-CjMVlvej.js`, `assets/index-on3C8wRA.css`.

---

## 13. Local dev

```powershell
cd "D:\07 Personal Info\mohamed-portfolio"
npm install
npm run dev        # used port 5179 in the last session
npm run build
npx vite preview --outDir github-upload --port 5180   # preview exactly what was uploaded
```

---

## 14. Known issues / open items

1. `og-image.jpg` uses the **old** portrait (System.Drawing can't read WebP). Could be regenerated from `portrait.webp` (convert to PNG/JPG first, or use a browser/canvas).
2. Unused translation keys `learning`, `hoverHint`; unused images listed in §10.
3. A private Claude artifact preview exists (https://claude.ai/artifact/4w9xusRC2mtyUG8EBJTu9R) but it is **outdated** (before absolute OG URLs). The GitHub Pages site is the real one.
4. No Git → every deploy is a manual upload. Optional improvement offered (not done): install Git, or push the **source** repo and use a GitHub Actions workflow to build automatically.
5. Optional (not done): set the repo "Website" field to the live URL and add Topics (portfolio, react, vite, frontend).
6. No dates exist anywhere in Journey — only add them if the owner provides them.

---

## 15. Verified state (end of last session)

- Desktop 1440px, mobile 375px, Arabic RTL: no horizontal overflow, no console errors, mobile menu (Escape, focus, inert, scroll lock) works.
- Live site https://m7md-3bdo.github.io/ : all 6 sections render, all images load, shatter reaches `is-whole`.
