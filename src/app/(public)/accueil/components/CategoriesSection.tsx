"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { PublicCategory } from "@/types/public-services";
import { useFetchCategories } from "../hooks/fetchCategories";
import {
  categoryLabels,
  categoryIcons,
  categoryImages,
  fallbackCategories,
  fallbackDescriptions,
  resolveServiceKey,
  type ServiceKey,
} from "../../service-page/components/services-catalog";

type DisplayCategory = PublicCategory & {
  key: ServiceKey;
};

type IconTheme = {
  iconColorClass: string;
  iconBgClass: string;
};

const ICON_THEMES: IconTheme[] = [
  { iconColorClass: "text-[#2563eb]", iconBgClass: "bg-[#eaf1ff]" },
  { iconColorClass: "text-[#f97316]", iconBgClass: "bg-[#fff2e8]" },
  { iconColorClass: "text-[#0ea5e9]", iconBgClass: "bg-[#ecfbff]" },
  { iconColorClass: "text-[#7c3aed]", iconBgClass: "bg-[#f5efff]" },
  { iconColorClass: "text-[#0f766e]", iconBgClass: "bg-[#e7fbf8]" },
  { iconColorClass: "text-[#dc2626]", iconBgClass: "bg-[#fff1f2]" },
  { iconColorClass: "text-[#16a34a]", iconBgClass: "bg-[#ecfdf5]" },
  { iconColorClass: "text-[#a855f7]", iconBgClass: "bg-[#f3e8ff]" },
  { iconColorClass: "text-[#ea580c]", iconBgClass: "bg-[#fff7ed]" },
  { iconColorClass: "text-[#0284c7]", iconBgClass: "bg-[#e0f2fe]" },
  { iconColorClass: "text-[#b91c1c]", iconBgClass: "bg-[#fef2f2]" },
  { iconColorClass: "text-[#059669]", iconBgClass: "bg-[#ecfdf5]" },
  { iconColorClass: "text-[#475569]", iconBgClass: "bg-[#f1f5f9]" },
  { iconColorClass: "text-[#db2777]", iconBgClass: "bg-[#fdf2f8]" },
  { iconColorClass: "text-[#0f766e]", iconBgClass: "bg-[#f0fdfa]" },
  { iconColorClass: "text-[#6366f1]", iconBgClass: "bg-[#eef2ff]" },
  { iconColorClass: "text-[#e11d48]", iconBgClass: "bg-[#fff1f2]" },
];

function getIconTheme(index: number): IconTheme {
  return ICON_THEMES[index % ICON_THEMES.length];
}

function buildDisplayCategories(
  categories: PublicCategory[] | undefined,
): DisplayCategory[] {
  const source =
    categories && categories.length > 0 ? categories : fallbackCategories;

  return [...source]
    .sort((a, b) => {
      if (a.position !== b.position) {
        return a.position - b.position;
      }
      return a.name.localeCompare(b.name, "fr");
    })
    .map((category) => ({
      ...category,
      key: resolveServiceKey(`${category.slug} ${category.name}`),
    }));
}

export default function CategoriesSection() {
  const { categories } = useFetchCategories();
  const categoriesList = buildDisplayCategories(categories).map((category) => {
    const key = category.key;
    const originalName = category.name?.trim() || "";
    const displayName =
      key === "autre"
        ? originalName || categoryLabels.autre
        : categoryLabels[key];

    return {
      ...category,
      name: displayName,
      icon: categoryIcons[key] || category.icon?.trim() || "",
      image: categoryImages[key] || category.image?.trim() || "",
      description:
        category.description?.trim() || fallbackDescriptions[key] || "",
    };
  });
  const visibleCategories = categoriesList.slice(0, 6);
  const featuredCategoryKeys = ["plomberie", "electricite", "climatisation", "peinture"] as const;
  const featuredCategories = featuredCategoryKeys
    .map((key) => categoriesList.find((category) => category.key === key))
    .filter((category): category is DisplayCategory => Boolean(category))
    .slice(0, 4);

  return (
    <section className="py-16 lg:py-20 bg-[#F8F8FC]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-orange-500 text-sm font-semibold tracking-wider uppercase mb-2">
              Nos Services
            </p>
            <h2 className="text-3xl font-bold text-gray-900">
              Explorez par Catégorie
            </h2>
          </div>
          <Link
            href="/service-page"
            className="hidden sm:flex items-center gap-1 text-blue-600 text-sm font-semibold hover:text-blue-700 transition-colors"
          >
            Voir tous les services
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </Link>
        </div>

        {/* Category Icons */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
          {visibleCategories.map((category, index) => {
            const iconSrc =
              category.icon?.trim() || categoryIcons[category.key] || "";
            const iconTheme = getIconTheme(index);
            return (
              <Link
                key={`${category.id}-${category.slug}`}
                href={`/service-page?category_id=${category.id}`}
                className="group"
              >
                <motion.div
                  className="flex flex-col items-center justify-center gap-2 rounded-xl border h-32.5 border-gray-100 bg-white px-3 py-4 shadow-sm hover:shadow-md transition-shadow"
                  whileHover={{ y: -3, scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 260, damping: 20 }}
                >
                  <div
                    className={`relative w-12 h-12 rounded-full overflow-hidden flex items-center justify-center ${iconTheme.iconBgClass}`}
                  >
                    {iconSrc ? (
                      <Image
                        src={iconSrc}
                        alt={`${category.name} icon`}
                        fill
                        sizes="48px"
                        className="object-contain scale-[1.32]"
                      />
                    ) : (
                      <span
                        className={`text-sm font-semibold uppercase ${iconTheme.iconColorClass}`}
                      >
                        {category.name.slice(0, 1)}
                      </span>
                    )}
                  </div>
                  <span className="text-[11px] font-semibold text-gray-700 text-center truncate w-full">
                    {category.name}
                  </span>
                </motion.div>
              </Link>
            );
          })}
        </div>

        {/* Category Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {featuredCategories.map((category) => {
            const description =
              category.description?.trim() ||
              fallbackDescriptions[category.key];
            const cardImage =
              category.image?.trim() || categoryImages[category.key];

            return (
              <Link
                key={`featured-${category.id}-${category.slug}`}
                href={`/service-page?category_id=${category.id}`}
                className="group"
              >
                <motion.div
                  className="relative aspect-4/3 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
                  whileHover={{ y: -4, scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 260, damping: 20 }}
                >
                  {cardImage ? (
                    <Image
                      src={cardImage}
                      alt={category.name}
                      fill
                      className="object-cover"
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    />
                  ) : (
                    <div className="absolute inset-0 bg-[#dfe7f7]" />
                  )}

                  <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/30 to-black/0" />

                  <div className="absolute inset-x-0 bottom-0 p-4">
                    <h3 className="text-white font-semibold text-3xl truncate">
                      {category.name}
                    </h3>
                    <p className="text-white/85 text-sm mt-1 truncate">
                      {description}
                    </p>
                  </div>
                </motion.div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
