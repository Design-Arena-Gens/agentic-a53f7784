import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "US Macro Data Catalog | FX Trading Research Desk",
  description: "Professional catalog of free public data sources for US macro and market indicators used in FX/indices/gold trading",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
