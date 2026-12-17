-- 1. Executive KPI Summary (Completed Orders)
SELECT
  COUNT(DISTINCT o.order_id) AS total_orders,
  COUNT(DISTINCT o.customer_id) AS active_customers,
  ROUND(SUM(oi.revenue), 2) AS total_revenue,
  ROUND(SUM(oi.profit), 2) AS total_profit,
  ROUND(SUM(oi.profit) / NULLIF(SUM(oi.revenue), 0) * 100, 1) AS profit_margin_pct,
  ROUND(SUM(oi.revenue) / NULLIF(COUNT(DISTINCT o.order_id), 0), 2) AS avg_order_value
FROM orders o
JOIN order_items oi ON oi.order_id = o.order_id
WHERE o.order_status = 'Completed';

-- 2. Monthly Revenue, Orders & Profit Trend (last 12 months / full period)
SELECT
  SUBSTR(o.order_date, 1, 7) AS order_month,
  COUNT(DISTINCT o.order_id) AS orders,
  ROUND(SUM(oi.revenue), 0) AS revenue,
  ROUND(SUM(oi.profit), 0) AS profit,
  ROUND(SUM(oi.profit) / NULLIF(SUM(oi.revenue), 0) * 100, 1) AS margin_pct
FROM orders o
JOIN order_items oi ON oi.order_id = o.order_id
WHERE o.order_status = 'Completed'
GROUP BY order_month
ORDER BY order_month;

-- 3. Category Profitability & Average Discount Analysis
SELECT
  p.category,
  COUNT(DISTINCT o.order_id) AS orders,
  ROUND(SUM(oi.revenue), 0) AS revenue,
  ROUND(SUM(oi.profit), 0) AS profit,
  ROUND(SUM(oi.profit) / NULLIF(SUM(oi.revenue), 0) * 100, 1) AS margin_pct,
  ROUND(AVG(oi.discount_pct) * 100, 1) AS avg_discount_pct
FROM orders o
JOIN order_items oi ON oi.order_id = o.order_id
JOIN products p ON p.product_id = oi.product_id
WHERE o.order_status = 'Completed'
GROUP BY p.category
ORDER BY profit DESC;

-- 4. Regional Revenue & Margin Performance
SELECT
  o.region,
  COUNT(DISTINCT o.customer_id) AS customers,
  COUNT(DISTINCT o.order_id) AS orders,
  ROUND(SUM(oi.revenue), 0) AS revenue,
  ROUND(SUM(oi.profit), 0) AS profit,
  ROUND(SUM(oi.profit) / NULLIF(SUM(oi.revenue), 0) * 100, 1) AS margin_pct
FROM orders o
JOIN order_items oi ON oi.order_id = o.order_id
WHERE o.order_status = 'Completed'
GROUP BY o.region
ORDER BY revenue DESC;

-- 5. Customer Segment Value & Order Frequency
SELECT
  c.segment,
  COUNT(DISTINCT c.customer_id) AS customers,
  COUNT(DISTINCT o.order_id) AS orders,
  ROUND(SUM(oi.revenue), 0) AS revenue,
  ROUND(SUM(oi.profit), 0) AS profit,
  ROUND(SUM(oi.revenue) / NULLIF(COUNT(DISTINCT o.order_id), 0), 2) AS aov
FROM customers c
JOIN orders o ON o.customer_id = c.customer_id
JOIN order_items oi ON oi.order_id = o.order_id
WHERE o.order_status = 'Completed'
GROUP BY c.segment
ORDER BY revenue DESC;
