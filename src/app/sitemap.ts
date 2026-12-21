import type { MetadataRoute } from "next";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

const PUBLIC_PATHS = [
  "",
  "/pricing",
  "/compare",
  "/pto-calculator",
  "/pto-accrual-calculator",
  "/pto-payout-calculator",
  "/how-to-calculate-pto",
  "/how-does-pto-accrual-work",
  "/pto-hours-to-days",
  "/pto-payout",
  "/pto-accrual",
  "/pto-tracker",
  "/working-days-calculator",
  "/about",
  "/privacy",
  "/terms",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return PUBLIC_PATHS.map((path) => ({
    url: `${siteUrl}${path}`,
    lastModified,
    changeFrequency: "weekly" as const,
    priority:
      path === ""
        ? 1
        : path === "/pricing"
          ? 0.9
          : path.includes("accrual-calculator")
          ? 0.9
          : path === "/privacy" || path === "/terms"
            ? 0.3
            : 0.7,
  }));
}
