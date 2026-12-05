# Mohamed Abdelwahab — Portfolio

Personal portfolio built with **React 19 + Vite**. Bilingual (English / Arabic with full RTL), responsive, no UI libraries.

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run preview  # preview the build
```

## Structure

```
public/img/            optimized screenshots, portraits, brand logo + favicons, og-image
src/
  main.jsx             entry — wraps <App/> in <LanguageProvider>
  App.jsx              page composition
  i18n/
    LanguageContext.jsx   language state, RTL switching, t() and pick()
    translations.js       UI copy (en / ar)
  data/content.js      projects, skills, journey, contact links (bilingual)
  hooks/useMotion.js   scroll reveal, parallax, tilt, active section, header, clock
  components/
    common/            Rich, RevealLines, ArrowIcon, ExternalLink, SectionHead, Tags
    layout/            Header, LanguageSwitch, MobileMenu, Footer
    sections/          Hero, About, Skills, CodeCard, Projects, Journey, Contact
    projects/          FeaturedProject, MoreProject, BrowserMockup
  styles/              base.css (tokens), layout.css, sections.css, projects.css
```

## Editing content

- Text → `src/i18n/translations.js` (wrap a word in `*stars*` to get the lime accent).
- Projects / skills / timeline → `src/data/content.js`.
- Language can be forced with `?lang=ar` or `?lang=en`; the choice is remembered.

## Deploy to GitHub Pages

Live at **https://m7md-3bdo.github.io/** (repo `m7md-3bdo/m7md-3bdo.github.io`, which holds the built files only).

1. `npm run build`
2. In the repo on GitHub, delete the old `assets/` folder (file names are hashed).
3. *Add file → Upload files* → drag the **contents** of `dist/` → Commit.
4. Settings → Pages → Source must be **Deploy from a branch**, `main`, `/ (root)`.

See `HANDOFF.md` for the full project handover.
