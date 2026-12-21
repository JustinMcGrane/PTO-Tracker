/**
 * Returns `next` only if it's a same-site relative path (e.g. "/dashboard"),
 * otherwise null — so a post-login redirect can't be pointed at another site
 * ("//evil.com", "/\evil.com", "https://evil.com").
 */
export function safeNextPath(next: unknown): string | null {
  if (typeof next !== "string" || !next.startsWith("/")) return null;
  if (next.startsWith("//") || next.startsWith("/\\")) return null;
  // Control characters (tabs/newlines) are stripped by browsers and can turn
  // "/\t/evil.com" into "//evil.com".
  if (/[\u0000-\u001f\u007f]/.test(next)) return null;
  return next;
}
