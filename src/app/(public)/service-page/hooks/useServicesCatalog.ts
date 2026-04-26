"use client";

import { useEffect, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

import { apiClient } from "@/lib/api-client";
import type {
  ApiListResponse,
  PublicCategory,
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
  const [searchValue, setSearchValue] = useState(() => searchParams.get("q")?.trim() || "");
  const [selectedCategory, setSelectedCategory] = useState<string | "all">("all");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    async function loadPublicData() {
      try {
        const [categoryResult] = await Promise.allSettled([
          apiClient.get<ApiListResponse<PublicCategory>>("/api/public/category"),
        ]);

        if (!mounted) return;

        const loadedCategories =
          categoryResult.status === "fulfilled" ? categoryResult.value.data.data ?? [] : [];

        setCategories(loadedCategories);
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

  const categoryBySlug = useMemo(() => {
    const mapped = new Map<string, CategoryWithKey>();
    for (const category of categoriesToShow) {
      mapped.set(category.slug, category);
    }
    return mapped;
  }, [categoriesToShow]);

  useEffect(() => {
    const categorySlug = searchParams.get("category_slug");

    if (!categorySlug) {
      setSelectedCategory("all");
      return;
    }

    const normalizedSlug = categorySlug.trim();
    if (!normalizedSlug) {
      setSelectedCategory("all");
      return;
    }

    const exists = categoryBySlug.has(normalizedSlug);
    setSelectedCategory(exists ? normalizedSlug : "all");
  }, [categoryBySlug, searchParams]);

  const cards = useMemo<ServiceCard[]>(() => {
    return categoriesToShow.map((category) => {
      const fallbackService = fallbackServiceByKey[category.key];
      const categoryDescription = category.description?.trim();
      const categoryImage = category.image?.trim();
      const categoryIcon = category.icon?.trim();

      return {
        categoryId: category.id,
        categoryKey: category.key,
        categorySlug: category.slug,
        categoryName: category.name,
        serviceName: category.name || fallbackService.name,
        description: categoryDescription || fallbackService.description,
        image: categoryImage || categoryImages[category.key],
        icon: categoryIcon || categoryIcons[category.key],
      };
    });
  }, [categoriesToShow]);

  const filteredCards = useMemo(() => {
    const normalizedSearch = normalizeText(searchValue);
    const matchedSearchKey = normalizedSearch ? resolveServiceKey(normalizedSearch) : "autre";

    return cards.filter((card) => {
      const categoryMatch =
        selectedCategory === "all" ? true : card.categorySlug === selectedCategory;

      if (!categoryMatch) {
        return false;
      }

      if (!normalizedSearch) {
        return true;
      }

      const cardKey = card.categoryKey;

      if (matchedSearchKey !== "autre") {
        return cardKey === matchedSearchKey;
      }

      const haystack = normalizeText(card.categoryName);
      return haystack.includes(normalizedSearch);
    });
  }, [cards, searchValue, selectedCategory]);

  function selectCategory(categorySlug: string | "all") {
    setSelectedCategory(categorySlug);

    const params = new URLSearchParams(searchParams.toString());
    if (categorySlug === "all") {
      params.delete("category_slug");
    } else {
      params.set("category_slug", categorySlug);
    }

    params.delete("category_id");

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