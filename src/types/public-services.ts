export interface PublicCategory {
  id: number;
  name: string;
  slug: string;
  icon: string;
  image: string;
  description: string;
  position: number;
  status: string;
  color?: string;
}

export interface PublicServiceCategory {
  id: number;
  name: string;
}

export interface PublicService {
  id: number;
  name: string;
  category_id: number;
  category?: PublicServiceCategory;
  base_price: number;
  description: string;
  estimated_duration: string;
  cover_image: string;
  status: string;
  created_at?: number;
  updated_at?: number;
}

export interface PublicArtisan {
  id: number;
  name: string;
  slug: string;
  avatar?: string;
  specialty?: string;
  rating?: number;
  reviews?: number;
  location?: string;
  description?: string;
  cover_image?: string;
  portfolio_images?: string[];
  tags?: string[];
  experience_years?: number;
  insurance_provider?: string;
  identity_verified?: boolean;
  insurance_verified?: boolean;
  service_id?: number;
  base_price?: number;
  created_at?: number;
  updated_at?: number;
  is_favorite?: boolean;
  favorited_at?: number;
}

export type PublicPricingType = "par_heure" | "forfait" | "sur_devis" | "par_unite";

export interface PublicPricing {
  id: number;
  service_id: number;
  type: PublicPricingType;
  amount: number;
  description: string;
}

export interface ApiListResponse<T> {
  total: number;
  status: string;
  data: T[];
}
