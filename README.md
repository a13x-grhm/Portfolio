# Alex Graham (CRTV) — website

The portfolio site for alexgraham.lol: a static site in a ZARA-like style — big images, small all-caps Arial, one condensed wordmark.

## What's where

| Path | What it is |
| --- | --- |
| `index.html` | Home |
| `solutions/` | Solutions landing, five industry pages and five service case studies |
| `featured/` · `archive/` · `about/` | Featured work, the full archive (filter by service or industry), and about / contact |
| `404.html` | Page not found |
| `assets/site.css` | All styles |
| `assets/site.js` | Menu, newsletter popup, archive filters and the contact form. Settings at the top. |
| `design-log/` | The rules every page follows: start with `design-log/README.md` |
| `_build/` | The script that generates the pages from `_build/data.py` |
| `CNAME` | Connects the site to alexgraham.lol. Keep it. |

## Before this goes live

- **Replace the sample work.** Every project (Salt and Ember, Grace Street Church and the rest), the case-study copy and the flat placeholder images are samples. Edit `_build/data.py`, add real images, then rebuild.
- **Social links** in `_build/data.py` (`SOCIALS`) point to `#` until you add your profiles.
- **Forms.** With no endpoint set, the contact form and newsletter open the visitor's email app addressed to hey@alexgraham.lol. To collect submissions directly, paste a form endpoint into `contactEndpoint` and `newsletterEndpoint` at the top of `assets/site.js`.

## Rebuilding the pages

```
python3 _build/build.py
```

This rewrites the HTML pages in place from `_build/data.py`. It doesn't touch `assets/`, `design-log/` or `CNAME`.
