# Musayeb Hossain Usama — Portfolio

Personal portfolio built with **Astro**, **Tailwind CSS v4**, and **TypeScript**, configured for automatic static deployment to **GitHub Pages**.

## Local Development

```bash
npm install
npm run dev
```

Build and preview the production static site:

```bash
npm run build
npm run preview
```

## Deploying to GitHub Pages

1. Push this repository to GitHub with `main` as the default branch.
2. Open **Settings → Pages** in your repository.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Every push to `main` runs `.github/workflows/deploy.yml`, automatically detecting both `username.github.io` and project subpath URLs (`username.github.io/<repo-name>`).

## Editing Content

Update your profile, projects, publication details, achievements, and skills in [`src/data/portfolio.ts`](src/data/portfolio.ts).
