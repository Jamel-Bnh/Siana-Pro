"use client";

import { useEffect, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

import { apiClient } from "@/lib/api-client";
import type { ApiListResponse, PublicCategory } from "@/types/public-services";

export type CategoryWithKey = PublicCategory & {
  key: string;
};

export type ServiceCard = {
  categoryId: number;
  categoryKey: string;
  categorySlug: string;
  categoryName: string;
  description: string;
  image: string;
  icon: string;
};

function normalizeText(value: string) {
  return value
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .trim();
}

export function useServicesCatalog() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [categories, setCategories] = useState<PublicCategory[]>([]);
  const [searchValue, setSearchValue] = useState(
    () => searchParams.get("q")?.trim() || "",
  );
  const [selectedCategory, setSelectedCategory] = useState<string | "all">(
    "all",
  );
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    async function loadPublicData() {
      try {
        const [categoryResult] = await Promise.allSettled([
          apiClient.get<ApiListResponse<PublicCategory>>(
            "/api/public/category",
          ),
        ]);

        if (!mounted) return;

        const loadedCategories =
          categoryResult.status === "fulfilled"
            ? (categoryResult.value.data.data ?? [])
            : [];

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
    return categories
      .filter((category) => category.status === "active")
      .sort(
        (a, b) => a.position - b.position || a.name.localeCompare(b.name, "fr"),
      )
      .map((category) => ({
        ...category,
        key: category.slug,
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
      return {
        categoryId: category.id,
        categoryKey: category.key,
        categorySlug: category.slug,
        categoryName: category.name,
        description: category.description?.trim() || "",
        image: category.image?.trim() || "",
        icon: category.icon?.trim() || "",
      };
    });
  }, [categoriesToShow]);

  const filteredCards = useMemo(() => {
    const normalizedSearch = normalizeText(searchValue);

    return cards.filter((card) => {
      const categoryMatch =
        selectedCategory === "all"
          ? true
          : card.categorySlug === selectedCategory;

      if (!categoryMatch) {
        return false;
      }

      if (!normalizedSearch) {
        return true;
      }

      const haystack = normalizeText(
        `${card.categoryName} ${card.categorySlug} ${card.description}`,
      );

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
