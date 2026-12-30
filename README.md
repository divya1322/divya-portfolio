# Divya G H — Developer Portfolio

A responsive dark-themed personal portfolio built with React, Vite, Tailwind CSS and Framer Motion. It is configured for GitHub Pages deployment.

## 1. Before publishing: personalize your details

Open `src/App.jsx` and update the `profile` object near the top:

- `email`: your professional email address
- `linkedin`: your LinkedIn profile URL
- `github`: your GitHub profile URL
- `location`: your preferred public location

Review the experience, skills and project descriptions. The project entries are generalized portfolio copy based on the kinds of ERPNext/Frappe work described; edit them to reflect only work you can publicly share. Add project screenshots or links only when you have permission.

## 2. Run locally

Install Node.js (LTS), then:

```bash
npm install
npm run dev
```

Open the local URL shown by Vite, usually `http://localhost:5173`.

Create a production build:

```bash
npm run build
```

## 3. Publish on GitHub Pages (recommended: GitHub Actions)

1. Create a GitHub repository, for example `divya-portfolio`.
2. Push this project to the repository's `main` branch.
3. In GitHub, open **Settings → Pages**.
4. Under **Build and deployment**, choose **GitHub Actions**.
5. Add the workflow below at `.github/workflows/deploy.yml`.
6. Push the workflow file. GitHub Actions will build and publish the site automatically.

### GitHub Actions workflow

Create `.github/workflows/deploy.yml` with:

```yaml
name: Deploy portfolio to GitHub Pages

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: pages
  cancel-in-progress: true

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v4
      - name: Setup Node
        uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm
      - name: Install dependencies
        run: npm install
      - name: Build
        run: npm run build
        env:
          VITE_BASE: /${{ github.event.repository.name }}/
      - name: Upload Pages artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: dist
  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    needs: build
    steps:
      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4
```

After a successful workflow, your website URL will normally be:

`https://YOUR-GITHUB-USERNAME.github.io/REPOSITORY-NAME/`

### GitHub profile repository option

If you name the repository exactly `YOUR-GITHUB-USERNAME.github.io`, the site can be served from the root domain `https://YOUR-GITHUB-USERNAME.github.io/`. For that special repository, change the workflow build environment to `VITE_BASE: /` (or remove it).

## 4. Notes

- This is a static frontend; no backend or database is required.
- The contact link opens the visitor's email app. Replace the placeholder address before publishing.
- The Resume button is intentionally not shown until you add a real resume file; avoid publishing a placeholder or outdated CV.
- The page uses Google Fonts, so typography falls back to system fonts if Google Fonts cannot load.
