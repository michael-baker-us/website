# michael.baker — personal site

Boston skyline portfolio featuring Postie, Lightkeeper, Snowshift, Gridlock and Pocket Lab. Plain HTML, CSS and JavaScript with no build step.

- `index.html` and `styles.css` contain the homepage and shared styles.
- `resume.html` and `resume.css` contain the resume and PDF download.
- `main.js` handles navigation, search and email copying.
- `boston.js` uses Boston’s estimated solar elevation for lighting and local calendar months for seasons. The sun or moon button previews other combinations and restores automatic mode.
- `skyline.js` renders Boston and handles scrolling, animation and reduced motion.
- `scenes.js` draws the sailboat, harbor, desk and scroll-driven crane. Project and career icons live in `assets/pixels/`.
- `404.html` is the custom GitHub Pages error page. Its base path follows the project URL at `/website/`.
- `concept/index.html` redirects the former preview URL to the homepage.

See the [design notes](docs/portfolio-concept.md) and [project sources](docs/project-sources.md).

## Run locally

Open `index.html` directly or run `python3 -m http.server` and visit `http://localhost:8000/` to test page transitions. Preview the custom error page at `/404.html`.

## Deploy

Deploys to GitHub Pages automatically via `.github/workflows/deploy.yml`
on every push to `main`.

First-time setup on a fresh GitHub repo:

1. Create the repo on GitHub (empty, no README/license/gitignore).
2. Add it as a remote and push:
   ```sh
   git remote add origin git@github.com:<you>/<repo>.git
   git push -u origin main
   ```
3. On GitHub: **Settings → Pages → Build and deployment → Source** →
   select **GitHub Actions**. (One-time setting — the workflow handles
   every deploy after that.)
4. The Actions tab will show the `Deploy to GitHub Pages` run; once green,
   the site is live at `https://<you>.github.io/<repo>/`.

To use a custom domain instead, add a `CNAME` file at the repo root
containing the domain, and point its DNS at GitHub Pages.
