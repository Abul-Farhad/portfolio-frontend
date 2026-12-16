# Portfolio frontend

Static site (HTML, CSS, vanilla JS) for my portfolio: an orbit of planets, one per section.
All content is written in `index.html`; no backend needed.

## Run locally

```bash
python3 -m http.server 5173
```

Open http://localhost:5173.

To change content (text, experience, thesis, skills, links), edit `index.html`.
Images live in `assets/`.

## Files

| File | Job |
|---|---|
| `index.html` | Page structure and fallback content |
| `css/styles.css` | All styling; colours are variables at the top |
| `js/orbit.js` | Planets, entrance animation, section switching. Add a section here and in `index.html` |
| `js/config.js` | Optional backend URL; `null` keeps the site fully static |
| `js/content.js` | Only used if a backend URL is set: loads content from its API |
| `staticwebapp.config.json` | Azure Static Web Apps headers |

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which uploads the site to
Azure Static Web Apps (Free plan).

Needs one GitHub secret (Settings → Secrets and variables → Actions):

- `AZURE_STATIC_WEB_APPS_API_TOKEN`: the Static Web App's deployment token
