import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "WRKZ — Verified India & International Work Hub + Escrow",
  description: "Daily live-checked real earning opportunities separated for India (INR/UPI) & International (USD), with real users, requirements, process & Escrow protection.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen bg-[#FCFCFD] text-[#0A0A0A] selection:bg-black selection:text-white antialiased">
        {children}
      </body>
    </html>
  );
}
