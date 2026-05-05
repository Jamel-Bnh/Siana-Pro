import type { ArtisanSortMode } from "./hooks/useArtisans";

export const SORT_OPTIONS: { label: string; value: ArtisanSortMode }[] = [
  { label: "Recemment ajoutes", value: "newest" },
  { label: "Meilleure note", value: "rating_desc" },
  { label: "Prix croissant", value: "price_asc" },
  { label: "Prix decroissant", value: "price_desc" },
];
