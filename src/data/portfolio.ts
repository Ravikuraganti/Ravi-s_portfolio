export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function withBasePath(path: string): string {
  if (!path.startsWith("/")) return `${BASE_PATH}/${path}`;
  return `${BASE_PATH}${path}`;
}

export const PROFILE = {
  name: "Ravi Tej Kuraganti",
  monogram: "RK",
  title: "Data Analyst",
  subtitle: "Business Intelligence & Sales Analytics",
  location: "Hyderabad, India",
  availability:
    "Open to Data Analyst Opportunities · Hyderabad / Open to Relocation",
  email: "ravitejkuraganti@gmail.com",
  phone: "+91-9704913113",
  linkedin: "https://www.linkedin.com/in/ravi-tej-kuraganti-8328a11b8",
  linkedinHandle: "linkedin.com/in/ravi-tej-kuraganti-8328a11b8",
  resumeFile: "/Ravi_Tej_Kuraganti_Resume.pdf",
  portrait: "/ravi-portrait.jpg",
  heroHeadline: "Turning Business Data into",
  heroHeadlineAccent: "Clear, Actionable Decisions.",
  heroSummary:
    "Data Analyst with professional experience in business reporting and data analysis at Madul Tech Software Private Limited (Hyderabad) and prior UK operations experience in London. Skilled in SQL (MySQL), Python, Pandas, Power BI, Tableau, and Excel.",
  identityBadgeRole: "DATA ANALYST",
  identityBadgeExp: "Madul Tech · Mar 2024 – Present",
  proofStrip: [
    {
      id: "stack",
      label: "Core Analytics Stack",
      value: "SQL · Python · Power BI · Tableau",
      detail: "MySQL, Pandas, Excel & Reporting",
    },
    {
      id: "experience",
      label: "Work Experience",
      value: "Madul Tech · Mar 2024 – Present",
      detail: "Data Analyst + Betfred, UK (2022–24)",
    },
    {
      id: "education",
      label: "Education",
      value: "MSc (UK) · B.Com (India)",
      detail: "Birmingham City Univ. & GITAM Univ.",
    },
    {
      id: "focus",
      label: "Focus Areas",
      value: "KPI Dashboards · Reporting",
      detail: "E-Commerce, Churn & Profitability",
    },
  ],
};

export interface ProjectSummaryCard {
  id: string;
  number: string;
  category: string;
  title: string;
  tech: string;
  description: string;
  targetHref: string;
  isPlaceholder?: boolean;
}

export const PROJECT_CARDS: ProjectSummaryCard[] = [
  {
    id: "ecommerce",
    number: "PROJECT 01",
    category: "Sales & Customer BI",
    title: "E-Commerce Sales & Customer Analytics Dashboard",
    tech: "SQL · Python · Pandas · Power BI · Excel",
    description:
      "Analyzed sales, customer, product, and regional data to track revenue, orders, profit, AOV, customer segments, and low-margin categories.",
    targetHref: "#work",
  },
  {
    id: "churn",
    number: "PROJECT 02",
    category: "Retention & Statistics",
    title: "Customer Churn & Retention Analytics",
    tech: "SQL · Python · Pandas · Power BI · Statistics",
    description:
      "Analyzed subscription, usage, payment, and engagement data to monitor churn, retention, tenure, and high-risk customer groups.",
    targetHref: "#work",
  },
  {
    id: "bike-sales",
    number: "PROJECT 03",
    category: "Customer & Revenue BI",
    title: "Bike Sales Data Analysis",
    tech: "SQL · Excel · Tableau · Power BI",
    description:
      "Cleaned duplicate records, resolved missing values, and built Tableau & Power BI dashboards isolating demographic purchase drivers.",
    targetHref: "#case-study-bike",
  },
  {
    id: "superstore",
    number: "PROJECT 04",
    category: "Profitability Diagnostics",
    title: "Superstore Sales Analysis",
    tech: "SQL (MySQL)",
    description:
      "Analyzed sales and profit data to uncover regional profitability patterns, loss-making products, and discount-driven margin leakage.",
    targetHref: "#case-study-superstore",
  },
];

