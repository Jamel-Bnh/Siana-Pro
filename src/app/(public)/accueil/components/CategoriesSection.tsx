"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useFetchCategories } from "../hooks/fetchCategories";
import CategoryCard from "./CategoryCard";
import {
  categoryIcons,
  categoryImages,
  categoryLabels,
  fallbackCategories,
  fallbackDescriptions,
  resolveServiceKey,
} from "../../service-page/components/services-catalog";

export default function CategoriesSection() {
  const { categories } = useFetchCategories();
  const categoriesList =
    (categories && categories.length > 0 ? categories : fallbackCategories).map(
      (category) => {
        const key = resolveServiceKey(`${category.slug} ${category.name}`);
        const originalName = category.name?.trim() || "";
        const displayName =
          key === "autre"
            ? (originalName || categoryLabels.autre)
            : categoryLabels[key];

        return {
          ...category,
          name: displayName,
          icon: categoryIcons[key] || category.icon?.trim() || "",
          image: categoryImages[key] || category.image?.trim() || "",
          description:
            category.description?.trim() || fallbackDescriptions[key] || "",
        };
      },
    );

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
          {categoriesList.slice(0, 6).map((cat) => (
            <Link
              key={cat.id}
              href={`/service-page?category_id=${cat.id}`}
              className="group"
            >
              <motion.div
                className="flex flex-col items-center justify-center gap-2 rounded-xl border h-32.5 border-gray-100 bg-white px-3 py-4 shadow-sm hover:shadow-md transition-shadow"
                whileHover={{ y: -3, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
              >
                <div className="relative w-12 h-12 rounded-full overflow-hidden bg-gray-50 flex items-center justify-center">
                  {cat.icon ? (
                    <>
                      <Image
                        src={cat.icon}
                        alt=""
                        fill
                        sizes="48px"
                        className="object-contain scale-[1.8] blur-md opacity-20"
                      />
                      <Image
                        src={cat.icon}
                        alt={`${cat.name} icon`}
                        width={18}
                        height={18}
                        className="relative z-10 object-contain"
                      />
                    </>
                  ) : null}
                </div>
                <span className="text-[11px] font-semibold text-gray-700 text-center truncate w-full">
                  {cat.name}
                </span>
              </motion.div>
            </Link>
          ))}
        </div>

        {/* Category Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {categoriesList.slice(0, 4).map((cat) => (
            <CategoryCard key={cat.id} category={cat} />
          ))}
        </div>
      </div>
    </section>
  );
}
