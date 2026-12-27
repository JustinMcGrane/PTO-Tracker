"use client";
import Link from "next/link";
import { useSyncExternalStore } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { track } from "@/lib/analytics";
import type { Source } from "@/lib/metrics";

const key = "eto.calculator";
function subscribe(notify: () => void) {
  try {
    const raw = sessionStorage.getItem(key);
    if (!raw) return () => {};
    const delay = JSON.parse(raw).expires - Date.now();
    const timer = window.setTimeout(() => {
      if (sessionStorage.getItem(key) === raw) sessionStorage.removeItem(key);
      notify();
    }, Math.max(0, delay));
    return () => window.clearTimeout(timer);
  } catch { return () => {}; }
}

function snapshot(source: Source) {
  try {
    const item = JSON.parse(sessionStorage.getItem(key) ?? "null");
    if (item?.source !== source || !(item.expires > Date.now()) || typeof item.summary !== "string") return null;
    return item.summary.slice(0, 300) as string;
  } catch { return null; }
}

export function TeamLink({ source, summary }: { source: Source; summary?: string }) {
  return <ButtonLink size="sm" href={"/signup?from=" + source} onClick={() => {
    try {
      sessionStorage.removeItem(key);
      if (summary) sessionStorage.setItem(key, JSON.stringify({ source, summary, expires: Date.now() + 900000 }));
    } catch { /* Storage is optional. */ }
    track({ name: "signup_clicked", calculator: source });
  }}>Set up team tracking</ButtonLink>;
}

export function CalculatorNext({ source, summary, download = summary }: {
  source: Source; summary: string; download?: string;
}) {
  return (
    <div className="mt-6 space-y-4 text-center text-sm text-ink-600">
      <a className="font-medium text-brand-800 underline underline-offset-4"
        href={"data:text/plain;charset=utf-8," + encodeURIComponent("Easy Time Off · Estimate\n" + download + "\nwww.easytimeoff.com")}
        download={"easy-time-off-" + source + ".txt"}>Download my estimate</a>
      <p>No account needed. For ongoing tracking, use the{" "}
        <Link className="underline" href="/pto-tracker-template">free spreadsheet</Link>.</p>
      <div className="border-t border-ink-200 pt-4">
        <p className="mb-3">Managing leave for a team? Review your estimate on the next page.</p>
        <TeamLink source={source} summary={summary} />
      </div>
    </div>
  );
}

export function Estimate({ source }: { source: Source }) {
  const summary = useSyncExternalStore(subscribe, () => snapshot(source), () => null);
  if (!summary) return null;
  return <aside className="mb-4 rounded-xl bg-brand-50 p-4 text-sm text-brand-900">
    <strong>Your estimate</strong>
    <p className="my-2 whitespace-pre-line">{summary}</p>
    For reference in this tab only. Set your team policy separately after signup.
  </aside>;
}

export function DownloadTemplate() {
  return <a href="/pto-tracker.xlsx" download className="inline-block rounded-full bg-brand-700 px-5 py-3 font-medium text-white"
    onClick={() => track({ name: "template_download_clicked", calculator: "template" })}>Download free Excel tracker</a>;
}