export type BikeRegion = "All Regions" | "North America" | "Europe" | "Pacific";

export interface BikeAgeDatum {
  ageGroup: string;
  purchaseRate: number;
  avgIncomeK: number;
  buyers: number;
}

export const BIKE_SALES_BY_REGION: Record<
  BikeRegion,
  {
    overallConversion: string;
    topAgeSegment: string;
    avgBuyerIncome: string;
    keyFinding: string;
    data: BikeAgeDatum[];
  }
> = {
  "All Regions": {
    overallConversion: "48.1%",
    topAgeSegment: "30–44 yrs (57%)",
    avgBuyerIncome: "$62.4K",
    keyFinding:
      "Mid-career earners (30–44) with shorter commute distances (<5 miles) convert at 2.1× the rate of 55+ prospects.",
    data: [
      { ageGroup: "18–29", purchaseRate: 41, avgIncomeK: 42, buyers: 164 },
      { ageGroup: "30–44", purchaseRate: 57, avgIncomeK: 64, buyers: 312 },
      { ageGroup: "45–54", purchaseRate: 49, avgIncomeK: 71, buyers: 198 },
      { ageGroup: "55+", purchaseRate: 28, avgIncomeK: 58, buyers: 84 },
    ],
  },
  "North America": {
    overallConversion: "46.8%",
    topAgeSegment: "30–44 yrs (55%)",
    avgBuyerIncome: "$66.8K",
    keyFinding:
      "Highest average buyer income; 2+ car households show lower purchase likelihood unless commute is under 2 miles.",
    data: [
      { ageGroup: "18–29", purchaseRate: 38, avgIncomeK: 46, buyers: 74 },
      { ageGroup: "30–44", purchaseRate: 55, avgIncomeK: 69, buyers: 158 },
      { ageGroup: "45–54", purchaseRate: 48, avgIncomeK: 76, buyers: 102 },
      { ageGroup: "55+", purchaseRate: 26, avgIncomeK: 61, buyers: 41 },
    ],
  },
  Europe: {
    overallConversion: "49.4%",
    topAgeSegment: "30–44 yrs (59%)",
    avgBuyerIncome: "$54.2K",
    keyFinding:
      "Strongest adoption among 18–44 commuters driven by urban cycling infrastructure across mid-income brackets.",
    data: [
      { ageGroup: "18–29", purchaseRate: 46, avgIncomeK: 38, buyers: 54 },
      { ageGroup: "30–44", purchaseRate: 59, avgIncomeK: 56, buyers: 96 },
      { ageGroup: "45–54", purchaseRate: 47, avgIncomeK: 62, buyers: 58 },
      { ageGroup: "55+", purchaseRate: 30, avgIncomeK: 51, buyers: 26 },
    ],
  },
  Pacific: {
    overallConversion: "51.6%",
    topAgeSegment: "30–44 yrs (61%)",
    avgBuyerIncome: "$63.1K",
    keyFinding:
      "Highest overall conversion rate (51.6%), led by 30–54 professionals in the $60K–$80K income tier.",
    data: [
      { ageGroup: "18–29", purchaseRate: 43, avgIncomeK: 41, buyers: 36 },
      { ageGroup: "30–44", purchaseRate: 61, avgIncomeK: 65, buyers: 58 },
      { ageGroup: "45–54", purchaseRate: 54, avgIncomeK: 72, buyers: 38 },
      { ageGroup: "55+", purchaseRate: 31, avgIncomeK: 59, buyers: 17 },
    ],
  },
};

export const SUPERSTORE_DISCOUNT_DATA = [
  { tier: "0%", profitMargin: 28.4, avgOrderProfit: 68, orders: 4798 },
  { tier: "10%", profitMargin: 15.6, avgOrderProfit: 39, orders: 1640 },
  { tier: "20%", profitMargin: 11.2, avgOrderProfit: 24, orders: 3657 },
  { tier: "30%", profitMargin: -11.8, avgOrderProfit: -46, orders: 227 },
  { tier: "40%+", profitMargin: -34.5, avgOrderProfit: -118, orders: 941 },
];

