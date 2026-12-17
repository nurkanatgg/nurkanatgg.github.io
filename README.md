# nurkanat.gg

Source for [nurkanat.gg](https://nurkanat.gg) — the personal site of **Nurkanat Baisenkul**, a Platform, Solutions & Security Engineer.

The site is two projects built together and deployed to GitHub Pages:

| Path | Stack | Served at |
|------|-------|-----------|
| `portfolio/` | Next.js (static export) | `/` — landing page |
| `portfolio/app/wallpapers/` | Next.js (static export) | [`/wallpapers/`](https://nurkanat.gg/wallpapers/) — gallery and PNG downloads |
| `blog/` | Hugo (PaperMod theme) | `/blog` — blog & articles |

## Wallpapers

Each portfolio build reads the public [wallpapers repository](https://github.com/nurkanatgg/wallpapers)
on `main`. Add lowercase, hyphenated PNG filenames in `desktop/` and `mobile/`.
The daily Pages build picks them up automatically. For an immediate update, run the Pages workflow manually.

The prebuild script generates WebP previews and stages the original PNGs and license in
`portfolio/public/wallpaper-files/`. These files stay out of Git. To use a local checkout,
run `WALLPAPERS_DIR=/path/to/wallpapers npm run build` from `portfolio/`.

## Résumé

The résumé is **not** stored in this repo. It is built and released by
[`nurkanatgg/resume`](https://github.com/nurkanatgg/resume), and CI pulls the latest
release asset into `portfolio/public/resume.pdf` at build time, so the site serves it at
[`/resume.pdf`](https://nurkanat.gg/resume.pdf) and can never go stale.

That repo is private, so the fetch needs a repository secret:

| Secret | Value |
|--------|-------|
| `RESUME_REPO_TOKEN` | Fine-grained PAT with **contents: read** on `nurkanatgg/resume` |

Without it the deploy fails loudly rather than publishing a site whose Résumé button 404s.
`portfolio/public/resume.pdf` is git-ignored — committing a copy would reintroduce the drift
this setup exists to prevent.

## Local development

**Portfolio**
```bash
cd portfolio
npm install
npm run build   # static export to portfolio/out
```

`/resume.pdf` will 404 locally unless you drop a copy at `portfolio/public/resume.pdf`
(git-ignored). Grab one from the résumé repo's latest release:

```bash
gh release download --repo nurkanatgg/resume \
  --pattern resume.pdf --output portfolio/public/resume.pdf
```

**Blog**
```bash
cd blog
git submodule update --init --recursive   # pulls the theme
hugo server                               # local preview
```

## Deployment

Pushing to `main` triggers [`.github/workflows/ci.yaml`](.github/workflows/ci.yaml), which
builds the Next.js portfolio and the Hugo blog and publishes the combined output to GitHub Pages.
