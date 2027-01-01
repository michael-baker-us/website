# Security and privacy

## Reporting a concern

Use **Security → Report a vulnerability** on [GitHub](https://github.com/michael-baker-us/website/security)
if available. Otherwise use the email link in [Get in touch](https://michael-baker-us.github.io/website/#contact).
Keep security details and personal data out of public issues and pull requests.

Include the affected page or commit, browser, impact and minimal steps using dummy
data. For an accidental disclosure, identify the file and revision without copying
the sensitive value. Revoke or rotate any exposed credentials you control.

## What the site uses

- Search runs in the page. The site sets no cookies and includes no analytics, backend, external scripts or location requests. [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages) logs visitor IP addresses for security. External links open services with their own policies.
- Boston time uses the browser clock and fixed coordinates. Local storage remembers lighting, season, sail color and pause state (`boston-light`, `boston-season`, `boston-sail`, `boston-paused`). The site also reads the legacy `boston-night` setting. Session storage keeps the animation position in `boston-time`. These keys share the hosting origin with other project sites. Remove just these keys in browser developer tools to reset them.
- The copy button writes the public email address to the clipboard on request. The site never reads clipboard contents. Email links open the configured mail handler.

## Working locally

The portfolio, résumé PDF and contact details are public. Replace them before
publishing a fork. Check images, PDF metadata and Git author details for unintended
disclosures. Keep drafts and credentials outside the served directory. The Quick
start serves the entire working tree on loopback, including ignored files. Never
expose it through a public tunnel. Use the [staged preview](docs/development.md#pages-and-releases)
to serve only the public files.
