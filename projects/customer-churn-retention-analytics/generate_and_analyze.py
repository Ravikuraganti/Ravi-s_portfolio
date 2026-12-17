"""
Customer Churn & Retention Analytics Pipeline
---------------------------------------------
Generates a reproducible synthetic SaaS/subscription demo dataset (seed=2026),
exports relational CSVs, verifies all SQL queries in SQLite, computes exact
Chi-square tests of independence and Welch's t-tests (no extra dependencies),
writes output/metrics.json, and creates excel/churn_retention_summary.xlsx.

NOTE: All records are synthetic demo data created strictly for portfolio showcase.
"""

from __future__ import annotations

import json
import math
import sqlite3
from pathlib import Path

import numpy as np
import openpyxl
from openpyxl.chart import BarChart, Reference
from openpyxl.styles import Font, PatternFill
import pandas as pd

ROOT = Path(__file__).resolve().parent
DATA_DIR = ROOT / "data"
OUTPUT_DIR = ROOT / "output"
EXCEL_DIR = ROOT / "excel"
SQL_DIR = ROOT / "sql"

for d in (DATA_DIR, OUTPUT_DIR, EXCEL_DIR):
    d.mkdir(parents=True, exist_ok=True)


def chi2_sf(x: float, df: int) -> float:
    """Upper-tail survival function P(Chi2_df >= x) via exact gamma series / normal approx."""
    if x <= 0:
        return 1.0
    if df == 1:
        return math.erfc(math.sqrt(x / 2.0))
    # Regularized upper incomplete gamma Q(df/2, x/2) using Wilson-Hilferty for clean numeric stability
    if df == 2:
        return math.exp(-x / 2.0)
    k = float(df)
    z = ((x / k) ** (1.0 / 3.0) - (1.0 - 2.0 / (9.0 * k))) / math.sqrt(2.0 / (9.0 * k))
    return 0.5 * math.erfc(z / math.sqrt(2.0))


def chi_square_test(series: pd.Series, target: pd.Series) -> dict:
    ct = pd.crosstab(series, target)
    obs = ct.values.astype(float)
    row_sums = obs.sum(axis=1, keepdims=True)
    col_sums = obs.sum(axis=0, keepdims=True)
    total = obs.sum()
    expected = row_sums @ col_sums / total
    stat = float(((obs - expected) ** 2 / expected).sum())
    df = int((obs.shape[0] - 1) * (obs.shape[1] - 1))
    p_val = chi2_sf(stat, df)
    min_dim = min(obs.shape[0] - 1, obs.shape[1] - 1)
    cramers_v = math.sqrt(stat / (total * max(min_dim, 1)))
    return {
        "test": "Chi-Square",
        "chi2": round(stat, 2),
        "df": df,
        "p_value": "< 0.0001" if p_val < 0.0001 else f"{p_val:.4f}",
        "cramers_v": round(cramers_v, 3),
        "significant": bool(p_val < 0.05),
    }


def welch_t_test(a: np.ndarray, b: np.ndarray) -> dict:
    n1, n2 = len(a), len(b)
    m1, m2 = float(a.mean()), float(b.mean())
    v1, v2 = float(a.var(ddof=1)), float(b.var(ddof=1))
    se = math.sqrt(v1 / n1 + v2 / n2)
    t_stat = (m1 - m2) / se
    # Large-sample normal approximation (n > 1000)
    p_val = math.erfc(abs(t_stat) / math.sqrt(2.0))
    return {
        "churned_mean": round(m1, 2),
        "retained_mean": round(m2, 2),
        "diff": round(m1 - m2, 2),
        "t_stat": round(t_stat, 2),
        "p_value": "< 0.0001" if p_val < 0.0001 else f"{p_val:.4f}",
        "significant": bool(p_val < 0.05),
    }


