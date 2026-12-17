-- Customer Churn & Retention Analytics Schema (MySQL 8.0 compatible)

CREATE TABLE subscriptions (
  customer_id          VARCHAR(16) PRIMARY KEY,
  plan_tier            VARCHAR(20) NOT NULL,
  contract_type        VARCHAR(24) NOT NULL,
  tenure_months        INT NOT NULL,
  monthly_charge       DECIMAL(8,2) NOT NULL,
  onboarding_completed TINYINT(1) NOT NULL,
  churned              TINYINT(1) NOT NULL
);

CREATE TABLE usage_engagement (
  customer_id            VARCHAR(16) PRIMARY KEY,
  weekly_active_sessions DECIMAL(6,2) NOT NULL,
  feature_adoption_pct   DECIMAL(5,1) NOT NULL,
  support_tickets_90d    INT NOT NULL,
  engagement_score       DECIMAL(5,1) NOT NULL,
  FOREIGN KEY (customer_id) REFERENCES subscriptions(customer_id)
);

CREATE TABLE billing_payments (
  customer_id          VARCHAR(16) PRIMARY KEY,
  payment_method       VARCHAR(24) NOT NULL,
  failed_payments_12m  INT NOT NULL,
  FOREIGN KEY (customer_id) REFERENCES subscriptions(customer_id)
);
