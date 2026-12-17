-- 1. Executive Churn & Retention KPIs
SELECT
  COUNT(*) AS total_customers,
  SUM(churned) AS churned_customers,
  COUNT(*) - SUM(churned) AS retained_customers,
  ROUND(AVG(churned) * 100, 1) AS churn_rate_pct,
  ROUND((1 - AVG(churned)) * 100, 1) AS retention_rate_pct,
  ROUND(AVG(tenure_months), 1) AS avg_tenure_months,
  ROUND(SUM(CASE WHEN churned = 1 THEN monthly_charge ELSE 0 END), 0) AS churned_mrr,
  ROUND(SUM(monthly_charge), 0) AS total_mrr
FROM subscriptions;

-- 2. Churn Rate by Contract Type
SELECT
  contract_type,
  COUNT(*) AS customers,
  SUM(churned) AS churned_customers,
  ROUND(AVG(churned) * 100, 1) AS churn_rate_pct,
  ROUND((1 - AVG(churned)) * 100, 1) AS retention_rate_pct,
  ROUND(AVG(monthly_charge), 2) AS avg_monthly_charge
FROM subscriptions
GROUP BY contract_type
ORDER BY churn_rate_pct DESC;

-- 3. Churn & Retention by Tenure Cohort
SELECT
  CASE
    WHEN tenure_months <= 3 THEN '0-3 mo'
    WHEN tenure_months <= 6 THEN '4-6 mo'
    WHEN tenure_months <= 12 THEN '7-12 mo'
    WHEN tenure_months <= 24 THEN '13-24 mo'
    ELSE '25+ mo'
  END AS tenure_band,
  COUNT(*) AS customers,
  SUM(churned) AS churned_customers,
  ROUND(AVG(churned) * 100, 1) AS churn_rate_pct,
  ROUND((1 - AVG(churned)) * 100, 1) AS retention_rate_pct
FROM subscriptions
GROUP BY tenure_band
ORDER BY MIN(tenure_months);

-- 4. Churn Rate by Subscription Plan Tier
SELECT
  plan_tier,
  COUNT(*) AS customers,
  SUM(churned) AS churned_customers,
  ROUND(AVG(churned) * 100, 1) AS churn_rate_pct,
  ROUND(SUM(CASE WHEN churned = 1 THEN monthly_charge ELSE 0 END), 0) AS churned_mrr
FROM subscriptions
GROUP BY plan_tier
ORDER BY churn_rate_pct DESC;

-- 5. Churn Rate by Payment Method & Engagement Diagnostics
SELECT
  b.payment_method,
  COUNT(*) AS customers,
  ROUND(AVG(s.churned) * 100, 1) AS churn_rate_pct,
  ROUND(AVG(b.failed_payments_12m), 2) AS avg_failed_payments,
  ROUND(AVG(u.engagement_score), 1) AS avg_engagement_score
FROM subscriptions s
JOIN billing_payments b ON b.customer_id = s.customer_id
JOIN usage_engagement u ON u.customer_id = s.customer_id
GROUP BY b.payment_method
ORDER BY churn_rate_pct DESC;