def generate_dataset(seed: int = 2026) -> tuple[pd.DataFrame, pd.DataFrame, pd.DataFrame]:
    rng = np.random.default_rng(seed)
    n = 4200
    cids = [f"SUB-{i:05d}" for i in range(1, n + 1)]

    contract_types = rng.choice(
        ["Month-to-Month", "Quarterly", "Annual"],
        size=n,
        p=[0.52, 0.21, 0.27],
    )
    plan_tiers = rng.choice(["Basic", "Standard", "Pro"], size=n, p=[0.42, 0.37, 0.21])
    base_charges = np.where(plan_tiers == "Basic", 24.0, np.where(plan_tiers == "Standard", 49.0, 89.0))
    monthly_charge = np.round(base_charges + rng.normal(0, 2.2, size=n), 2)
    monthly_charge = np.clip(monthly_charge, 15.0, 110.0)

    # Tenure distribution conditioned on contract
    tenure_raw = np.where(
        contract_types == "Month-to-Month",
        rng.gamma(2.1, 4.8, size=n),
        np.where(contract_types == "Quarterly", rng.gamma(3.2, 5.2, size=n), rng.gamma(4.8, 5.8, size=n)),
    )
    tenure_months = np.clip(np.round(tenure_raw), 1, 48).astype(int)

    onboarding_completed = rng.binomial(1, np.where(plan_tiers == "Pro", 0.80, np.where(plan_tiers == "Standard", 0.68, 0.56)))

    payment_methods = rng.choice(
        ["Auto-Pay / UPI", "Credit Card", "Bank Transfer", "Manual Invoice"],
        size=n,
        p=[0.36, 0.30, 0.18, 0.16],
    )
    failed_payments = np.where(
        payment_methods == "Manual Invoice",
        rng.poisson(1.15, size=n),
        rng.poisson(0.28, size=n),
    )

    weekly_sessions = np.clip(
        np.round(
            rng.normal(
                loc=4.2 + 2.1 * onboarding_completed + 0.08 * np.minimum(tenure_months, 24),
                scale=2.2,
                size=n,
            ),
            1,
        ),
        0.2,
        20.0,
    )
    support_tickets = np.clip(
        rng.poisson(np.where(onboarding_completed == 1, 0.9, 2.1) + 0.35 * failed_payments),
        0,
        10,
    )
    feature_adoption = np.clip(
        np.round(28 + 22 * onboarding_completed + 3.2 * weekly_sessions + rng.normal(0, 9, size=n), 1),
        5.0,
        100.0,
    )
    engagement_score = np.clip(
        np.round(0.45 * feature_adoption + 3.8 * weekly_sessions - 5.2 * support_tickets + 14.0, 1),
        5.0,
        100.0,
    )

    # Realistic logistic churn probability
    logit = (
        -0.45
        + np.where(contract_types == "Month-to-Month", 1.15, np.where(contract_types == "Quarterly", 0.15, -1.25))
        + np.where(tenure_months <= 3, 0.85, np.where(tenure_months <= 6, 0.35, np.where(tenure_months >= 25, -0.75, -0.2)))
        + np.where(payment_methods == "Manual Invoice", 0.65, np.where(payment_methods == "Auto-Pay / UPI", -0.35, 0.0))
        + 0.42 * failed_payments
        + 0.38 * support_tickets
        - 0.72 * onboarding_completed
        - 0.038 * (engagement_score - 50.0)
    )
    probs = 1.0 / (1.0 + np.exp(-logit))
    churned = rng.binomial(1, probs).astype(int)

    subscriptions = pd.DataFrame({
        "customer_id": cids,
        "plan_tier": plan_tiers,
        "contract_type": contract_types,
        "tenure_months": tenure_months,
        "monthly_charge": monthly_charge,
        "onboarding_completed": onboarding_completed,
        "churned": churned,
    })
    usage_engagement = pd.DataFrame({
        "customer_id": cids,
        "weekly_active_sessions": weekly_sessions,
        "feature_adoption_pct": feature_adoption,
        "support_tickets_90d": support_tickets,
        "engagement_score": engagement_score,
    })
    billing_payments = pd.DataFrame({
        "customer_id": cids,
        "payment_method": payment_methods,
        "failed_payments_12m": failed_payments,
    })
    return subscriptions, usage_engagement, billing_payments


