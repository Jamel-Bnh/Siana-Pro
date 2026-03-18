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
  avatar: string;
  specialty: string;
  rating: number;
  reviews: number;
}

export interface ApiListResponse<T> {
  status: string;
  data: T[];
}