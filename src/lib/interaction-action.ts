"use server";
import { interaction } from "./metrics";
import { record } from "./record-metric";

export async function countInteraction(input: unknown) {
  const parsed = interaction.safeParse(input);
  if (parsed.success) record(parsed.data.name, parsed.data.calculator);
}
