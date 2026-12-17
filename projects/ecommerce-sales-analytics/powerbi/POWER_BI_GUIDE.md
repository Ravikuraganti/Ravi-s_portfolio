# Power BI Build Guide — E-Commerce Sales & Customer Analytics

Recreate the `.pbix` report in Power BI Desktop in ~10 minutes using the verified CSVs and DAX measures in this folder.

## 1. Import Data (Get Data → Text/CSV)
Load all four tables from `data/`:
- `customers.csv`
- `products.csv`
- `orders.csv`
- `order_items.csv`

## 2. Star-Schema Relationships (Model View)
- `customers[customer_id]` **1 → \*** `orders[customer_id]`
- `orders[order_id]` **1 → \*** `order_items[order_id]`
- `products[product_id]` **1 → \*** `order_items[product_id]`
- *(Recommended)* Create a `Calendar` date table linked `Calendar[Date]` **1 → \*** `orders[order_date]`.

## 3. Add Measures
Copy all formulas from [`dax_measures.dax`](dax_measures.dax) into a `_Measures` table.

## 4. Recommended Report Layout
- **Top KPI Row:** `Total Revenue`, `Total Profit`, `Profit Margin %`, `Total Orders`, `Average Order Value (AOV)`
- **Slicers:** `orders[region]`, `customers[segment]`, `products[category]`, `Calendar[Month]`
- **Visuals:**
  - Line / Area Chart: Monthly `Total Revenue` vs. `Total Profit`
  - Clustered Bar Chart: `Total Revenue`, `Profit Margin %`, and `Average Discount %` by `products[category]`
  - Donut Chart: `Total Revenue` by `orders[region]`
  - Matrix / Cards: `customers[segment]` with `Total Orders` and `AOV`
