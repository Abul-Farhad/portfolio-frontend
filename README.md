# Portfolio frontend

Static site (HTML, CSS, vanilla JS) for my portfolio: an orbit of planets, one per section.
Content comes from the [portfolio backend](https://github.com/Abul-Farhad/portfolio-backend) API;
if the API can't be reached, the content written in `index.html` is shown instead.

## Run locally

```bash
python3 -m http.server 5173
```

Open http://localhost:5173. Locally the site calls the backend at `http://localhost:8000`
(see `js/config.js`), so start the backend too.

## Files

| File | Job |
|---|---|
| `index.html` | Page structure and fallback content |
| `css/styles.css` | All styling; colours are variables at the top |
| `js/orbit.js` | Planets, entrance animation, section switching. Add a section here and in `index.html` |
| `js/content.js` | Loads `/api/site` and fills the panels (after the entrance animation) |
| `js/config.js` | Backend URL: localhost in development, set by CI in production |
| `staticwebapp.config.json` | Azure Static Web Apps headers |

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which writes the API URL into
`js/config.js` and uploads the site to Azure Static Web Apps.

Needs in the GitHub repo (Settings → Secrets and variables → Actions):

- Secret `AZURE_STATIC_WEB_APPS_API_TOKEN`: the Static Web App's deployment token
- Variable `API_URL`: the backend URL, e.g. `https://my-portfolio-api.azurewebsites.net`
