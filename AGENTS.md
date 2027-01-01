# Repository Guidelines

## Project structure

This is a static portfolio. Edit `index.html` for the homepage and `resume.html` for the résumé. Shared styles live in `styles.css`, with print and timeline rules in `resume.css`. The downloadable PDF is a separate file. Keep the legacy redirect in `concept/` and the project path in `404.html` working.

Load the deferred scripts in order. `boston.js` sets lighting and season, `scenes.js` supplies shared drawings, `skyline.js` animates the canvas, and `main.js` handles navigation and search. Match new project IDs to search entries and preserve old anchors. Store screenshots in `assets/projects/` and small illustrations in `assets/pixels/`.

## Development and checks

- Run `python3 -m http.server 8000 --bind 127.0.0.1` at the root. Open [the local site](http://127.0.0.1:8000/). No install or build is needed.
- Run `python3 scripts/check.py` and `node --check` on each changed script. Use `python3 scripts/check.py --stage` for a fresh Pages preview.
- Follow [the browser checklist](docs/development.md#browser-checks). Exercise keyboard navigation, mobile layout, reduced motion, both themes and the PDF download.

## Style and safety

Use two spaces for HTML, CSS and JavaScript, four for Python. Use camelCase functions, single-quoted JavaScript strings and kebab-case IDs and filenames. Preserve native links, accessible names and visible focus. Update asset query strings when replacing cached files.

Keep the site self-contained. Review image rights and update [notices](THIRD_PARTY_NOTICES.md) with asset changes. Keep credentials, local paths and private résumé drafts out of Git and the deployment. Insert search text with DOM text APIs.

## Commits and pull requests

Write short imperative subjects. Existing commits include prefixes such as `feat:` and `chore:`. Describe the visitor impact, checks run and any remaining limitations. Include sanitized before-and-after images for visual changes. Keep unrelated edits separate.
