import "server-only";
import { Resend } from "resend";

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;
const FROM = process.env.EMAIL_FROM ?? "Easy Time Off <notifications@easytimeoff.com>";

/**
 * Best-effort transactional email. No-ops (with a dev-console log) when
 * RESEND_API_KEY isn't set, so local/dev/test environments never need a
 * real provider, and a failed send never breaks the action that triggered
 * it — matches the `track()` analytics stub's "safe no-op until wired up"
 * pattern.
 */
export async function sendEmail(to: string | string[], subject: string, text: string): Promise<void> {
  if (!resend) {
    if (process.env.NODE_ENV === "development") {
      console.debug("[email] (RESEND_API_KEY not set, skipped)", { to, subject });
    }
    return;
  }

  try {
    await resend.emails.send({ from: FROM, to, subject, text });
  } catch (error) {
    console.error("[email] send failed", error);
  }
}
