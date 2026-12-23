// Supavisor transaction mode changes backend connections between transactions.
// Prisma 6 must not reuse named prepared statements across those connections.
export function prismaUrl(raw?: string) {
  if (!raw) return undefined;
  const url = new URL(raw);
  if (url.port !== "6543" || !/^(?:postgres|postgresql):$/.test(url.protocol)) return raw;
  url.searchParams.set("pgbouncer", "true");
  return url.toString();
}

export function siteOrigin(environment?: string, configured?: string) {
  if (environment === "production") return "https://www.easytimeoff.com";
  return configured || "http://localhost:3000";
}
