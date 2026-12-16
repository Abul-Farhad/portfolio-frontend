// Where the backend lives. Locally it's the uvicorn server; in production
// set this to your Azure App Service URL, e.g. https://my-portfolio-api.azurewebsites.net
window.PORTFOLIO_API =
  location.hostname === 'localhost' || location.hostname === '127.0.0.1'
    ? 'http://localhost:8000'
    : 'https://YOUR-API.azurewebsites.net';
