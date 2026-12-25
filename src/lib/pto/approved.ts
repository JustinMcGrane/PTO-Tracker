import type { TimeOffRequest } from "@prisma/client";
import type { VacationImpact } from "./types";

type RequestImpact = Pick<TimeOffRequest, "bucketId" | "status" | "startDate" | "hoursRequiredMinutes">;

export function approvedForBucket(requests: readonly RequestImpact[], bucketId: string): VacationImpact[] {
  return requests
    .filter((request) => request.status === "APPROVED" && request.bucketId === bucketId)
    .map(({ startDate, hoursRequiredMinutes }) => ({ startDate, hoursRequiredMinutes }));
}