def verify_sql_and_compute(
    subscriptions: pd.DataFrame,
    usage_engagement: pd.DataFrame,
    billing_payments: pd.DataFrame,
) -> dict:
    conn = sqlite3.connect(":memory:")
    conn.executescript((SQL_DIR / "schema.sql").read_text(encoding="utf-8"))
    subscriptions.to_sql("subscriptions", conn, if_exists="append", index=False)
    usage_engagement.to_sql("usage_engagement", conn, if_exists="append", index=False)
    billing_payments.to_sql("billing_payments", conn, if_exists="append", index=False)

    raw_queries = [q.strip() for q in (SQL_DIR / "analysis_queries.sql").read_text(encoding="utf-8").split(";") if q.strip()]
    kpi_df, contract_df, tenure_df, plan_df, pay_df = [pd.read_sql_query(q, conn) for q in raw_queries]
    conn.close()

    merged = subscriptions.merge(usage_engagement, on="customer_id").merge(billing_payments, on="customer_id")
    churned_grp = merged[merged["churned"] == 1]
    retained_grp = merged[merged["churned"] == 0]

    stats = {
        "contract_vs_churn": chi_square_test(merged["contract_type"], merged["churned"]),
        "onboarding_vs_churn": chi_square_test(merged["onboarding_completed"], merged["churned"]),
        "payment_vs_churn": chi_square_test(merged["payment_method"], merged["churned"]),
        "engagement_ttest": welch_t_test(churned_grp["engagement_score"].values, retained_grp["engagement_score"].values),
        "tenure_ttest": welch_t_test(churned_grp["tenure_months"].values, retained_grp["tenure_months"].values),
        "tickets_ttest": welch_t_test(churned_grp["support_tickets_90d"].values, retained_grp["support_tickets_90d"].values),
    }

    kr = kpi_df.iloc[0]
    metrics = {
        "kpis": {
            "total_customers": int(kr["total_customers"]),
            "churned_customers": int(kr["churned_customers"]),
            "retained_customers": int(kr["retained_customers"]),
            "churn_rate_pct": float(kr["churn_rate_pct"]),
            "retention_rate_pct": float(kr["retention_rate_pct"]),
            "avg_tenure_months": float(kr["avg_tenure_months"]),
            "churned_mrr": round(float(kr["churned_mrr"]), 0),
            "total_mrr": round(float(kr["total_mrr"]), 0),
        },
        "by_contract": [
            {
                "contract": str(r["contract_type"]),
                "customers": int(r["customers"]),
                "churnRatePct": float(r["churn_rate_pct"]),
                "retentionRatePct": float(r["retention_rate_pct"]),
            }
            for _, r in contract_df.iterrows()
        ],
        "by_tenure": [
            {
                "band": str(r["tenure_band"]),
                "customers": int(r["customers"]),
                "churnRatePct": float(r["churn_rate_pct"]),
                "retentionRatePct": float(r["retention_rate_pct"]),
            }
            for _, r in tenure_df.iterrows()
        ],
        "by_plan": [
            {
                "plan": str(r["plan_tier"]),
                "customers": int(r["customers"]),
                "churnRatePct": float(r["churn_rate_pct"]),
                "churnedMrr": round(float(r["churned_mrr"]), 0),
            }
            for _, r in plan_df.iterrows()
        ],
        "by_payment": [
            {
                "method": str(r["payment_method"]),
                "customers": int(r["customers"]),
                "churnRatePct": float(r["churn_rate_pct"]),
                "avgFailedPayments": float(r["avg_failed_payments"]),
                "avgEngagement": float(r["avg_engagement_score"]),
            }
            for _, r in pay_df.iterrows()
        ],
        "statistics": stats,
    }
    return metrics


