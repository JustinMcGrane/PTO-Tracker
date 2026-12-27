import { expect, test } from "vitest";
import { interaction, source } from "./metrics";

test("public events accept only explicit funnel labels", () => {
  for (const calculator of ["pto","accrual","payout","working-days"]) {
    expect(interaction.safeParse({ name: "calculator_viewed", calculator }).success).toBe(true);
  }
  expect(source.safeParse("free text").success).toBe(false);
  expect(interaction.safeParse({name:"calculator_completed",calculator:"pto",hours:10}).success).toBe(false);
});
test("the public action cannot record server-side conversions", () => {
  for (const name of ["subscription_created","premium_checkout_started","signup_accepted"]) {
    expect(interaction.safeParse({name, calculator:"pto"}).success).toBe(false);
  }
});
