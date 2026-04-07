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
  fallbackCategories,
  fallbackServiceByKey,
  normalizeText,
  resolveServiceKey,
  type CategoryWithKey,
  type ServiceCard,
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
        const [categoryResult, serviceResult] = await Promise.allSettled([
          apiClient.get<ApiListResponse<PublicCategory>>("/api/public/category"),
          apiClient.get<ApiListResponse<PublicService>>("/api/public/services"),
        ]);

        if (!mounted) return;

        const loadedCategories =
          categoryResult.status === "fulfilled" ? categoryResult.value.data.data ?? [] : [];
        const loadedServices =
          serviceResult.status === "fulfilled" ? serviceResult.value.data.data ?? [] : [];

        setCategories(loadedCategories);
        setServices(loadedServices);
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

  const categoriesToShow = useMemo<CategoryWithKey[]>(() => {
    const fallbackBySlug = new Map(
      fallbackCategories.map((fallbackCategory) => [fallbackCategory.slug, fallbackCategory]),
    );

    const mergedCategories = new Map<string, PublicCategory>();

    for (const fallbackCategory of fallbackCategories) {
      mergedCategories.set(fallbackCategory.slug, fallbackCategory);
    }

    for (const category of categories) {
      const fallbackCategory = fallbackBySlug.get(category.slug);
      mergedCategories.set(category.slug, {
        ...(fallbackCategory ?? category),
        ...category,
        icon: category.icon || fallbackCategory?.icon || "",
        image: category.image || fallbackCategory?.image || "",
        description: category.description || fallbackCategory?.description || "",
      });
    }

    return [...mergedCategories.values()]
      .sort((a, b) => a.position - b.position || a.name.localeCompare(b.name, "fr"))
      .map((category) => ({
        ...category,
        key: resolveServiceKey(`${category.slug} ${category.name}`),
      }));
  }, [categories]);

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

  const serviceByCategoryID = useMemo(() => {
    const mapped = new Map<number, PublicService>();
    for (const service of services) {
      if (!mapped.has(service.category_id)) {
        mapped.set(service.category_id, service);
      }
    }
    return mapped;
  }, [services]);

  const cards = useMemo<ServiceCard[]>(() => {
    return categoriesToShow.map((category) => {
      const service = serviceByCategoryID.get(category.id);
      const fallbackService = fallbackServiceByKey[category.key];
      const categoryDescription = category.description?.trim();
      const categoryImage = category.image?.trim();
      const categoryIcon = category.icon?.trim();

      return {
        categoryId: category.id,
        categoryName: category.name,
        serviceName: service?.name?.trim() || category.name || fallbackService.name,
        description:
          service?.description?.trim() ||
          categoryDescription ||
          fallbackService.description,
        image: categoryImage || categoryImages[category.key],
        icon: categoryIcon || categoryIcons[category.key],
      };
    });
  }, [categoriesToShow, serviceByCategoryID]);

  const filteredCards = useMemo(() => {
    const normalizedSearch = normalizeText(searchValue);
    const matchedSearchKey = normalizedSearch ? resolveServiceKey(normalizedSearch) : "autre";

    return cards.filter((card) => {
      const categoryMatch =
        selectedCategory === "all" ? true : card.categoryId === selectedCategory;

      if (!categoryMatch) {
        return false;
      }

      if (!normalizedSearch) {
        return true;
      }

      const cardKey = resolveServiceKey(`${card.categoryName} ${card.serviceName}`);

      if (matchedSearchKey !== "autre") {
        return cardKey === matchedSearchKey;
      }

      const haystack = normalizeText(`${card.categoryName} ${card.serviceName}`);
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