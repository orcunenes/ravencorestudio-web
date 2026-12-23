# ravencorestudio-web

> **This is the old version.** It was replaced in December 2026 by a new site, which is live at [ravencorestudio.com](https://ravencorestudio.com). The code here is no longer updated.

The previous website of RavenCore Studio, my game studio.

![Home page](docs/screenshot.png)

It showed the apps, roadmap and changelog, and hosted the privacy policy and account deletion pages that Google Play asks for.

- Turkish and English
- Light and dark theme
- App, roadmap and FAQ content lives in `src/models`, separate from the components

## Run it

```bash
npm install
npm run dev
```

`npm run build` creates the site in `dist/`. An example nginx config is in `deploy/`.

## Built with

React 19, React Router 7, Vite 8, plain CSS

The RavenCore name, logo and app screenshots are not free to reuse.
