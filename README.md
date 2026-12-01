# Founder Breakfast Meetup

The full twelve-page website built with React, Vite, TypeScript, and Tailwind CSS.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. To check TypeScript and build the production site, run `npm run build`. Run `npm run preview` to serve the resulting `dist/` directory locally.

## Project structure

- `src/pages/` contains the twelve React pages.
- `src/App.tsx` selects the current page and renders the shared navigation and footer.
- `src/main.tsx` mounts the app and loads the stylesheet.
- `src/components/` contains the homepage sections and shared layout components.
- `src/components/ui/` contains Button, Card, Badge, Input, Accordion, and Modal.
- `src/interactions/` contains the page interactions, including the scroll effects and reservation review.
- `src/assets/images/` contains the imported images.
- `src/assets/icons/` contains the imported Founder Table logo.
- `src/assets/videos/` is reserved for future local videos.

Import local assets using `@/assets/…` in TypeScript and JSX.
- `src/index.css` contains the site styling and Tailwind imports.

Each root HTML file is a Vite entry point, so existing links such as `speakers.html` and `reserve.html?city=Austin` continue to work as direct URLs. The reservation and contact forms are previews.
