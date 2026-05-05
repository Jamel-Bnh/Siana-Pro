import type { PublicArtisan } from "@/types/public-services";

export type ArtisanCardData = {
  id: number;
  name: string;
  avatar?: string;
  specialty: string;
  location?: string;
  rating: number;
  reviews: number;
  description: string;
  coverImage?: string;
  priceFrom: number;
  priceLabel: string;
  isFavorite: boolean;
};

export function mapArtisanToCardData(
  artisan: PublicArtisan,
  favoriteOverrides: Record<number, boolean>,
): ArtisanCardData {
  const specialty = artisan.specialty?.trim() || "Artisan";
  const priceFrom =
    typeof artisan.base_price === "number" && artisan.base_price > 0
      ? artisan.base_price
      : 0;

  return {
    id: artisan.id,
    name: artisan.name,
    avatar: artisan.avatar,
    specialty,
    location: artisan.location,
    rating: typeof artisan.rating === "number" ? artisan.rating : 0,
    reviews: typeof artisan.reviews === "number" ? Number(artisan.reviews) : 0,
    description:
      artisan.description?.trim() || getFallbackDescription(specialty),
    coverImage: artisan.cover_image,
    priceFrom,
    priceLabel: priceFrom > 0 ? "Tarif horaire des" : "Sur devis",
    isFavorite: favoriteOverrides[artisan.id] ?? Boolean(artisan.is_favorite),
  };
}

function getFallbackDescription(specialty?: string) {
  const s = specialty?.trim();
  return s
    ? `Expert en ${s.toLowerCase()} et depannage urgent.`
    : "Expert en installations et depannage urgent.";
}
