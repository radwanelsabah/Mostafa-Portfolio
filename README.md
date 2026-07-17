# Mostafa Abdelsalam — Portfolio (React)

A componentized React + Vite rebuild of the portfolio, with a blueprint / technical-drawing
design direction, dark mode, scroll reveals, and a fully responsive layout (down to ~360px phones).

## Run locally

```bash
npm install
npm run dev
```

Then open the printed local URL (usually http://localhost:5173).

## Build for production

```bash
npm run build
npm run preview   # optional: preview the production build locally
```

The build output lands in `dist/` — upload that folder to any static host
(Vercel, Netlify, GitHub Pages, etc.).

## Add your real content

- **Photo**: replace `public/photo.jpg` with your portrait (same filename), or update
  `profile.photo` in `src/data.js` to point at a different file in `public/`.
- **All text content** — name, bio, skills, timeline, contact info, social links — lives in
  `src/data.js`. Edit that one file and every section updates automatically.
- **Navigation**: nav links, the logo, and the "Get in touch" button all scroll to their
  section via `src/utils/scrollTo.js` (JS-driven `scrollIntoView`, not a bare `href="#id"`),
  so they work reliably even inside sandboxed previews.
- **Contact form**: `src/components/Contact.jsx` validates the form client-side only. Wire the
  `handleSubmit` function to a real backend or a form service (Formspree, EmailJS, etc.) to
  actually receive messages.

## Project structure

```
src/
  App.jsx                Page shell — assembles all sections
  data.js                All copy/content in one place
  index.css              Design tokens + component styles
  hooks/
    useReveal.js          Scroll-triggered fade-in
    useTheme.js           Dark/light mode with localStorage
    useTypedText.js        Typewriter effect for the hero role line
  utils/
    scrollTo.js            Click-to-scroll helper used by nav links
  components/
    Header.jsx, Hero.jsx, About.jsx, Skills.jsx,
    Experience.jsx, Contact.jsx, Footer.jsx, BackToTop.jsx
```
