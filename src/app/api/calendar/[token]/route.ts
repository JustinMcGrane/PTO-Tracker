import { NextResponse } from "next/server";
import { getOrganizationByCalendarToken, listApprovedRequestsInRange } from "@/lib/pto/queries";
import { addDaysUTC } from "@/lib/pto/date-utils";
import { buildIcsCalendar } from "@/lib/ical";

const SIX_MONTHS_MS = 180 * 86_400_000;
const ONE_YEAR_MS = 365 * 86_400_000;

/** Public (token-authenticated, no login) read-only iCal feed of an org's
 * approved time off, for subscribing in Google Calendar/Outlook/Apple
 * Calendar. The token is a capability secret, not tied to any one user. */
export async function GET(_request: Request, { params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const organization = await getOrganizationByCalendarToken(token);
  if (!organization) {
    return new NextResponse("Not found", { status: 404 });
  }

  const now = new Date();
  const requests = await listApprovedRequestsInRange(
    organization.id,
    new Date(now.getTime() - SIX_MONTHS_MS),
    new Date(now.getTime() + ONE_YEAR_MS)
  );

  const ics = buildIcsCalendar(
    `${organization.name} — Time Off`,
    requests.map((request) => ({
      uid: request.id,
      summary: `${request.member.user.email.split("@")[0]} — ${request.name}`,
      startDate: request.startDate,
      endDateExclusive: addDaysUTC(request.endDate, 1),
    }))
  );

  return new NextResponse(ics, {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": 'attachment; filename="easytimeoff.ics"',
      "Cache-Control": "private, max-age=1800",
    },
  });
}
