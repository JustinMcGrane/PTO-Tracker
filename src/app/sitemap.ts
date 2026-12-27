import type { MetadataRoute } from "next";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

const PUBLIC_PATHS = [
  "",
  "/pricing",
  "/compare",
  "/demo",
  "/pto-tracker-template",
  "/timetastic-alternative",
  "/vacation-tracker-alternative",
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
  "/public-holidays-2027",
  "/about",
  "/privacy",
  "/terms",
];

// lastModified is left out on purpose: stamping every URL with the build time
// tells Google nothing and teaches it to ignore the field.
export default function sitemap(): MetadataRoute.Sitemap {
  return PUBLIC_PATHS.map((path) => ({
    url: `${siteUrl}${path}`,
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
