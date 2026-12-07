# True Surface Wraps

Website for **True Surface Wraps**: architectural film (3M DI-NOC and Bodaq) for doors, lobbies, elevators, hotels and offices in Burlington, Hamilton and the west GTA.

Plain HTML + CSS, hosted free on GitHub Pages. No build step: edit the HTML files directly.

## Structure

| Path | Page |
|---|---|
| `index.html` | Home |
| `services/`, `elevators/`, `hotels/`, `doors-millwork/`, `lobbies/`, `offices/` | Services |
| `pricing/` | Prices |
| `projects/` | Typical projects |
| `property-managers/`, `trade/` | Audience pages |
| `about/`, `contact/`, `privacy/`, `404.html` | Company pages |
| `assets/site.css`, `assets/site.js` | Styles, mobile menu, quote form |
| `images/` | Representative photos |

## Launch checklist

1. **Turn on Pages:** Settings > Pages > Source: Deploy from a branch > `main` / root.
2. **Quote form:** deploy the Apps Script (kept outside this repo, never commit `.gs` files), then paste its `/exec` URL into `SCRIPT_URL` in `assets/site.js`.
3. **Domain:** buy `truesurfacewraps.ca`, add a `CNAME` file containing `truesurfacewraps.ca`, then point DNS at GitHub Pages (four A records 185.199.108.153, .109.153, .110.153, .111.153 and a `www` CNAME to `cpggrowthstudio.github.io`). Tick "Enforce HTTPS".
4. **Email:** set up `hello@truesurfacewraps.ca` (Google Workspace or forwarding).
5. **Search:** add the site to Google Search Console and submit `sitemap.xml`. Create a Google Business Profile.
6. **Phone:** when you have a business number, add it to the nav, footer and contact page.

Until the domain is live, links work at `https://cpggrowthstudio.github.io/truesurfacewraps/` (except the 404 page, which uses root paths).