export const SUPERSTORE_REGIONAL_DATA = [
  { region: "West", salesK: 725, profitK: 108.4, marginPct: 14.9, sharePct: 32 },
  { region: "East", salesK: 679, profitK: 91.5, marginPct: 13.5, sharePct: 30 },
  { region: "Central", salesK: 501, profitK: 39.7, marginPct: 7.9, sharePct: 22 },
  { region: "South", salesK: 392, profitK: 46.7, marginPct: 11.9, sharePct: 16 },
];

export const BIKE_SALES_SQL_SNIPPET = `-- Segment bike purchase conversion & income by age cohort and region
SELECT
  region,
  CASE
    WHEN age BETWEEN 18 AND 29 THEN '18-29'
    WHEN age BETWEEN 30 AND 44 THEN '30-44'
    WHEN age BETWEEN 45 AND 54 THEN '45-54'
    ELSE '55+'
  END AS age_cohort,
  COUNT(*) AS total_prospects,
  SUM(CASE WHEN purchased_bike = 'Yes' THEN 1 ELSE 0 END) AS buyers,
  ROUND(AVG(CASE WHEN purchased_bike = 'Yes' THEN 100.0 ELSE 0.0 END), 1) AS conversion_pct,
  ROUND(AVG(CASE WHEN purchased_bike = 'Yes' THEN income END) / 1000, 1) AS avg_buyer_income_k
FROM bike_buyers_cleaned
GROUP BY region, age_cohort
ORDER BY region, conversion_pct DESC;`;

export const SUPERSTORE_SQL_SNIPPET = `-- Profit margin by discount tier (matches chart buckets)
SELECT
  CASE
    WHEN discount = 0     THEN '0%'
    WHEN discount <= 0.10 THEN '10%'
    WHEN discount <= 0.20 THEN '20%'
    WHEN discount <= 0.30 THEN '30%'
    ELSE '40%+'
  END AS discount_tier,
  COUNT(DISTINCT order_id) AS total_orders,
  ROUND(SUM(sales), 2) AS total_sales,
  ROUND(SUM(profit), 2) AS total_profit,
  ROUND(SUM(profit) / NULLIF(SUM(sales), 0) * 100, 1) AS profit_margin_pct
FROM superstore_orders
GROUP BY discount_tier
ORDER BY MIN(discount);`;

export const SUPERSTORE_REGIONAL_SQL_SNIPPET = `-- Regional revenue, net profit, and margin variance ($K)
SELECT
  region,
  COUNT(DISTINCT order_id) AS total_orders,
  ROUND(SUM(sales) / 1000, 1) AS sales_k,
  ROUND(SUM(profit) / 1000, 1) AS profit_k,
  ROUND(SUM(profit) / NULLIF(SUM(sales), 0) * 100, 1) AS margin_pct
FROM superstore_orders
GROUP BY region
ORDER BY profit_k DESC;`;

