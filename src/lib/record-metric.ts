import { after } from "next/server";
import { prisma } from "./prisma";
import type { Source } from "./metrics";

type EventName = "calculator_viewed" | "calculator_completed" | "signup_clicked" |
  "template_download_clicked" | "demo_used" | "signup_accepted" |
  "premium_checkout_started" | "subscription_created";

// Never block an account or payment response on analytics. Skip preview and local traffic.
export function record(name: EventName, source: Source | "monthly" | "annual") {
  if (process.env.VERCEL_ENV !== "production") return;
  after(async () => {
    try {
      await prisma.$executeRaw`
        INSERT INTO eto_metrics.daily AS d (day_utc,event,source,total)
        VALUES ((now() AT TIME ZONE 'UTC')::date,${name},${source},1)
        ON CONFLICT (day_utc,event,source) DO UPDATE SET total=d.total+1
      `;
    } catch {
      console.warn("Daily metric unavailable");
    }
  });
}
