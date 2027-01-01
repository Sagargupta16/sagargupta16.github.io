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
- `sitemap.xml` is a hand-kept list (23 URLs: this site and 22 others under the domain), not every Pages site he has. Add a site when he asks for it to be listed.
- The job title and certification count in the meta tags and JSON-LD (`index.html`, `404.html`) and in the share image (`assets/og-image.svg`, rendered to the PNG with the README's command) follow the portfolio: change them together.
- `favicon.ico` stays at the root: project sites under the domain that set no icon ask for `/favicon.ico`.
- The Simple Analytics badge in the `index.html` footer is required by its free plan: keep it.

## Gotchas

- The destination URL is not only in `redirect.js`: it is also in the meta refresh, canonical link, button and text of `index.html`, in `404.html` and in `sitemap.xml`. Search for `portfolio-react` across the repo.
- Both pages carry a strict CSP in a `<meta>` tag, and the two differ (only `index.html` allows Google Analytics). A new script, image or endpoint host must be added there, and inline styles are blocked (`style-src 'self'`). The inline Google Analytics script works only because it stands above the CSP tag.
- The script redirect passes on `?query` and `#hash`, the meta refresh cannot. Chrome follows the script when both are there (tested 2027-01-01).

## Rules here

- `.github/` was removed on purpose: ask before adding workflows.
