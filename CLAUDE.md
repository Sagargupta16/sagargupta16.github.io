# CLAUDE.md

> Stacks on the workspace root `CLAUDE.md`, which loads by itself. Only what the code does not show.

The root of https://sagargupta.online: a static page that redirects to https://sagargupta.online/portfolio-react/, plus a 404 page, the SEO tags and a sitemap. Public repo.

## Run and check

```
python -m http.server 8000     # no install, no build, no tests
```

`/` redirects at once, `/404.html` after 5 seconds.

## Not visible in the code

- GitHub Pages serves the root of `main` on the custom domain in `CNAME`: a push to `main` is live within minutes. Deleting or renaming `CNAME` takes the domain down.
- `sitemap.xml` is a hand-kept list (10 URLs: this site and 9 others under the domain), not every Pages site he has. Add a site when he asks for it to be listed.
- The job title and certification count in the meta tags and JSON-LD (`index.html`, `404.html`) follow the portfolio: change them together.
- The Simple Analytics badge in the `index.html` footer is required by its free plan: keep it.

## Gotchas

- The destination URL is not in one place, whatever `redirect.js` says: it is also in the meta refresh, canonical link, button and text of `index.html`, in `404.html` and in `sitemap.xml`. Search for `portfolio-react` across the repo.
- Both pages carry a strict CSP in a `<meta>` tag, and the two differ (only `index.html` allows Google Analytics). A new script, image or endpoint host must be added there, and inline styles are blocked (`style-src 'self'`).

## Rules here

- `.github/` was removed on purpose: ask before adding workflows.
