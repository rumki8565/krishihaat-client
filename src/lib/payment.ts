const OBJECT_ID = /^[a-f0-9]{24}$/i;

// the "back to the batch" link; an unknown id goes to the batch list
export function getBatchHref(batchId: string): string {
  return OBJECT_ID.test(batchId) ? `/batches/${batchId}` : "/batches";
}
