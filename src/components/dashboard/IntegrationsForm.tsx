"use client";

import { useActionState } from "react";
import { updateIntegrations, type ActionState } from "@/app/dashboard/actions";
import { Button } from "@/components/ui/Button";
import { FieldGroup, HelpText, Input, Label } from "@/components/ui/Field";

const initialState: ActionState = { error: null };

export function IntegrationsForm({
  defaults,
}: {
  defaults: { slackWebhookUrl: string; teamsWebhookUrl: string };
}) {
  const [state, formAction, isPending] = useActionState(updateIntegrations, initialState);

  return (
    <form action={formAction} className="space-y-1">
      <FieldGroup>
        <Label htmlFor="slackWebhookUrl">Slack incoming webhook URL</Label>
        <Input
          id="slackWebhookUrl"
          name="slackWebhookUrl"
          type="url"
          placeholder="https://hooks.slack.com/services/…"
          defaultValue={defaults.slackWebhookUrl}
        />
        <HelpText>
          In Slack, add the &quot;Incoming Webhooks&quot; app to a channel and paste the URL it gives
          you here.
        </HelpText>
      </FieldGroup>

      <FieldGroup>
        <Label htmlFor="teamsWebhookUrl">Microsoft Teams webhook URL</Label>
        <Input
          id="teamsWebhookUrl"
          name="teamsWebhookUrl"
          type="url"
          placeholder="https://….webhook.office.com/…"
          defaultValue={defaults.teamsWebhookUrl}
        />
        <HelpText>
          In Teams, add an &quot;Incoming Webhook&quot; connector to a channel and paste the URL it
          gives you here.
        </HelpText>
      </FieldGroup>

      {state.error && <p className="mb-4 text-sm text-red-600">{state.error}</p>}
      {state.success && <p className="mb-4 text-sm text-brand-700">Saved.</p>}

      <Button type="submit" disabled={isPending}>
        {isPending ? "Saving…" : "Save"}
      </Button>
    </form>
  );
}
