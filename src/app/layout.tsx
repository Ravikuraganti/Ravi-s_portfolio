import type { Metadata } from "next";
import { Inter, Manrope, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ravi Tej Kuraganti — Data Analyst & Business Intelligence Portfolio",
  description:
    "Data Analyst at Madul Tech Software Private Limited (Hyderabad) with prior UK operations experience. Skilled in SQL (MySQL), Python, Pandas, Power BI, Tableau, Excel, and Statistics.",
  keywords: [
    "Ravi Tej Kuraganti",
    "Data Analyst",
    "Business Intelligence",
    "SQL",
    "MySQL",
    "Python",
    "Pandas",
    "Power BI",
    "Tableau",
    "Excel",
    "Statistics",
    "Hyderabad Data Analyst",
  ],
  openGraph: {
    title: "Ravi Tej Kuraganti — Data Analyst Portfolio",
    description:
      "Turning raw sales and operational data into clear executive dashboards and actionable business decisions.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${manrope.variable} ${jetbrainsMono.variable} dark scroll-smooth`}
    >
      <body className="bg-obsidian text-[#F8FAFC] font-sans antialiased selection:bg-blue-500/30 selection:text-cyan-100">
        {children}
      </body>
    </html>
  );
}
