import { expect, test } from "vitest";
import { prismaUrl, siteOrigin } from "./runtime-urls";

test("transaction pool avoids prepared statement reuse and preserves SSL", () => {
  const url = new URL(prismaUrl("postgres://user:pass@localhost:6543/test?sslmode=require&pgbouncer=false")!);
  expect(url.searchParams.get("pgbouncer")).toBe("true");
  expect(url.searchParams.get("sslmode")).toBe("require");
  expect(prismaUrl(url.href)).toBe(url.href);
});
test("direct database stays untouched", () => {
  const direct = "postgresql://localhost:5432/test";
  expect(prismaUrl(direct)).toBe(direct);
  expect(prismaUrl()).toBeUndefined();
});
test("production callback never targets localhost", () => {
  expect(siteOrigin("production","http://localhost:3000")).toBe("https://www.easytimeoff.com");
  expect(siteOrigin("development")).toBe("http://localhost:3000");
});
