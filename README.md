# Portfolio of Kuldeep Singh

A one-page site made of one folded sheet of paper. Vite, React, TypeScript and CSS modules. No UI or animation library.

## Run it

Needs Node 22.12 or newer.

```sh
npm install
npm run dev       # work on it, with live reload
npm run build     # type check and build to dist/
npm run preview   # serve dist/ locally
```

## Edit the content

Every word and link is in `src/content.json`. Save the file and the page updates.

- **Site address:** `meta.url`, for example `"https://example.com"`. Set it before you share the site. Link previews need it to find the picture.
- **Project link:** add `{ "label": "Code", "href": "https://..." }` to the project's `links`. A project with no links shows no link row.
- **Resume:** replace `public/resume.pdf`. Take your phone number off it first.
- **Preview picture:** `public/og.png`, 1200 x 630.

Names for screen readers and the subject of the email are in `src/labels.ts`.

## Deploy

The build is static. On Vercel, import the repository and keep the settings it finds (Vite, `npm run build`, `dist`).
Unknown addresses show `404.html`. Work happens on `development`; `main` is what goes live.

## How it is built

- `src/components/`: one folder per component, with its CSS module. Hooks that belong to one component sit next to it: the crane, the unfolding kite, the peeling corners, the letter.
- `src/hooks/`: theme, active nav item, scaling to the window, phone or desktop.
- `src/lib/stages.ts`: the paper in five folds. Every fold is a straight line between two of them.
- Below 900px the phone design is used. Only one of the two is ever in the page.
- With reduced motion switched on, nothing moves and nothing is lost.

## Check it against the design

The design files are kept out of git. With `kuldeep-portfolio/` in place, and `npm run build && npm run preview` running:

```sh
npx playwright install chromium   # once
npm run check:full      # full pages against the reference screenshots
npm run check:states    # animations, turned sheets and the letter against the reference page
```
