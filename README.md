# Navkalp Physiotherapy — premium animated website (Node.js)

A premium, animation-rich, multi-page site for Navkalp Physiotherapy clinic.
Plain static front-end served by a **zero-dependency Node server** — no `npm install` needed.

## Run it
```bash
node server.js          # -> http://localhost:4173
# or
npm start
```
(Or open `public/index.html` directly. First load needs internet so the CDN animation
libraries download into your browser.)

## Pages
`index.html` (showcase home) · `about.html` · `sports.html` (Sports & Performance) ·
`services.html` · `contact.html`

## What makes it premium
- **WebGL background** (Three.js): drifting multi-colour particle field reacting to scroll + mouse.
- **Cinematic scroll** (GSAP ScrollTrigger + Lenis smooth scroll): hero word-mask reveal,
  staggered section reveals, pinned **horizontal gallery**, parallax media, scale-in headings.
- **Interactions:** animated preloader, magnetic buttons, 3D card tilt, animated counters,
  marquee, and a draggable **before/after** slider.
- **Mature glassmorphism** on nav, cards and modals (kept off the heavy hero for 60fps).
- **Bold expressive typography** as the hero element (2026 award-gallery direction).
- Lead form → opens a **prefilled WhatsApp**; **image guard** so no photo ever shows broken;
  full `prefers-reduced-motion` fallback.

## Images
Each `<img>` loads a premium stock photo by URL (these render in your browser) and falls back to a
premium on-brand gradient SVG (`public/assets/img/*.svg`) if a URL is blocked — so it always looks
finished, online or offline. **Swap in your own photos** by replacing the files in `assets/img/`
(keep the names) or updating the `src`/`data-fallback` paths.

## Deploy
- **Netlify:** drag the `public` folder onto https://app.netlify.com/drop.
- **GitHub Pages / Vercel:** publish the `public` folder (framework: Other, no build command).

## Customise
- Phone/WhatsApp: `918839688659` in `assets/js/app.js` and the `tel:`/`wa.me` links.
- Email: `care@navkalpphysio.com`. Brand: "Navkalp Physiotherapy" + the logo in `assets/img/navkalp-logo.svg`.
- Colours: the `--blue/--teal/--violet/--gold` variables at the top of `assets/css/app.css`.

*Accuracy note:* publish only affiliations, testimonials and results that are true and consented.
Testimonials here are anonymised by level/condition as placeholders.
