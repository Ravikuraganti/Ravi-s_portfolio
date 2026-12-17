"""
E-Commerce Sales & Customer Analytics Pipeline
----------------------------------------------
Generates a reproducible synthetic demo dataset (seed=42), exports star-schema CSVs,
verifies every SQL query in SQLite, computes KPIs/breakdowns into output/metrics.json,
and creates a formatted Excel workbook (excel/ecommerce_analytics_summary.xlsx).

NOTE: All records are synthetic demo data created strictly for portfolio showcase.
"""

from __future__ import annotations

import json
import sqlite3
from pathlib import Path

import numpy as np
import openpyxl
from openpyxl.chart import BarChart, LineChart, Reference
from openpyxl.styles import Alignment, Font, PatternFill
import pandas as pd

ROOT = Path(__file__).resolve().parent
DATA_DIR = ROOT / "data"
OUTPUT_DIR = ROOT / "output"
EXCEL_DIR = ROOT / "excel"
SQL_DIR = ROOT / "sql"

for d in (DATA_DIR, OUTPUT_DIR, EXCEL_DIR):
    d.mkdir(parents=True, exist_ok=True)


def generate_dataset(seed: int = 42) -> tuple[pd.DataFrame, pd.DataFrame, pd.DataFrame, pd.DataFrame]:
    rng = np.random.default_rng(seed)

    # 1. Customers (2,400)
    n_customers = 2400
    regions = ["West", "South", "East", "North"]
    region_probs = [0.31, 0.28, 0.22, 0.19]
    tiers = ["Tier 1", "Tier 2", "Tier 3"]
    tier_probs = [0.46, 0.34, 0.20]
    segments = ["Consumer", "Small Business", "Corporate"]
    seg_probs = [0.56, 0.28, 0.16]

    signup_days = rng.integers(0, 365, size=n_customers)
    signup_dates = (pd.Timestamp("2023-06-01") + pd.to_timedelta(signup_days, unit="D")).strftime("%Y-%m-%d")

    customers = pd.DataFrame({
        "customer_id": [f"CUST-{i:04d}" for i in range(1, n_customers + 1)],
        "signup_date": signup_dates,
        "region": rng.choice(regions, size=n_customers, p=region_probs),
        "city_tier": rng.choice(tiers, size=n_customers, p=tier_probs),
        "segment": rng.choice(segments, size=n_customers, p=seg_probs),
    })

    # 2. Products (36 SKUs across 4 categories)
    catalog = [
        ("Electronics", "Wireless Audio", 120, 74, 6),
        ("Electronics", "Accessories", 48, 27, 3),
        ("Electronics", "Smart Home", 165, 112, 3),
        ("Home & Kitchen", "Cookware", 85, 51, 3),
        ("Home & Kitchen", "Storage", 44, 25, 3),
        ("Home & Kitchen", "Appliances", 145, 97, 3),
        ("Apparel", "Activewear", 58, 28, 3),
        ("Apparel", "Workwear", 72, 36, 3),
        ("Apparel", "Footwear", 94, 52, 3),
        ("Office Supplies", "Furniture", 220, 178, 2),
        ("Office Supplies", "Stationery", 24, 13, 2),
        ("Office Supplies", "Desk Gear", 62, 46, 2),
    ]
    rows = []
    idx = 1
    for cat, sub, base_price, base_cost, count in catalog:
        for k in range(1, count + 1):
            mult = rng.uniform(0.88, 1.16)
            price = round(base_price * mult, 2)
            cost = round(base_cost * mult * rng.uniform(0.96, 1.04), 2)
            rows.append({
                "product_id": f"PROD-{idx:03d}",
                "product_name": f"{sub} Model {k}",
                "category": cat,
                "sub_category": sub,
                "unit_price": price,
                "unit_cost": cost,
            })
            idx += 1
    products = pd.DataFrame(rows)

    # 3. Orders (6,400 across 2025-01 to 2025-12)
    n_orders = 6400
    month_weights = np.array([0.068, 0.066, 0.074, 0.075, 0.079, 0.081, 0.083, 0.085, 0.089, 0.098, 0.104, 0.098])
    month_weights = month_weights / month_weights.sum()
    months = rng.choice(np.arange(1, 13), size=n_orders, p=month_weights)
    days = np.array([rng.integers(1, pd.Period(f"2025-{m:02d}").days_in_month + 1) for m in months])
    order_dates = [f"2025-{m:02d}-{d:02d}" for m, d in zip(months, days)]

    # Weighted customer selection so repeat buyers form naturally
    cust_weights = rng.gamma(shape=1.4, scale=1.0, size=n_customers)
    cust_weights /= cust_weights.sum()
    cust_idx = rng.choice(n_customers, size=n_orders, p=cust_weights)
    selected_customers = customers.iloc[cust_idx].reset_index(drop=True)

    channels = ["Web Store", "Mobile App", "Marketplace"]
    chan_probs = [0.46, 0.36, 0.18]
    statuses = ["Completed", "Returned", "Cancelled"]
    status_probs = [0.91, 0.05, 0.04]

    orders = pd.DataFrame({
        "order_id": [f"ORD-{i:05d}" for i in range(1, n_orders + 1)],
        "customer_id": selected_customers["customer_id"].values,
        "order_date": order_dates,
        "region": selected_customers["region"].values,
        "channel": rng.choice(channels, size=n_orders, p=chan_probs),
        "order_status": rng.choice(statuses, size=n_orders, p=status_probs),
    })

    # 4. Order Items (1–3 items per order)
    item_rows = []
    item_id = 1
    cat_array = products["category"].values
    price_array = products["unit_price"].values
    cost_array = products["unit_cost"].values
    pid_array = products["product_id"].values

    for order_id, order_month in zip(orders["order_id"].values, months):
        n_items = int(rng.choice([1, 2, 3], p=[0.52, 0.34, 0.14]))
        picked = rng.choice(len(products), size=n_items, replace=False)
        for p_idx in picked:
            qty = int(rng.choice([1, 2, 3], p=[0.66, 0.25, 0.09]))
            cat = cat_array[p_idx]
            # Higher promotional discounting in Office Supplies & peak Q4
            if cat == "Office Supplies":
                disc = float(rng.choice([0.05, 0.15, 0.25, 0.32], p=[0.18, 0.30, 0.32, 0.20]))
            elif order_month in (10, 11, 12):
                disc = float(rng.choice([0.0, 0.08, 0.15, 0.22], p=[0.28, 0.34, 0.26, 0.12]))
            else:
                disc = float(rng.choice([0.0, 0.05, 0.10, 0.15], p=[0.42, 0.28, 0.20, 0.10]))

            unit_price = float(price_array[p_idx])
            unit_cost = float(cost_array[p_idx])
            rev = round(unit_price * qty * (1.0 - disc), 2)
            cost = round(unit_cost * qty, 2)
            profit = round(rev - cost, 2)

            item_rows.append({
                "item_id": item_id,
                "order_id": order_id,
                "product_id": pid_array[p_idx],
                "quantity": qty,
                "unit_price": unit_price,
                "discount_pct": disc,
                "revenue": rev,
                "cost": cost,
                "profit": profit,
            })
            item_id += 1

    order_items = pd.DataFrame(item_rows)
    return customers, products, orders, order_items


