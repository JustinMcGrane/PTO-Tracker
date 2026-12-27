"use server";
import { siteOrigin } from "./runtime-urls";

import { redirect } from "next/navigation";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { source } from "@/lib/metrics";
import { record } from "@/lib/record-metric";
import { safeNextPath } from "@/lib/safe-next-path";

const credentialsSchema = z.object({
  email: z.string().email("Enter a valid email address."),
  password: z.string().min(8, "Password must be at least 8 characters."),
});

export type AuthActionState = { error: string | null; needsConfirmation?: boolean };

function safeNextPathFromForm(formData: FormData): string | null {
  return safeNextPath(formData.get("next"));
}

export async function signIn(_prevState: AuthActionState, formData: FormData): Promise<AuthActionState> {
  const parsed = credentialsSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid input." };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword(parsed.data);
  if (error) {
    return { error: "Incorrect email or password." };
  }

  redirect(safeNextPathFromForm(formData) ?? "/dashboard");
}

export async function signUp(_prevState: AuthActionState, formData: FormData): Promise<AuthActionState> {
  const parsed = credentialsSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid input." };
  }

  const next = safeNextPathFromForm(formData);
  const callbackUrl = new URL("/auth/callback", siteOrigin(process.env.VERCEL_ENV, process.env.NEXT_PUBLIC_SITE_URL));
  if (next) callbackUrl.searchParams.set("next", next);

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp({
    email: parsed.data.email,
    password: parsed.data.password,
    options: {
      emailRedirectTo: callbackUrl.toString(),
    },
  });
  if (error) {
    return { error: error.message };
  }

  // An accepted signup may still require email confirmation.
  if (!next && data.user?.identities?.length) {
    record("signup_accepted", source.safeParse(formData.get("source")).data ?? "direct");
  }

  // If email confirmation is required, there's no session yet — the user
  // continues once they click the link in their inbox (handled by
  // /auth/callback, which reads the same `next`). Otherwise there's
  // already a session; go straight on. An invite link's `next` takes the
  // user back to accept it; a fresh org signup defaults to billing.
  if (!data.session) {
    return { error: null, needsConfirmation: true };
  }

  redirect(next ?? "/dashboard/billing");
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/");
}
