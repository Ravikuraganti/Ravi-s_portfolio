# Ravi Tej Kuraganti — Data Analyst Portfolio

A modern dark-themed Data Analyst & Business Intelligence portfolio built with **Next.js 14 (Static Export)**, **TypeScript**, **Tailwind CSS**, and **Recharts**, configured for automatic deployment to **GitHub Pages**.

## Live Site

Once GitHub Actions Pages deployment is enabled:

`https://ravikuraganti.github.io/Ravi-s_portfolio/`

## Features

- **Recruiter-focused Hero** with availability status, circular studio portrait, single `SQL · Power BI · Tableau · Excel` identity panel, direct CTAs, and 4-column qualification proof strip.
- **Project Showcase & 4 Interactive Case Studies** featuring miniature BI dashboard previews and live Recharts breakdowns with copyable SQL queries and direct links to runnable showcase projects (`projects/ecommerce-sales-analytics/` and `projects/customer-churn-retention-analytics/`, including star-schema CSVs, verified SQL, Python/Pandas scripts, statistical tests, Power BI DAX measures, and formatted Excel workbooks).
- **Skills, Experience, About & Contact** sections with active scroll-spy navigation, responsive mobile menu, one-click email copy, LinkedIn link, and ATS-ready resume PDF (`public/Ravi_Tej_Kuraganti_Resume.pdf`).
- **Responsive Design** verified across desktop (`1440px`, `1366px`, `1280px`, `1024px`), tablet (`768px`), and mobile (`390px`).

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production Static Build

```bash
npm run build
```

For testing a GitHub Pages subpath locally:

```bash
# PowerShell
$env:NEXT_PUBLIC_BASE_PATH="/Ravi-s_portfolio"; npm run build
```

Generates the static site inside `./out/`.

## Deploy to GitHub Pages

1. Push to the `main` branch of `Ravikuraganti/Ravi-s_portfolio`.
2. In GitHub, open **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **GitHub Actions**.
4. Every push to `main` runs [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), sets `NEXT_PUBLIC_BASE_PATH`, builds `./out`, and deploys live to GitHub Pages.

## Updating Personal Assets & Content

- **Profile & project data:** `src/data/portfolio.ts` (including `PROJECT 03` placeholder slot)
- **Portrait photo:** `public/ravi-portrait.jpg`
- **Resume PDF:** `public/Ravi_Tej_Kuraganti_Resume.pdf`
