# Changelog

## [2.3.0] - 2027-01-01

- A link to the bare domain keeps its `?query` and `#section` on the way to the portfolio; both were dropped
- The share image says 5x AWS Certified and the current job title (it said 6x and the old title), and its source is now `assets/og-image.svg`
- JSON-LD links the LeetCode profile that exists, `Sagargupta1610` (it was `Sagargupta16`)
- CSP lets Simple Analytics send its data to `queue.simpleanalyticscdn.com` on both pages, and Google Analytics use its regional hosts on the landing page
- `favicon.ico` moved from `assets/` to the root, so project sites without an icon no longer get a 404 for it
- Both pages scroll on short screens, such as a phone held sideways, where the card was cut off
- The "Redirecting" line is easier to read
- Share tags carry the image size and description, and the Twitter tags use `name` as X documents them
- The sitemap lists 13 more live projects, 23 pages in all (it had 10): kinfolk, orbit, orrery, awesome-mcp-servers, awesome-skills, claude-cost-optimizer, code-arena, deploy-guide, InstagramLikesLeaderboard, itr-agent, sagas, skillcheck and tour-vibes
- The sitemap no longer has `lastmod`, `changefreq` and `priority`: the dates were months old, and Google ignores the other two
- README rewritten, with a figure of where each address goes

## [2.2.4] - 2026-12-28

- The landing page carries the Simple Analytics text badge, which its free plan requires

## [2.2.3] - 2026-12-22

- Descriptions and JSON-LD say 5x AWS Certified, the number of active AWS certifications on Credly (they said 6x)

## [2.2.2] - 2026-10-24

- CSP `style-src` no longer allows `'unsafe-inline'` on the landing and 404 pages; both pages take all their styles from style.css, so nothing inline needed it

## [2.2.1] - 2026-10-18

- JSON-LD address is now Bengaluru, matching the portfolio and resume since the 2026-10-14 move

## [2.2.0] - 2026-10-14

- Current AWS title is now "ProServe (Cloud Consultant) - DevOps/MLOps" in the page title, description, Open Graph and Twitter titles, JSON-LD jobTitle and the 404 page, matching the portfolio, profile README and resume

## [2.1.1] - 2026-10-10

- Stop blocking /assets/ and /portfolio-react/assets/ in robots.txt so crawlers can load the JS and CSS that render the portfolio
- Sitemap: list Tic-Tac-Toe on the sagargupta.online host and refresh the portfolio lastmod

## [2.1.0] - 2026-03-23

- Move assets to assets/ folder, remove unnecessary config
- Improve SEO: meta description, title, JSON-LD structured data
- Add favicon.ico, apple-touch-icon.png, og-image.png
- Add meta-refresh no-JS fallback
- Expand sitemap from 2 to 10 URLs
- Remove .github/, .well-known/, SECURITY.md, renovate.json

## [2.0.0] - 2026-03-06

- Dark-themed glassmorphism redesign
- CSP meta tag, SimpleAnalytics, redirect.js

## [1.0.0] - 2023-07-14

- Initial GitHub Pages site with custom domain (sagargupta.online)
