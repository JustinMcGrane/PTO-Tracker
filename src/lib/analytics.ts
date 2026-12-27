import { countInteraction } from "./interaction-action";
import type { interaction } from "./metrics";
import type { z } from "zod";

export function track(event: z.infer<typeof interaction>) {
  void countInteraction(event).catch(() => {});
}
