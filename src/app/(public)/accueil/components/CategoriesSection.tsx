"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import type { PublicCategory } from "@/types/public-services";
import { useFetchCategories } from "../hooks/fetchCategories";
import { resolveCategoryAssetUrl } from "@/lib/image-url-handler";

type FeaturedCard = PublicCategory & {
  overlayClass: string;
};

// Color palette palette for dynamic theme assignment
const COLOR_PALETTE = [
  { bg: "bg-[#eaf1ff]", color: "text-[#2563eb]" },
  { bg: "bg-[#fff2e8]", color: "text-[#f97316]" },
  { bg: "bg-[#fff7ed]", color: "text-[#ea580c]" },
  { bg: "bg-[#ecfbff]", color: "text-[#0ea5e9]" },
  { bg: "bg-[#f5efff]", color: "text-[#7c3aed]" },
  { bg: "bg-[#ecfdf5]", color: "text-[#16a34a]" },
  { bg: "bg-[#fff1f2]", color: "text-[#dc2626]" },
];

// Overlay gradients for featured cards
const OVERLAY_GRADIENTS = [
  "from-[#8cb0b0]/92 via-[#729696]/84 to-[#4c696c]/82",
  "from-black/85 via-black/55 to-black/75",
  "from-[#29461d]/55 via-[#20371a]/35 to-[#152214]/60",
  "from-[#c8c2b8]/25 via-[#9d958a]/18 to-[#5f5d59]/35",
  "from-[#4c3728]/70 via-[#3d2d1f]/55 to-[#2a1f15]/65",
  "from-[#1a472a]/75 via-[#0f3620]/60 to-[#0a2315]/70",
];

function getThemeByIndex(index: number) {
  return COLOR_PALETTE[index % COLOR_PALETTE.length];
}

function getOverlayGradient(index: number) {
  return OVERLAY_GRADIENTS[index % OVERLAY_GRADIENTS.length];
}

function buildFeaturedCards(categories: PublicCategory[]): FeaturedCard[] {
  return categories
    .filter((category) => category.image && category.status === "active")
    .sort((a, b) => a.position - b.position)
    .slice(0, 4)
    .map((category, index) => ({
      ...category,
      overlayClass: `from-linear-to-t ${getOverlayGradient(index)}`,
    }));
}

export default function CategoriesSection() {
  const { categories } = useFetchCategories();
  const [failedImages, setFailedImages] = useState<Set<string>>(new Set());

  // Sort categories by position and filter active ones
  const sortedCategories = (categories || [])
    .filter((cat) => cat.status === "active")
    .sort((a, b) => a.position - b.position)
    .slice(0, 4); // Show only first 4 categories

  const featuredCards = buildFeaturedCards(sortedCategories);

  return (
    <section className="bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-[#ff6a00]">
              Nos Services
            </p>
            <h2 className="text-3xl font-bold text-slate-900">
              Explorez par Catégorie
            </h2>
          </div>

          <Link
            href="/service-page"
            className="hidden items-center gap-1 text-sm font-semibold text-[#2563eb] transition-colors hover:text-[#1d4ed8] sm:flex"
          >
            Voir tous les services
            <svg
              className="h-4 w-4"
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

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {sortedCategories.map((category, index) => {
            const theme = getThemeByIndex(index);
            const transformedIcon = resolveCategoryAssetUrl(
              category.icon,
              category.slug,
              "icon",
            );

            return (
              <Link
                key={`${category.id}-${category.slug}`}
                href={`/service-page?category_slug=${category.slug}`}
                className="group"
              >
                <motion.div
                  className="flex h-28 flex-col items-center justify-center gap-2 rounded-[18px] border border-[#e7ebf2] bg-white px-4 text-center shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-shadow group-hover:shadow-[0_10px_25px_rgba(15,23,42,0.08)]"
                  whileHover={{ y: -3 }}
                  transition={{ type: "spring", stiffness: 280, damping: 22 }}
                >
                  <div
                    className={`relative flex h-14 w-14 items-center justify-center rounded-full ${theme.bg}`}
                  >
                    {transformedIcon ? (
                      <Image
                        src={transformedIcon}
                        alt={category.name}
                        width={28}
                        height={28}
                        className="mix-blend-multiply opacity-80"
                      />
                    ) : (
                      <div className={`h-7 w-7 rounded-full ${theme.color}`} />
                    )}
                  </div>

                  <span className="text-[13px] font-semibold leading-tight text-slate-900">
                    {category.name}
                  </span>
                </motion.div>
              </Link>
            );
          })}
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
          {featuredCards.map((card, index) => {
            const transformedImage = resolveCategoryAssetUrl(
              card.image,
              card.slug,
              "image",
            );
            const imageFailed = failedImages.has(String(card.id));

            return (
              <motion.article
                key={card.id}
                className="group relative h-44.5 overflow-hidden rounded-4xl bg-slate-200 shadow-[0_1px_2px_rgba(15,23,42,0.06)]"
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 260, damping: 24 }}
              >
                {transformedImage && !imageFailed ? (
                  <Image
                    src={transformedImage}
                    alt={card.name}
                    fill
                    sizes="(min-width: 1280px) 25vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                    onError={() =>
                      setFailedImages(
                        (prev) => new Set([...prev, String(card.id)]),
                      )
                    }
                  />
                ) : (
                  <div className="absolute inset-0 bg-slate-300" />
                )}

                <div
                  className={`absolute inset-0 bg-linear-to-t ${getOverlayGradient(index)}`}
                />

                <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                  <h3 className="text-[17px] font-semibold leading-tight">
                    {card.name}
                  </h3>
                  <p className="mt-1 text-[12px] text-white/80">
                    {card.description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
