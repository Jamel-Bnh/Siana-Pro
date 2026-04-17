import type { PublicCategory } from "@/types/public-services";

export type PartnerProfileStatus = "active" | "inactive";

export type PartnerPricingType = "hour" | "m2" | "quote";

export type PartnerPricingItem = {
  id?: number;
  partner_id?: number;
  type: PartnerPricingType;
  amount: number;
  description: string;
};

export type ServiceSkill = {
  name: string;
  enabled: boolean;
};

export type PartnerArtisanProfile = {
  id?: number;
  partner_id?: number;
  category_id: number;
  category?: {
    id: number;
    name: string;
  };
  base_price: number;
  description: string;
  cover_image?: string;
  portfolio_images?: string[];
  tags: string[];
  intervention_zones?: string[];
  status: PartnerProfileStatus;
};

export type CategoriesResponse = {
  status: string;
  data: PublicCategory[];
};

export type PartnerProfileResponse = {
  status: string;
  data: PartnerArtisanProfile;
};

export type PartnerPricingResponse = {
  status: string;
  data: PartnerPricingItem[];
};

export type PartnerMeResponse = {
  status: string;
  user: {
    address?: string;
    delegation?: {
      name?: string;
      district?: {
        name?: string;
      };
    };
  };
};

export type ServiceFormState = {
  categoryId: string;
  basePrice: string;
  description: string;
  isActive: boolean;
  hourlyRate: string;
  m2Rate: string;
  quoteEnabled: boolean;
  quoteText: string;
  skills: ServiceSkill[];
  zones: string[];
  newZone: string;
  locationAddress: string;
  locationLabel: string;
};
