import type { FarmRating } from "@/types/batch";

export interface Review {
  _id: string;
  orderId: string;
  batchId: string;
  farmName: string;
  buyerName: string;
  rating: number;
  comment: string;
  createdAt: string;
}
export interface ReviewsResponse {
  success: boolean;
  reviews: Review[];
  farmRating: FarmRating;
}
