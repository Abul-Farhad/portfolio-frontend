# Portfolio frontend

Static site (HTML, CSS, vanilla JS) for my portfolio: an orbit of planets, one per section.
All content lives in `js/data.js`; no backend needed.

## Run locally

```bash
python3 -m http.server 5173
```

Open http://localhost:5173.

To change content (text, experience, research, skills, links), edit **`js/data.js`** only.
Images live in `assets/`; reference them in `data.js` by path, e.g. `assets/me.png`.

## Files

| File | Job |
|---|---|
| `js/data.js` | **All content**: text, links, image paths. The only file to edit for content |
| `index.html` | Page skeleton: top bar, orbit, empty panels, controls |
| `css/styles.css` | All styling; colours are variables at the top |
| `js/orbit.js` | Planets, entrance animation, section switching. A new section needs a planet here, an empty panel in `index.html` and a renderer in `content.js` |
| `js/content.js` | Builds each panel's HTML from `data.js` (runs before the first paint) |
| `staticwebapp.config.json` | Azure Static Web Apps headers |

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which uploads the site to
Azure Static Web Apps (Free plan).

Needs one GitHub secret (Settings → Secrets and variables → Actions):

- `AZURE_STATIC_WEB_APPS_API_TOKEN`: the Static Web App's deployment token
