export type PartnerRequestStatus = "pending" | "approved" | "rejected";

export interface PartnerRequestCategory {
  id: number;
  name: string;
}

export interface PartnerRequestUser {
  id: number;
  username: string;
}

export interface PartnerRequestData {
  id: number;
  user_id: number;
  user?: PartnerRequestUser;
  category_id: number;
  category?: PartnerRequestCategory;
  base_price: number;
  description: string;
  cover_image: string;
  portfolio_images: string[];
  tags: string[];
  experience_years: number;
  patente_document: string;
  cin_front: string;
  cin_back: string;
  verification_status: PartnerRequestStatus;
  admin_note?: string;
  reviewed_at?: number;
  created_at: number;
  updated_at: number;
}
