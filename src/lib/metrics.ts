import { z } from "zod";

export const source = z.enum(["pto","accrual","payout","working-days","template","demo","timetastic","vacation-tracker","direct"]);
export type Source = z.infer<typeof source>;
export const interaction = z.object({
  name: z.enum(["calculator_viewed","calculator_completed","signup_clicked","template_download_clicked","demo_used"]),
  calculator: source,
}).strict();
