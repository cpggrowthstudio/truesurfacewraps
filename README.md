# Finishwork Studio

Website for **Finishwork Studio**: architectural film (3M DI-NOC) for doors, lobbies, elevators, hotels and offices in Burlington, Hamilton and the west GTA.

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
2. **Quote form:** deploy the Apps Script (kept outside this repo, never commit `.gs` files), then paste its `/exec` URL into `TSW_SCRIPT_URL` at the top of `assets/site.js`.
3. **Domain:** `finishworkstudio.ca` (Namecheap). The `CNAME` file holds the domain; DNS points at GitHub Pages (four A records 185.199.108.153, .109.153, .110.153, .111.153 and a `www` CNAME to `cpggrowthstudio.github.io`). Settings > Pages > Custom domain = `finishworkstudio.ca`, tick "Enforce HTTPS".
4. **Email:** enquiries go to ahmed@finishworkstudio.ca, a Google Workspace alias on the CPG Growth Studio account (change it in the HTML files and the Apps Script if that ever moves).
5. **Live chat (free):** sign up at tawk.to, install the Tawk.to app on your phone, then paste the Property ID into `TAWK_PROPERTY` at the bottom of `assets/site.js`.
6. **Search:** add the site to Google Search Console and submit `sitemap.xml`. Create a Google Business Profile.
7. **Phone:** when you have a business number, add it to the nav, footer and contact page.

**Cache:** when you change `assets/site.css` or `site.js`, bump the `?v=` number in the HTML files so visitors get the new version.

The site lives at `https://finishworkstudio.ca/`; the old github.io address redirects there.
