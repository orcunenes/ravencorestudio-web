# ravencorestudio-web

Website of RavenCore Studio, my indie Android studio: [ravencorestudio.com](https://ravencorestudio.com)

![Home page](docs/screenshot.png)

It shows the apps, roadmap and changelog, and hosts the privacy policy and account deletion pages that Google Play asks for.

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