export const SKILLS_CATEGORIES = [
  {
    id: "sql",
    category: "SQL & Data",
    primaryTool: "MySQL & Data Preparation",
    badge: "Core Query Engine",
    description:
      "Cleaning, transforming, and validating business datasets with structured SQL queries in MySQL Workbench.",
    capabilities: [
      "MySQL & MySQL Workbench",
      "Joins, Aggregations & GROUP BY",
      "Subqueries",
      "Data Cleaning & Validation",
    ],
  },
  {
    id: "bi",
    category: "BI & Visualization",
    primaryTool: "Power BI & Tableau",
    badge: "Executive Dashboards",
    description:
      "Building and maintaining interactive KPI dashboards communicating performance, trends, and areas requiring attention.",
    capabilities: [
      "Power BI Dashboards",
      "Tableau Dashboards",
      "KPI Dashboards & Reporting",
      "Data Visualization",
    ],
  },
  {
    id: "excel",
    category: "Excel",
    primaryTool: "Microsoft Excel",
    badge: "Business Reporting",
    description:
      "Preparing recurring business reports, structured lookup models, and management-ready analytical trackers.",
    capabilities: [
      "Pivot Tables",
      "VLOOKUP & XLOOKUP",
      "Data Cleaning",
      "Excel Dashboards",
    ],
  },
  {
    id: "ops",
    category: "Analytics",
    primaryTool: "Python, Pandas & Statistics",
    badge: "Exploratory Analysis",
    description:
      "Transforming operational, e-commerce, and subscription datasets to uncover trends, segments, and actionable recommendations.",
    capabilities: [
      "Python & Pandas",
      "Data Transformation",
      "Exploratory & Trend Analysis",
      "Customer & Statistical Analysis",
    ],
  },
];

export interface ExperienceProject {
  title: string;
  roleNote?: string;
  stack: string;
  bullets: string[];
}

export interface ExperienceItem {
  role: string;
  roleProgression?: string;
  company: string;
  location: string;
  period: string;
  highlightTag: string;
  summary: string;
  bullets?: string[];
  projects?: ExperienceProject[];
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: "Data Analyst",
    company: "Madul Tech Software Private Limited",
    location: "Hyderabad, India",
    period: "Mar 2024 – Present",
    highlightTag: "Current Role · Analytics & Reporting",
    summary:
      "Transforming business data into reliable recurring reports, KPI dashboards, and actionable stakeholder recommendations.",
    bullets: [
      "Analyze business data and prepare recurring reports using SQL, Excel, Power BI and Tableau to support business decision making.",
      "Clean, transform and validate datasets using joins, aggregations and data-quality checks to improve reporting consistency.",
      "Build and maintain KPI dashboards communicating business performance, trends and areas requiring attention.",
      "Translate analytical findings into clear business insights and recommendations for stakeholders.",
    ],
  },
  {
    role: "Sales Assistant",
    company: "Betfred",
    location: "London, United Kingdom",
    period: "2022 – 2024",
    highlightTag: "UK Operations & Daily Reporting",
    summary:
      "Processed high-volume transactions and supported daily financial reconciliation and business monitoring in a regulated UK retail environment.",
    bullets: [
      "Processed customer transactions using back-end software while maintaining accuracy and adherence to operating procedures.",
      "Monitored customer betting patterns and reviewed reports to support business monitoring.",
      "Generated daily business figures and checked cash-handling reports for accurate end-of-day reporting.",
    ],
  },
];

export const EDUCATION = [
  {
    degree: "Master of Science (MSc) in Management & International Business",
    institution: "Birmingham City University",
    location: "United Kingdom",
    year: "2021",
    focus:
      "Business strategy, international markets, and quantitative management reporting.",
  },
  {
    degree: "Bachelor of Commerce (B.Com)",
    institution: "GITAM University",
    location: "India",
    year: "2019",
    focus:
      "Financial accounting, business economics, and commercial statistics.",
  },
];

export const STRENGTHS = [
  "Analytical Thinking",
  "Problem Solving",
  "Data Storytelling",
  "Attention to Detail",
  "Business Reporting",
  "Stakeholder Communication",
];

export const ABOUT_WORKFLOW = [
  {
    step: "01",
    title: "Data Cleaning & Validation",
    detail:
      "Standardizing raw sales and operational exports in Excel and SQL—resolving duplicates, missing fields, and inconsistent categories before analysis.",
  },
  {
    step: "02",
    title: "SQL Querying & KPI Modeling",
    detail:
      "Structuring multi-table JOINs, CASE segmentations, and GROUP BY aggregations in MySQL to isolate conversion drivers and margin leakage.",
  },
  {
    step: "03",
    title: "BI Dashboards & Business Action",
    detail:
      "Translating findings into clear Power BI and Tableau views backed by practical commercial recommendations for non-technical stakeholders.",
  },
];
