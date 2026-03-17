"use client";

import { useEffect, useState } from "react";
import { apiClient } from "@/lib/api-client";
import type {
  ApiListResponse,
  PublicArtisan,
  PublicCategory,
} from "@/types/public-services";

export function useArtisans() {
  const [artisans, setArtisans] = useState<PublicArtisan[]>([]);
  const [categories, setCategories] = useState<PublicCategory[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    async function fetchData() {
      try {
        const [artisansRes, categoriesRes] = await Promise.all([
          apiClient.get<ApiListResponse<PublicArtisan>>("/api/public/artisans/top", {
            params: { limit: 12 },
          }),
          apiClient.get<ApiListResponse<PublicCategory>>("/api/public/category"),
        ]);

        if (!mounted) return;

        setArtisans(artisansRes.data.data ?? []);
        setCategories(categoriesRes.data.data ?? []);
      } catch {
        if (!mounted) return;
        setArtisans([]);
        setCategories([]);
      } finally {
        if (mounted) setLoading(false);
      }
    }

    fetchData();

    return () => {
      mounted = false;
    };
  }, []);

  return { artisans, categories, loading };
}