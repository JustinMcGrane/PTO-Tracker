import "server-only";

/**
 * Posts to a Slack/Teams "Incoming Webhook" URL, which an admin pastes in
 * from their own workspace — no app install, OAuth, or bot token needed on
 * either side. Both platforms accept a plain `{ text }` payload for a
 * simple message. Best-effort: a failure here never breaks the action that
 * triggered it, matching `sendEmail`'s "safe no-op" pattern.
 */
async function postToWebhook(url: string, text: string): Promise<void> {
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text }),
    });
    if (!response.ok) {
      console.error("[chat-notify] webhook returned", response.status);
    }
  } catch (error) {
    console.error("[chat-notify] send failed", error);
  }
}

export async function notifyChat(
  webhooks: { slackWebhookUrl: string | null; teamsWebhookUrl: string | null },
  text: string
): Promise<void> {
  await Promise.all(
    [webhooks.slackWebhookUrl, webhooks.teamsWebhookUrl]
      .filter((url): url is string => Boolean(url))
      .map((url) => postToWebhook(url, text))
  );
}
