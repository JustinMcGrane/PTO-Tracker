import { SEAT_PRICE } from "@/lib/plan";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export function SoftwareAppJsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Easy Time Off",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    url: siteUrl,
    description:
      "Leave management software for small teams: track PTO accrual, approve time-off requests, and see every employee's balance in one place.",
    offers: {
      "@type": "Offer",
      price: String(SEAT_PRICE.monthly),
      priceCurrency: "USD",
    },
  };

  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
  );
}
