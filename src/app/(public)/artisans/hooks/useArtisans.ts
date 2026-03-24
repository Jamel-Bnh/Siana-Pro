"use client";

import { useEffect, useState, useCallback } from "react";
import { apiClient } from "@/lib/api-client";
import type {
  ApiListResponse,
  PublicArtisan,
  PublicCategory,
} from "@/types/public-services";

export type ArtisanSortMode = "newest" | "rating_desc" | "price_asc" | "price_desc";

export interface ArtisanFilters {
  categoryId?: number;
  minPrice?: string;
  maxPrice?: string;
  minRating?: string;
  location?: string;
  sort: ArtisanSortMode;
  page: number;
  limit: number;
}

interface UseArtisansReturn {
  artisans: PublicArtisan[];
  categories: PublicCategory[];
  loading: boolean;
  total: number;
  totalPages: number;
  filters: ArtisanFilters;
  setFilters: React.Dispatch<React.SetStateAction<ArtisanFilters>>;
  clearFilters: () => void;
}

const DEFAULT_FILTERS: ArtisanFilters = {
  sort: "newest",
  page: 1,
  limit: 6,
};

export function useArtisans(): UseArtisansReturn {
  const [artisans, setArtisans] = useState<PublicArtisan[]>([]);
  const [categories, setCategories] = useState<PublicCategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);
  const [filters, setFilters] = useState<ArtisanFilters>(DEFAULT_FILTERS);

  // Fetch categories once on mount
  useEffect(() => {
    let mounted = true;
    apiClient
      .get<ApiListResponse<PublicCategory>>("/api/public/category")
      .then((res) => {
        if (mounted) setCategories(res.data.data ?? []);
      })
      .catch(() => {
        if (mounted) setCategories([]);
      });
    return () => { mounted = false; };
  }, []);

  // Fetch artisans whenever filters change
  useEffect(() => {
    let mounted = true;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLoading(true);

    const params: Record<string, string | number | boolean> = {
      page: filters.page,
      limit: filters.limit,
      sort: filters.sort,
    };

    if (filters.categoryId) params.category_id = filters.categoryId;
    if (filters.minPrice?.trim()) params.min_price = filters.minPrice.trim();
    if (filters.maxPrice?.trim()) params.max_price = filters.maxPrice.trim();
    if (filters.minRating?.trim()) params.min_rating = filters.minRating.trim();
    if (filters.location?.trim()) params.location = filters.location.trim();

    apiClient
      .get<ApiListResponse<PublicArtisan>>("/api/public/artisans", { params })
      .then((res) => {
        if (!mounted) return;
        setArtisans(res.data.data ?? []);
        setTotal(res.data.total ?? 0);
      })
      .catch(() => {
        if (!mounted) return;
        setArtisans([]);
        setTotal(0);
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });

    return () => { mounted = false; };
  }, [filters]);

  const clearFilters = useCallback(() => {
    setFilters(DEFAULT_FILTERS);
  }, []);

  const totalPages = Math.max(1, Math.ceil(total / filters.limit));

  return {
    artisans,
    categories,
    loading,
    total,
    totalPages,
    filters,
    setFilters,
    clearFilters,
  };
}