# Portfolio site

Static portfolio for Sirikanya Rattanawilai. No build step or dependencies.

- `index.html`: content and case studies
- `styles.css`: styling
- `script.js`: KPI dashboard demo (synthetic data only)

## Preview locally

```powershell
python -m http.server 8080
```

Then open http://localhost:8080.

## Publish on GitHub Pages

1. Push these files to the `main` branch of a public repository.
2. In the repository, open **Settings > Pages**, choose **Deploy from a branch**, select `main` and `/ (root)`, and save.
3. The site is published at `https://<username>.github.io/<repository>/` (or `https://<username>.github.io/` for a repository named `<username>.github.io`).

## Before publishing

- Everything here is anonymized or synthetic. Do not add employer or customer data, partner names, API keys, or `.env` files.
- Add real, approved metrics to the case studies if you are allowed to share them.
