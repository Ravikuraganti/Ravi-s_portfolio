# Ravi Tej Kuraganti — Data Analyst Portfolio

A modern dark-themed Data Analyst & Business Intelligence portfolio built with **Next.js 14 (Static Export)**, **TypeScript**, **Tailwind CSS**, and **Recharts**, deployed live via **GitHub Pages**.

- **Live Portfolio:** https://ravikuraganti.github.io/Ravi-s_portfolio/
- **ATS Resume (PDF):** https://ravikuraganti.github.io/Ravi-s_portfolio/Ravi_Tej_Kuraganti_Resume.pdf
- **LinkedIn:** https://www.linkedin.com/in/ravi-tej-kuraganti-8328a11b8

---

## Featured Analytics Showcase Projects

### 1. [E-Commerce Sales & Customer Analytics Dashboard](projects/ecommerce-sales-analytics/)
`SQL (MySQL)` · `Python` · `Pandas` · `Power BI DAX` · `Excel`

![E-Commerce Sales & Customer Analytics Dashboard](projects/ecommerce-sales-analytics/assets/ecommerce_dashboard.png)

- Reproducible star-schema CSVs (`5,816` completed orders, `10,345` line items, `2,400` customers), verified SQL queries, executed Jupyter notebook ([`ecommerce_eda.ipynb`](projects/ecommerce-sales-analytics/ecommerce_eda.ipynb)), Power BI DAX measures + build guide, and formatted multi-sheet Excel workbook.
- *Dataset note: reproducible synthetic demo dataset (`seed=42`) created strictly for portfolio demonstration.*

### 2. [Customer Churn & Retention Analytics](projects/customer-churn-retention-analytics/)
`SQL (MySQL)` · `Python` · `Pandas` · `Statistics` · `Power BI DAX` · `Excel`

![Customer Churn & Retention Analytics Dashboard](projects/customer-churn-retention-analytics/assets/churn_dashboard.png)

- Relational subscription/usage/payment CSVs (`4,200` customers), verified SQL queries, Chi-square & Welch's t-tests (`p < 0.0001`), executed Jupyter notebook ([`churn_analysis.ipynb`](projects/customer-churn-retention-analytics/churn_analysis.ipynb)), Power BI DAX measures + build guide, and formatted Excel workbook.
- *Dataset note: reproducible synthetic demo dataset (`seed=2026`) created strictly for portfolio demonstration.*

---

## GitHub Profile README

Want a matching profile page at `github.com/Ravikuraganti`? Copy [`GITHUB_PROFILE_README.md`](GITHUB_PROFILE_README.md) into a public repository named `Ravikuraganti/Ravikuraganti` as `README.md`.

## Local Development & Static Build

```bash
npm install
npm run dev
```

```powershell
# Production static build with GitHub Pages subpath
$env:NEXT_PUBLIC_BASE_PATH="/Ravi-s_portfolio"; npm run build
```
