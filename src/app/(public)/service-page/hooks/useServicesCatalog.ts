"use client";

import { useEffect, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

import { apiClient } from "@/lib/api-client";
import type {
  ApiListResponse,
  PublicCategory,
  PublicService,
} from "@/types/public-services";
import {
  categoryImages,
  categoryIcons,
  categoryLabels,
  fallbackCategories,
  fallbackServiceByKey,
  normalizeText,
  resolveServiceKey,
  type CategoryWithKey,
  type ServiceCard,
  type ServiceKey,
} from "../components/services-catalog";

export function useServicesCatalog() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [categories, setCategories] = useState<PublicCategory[]>([]);
  const [services, setServices] = useState<PublicService[]>([]);
  const [searchValue, setSearchValue] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<number | "all">("all");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    async function loadPublicData() {
      try {
        const [categoryRes, serviceRes] = await Promise.all([
          apiClient.get<ApiListResponse<PublicCategory>>("/api/public/category"),
          apiClient.get<ApiListResponse<PublicService>>("/api/public/services"),
        ]);

        if (!mounted) return;

        setCategories(categoryRes.data.data ?? []);
        setServices(serviceRes.data.data ?? []);
      } catch {
        if (!mounted) return;
        setCategories([]);
        setServices([]);
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    }

    loadPublicData();

    return () => {
      mounted = false;
    };
  }, []);

  const categoriesByKey = useMemo(() => {
    const mapped = new Map<ServiceKey, PublicCategory>();
    const ordered = [...categories].sort((a, b) => a.position - b.position);

    for (const category of ordered) {
      const key = resolveServiceKey(`${category.slug} ${category.name}`);
      if (!mapped.has(key)) {
        mapped.set(key, category);
      }
    }

    return mapped;
  }, [categories]);

  const categoriesToShow = useMemo<CategoryWithKey[]>(() => {
    return fallbackCategories.map((fallbackCategory) => {
      const key = resolveServiceKey(`${fallbackCategory.slug} ${fallbackCategory.name}`);
      const apiCategory = categoriesByKey.get(key);

      return {
        ...(apiCategory ?? fallbackCategory),
        key,
        name: categoryLabels[key],
      };
    });
  }, [categoriesByKey]);

  useEffect(() => {
    const categoryId = searchParams.get("category_id");

    if (!categoryId) {
      setSelectedCategory("all");
      return;
    }

    const parsedCategoryId = Number(categoryId);
    if (!Number.isFinite(parsedCategoryId)) {
      setSelectedCategory("all");
      return;
    }

    const exists = categoriesToShow.some((category) => category.id === parsedCategoryId);
    setSelectedCategory(exists ? parsedCategoryId : "all");
  }, [categoriesToShow, searchParams]);

  const serviceByKey = useMemo(() => {
    const mapped = new Map<ServiceKey, PublicService>();
    const categoriesById = new Map<number, PublicCategory>();

    for (const category of categories) {
      categoriesById.set(category.id, category);
    }

    for (const service of services) {
      const relatedCategory = categoriesById.get(service.category_id);
      const keySource = relatedCategory
        ? `${relatedCategory.slug} ${relatedCategory.name}`
        : `${service.category?.name ?? ""} ${service.name}`;
      const key = resolveServiceKey(keySource);

      if (!mapped.has(key)) {
        mapped.set(key, service);
      }
    }

    return mapped;
  }, [categories, services]);

  const cards = useMemo<ServiceCard[]>(() => {
    return categoriesToShow.map((category) => {
      const fallbackService = fallbackServiceByKey[category.key];
      const service = serviceByKey.get(category.key);

      return {
        categoryId: category.id,
        categoryName: category.name,
        serviceName: service?.name ?? fallbackService.name,
        description: service?.description?.trim() || fallbackService.description,
        image: categoryImages[category.key],
        icon: categoryIcons[category.key],
      };
    });
  }, [categoriesToShow, serviceByKey]);

  const filteredCards = useMemo(() => {
    const normalizedSearch = normalizeText(searchValue);

    return cards.filter((card) => {
      const categoryMatch =
        selectedCategory === "all" ? true : card.categoryId === selectedCategory;

      if (!categoryMatch) {
        return false;
      }

      if (!normalizedSearch) {
        return true;
      }

      const haystack = normalizeText(
        `${card.categoryName} ${card.serviceName} ${card.description}`,
      );
      return haystack.includes(normalizedSearch);
    });
  }, [cards, searchValue, selectedCategory]);

  function selectCategory(categoryId: number | "all") {
    setSelectedCategory(categoryId);

    const params = new URLSearchParams(searchParams.toString());
    if (categoryId === "all") {
      params.delete("category_id");
    } else {
      params.set("category_id", String(categoryId));
    }

    const queryString = params.toString();
    router.replace(queryString ? `${pathname}?${queryString}` : pathname, {
      scroll: false,
    });
  }

  return {
    loading,
    searchValue,
    setSearchValue,
    selectedCategory,
    selectCategory,
    categoriesToShow,
    filteredCards,
  };
}