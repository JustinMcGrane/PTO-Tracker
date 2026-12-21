import "server-only";

export interface IcsEvent {
  uid: string;
  summary: string;
  /** Inclusive, date-only. */
  startDate: Date;
  /** Exclusive, date-only (the day after the last day of the event) — how
   * iCal represents all-day events, unlike this app's inclusive endDate. */
  endDateExclusive: Date;
}

function formatDateUTC(date: Date): string {
  const year = date.getUTCFullYear();
  const month = String(date.getUTCMonth() + 1).padStart(2, "0");
  const day = String(date.getUTCDate()).padStart(2, "0");
  return `${year}${month}${day}`;
}

function escapeText(text: string): string {
  // CRLF/CR are turned into an escaped newline too; a raw \r would end the
  // content line and let user text inject extra iCal properties.
  return text
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,")
    .replace(/\r\n|\r|\n/g, "\\n");
}

/** RFC 5545 requires folding lines longer than 75 octets, continued on the
 * next line with a leading space. */
function foldLine(line: string): string {
  if (line.length <= 75) return line;
  const chunks: string[] = [];
  let rest = line;
  while (rest.length > 75) {
    chunks.push(rest.slice(0, 75));
    rest = ` ${rest.slice(75)}`;
  }
  chunks.push(rest);
  return chunks.join("\r\n");
}

/** A minimal RFC 5545 calendar of all-day events — just enough for Google
 * Calendar/Outlook/Apple Calendar to subscribe to a team's approved time off. */
export function buildIcsCalendar(calendarName: string, events: IcsEvent[]): string {
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Easy Time Off//Team Calendar//EN",
    "CALSCALE:GREGORIAN",
    `X-WR-CALNAME:${escapeText(calendarName)}`,
  ];

  const stamp = `${formatDateUTC(new Date())}T000000Z`;
  for (const event of events) {
    lines.push(
      "BEGIN:VEVENT",
      `UID:${event.uid}@easytimeoff.com`,
      `DTSTAMP:${stamp}`,
      `DTSTART;VALUE=DATE:${formatDateUTC(event.startDate)}`,
      `DTEND;VALUE=DATE:${formatDateUTC(event.endDateExclusive)}`,
      `SUMMARY:${escapeText(event.summary)}`,
      "END:VEVENT"
    );
  }

  lines.push("END:VCALENDAR");
  return lines.map(foldLine).join("\r\n") + "\r\n";
}
