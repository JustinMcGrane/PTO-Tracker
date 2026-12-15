import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "PTO Tracker — Leave Management for Small Teams",
    template: "%s | PTO Tracker",
  },
  description:
    "Track PTO accrual, approve time-off requests, and see your whole team's balance in one place — simple leave management software for small businesses.",
  openGraph: {
    type: "website",
    siteName: "PTO Tracker",
  },
  twitter: {
    card: "summary_large_image",
  },
  verification: {
    google: "ChCHVUHqSYYmFSAzSR8YH7Irlsglw7GOHkatYRB2lz4",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
