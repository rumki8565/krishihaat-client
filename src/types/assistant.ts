export interface RecommendedBatch {
  _id: string;
  title: string;
  image: string;
  cropName: string;
  category: string;
  district: string;
  harvestDate: string;
  pricePerKg: number;
  availableKg: number;
  minOrderKg: number;
  deliveryCharge: number;
  farmName: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "model";
  text: string;
  batches?: RecommendedBatch[];
}

export interface ChatResponse {
  success: boolean;
  reply: string;
  batches: RecommendedBatch[];
}
