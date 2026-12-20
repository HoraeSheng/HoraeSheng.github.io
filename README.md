# HoraeSheng Photography

A personal photography portfolio built with React, TypeScript, Vite and Tailwind CSS.

**Live website:** https://horaesheng.github.io/

## Stack

- React 19 + TypeScript
- Vite 7
- Tailwind CSS
- GitHub Actions for build and deployment
- GitHub Pages for static hosting
- Sharp for generating responsive WebP display copies during build

## Project structure

```text
content/
  hero.json
  about.json
  contact.json
  portfolio/
    nature.json
    architecture.json
    city.json
    life.json

public/
  images/
    hero/
    about/
    portfolio/
      nature/
      architecture/
      city/
      life/

src/
  components/
  sections/
scripts/
  optimize-portfolio-images.mjs
```

## Local development

```bash
npm install
npm run dev
```

The predev/prebuild scripts generate responsive WebP display copies from the original portfolio photos. The original files are never overwritten.

To create a production build:

```bash
npm run build
npm run preview
```

## Manage portfolio photos through GitHub

This project does not use Netlify CMS or another CMS. Manage photos directly in this repository:

1. Upload the original photo into `public/images/portfolio/<category>/`.
2. Add its path and optional caption to the matching `content/portfolio/<category>.json` file.
3. Commit the changes to `main`; GitHub Actions builds and publishes the website automatically.

See [PHOTO_MANAGEMENT.md](./PHOTO_MANAGEMENT.md) for the exact steps and JSON format.

## Deployment

The `.github/workflows/deploy.yml` workflow builds pull requests for validation and deploys pushes to `main` to GitHub Pages.

The Vite base path is `/`, suitable for this user-site repository (`HoraeSheng.github.io`).

See [DEPLOY_GUIDE.md](./DEPLOY_GUIDE.md).

## License

MIT
