# sagargupta.online

[![Share card: Sagar Gupta, ProServe (Cloud Consultant) - DevOps/MLOps at AWS, 5x AWS Certified](assets/og-image.png)](https://sagargupta.online)

The front door of [sagargupta.online](https://sagargupta.online). The bare domain goes straight to the [portfolio](https://sagargupta.online/portfolio-react/), and an address no project uses gets a 404 page that leads there too. It is plain HTML, CSS and JavaScript on GitHub Pages, with nothing to install or build.

## Where each address goes

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/diagrams/routing-dark.svg">
  <img alt="A visitor to the bare domain gets index.html and moves to the portfolio at once. An address no project uses gets 404.html and moves to the portfolio after 5 seconds. Project addresses such as /ledger-sync/ are served from their own repos." src="docs/diagrams/routing-light.svg">
</picture>

| Address | Answered by | What happens |
| --- | --- | --- |
| `sagargupta.online` | `index.html` | Goes to `/portfolio-react/` at once and keeps the rest of the link, such as `?utm_source=linkedin` or `#projects` |
| `sagargupta.online/<project>/` | that project's own repo | Opens the project, for example [ledger-sync](https://sagargupta.online/ledger-sync/) |
| An address no project uses | `404.html` | Shows a 404 page with links, then goes to the portfolio after 5 seconds |
| `www.sagargupta.online`, `sagargupta16.github.io` and plain `http://` | GitHub Pages | Redirects to `https://sagargupta.online` |

## Three ways to the portfolio

If one fails, the next one takes over:

1. **Script**: `redirect.js` replaces the page, so the Back button does not bring the visitor back here.
2. **Meta refresh**: sends browsers with JavaScript off to the same page, without the `?query` and `#section`.
3. **Button**: the landing page is a real page with a link, in case neither of them runs.

## What search engines and link previews read

- **Link preview**: Open Graph and Twitter Card tags with the 1200x630 image at the top of this page
- **Person data**: JSON-LD with job title, employer, university, city and social profiles
- **Canonical link**: points to the portfolio, so search engines rank that page and not the redirect
- **Sitemap**: 23 pages on the domain, listed by hand
- **robots.txt**: allows everything and names the sitemap

## Security and analytics

Both pages carry a Content Security Policy. It lists the hosts that may load scripts and images or receive data, and it blocks inline styles. [Simple Analytics](https://www.simpleanalytics.com) is on both pages, Google Analytics only on the landing page.

Found a security problem? [SECURITY.md](SECURITY.md) says how to report it in private.

## Run it locally

```bash
git clone https://github.com/Sagargupta16/sagargupta16.github.io.git
python -m http.server 8000 --directory sagargupta16.github.io
```

Open `http://localhost:8000/404.html` for the 404 page, which moves on to the live portfolio after 5 seconds. `http://localhost:8000/` goes there at once. To stay on a page while you edit it, take out its `data-redirect` and its meta refresh.

## Change something

| To change | Edit |
| --- | --- |
| Where the domain leads | every `portfolio-react` in `redirect.js`, `index.html`, `404.html` and `sitemap.xml`, then this README and its figure |
| Job title or certification count | `index.html`, `404.html` (title only), the share image and its description in this README |
| The share image | `assets/og-image.svg`, then render it with the command below |
| The pages search engines see | `sitemap.xml` |
| A new script, image or analytics host | the Content Security Policy tag in `index.html` and `404.html` |
| The figure above | `docs/diagrams/routing.yaml`, rendered with [orrery](https://github.com/Sagargupta16/orrery) |

Chrome renders the share image. On Windows, in PowerShell, from the repo folder:

```powershell
& "$env:ProgramFiles\Google\Chrome\Application\chrome.exe" --headless=new --hide-scrollbars --window-size=1200,630 "--screenshot=$PWD\assets\og-image.png" "$PWD\assets\og-image.svg"
```

## Files

```
index.html               Landing page, redirects at once
404.html                 404 page, redirects after 5 seconds
redirect.js              The script redirect for both pages
style.css                Styles for both pages
sitemap.xml              Pages for search engines
robots.txt               Crawler rules
favicon.ico              Icon, also used by project sites that have none
assets/
  og-image.svg           Source of the share image
  og-image.png           Share image (1200x630)
  favicon.svg            Browser icon
  apple-touch-icon.png   iOS home screen icon (180x180)
docs/diagrams/           The figure above and its source
CNAME                    Custom domain
```

## Hosting

GitHub Pages serves the root of `main`, so a merge is live within minutes. `CNAME` holds the custom domain: without it the site goes down.

The DNS records are at GoDaddy:

| Type | Name | Value |
| --- | --- | --- |
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| CNAME | `www` | `sagargupta16.github.io` |

## License

[MIT](LICENSE)
