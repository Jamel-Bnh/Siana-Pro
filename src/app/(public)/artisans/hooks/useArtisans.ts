"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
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
  setFilters: (patch: Partial<ArtisanFilters>) => void;
  clearFilters: () => void;
}

const DEFAULT_LIMIT = 6;

// Read filter state from URL search params
function filtersFromSearchParams(searchParams: URLSearchParams): ArtisanFilters {
  const categoryId = searchParams.get("category_id");
  const minPrice   = searchParams.get("min_price")  || undefined;
  const maxPrice   = searchParams.get("max_price")  || undefined;
  const minRating  = searchParams.get("min_rating") || undefined;
  const location   = searchParams.get("location")   || undefined;
  const sort       = (searchParams.get("sort") as ArtisanSortMode) || "newest";
  const page       = Math.max(1, parseInt(searchParams.get("page")  ?? "1", 10) || 1);
  const limit      = Math.max(1, parseInt(searchParams.get("limit") ?? String(DEFAULT_LIMIT), 10) || DEFAULT_LIMIT);

  return {
    ...(categoryId ? { categoryId: parseInt(categoryId, 10) } : {}),
    minPrice,
    maxPrice,
    minRating,
    location,
    sort,
    page,
    limit,
  };
}

// Serialize filters → URLSearchParams, omitting defaults to keep URLs clean
function filtersToSearchParams(filters: ArtisanFilters): URLSearchParams {
  const params = new URLSearchParams();

  if (filters.categoryId)                   params.set("category_id", String(filters.categoryId));
  if (filters.minPrice?.trim())             params.set("min_price",   filters.minPrice.trim());
  if (filters.maxPrice?.trim())             params.set("max_price",   filters.maxPrice.trim());
  if (filters.minRating?.trim())            params.set("min_rating",  filters.minRating.trim());
  if (filters.location?.trim())             params.set("location",    filters.location.trim());
  if (filters.sort && filters.sort !== "newest") params.set("sort",   filters.sort);
  if (filters.page > 1)                     params.set("page",        String(filters.page));
  if (filters.limit !== DEFAULT_LIMIT)      params.set("limit",       String(filters.limit));

  return params;
}

export function useArtisans(): UseArtisansReturn {
  const router       = useRouter();
  const pathname     = usePathname();
  const searchParams = useSearchParams();

  const [artisans,   setArtisans]   = useState<PublicArtisan[]>([]);
  const [categories, setCategories] = useState<PublicCategory[]>([]);
  const [loading,    setLoading]    = useState(true);
  const [total,      setTotal]      = useState(0);

  // URL is the single source of truth for filters
  const filters = filtersFromSearchParams(searchParams);

  // Push new URL when any filter changes
  const setFilters = useCallback(
    (patch: Partial<ArtisanFilters>) => {
      const next = filtersToSearchParams({ ...filters, ...patch });
      const qs   = next.toString();
      router.push(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [searchParams, pathname, router]
  );

  const clearFilters = useCallback(() => {
    router.push(pathname, { scroll: false });
  }, [pathname, router]);

  // Fetch categories once
  useEffect(() => {
    let mounted = true;
    apiClient
      .get<ApiListResponse<PublicCategory>>("/api/public/category")
      .then((res)  => { if (mounted) setCategories(res.data.data ?? []); })
      .catch(()    => { if (mounted) setCategories([]); });
    return () => { mounted = false; };
  }, []);

  // Fetch artisans whenever the URL (= filters) changes
  useEffect(() => {
    let mounted = true;
    setLoading(true);

    const params: Record<string, string | number | boolean> = {
      page:  filters.page,
      limit: filters.limit,
      sort:  filters.sort,
    };

    if (filters.categoryId)        params.category_id = filters.categoryId;
    if (filters.minPrice?.trim())  params.min_price   = filters.minPrice.trim();
    if (filters.maxPrice?.trim())  params.max_price   = filters.maxPrice.trim();
    if (filters.minRating?.trim()) params.min_rating  = filters.minRating.trim();
    if (filters.location?.trim())  params.location    = filters.location.trim();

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
      .finally(() => { if (mounted) setLoading(false); });

    return () => { mounted = false; };
  // searchParams changing = URL changed = filters changed → re-fetch
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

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