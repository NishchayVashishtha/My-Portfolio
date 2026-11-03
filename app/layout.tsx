import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nishchay Vashishtha | Data Engineering Specialist - ETL, BigQuery & SQL Optimization",
  description: "Final-year B.Tech CSE student specializing in Data Engineering, ETL/ELT pipelines, PostgreSQL, MongoDB, BigQuery, Airflow, and SQL optimization. Available for immediate joining.",
  keywords: [
    "Nishchay Vashishtha",
    "Data Engineer",
    "Data Engineering Intern",
    "ETL Pipelines",
    "ELT",
    "Apache Airflow",
    "PostgreSQL",
    "Google BigQuery",
    "MongoDB",
    "Star Schema",
    "Kimball",
    "SQL Optimization",
    "Data Quality",
    "Python",
    "Docker",
    "Kamakhya Analytics",
    "BMU"
  ],
  authors: [{ name: "Nishchay Vashishtha", url: "https://nishchayvashishtha.netlify.app" }],
  openGraph: {
    title: "Nishchay Vashishtha | Data Engineering Specialist",
    description: "Building production ETL/ELT pipelines, star schemas, and high-performance data warehouses with PostgreSQL, BigQuery, MongoDB & Airflow",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
