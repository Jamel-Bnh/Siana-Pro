"use client";

import { useEffect, useState } from "react";
import { apiClient } from "@/lib/api-client";
import type {
  ApiListResponse,
  PublicArtisan,
  PublicCategory,
  PublicService,
} from "@/types/public-services";

export function useArtisans() {
  const [artisans, setArtisans] = useState<PublicArtisan[]>([]);
  const [services, setServices] = useState<PublicService[]>([]);
  const [categories, setCategories] = useState<PublicCategory[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    async function fetchData() {
      try {
        const [artisansRes, categoriesRes, servicesRes] = await Promise.all([
          apiClient.get<ApiListResponse<PublicArtisan>>("/api/public/artisans/top", {
            params: { limit: 50 },
          }),
          apiClient.get<ApiListResponse<PublicCategory>>("/api/public/category"),
          apiClient.get<ApiListResponse<PublicService>>("/api/public/services"),
        ]);

        if (!mounted) return;

        setArtisans(artisansRes.data.data ?? []);
        setCategories(categoriesRes.data.data ?? []);
        setServices(servicesRes.data.data ?? []);
      } catch {
        if (!mounted) return;
        setArtisans([]);
        setCategories([]);
        setServices([]);
      } finally {
        if (mounted) setLoading(false);
      }
    }

    fetchData();

    return () => {
      mounted = false;
    };
  }, []);

  return { artisans, services, categories, loading };
}