import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "明DAO - 自营交易孵化器 | MingDAO Trading Incubator",
  description: "精准、专业、高效 - 免费培养真正的外汇交易专家。Precision, Professionalism, Efficiency - Training Elite Forex Traders for Free.",
  keywords: "外汇交易, 交易员培训, 职业交易, 量化交易, Forex Trading, Trader Training",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className="antialiased bg-dark text-white">
        <Navbar />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
