# Power BI Build Guide — Customer Churn & Retention Analytics

Recreate the `.pbix` report in Power BI Desktop in ~10 minutes using the verified CSVs and DAX measures in this folder.

## 1. Import Data (Get Data → Text/CSV)
Load all three tables from `data/`:
- `subscriptions.csv`
- `usage_engagement.csv`
- `billing_payments.csv`

## 2. Data Model Relationships (Model View)
- `subscriptions[customer_id]` **1 ↔ 1** `usage_engagement[customer_id]`
- `subscriptions[customer_id]` **1 ↔ 1** `billing_payments[customer_id]`

## 3. Add Measures
Copy all formulas from [`dax_measures.dax`](dax_measures.dax) into a `_Measures` table.

## 4. Recommended Report Layout
- **Top KPI Row:** `Total Customers`, `Churn Rate %`, `Retention Rate %`, `Avg Tenure (Months)`, `Churned MRR`
- **Slicers:** `plan_tier`, `contract_type`, `payment_method`, `onboarding_completed`
- **Visuals:**
  - Column Chart: `Churn Rate %` by `tenure_band` (`0–3 mo`, `4–6 mo`, `7–12 mo`, `13–24 mo`, `25+ mo`)
  - Bar Chart: `Churn Rate %` & `Retention Rate %` by `contract_type`
  - Bar Chart: `Churn Rate %` by `payment_method` with `failed_payments_12m` tooltip
  - Scatter / Box summary: `engagement_score` vs. `churned`
