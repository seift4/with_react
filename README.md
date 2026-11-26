# Seif Tarek – Portfolio (React + Vite)

## Run
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build → /dist
npm run preview    # serve the build locally
```
Node 18+.

## Where do I edit what?

| I want to change…                                   | Open this file |
|-----------------------------------------------------|----------------|
| My name, email, LinkedIn, city, company, hero words | `src/data/site.js` |
| Projects (titles, texts, numbers, colours, filters) | `src/data/projects.js` |
| My photo                                            | replace `public/me.png` |
| Home page text (bio, intro)                         | `src/pages/HomePage.jsx` (constants at the top) |
| About page text (bio, jobs, stats, hobbies)         | `src/pages/AboutPage.jsx` (constants at the top) |
| Contact page / form                                 | `src/pages/ContactPage.jsx` |
| Work page                                           | `src/pages/WorksPage.jsx` |
| Case-study page layout                              | `src/pages/CaseStudyPage.jsx` |
| Nav links (desktop / phone menu)                    | `components/layout/Header.jsx`, `MobileMenu.jsx`, and the `<nav>` in `HomePage.jsx` |
| Colours, fonts, sizes, phone layout                 | `src/styles/styles.css` (table of contents at the top; colours = `--bg` / `--ink`) |
| Animation speed / behaviour, page routing           | `src/engine/index.js` (numbered sections, each explained) |

## Structure
```
public/me.png
src/
  main.jsx                     entry
  App.jsx                      puts layout + pages together, starts the engine
  data/
    site.js                    personal info + hero text + marquee text
    projects.js                ALL project content (home cards, Work page, case studies)
  pages/                       one file per page (a "view")
    HomePage.jsx               #top  (+ #work, #about, #contact sections)
    AboutPage.jsx              #about-me
    WorksPage.jsx              #works
    ContactPage.jsx            #contact-me
    CaseStudyPage.jsx          #case-1 … #case-5  (content from data/projects.js)
  components/
    layout/                    Backdrop, Header, MobileMenu, PageCurtain, ThemeSwitch
    ui/                        Pill, PageHero, NextLink, ScrubText, Stat, TimelineSection,
                               HorizontalGallery (+PhotoCard, StepCard), ImageFrame
  engine/index.js              all scroll animation + routing + cursor + smoke
  styles/styles.css            all CSS (commented sections)
```

## How the pages work
Routing uses the URL hash: `#about-me`, `#works`, `#contact-me`, `#case-1`…`#case-5`; anything else is the home page.
All pages are rendered once; the engine shows one at a time and plays the curtain transition.

**Add a page:** create `pages/MyPage.jsx` with `<div className="view" id="v-my">…</div>`, add it in `App.jsx`,
then add it to `VIEWS`, `LABEL` and `nameOf()` in the ROUTER section of `engine/index.js`.

**Add a project:** copy one block in `data/projects.js` (give it the next `id`). Home card + Work row appear
automatically; for the case-study link/next-project loop and the engine's `Math.min(5, …)` limit, update the number 5
in `engine/index.js` (`renderCase` and `nameOf`) to your new count.

## Important notes
- The animations are written as one imperative engine that reads the DOM React renders. Keep the class names
  (`.rv`, `.big`, `.card`, `.scrub`, `data-count`…) and ids (`#theme`, `#cform`…) when you edit components.
- React StrictMode is off on purpose (the engine attaches listeners once).
- The contact form is front-end only: connect it to Formspree/your backend in the CONTACT part of the engine.
- Fully responsive: phones get a full-screen menu; breakpoints are in the RESPONSIVE section of the CSS.