def verify_sql_and_compute(
    customers: pd.DataFrame,
    products: pd.DataFrame,
    orders: pd.DataFrame,
    order_items: pd.DataFrame,
) -> dict:
    conn = sqlite3.connect(":memory:")
    schema_sql = (SQL_DIR / "schema.sql").read_text(encoding="utf-8")
    conn.executescript(schema_sql)

    customers.to_sql("customers", conn, if_exists="append", index=False)
    products.to_sql("products", conn, if_exists="append", index=False)
    orders.to_sql("orders", conn, if_exists="append", index=False)
    order_items.to_sql("order_items", conn, if_exists="append", index=False)

    # Parse and verify every query in sql/analysis_queries.sql
    raw_queries = [q.strip() for q in (SQL_DIR / "analysis_queries.sql").read_text(encoding="utf-8").split(";") if q.strip()]
    results = [pd.read_sql_query(q, conn) for q in raw_queries]
    conn.close()

    kpi_df, monthly_df, cat_df, region_df, seg_df = results

    # Repeat customer rate via Pandas
    completed_orders = orders[orders["order_status"] == "Completed"]
    orders_per_cust = completed_orders.groupby("customer_id")["order_id"].nunique()
    repeat_pct = round(float((orders_per_cust >= 2).mean() * 100), 1)

    kpi_row = kpi_df.iloc[0]
    month_labels = [pd.Period(m).strftime("%b") for m in monthly_df["order_month"]]

    metrics = {
        "kpis": {
            "total_orders": int(kpi_row["total_orders"]),
            "active_customers": int(kpi_row["active_customers"]),
            "total_revenue": round(float(kpi_row["total_revenue"]), 0),
            "total_profit": round(float(kpi_row["total_profit"]), 0),
            "profit_margin_pct": float(kpi_row["profit_margin_pct"]),
            "aov": float(kpi_row["avg_order_value"]),
            "repeat_customer_pct": repeat_pct,
            "total_line_items": int(len(order_items)),
        },
        "monthly": [
            {
                "month": lbl,
                "orders": int(r["orders"]),
                "revenueK": round(float(r["revenue"]) / 1000, 1),
                "profitK": round(float(r["profit"]) / 1000, 1),
                "marginPct": float(r["margin_pct"]),
            }
            for lbl, (_, r) in zip(month_labels, monthly_df.iterrows())
        ],
        "categories": [
            {
                "category": str(r["category"]),
                "orders": int(r["orders"]),
                "revenueK": round(float(r["revenue"]) / 1000, 1),
                "profitK": round(float(r["profit"]) / 1000, 1),
                "marginPct": float(r["margin_pct"]),
                "avgDiscountPct": float(r["avg_discount_pct"]),
            }
            for _, r in cat_df.iterrows()
        ],
        "regions": [
            {
                "region": str(r["region"]),
                "customers": int(r["customers"]),
                "orders": int(r["orders"]),
                "revenueK": round(float(r["revenue"]) / 1000, 1),
                "profitK": round(float(r["profit"]) / 1000, 1),
                "marginPct": float(r["margin_pct"]),
            }
            for _, r in region_df.iterrows()
        ],
        "segments": [
            {
                "segment": str(r["segment"]),
                "customers": int(r["customers"]),
                "orders": int(r["orders"]),
                "revenueK": round(float(r["revenue"]) / 1000, 1),
                "profitK": round(float(r["profit"]) / 1000, 1),
                "aov": float(r["aov"]),
            }
            for _, r in seg_df.iterrows()
        ],
    }
    return metrics


