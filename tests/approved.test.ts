import { expect, test } from "vitest";
import { approvedForBucket } from "../src/lib/pto/approved";

const leave = { bucketId: "vacation", status: "APPROVED", startDate: new Date("2026-12-24T12:00:00Z"), hoursRequiredMinutes: 480 } as const;

test("vacation excludes sick leave and pending requests", () => {
  expect(approvedForBucket([leave, { ...leave, bucketId: "sick" }, { ...leave, status: "PENDING" }], "vacation"))
    .toEqual([{ startDate: leave.startDate, hoursRequiredMinutes: 480 }]);
});

test("future approved leave retains its date for projections", () => {
  const startDate = new Date("2027-02-01T12:00:00Z");
  expect(approvedForBucket([{ ...leave, startDate }], "vacation"))
    .toEqual([{ startDate, hoursRequiredMinutes: 480 }]);
});
