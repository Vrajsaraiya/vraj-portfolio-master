# Vraj Saraiya Portfolio

A static personal portfolio built with HTML, CSS, and vanilla JavaScript.

## Run locally

From this folder, run `python -m http.server 8000` and open `http://localhost:8000`. Any static HTTP server can be used; no build step or package installation is required.

## Structure

```text
index.html
assets/
  images/       Portrait and retained image assets
  icons/        Reserved for local icon assets
  documents/    Resume PDF
css/
  variables.css Theme and typography tokens
  base.css      Reset and global element defaults
  layout.css    Page sections and primary layouts
  components.css Shared controls, cards, badges, and hover/focus states
  responsive.css Breakpoints, theme refinements, reduced-motion rules
js/
  theme.js      Early theme application, switching, and persistence
  navigation.js Mobile menu, active links, sticky nav, scroll-to-top
  animations.js Reveal-on-scroll behavior
  script.js     Idempotent initialization and shared CTA actions
style.css       Compatibility stylesheet that imports the CSS modules in order
```

## Assets

Place portfolio images in `assets/images/`, local icon files in `assets/icons/`, and the current resume in `assets/documents/`. Keep the resume filename or update both download links in `index.html` when replacing it.
