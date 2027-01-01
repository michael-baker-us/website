# Development

[Quick start](../README.md#quick-start) · [Design notes](portfolio-concept.md) · [Project sources](project-sources.md) · [Security](../SECURITY.md)

## Setup and configuration

Use a browser and Python 3 to serve the checkout. Changes are visible on refresh.
There is no package installation, build, API key or environment file. Node.js is
only needed to repeat the JavaScript syntax check locally.

To reproduce a scene, use **Appearance settings** in the header to choose lighting
and season. Select **Follow Boston time and season** to restore automatic mode.
The sun or moon button is a shortcut for light and dark mode.

## How the pages fit together

| Area | Where to edit |
| --- | --- |
| Home and résumé | [index.html](../index.html) and [resume.html](../resume.html) share header, search and footer markup. Keep both in sync. Review the [PDF](../Michael-Baker-Resume.pdf) separately when changing the résumé. |
| Layout | [styles.css](../styles.css) handles themes, cards and responsive navigation. [resume.css](../resume.css) adds timeline and print styles. |
| Scene | [boston.js](../boston.js) computes light from the date and fixed Boston coordinates. [scenes.js](../scenes.js) provides drawing helpers. [skyline.js](../skyline.js) draws and animates the scene. These deferred scripts share globals and run in this order. |
| Interaction | [main.js](../main.js) handles navigation, the search index, copy button and keyboard shortcuts. Keep result targets aligned with section IDs on both pages. |
| Routing | [concept/](../concept/index.html) preserves old links. [404.html](../404.html) sets a base path for errors at any depth under `/website/`. Update that path for a differently named Pages project. |

To add a project, edit the cards and search entries together. Keep older anchors
when renaming a project. Include descriptive alt text, image dimensions, optional
`data-night-src` and updated cache query strings. Record the origin of each file
in [project sources](project-sources.md) and [notices](../THIRD_PARTY_NOTICES.md).

## Local checks

From the repository root in a POSIX shell, run

```sh
python3 scripts/check.py
for file in *.js; do node --check "$file" || exit 1; done
git diff --check
```

The [checker](../scripts/check.py) uses Python’s standard library. It checks local
Markdown links, HTML links and anchors, CSS image references, project credits and
the MIT and Lucide license texts. It does not visit external URLs or run a browser.
Review rights manually when replacing images, even if filenames stay the same.
If the Postie icon set changes, compare the license with the exact upstream version
and update the notice and its checksum together.

## Browser checks

1. Try the homepage and résumé at phone and desktop widths. Tab through the menu and links. Choose **Work** and check the highlighted section.
2. Press `/` to search for a project and a role. Use arrows and Enter to open a result, then Escape to dismiss a new search.
3. Toggle night mode and inspect all five cards. Check hover edges and tap targets. Pause the scene, reload and test the system’s reduced motion setting.
4. Check the résumé PDF download and print preview. Open [the legacy route](../concept/index.html) and [the error page](../404.html) directly. Python’s server uses its own response for missing paths.

## Pages and releases

[The workflow](../.github/workflows/deploy.yml) checks pull requests and pushes to
`main`. Only pushes and manual runs on `main` upload and deploy the checked site.
To inspect that artifact locally, start with no `_site/` directory and run

```sh
python3 scripts/check.py --stage
python3 -m http.server 8000 --bind 127.0.0.1 --directory _site
```

Open [the preview](http://127.0.0.1:8000/). Check the [license](http://127.0.0.1:8000/LICENSE)
and [notices](http://127.0.0.1:8000/THIRD_PARTY_NOTICES.md). Stop with **Ctrl+C**.
Staging copies the pages, scripts, CSS, favicons, referenced artwork, PDF, Pages
marker and both license files. Move aside any previous preview before staging again.

The deployed revision is the workflow commit. No package version or tag is
required. To create a portable site archive from a fresh staging directory,
run the following from the repo root. The environment flag skips macOS metadata.

```sh
COPYFILE_DISABLE=1 tar -czf website.tar.gz -C _site .
tar -tzf website.tar.gz
```

Check for `.nojekyll`, `LICENSE` and `THIRD_PARTY_NOTICES.md` at the archive root.
For a source snapshot, keep the repository documentation and notices. Record notable changes in the
[changelog](../CHANGELOG.md). Review [Dependabot](../.github/dependabot.yml)
updates against the upstream action releases and refresh notice links as needed.

## Troubleshooting

- **Address already in use** — Stop the other preview or change both the command and URL to port `8001`.
- **Old image** — Hard-refresh, check the selected lighting and verify the image URL and cache query in the HTML.
- **Unexpected theme** — Restore automatic lighting and season. See [browser storage](../SECURITY.md#what-the-site-uses) for the saved preferences.
- **Extra requests on the local error page** — Chromium can preload files under `/website/` before the page adjusts to the local server root. Check that the stylesheet and lighting load from the root and that **Sail back home** works.