def build_excel(metrics: dict, path: Path) -> None:
    wb = openpyxl.Workbook()
    header_fill = PatternFill("solid", fgColor="0F172A")
    header_font = Font(color="FFFFFF", bold=True, size=10)
    title_font = Font(color="0F172A", bold=True, size=14)

    # Sheet 1: Executive KPIs
    ws = wb.active
    ws.title = "Executive KPIs"
    ws["A1"] = "E-Commerce Sales & Customer Analytics (2025 Demo Dataset)"
    ws["A1"].font = title_font
    ws["A3"] = "KPI"
    ws["B3"] = "Value"
    for cell in (ws["A3"], ws["B3"]):
        cell.fill = header_fill
        cell.font = header_font
        cell.alignment = Alignment(horizontal="left")

    k = metrics["kpis"]
    kpi_rows = [
        ("Completed Orders", k["total_orders"]),
        ("Active Customers", k["active_customers"]),
        ("Total Line Items", k["total_line_items"]),
        ("Total Revenue ($)", k["total_revenue"]),
        ("Total Profit ($)", k["total_profit"]),
        ("Profit Margin (%)", k["profit_margin_pct"]),
        ("Average Order Value ($)", k["aov"]),
        ("Repeat Customer Rate (%)", k["repeat_customer_pct"]),
    ]
    for r_idx, (label, val) in enumerate(kpi_rows, start=4):
        ws.cell(r_idx, 1, label)
        ws.cell(r_idx, 2, val)
    ws.column_dimensions["A"].width = 30
    ws.column_dimensions["B"].width = 18

    # Sheet 2: Monthly Trends
    ws_m = wb.create_sheet("Monthly Trends")
    ws_m.append(["Month", "Orders", "Revenue ($K)", "Profit ($K)", "Margin (%)"])
    for c in ws_m[1]:
        c.fill = header_fill
        c.font = header_font
    for row in metrics["monthly"]:
        ws_m.append([row["month"], row["orders"], row["revenueK"], row["profitK"], row["marginPct"]])
    chart_m = LineChart()
    chart_m.title = "Monthly Revenue & Profit ($K)"
    chart_m.add_data(Reference(ws_m, min_col=3, max_col=4, min_row=1, max_row=13), titles_from_data=True)
    chart_m.set_categories(Reference(ws_m, min_col=1, min_row=2, max_row=13))
    ws_m.add_chart(chart_m, "G2")

    # Sheet 3: Category Profitability
    ws_c = wb.create_sheet("Category Profitability")
    ws_c.append(["Category", "Orders", "Revenue ($K)", "Profit ($K)", "Margin (%)", "Avg Discount (%)"])
    for c in ws_c[1]:
        c.fill = header_fill
        c.font = header_font
    for row in metrics["categories"]:
        ws_c.append([row["category"], row["orders"], row["revenueK"], row["profitK"], row["marginPct"], row["avgDiscountPct"]])
    chart_c = BarChart()
    chart_c.title = "Revenue vs. Profit by Category ($K)"
    chart_c.add_data(Reference(ws_c, min_col=3, max_col=4, min_row=1, max_row=5), titles_from_data=True)
    chart_c.set_categories(Reference(ws_c, min_col=1, min_row=2, max_row=5))
    ws_c.add_chart(chart_c, "H2")

    # Sheet 4: Regional Mix
    ws_r = wb.create_sheet("Regional Performance")
    ws_r.append(["Region", "Customers", "Orders", "Revenue ($K)", "Profit ($K)", "Margin (%)"])
    for c in ws_r[1]:
        c.fill = header_fill
        c.font = header_font
    for row in metrics["regions"]:
        ws_r.append([row["region"], row["customers"], row["orders"], row["revenueK"], row["profitK"], row["marginPct"]])

    # Sheet 5: Customer Segments
    ws_s = wb.create_sheet("Customer Segments")
    ws_s.append(["Segment", "Customers", "Orders", "Revenue ($K)", "Profit ($K)", "AOV ($)"])
    for c in ws_s[1]:
        c.fill = header_fill
        c.font = header_font
    for row in metrics["segments"]:
        ws_s.append([row["segment"], row["customers"], row["orders"], row["revenueK"], row["profitK"], row["aov"]])

    wb.save(path)


def main() -> None:
    customers, products, orders, order_items = generate_dataset(seed=42)
    customers.to_csv(DATA_DIR / "customers.csv", index=False)
    products.to_csv(DATA_DIR / "products.csv", index=False)
    orders.to_csv(DATA_DIR / "orders.csv", index=False)
    order_items.to_csv(DATA_DIR / "order_items.csv", index=False)

    metrics = verify_sql_and_compute(customers, products, orders, order_items)
    (OUTPUT_DIR / "metrics.json").write_text(json.dumps(metrics, indent=2), encoding="utf-8")
    build_excel(metrics, EXCEL_DIR / "ecommerce_analytics_summary.xlsx")
    print(json.dumps(metrics["kpis"], indent=2))
    print("Categories:", json.dumps(metrics["categories"], indent=2))
    print("Regions:", json.dumps(metrics["regions"], indent=2))
    print("Segments:", json.dumps(metrics["segments"], indent=2))


if __name__ == "__main__":
    main()
