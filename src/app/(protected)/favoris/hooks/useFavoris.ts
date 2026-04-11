"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { apiClient } from "@/lib/api-client";
import { redirectToLoginWithReturn, isFavoriteAuthError, setArtisanFavorite } from "@/lib/favorite-artisans";
import type { ApiListResponse, PublicArtisan, PublicCategory } from "@/types/public-services";

export interface ViewerProfile {
  id: number;
  username: string;
  email: string;
  names: string;
  avatar: string;
  address?: string;
}

export type FavoriteSortMode =
  | "recent"
  | "rating_desc"
  | "price_asc"
  | "price_desc"
  | "name_asc";

export interface FavoriteFilters {
  q?: string;
  categoryId?: number;
  minPrice?: string;
  maxPrice?: string;
  minRating?: string;
  location?: string;
  sort: FavoriteSortMode;
  page: number;
  limit: number;
}

interface FavoritesResponse extends ApiListResponse<PublicArtisan> {
  page?: number;
  limit?: number;
  count?: number;
}

interface ProfileResponse {
  status: string;
  user: ViewerProfile;
}

interface CreateOrderPayload {
  partnerId: number;
  address: string;
  notes: string;
  scheduledAt: string;
  totalPrice: number;
  geoLocation?: string;
}

const DEFAULT_LIMIT = 6;

function filtersFromSearchParams(searchParams: URLSearchParams): FavoriteFilters {
  const categoryId = searchParams.get("category_id");

  return {
    q: searchParams.get("q") || undefined,
    categoryId: categoryId ? parseInt(categoryId, 10) : undefined,
    minPrice: searchParams.get("min_price") || undefined,
    maxPrice: searchParams.get("max_price") || undefined,
    minRating: searchParams.get("min_rating") || undefined,
    location: searchParams.get("location") || undefined,
    sort: (searchParams.get("sort") as FavoriteSortMode) || "recent",
    page: Math.max(1, parseInt(searchParams.get("page") ?? "1", 10) || 1),
    limit: Math.max(1, parseInt(searchParams.get("limit") ?? String(DEFAULT_LIMIT), 10) || DEFAULT_LIMIT),
  };
}

function filtersToSearchParams(filters: FavoriteFilters): URLSearchParams {
  const params = new URLSearchParams();

  if (filters.q?.trim()) params.set("q", filters.q.trim());
  if (filters.categoryId) params.set("category_id", String(filters.categoryId));
  if (filters.minPrice?.trim()) params.set("min_price", filters.minPrice.trim());
  if (filters.maxPrice?.trim()) params.set("max_price", filters.maxPrice.trim());
  if (filters.minRating?.trim()) params.set("min_rating", filters.minRating.trim());
  if (filters.location?.trim()) params.set("location", filters.location.trim());
  if (filters.sort && filters.sort !== "recent") params.set("sort", filters.sort);
  if (filters.page > 1) params.set("page", String(filters.page));
  if (filters.limit !== DEFAULT_LIMIT) params.set("limit", String(filters.limit));

  return params;
}

function mergeUniqueArtisans(existing: PublicArtisan[], incoming: PublicArtisan[]) {
  const byId = new Map<number, PublicArtisan>();

  existing.forEach((artisan) => byId.set(artisan.id, artisan));
  incoming.forEach((artisan) => byId.set(artisan.id, artisan));

  return Array.from(byId.values());
}

function getErrorMessage(error: unknown, fallback: string) {
  if (error && typeof error === "object" && "message" in error) {
    return String((error as { message?: unknown }).message || fallback);
  }

  return fallback;
}

