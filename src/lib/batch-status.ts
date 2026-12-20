import type { Batch } from "@/types/batch";

export type OrderBlockReason = "closed" | "soldOut" | "harvestPassed";

// why a batch cannot be ordered right now (null means it can)
export function getOrderBlockReason(batch: Batch): OrderBlockReason | null {
  if (batch.status !== "open") {
    return "closed";
  }
  if (batch.availableKg <= 0) {
    return "soldOut";
  }
  if (new Date(batch.harvestDate).getTime() <= Date.now()) {
    return "harvestPassed";
  }
  return null;
}
