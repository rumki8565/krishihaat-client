import type { Batch } from "@/types/batch";
import type { Order } from "@/types/order";

export interface BatchOrdersResponse {
  success: boolean;
  batch: Batch;
  orders: Order[];
  summary: {
    totalOrders: number;
    kgSold: number;
    kgLeft: number;
    revenue: number;
  };
}