export function useFavoris() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const filters = filtersFromSearchParams(searchParams);

  const [profile, setProfile] = useState<ViewerProfile | null>(null);
  const [categories, setCategories] = useState<PublicCategory[]>([]);
  const [artisans, setArtisans] = useState<PublicArtisan[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [pageError, setPageError] = useState<string | null>(null);
  const [favoriteBusy, setFavoriteBusy] = useState<Record<number, boolean>>({});
  const [bookingBusy, setBookingBusy] = useState(false);
  const [total, setTotal] = useState(0);

  const setFilters = useCallback((patch: Partial<FavoriteFilters>) => {
    const next = filtersToSearchParams({ ...filters, ...patch });
    const qs = next.toString();
    router.push(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  }, [filters, pathname, router]);

  const clearFilters = useCallback(() => {
    router.push(pathname, { scroll: false });
  }, [pathname, router]);

  const loadMore = useCallback(() => {
    if (loadingMore) {
      return;
    }
    setFilters({ page: filters.page + 1 });
  }, [filters.page, loadingMore, setFilters]);

  useEffect(() => {
    let mounted = true;

    apiClient.get<ProfileResponse>("/api/user/")
      .then((res) => {
        if (mounted) {
          setProfile(res.data.user);
        }
      })
      .catch(() => {
        if (mounted) {
          setProfile(null);
        }
      });

    apiClient.get<ApiListResponse<PublicCategory>>("/api/public/category")
      .then((res) => {
        if (mounted) {
          setCategories(res.data.data ?? []);
        }
      })
      .catch(() => {
        if (mounted) {
          setCategories([]);
        }
      });

    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    let mounted = true;
    const requestPage = filters.page;

    setPageError(null);
    if (requestPage > 1) {
      setLoadingMore(true);
    } else {
      setLoading(true);
    }

    const params: Record<string, string | number> = {
      page: filters.page,
      limit: filters.limit,
      sort: filters.sort,
    };

    if (filters.q?.trim()) params.q = filters.q.trim();
    if (filters.categoryId) params.category_id = filters.categoryId;
    if (filters.minPrice?.trim()) params.min_price = filters.minPrice.trim();
    if (filters.maxPrice?.trim()) params.max_price = filters.maxPrice.trim();
    if (filters.minRating?.trim()) params.min_rating = filters.minRating.trim();
    if (filters.location?.trim()) params.location = filters.location.trim();

    apiClient.get<FavoritesResponse>("/api/favorites/artisans", { params })
      .then((res) => {
        if (!mounted) return;

        const nextItems = res.data.data ?? [];
        setArtisans((prev) => requestPage > 1 ? mergeUniqueArtisans(prev, nextItems) : nextItems);
        setTotal(res.data.total ?? 0);
      })
      .catch((error) => {
        if (!mounted) return;
        setPageError(getErrorMessage(error, "Impossible de charger vos favoris."));
        if (requestPage === 1) {
          setArtisans([]);
          setTotal(0);
        }
      })
      .finally(() => {
        if (!mounted) return;
        setLoading(false);
        setLoadingMore(false);
      });

    return () => {
      mounted = false;
    };
  }, [searchParams, filters.page, filters.limit, filters.sort, filters.q, filters.categoryId, filters.minPrice, filters.maxPrice, filters.minRating, filters.location]);

  const removeFavorite = useCallback(async (artisanId: number) => {
    const previous = artisans;
    const previousTotal = total;

    setFavoriteBusy((prev) => ({ ...prev, [artisanId]: true }));
    setArtisans((prev) => prev.filter((artisan) => artisan.id !== artisanId));
    setTotal((prev) => Math.max(0, prev - 1));

    try {
      await setArtisanFavorite(artisanId, false);
    } catch (error) {
      setArtisans(previous);
      setTotal(previousTotal);

      if (isFavoriteAuthError(error)) {
        redirectToLoginWithReturn();
      }

      throw new Error(getErrorMessage(error, "Impossible de retirer ce favori."));
    } finally {
      setFavoriteBusy((prev) => {
        const next = { ...prev };
        delete next[artisanId];
        return next;
      });
    }
  }, [artisans, total]);

  const createBooking = useCallback(async (payload: CreateOrderPayload) => {
    if (payload.totalPrice <= 0) {
      throw new Error("Veuillez renseigner un budget valide.");
    }

    const scheduledAtUnix = payload.scheduledAt
      ? Math.floor(new Date(payload.scheduledAt).getTime() / 1000)
      : 0;

    setBookingBusy(true);
    try {
      await apiClient.post("/api/orders/", {
        body: {
          partner_id: payload.partnerId,
          address: payload.address.trim(),
          notes: payload.notes.trim(),
          geo_location: payload.geoLocation?.trim() ?? "",
          scheduled_at: Number.isFinite(scheduledAtUnix) ? scheduledAtUnix : 0,
          total_price: payload.totalPrice,
        },
      });
      // Navigate to dashboard reservations page to show the new booking
      setTimeout(() => {
        router.push("/espace-client/reservations");
      }, 1500);
    } catch (error) {
      throw new Error(getErrorMessage(error, "Impossible de creer cette reservation."));
    } finally {
      setBookingBusy(false);
    }
  }, [router]);

  const hasMore = artisans.length < total;
  const activeFiltersCount = useMemo(() => {
    return [
      filters.categoryId,
      filters.minPrice?.trim(),
      filters.maxPrice?.trim(),
      filters.minRating?.trim(),
      filters.location?.trim(),
    ].filter(Boolean).length;
  }, [filters.categoryId, filters.minPrice, filters.maxPrice, filters.minRating, filters.location]);

  return {
    profile,
    categories,
    artisans,
    filters,
    loading,
    loadingMore,
    pageError,
    total,
    hasMore,
    favoriteBusy,
    bookingBusy,
    activeFiltersCount,
    setFilters,
    clearFilters,
    loadMore,
    removeFavorite,
    createBooking,
  };
}