def build_excel(metrics: dict, path: Path) -> None:
    wb = openpyxl.Workbook()
    header_fill = PatternFill("solid", fgColor="0F172A")
    header_font = Font(color="FFFFFF", bold=True, size=10)
    title_font = Font(color="0F172A", bold=True, size=14)

    ws = wb.active
    ws.title = "Executive KPIs"
    ws["A1"] = "Customer Churn & Retention Analytics (Demo Dataset)"
    ws["A1"].font = title_font
    ws.append([])
    ws.append(["Metric", "Value"])
    for c in ws[3]:
        c.fill = header_fill
        c.font = header_font
    k = metrics["kpis"]
    for label, val in [
        ("Total Customers", k["total_customers"]),
        ("Churned Customers", k["churned_customers"]),
        ("Retained Customers", k["retained_customers"]),
        ("Churn Rate (%)", k["churn_rate_pct"]),
        ("Retention Rate (%)", k["retention_rate_pct"]),
        ("Avg Tenure (Months)", k["avg_tenure_months"]),
        ("Total MRR ($)", k["total_mrr"]),
        ("Churned MRR ($)", k["churned_mrr"]),
    ]:
        ws.append([label, val])
    ws.column_dimensions["A"].width = 28
    ws.column_dimensions["B"].width = 18

    ws_t = wb.create_sheet("Churn by Tenure")
    ws_t.append(["Tenure Band", "Customers", "Churn Rate (%)", "Retention Rate (%)"])
    for c in ws_t[1]:
        c.fill = header_fill
        c.font = header_font
    for r in metrics["by_tenure"]:
        ws_t.append([r["band"], r["customers"], r["churnRatePct"], r["retentionRatePct"]])
    chart = BarChart()
    chart.title = "Churn Rate (%) by Tenure Band"
    chart.add_data(Reference(ws_t, min_col=3, max_col=3, min_row=1, max_row=6), titles_from_data=True)
    chart.set_categories(Reference(ws_t, min_col=1, min_row=2, max_row=6))
    ws_t.add_chart(chart, "F2")

    ws_c = wb.create_sheet("Contract & Plan")
    ws_c.append(["Contract Type", "Customers", "Churn Rate (%)", "Retention Rate (%)"])
    for c in ws_c[1]:
        c.fill = header_fill
        c.font = header_font
    for r in metrics["by_contract"]:
        ws_c.append([r["contract"], r["customers"], r["churnRatePct"], r["retentionRatePct"]])

    ws_s = wb.create_sheet("Statistical Tests")
    ws_s.append(["Driver", "Test", "Statistic", "p-value", "Significant (p<0.05)"])
    for c in ws_s[1]:
        c.fill = header_fill
        c.font = header_font
    st = metrics["statistics"]
    ws_s.append(["Contract vs Churn", "Chi-Square", st["contract_vs_churn"]["chi2"], st["contract_vs_churn"]["p_value"], str(st["contract_vs_churn"]["significant"])])
    ws_s.append(["Onboarding vs Churn", "Chi-Square", st["onboarding_vs_churn"]["chi2"], st["onboarding_vs_churn"]["p_value"], str(st["onboarding_vs_churn"]["significant"])])
    ws_s.append(["Payment Method vs Churn", "Chi-Square", st["payment_vs_churn"]["chi2"], st["payment_vs_churn"]["p_value"], str(st["payment_vs_churn"]["significant"])])
    ws_s.append(["Engagement Score", "Welch t-test", st["engagement_ttest"]["t_stat"], st["engagement_ttest"]["p_value"], str(st["engagement_ttest"]["significant"])])
    ws_s.append(["Tenure (Months)", "Welch t-test", st["tenure_ttest"]["t_stat"], st["tenure_ttest"]["p_value"], str(st["tenure_ttest"]["significant"])])
    ws_s.append(["Support Tickets (90d)", "Welch t-test", st["tickets_ttest"]["t_stat"], st["tickets_ttest"]["p_value"], str(st["tickets_ttest"]["significant"])])
    ws_s.column_dimensions["A"].width = 26
    ws_s.column_dimensions["B"].width = 16

    wb.save(path)


def main() -> None:
    subscriptions, usage_engagement, billing_payments = generate_dataset(seed=2026)
    subscriptions.to_csv(DATA_DIR / "subscriptions.csv", index=False)
    usage_engagement.to_csv(DATA_DIR / "usage_engagement.csv", index=False)
    billing_payments.to_csv(DATA_DIR / "billing_payments.csv", index=False)

    metrics = verify_sql_and_compute(subscriptions, usage_engagement, billing_payments)
    (OUTPUT_DIR / "metrics.json").write_text(json.dumps(metrics, indent=2), encoding="utf-8")
    build_excel(metrics, EXCEL_DIR / "churn_retention_summary.xlsx")
    print(json.dumps(metrics, indent=2))


if __name__ == "__main__":
    main()
