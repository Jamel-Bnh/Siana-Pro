"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Bug, Droplet, Flower2, PaintRoller, Snowflake, Wrench, Zap, type LucideIcon } from "lucide-react";
import type { PublicCategory } from "@/types/public-services";
import { useFetchCategories } from "../hooks/fetchCategories";
import {
  categoryImages,
  categoryLabels,
  fallbackCategories,
  resolveServiceKey,
  type ServiceKey,
} from "../../service-page/components/services-catalog";

type DisplayCategory = PublicCategory & {
  key: ServiceKey;
  displayName: string;
};

type FeaturedCard = {
  title: string;
  description: string;
  image: string | null;
};

const CATEGORY_ORDER: ServiceKey[] = [
  "plomberie",
  "electricite",
  "climatisation",
  "peinture",
  "jardinage",
  "desinfection",
];

const ICON_THEMES: Record<ServiceKey, { bg: string; color: string; Icon: LucideIcon }> = {
  plomberie: { bg: "bg-[#eaf1ff]", color: "text-[#2563eb]", Icon: Droplet },
  electricite: { bg: "bg-[#fff2e8]", color: "text-[#f97316]", Icon: Zap },
  chauffage: { bg: "bg-[#fff7ed]", color: "text-[#ea580c]", Icon: Wrench },
  climatisation: { bg: "bg-[#ecfbff]", color: "text-[#0ea5e9]", Icon: Snowflake },
  peinture: { bg: "bg-[#f5efff]", color: "text-[#7c3aed]", Icon: PaintRoller },
  platrerie: { bg: "bg-[#f1f5f9]", color: "text-[#475569]", Icon: Wrench },
  carrelage: { bg: "bg-[#f1f5f9]", color: "text-[#475569]", Icon: Wrench },
  menuiserie: { bg: "bg-[#f1f5f9]", color: "text-[#475569]", Icon: Wrench },
  charpente: { bg: "bg-[#f1f5f9]", color: "text-[#475569]", Icon: Wrench },
  couverture: { bg: "bg-[#f1f5f9]", color: "text-[#475569]", Icon: Wrench },
  maconnerie: { bg: "bg-[#f1f5f9]", color: "text-[#475569]", Icon: Wrench },
  jardinage: { bg: "bg-[#ecfdf5]", color: "text-[#16a34a]", Icon: Flower2 },
  serrurerie: { bg: "bg-[#f1f5f9]", color: "text-[#475569]", Icon: Wrench },
  vitrerie: { bg: "bg-[#f1f5f9]", color: "text-[#475569]", Icon: Wrench },
  isolation: { bg: "bg-[#f1f5f9]", color: "text-[#475569]", Icon: Wrench },
  etancheite: { bg: "bg-[#f1f5f9]", color: "text-[#475569]", Icon: Wrench },
  ramonnage: { bg: "bg-[#f1f5f9]", color: "text-[#475569]", Icon: Wrench },
  desinfection: { bg: "bg-[#fff1f2]", color: "text-[#dc2626]", Icon: Bug },
  autre: { bg: "bg-[#f1f5f9]", color: "text-[#475569]", Icon: Wrench },
};

function getIconTheme(key: ServiceKey) {
  return ICON_THEMES[key] ?? ICON_THEMES.autre;
}

function buildDisplayCategories(categories: PublicCategory[] | undefined): DisplayCategory[] {
  const source = categories && categories.length > 0 ? categories : fallbackCategories;
  const merged = new Map<ServiceKey, DisplayCategory>();

  for (const category of source) {
    const key = resolveServiceKey(`${category.slug} ${category.name}`);
    const displayName = key === "autre" ? category.name?.trim() || categoryLabels.autre : categoryLabels[key];

    merged.set(key, {
      ...category,
      key,
      displayName,
    });
  }

  for (const fallbackCategory of fallbackCategories) {
    const key = resolveServiceKey(`${fallbackCategory.slug} ${fallbackCategory.name}`);

    if (!merged.has(key)) {
      merged.set(key, {
        ...fallbackCategory,
        key,
        displayName: key === "autre" ? fallbackCategory.name : categoryLabels[key],
      });
    }
  }

  return [...merged.values()].sort((a, b) => {
    if (a.position !== b.position) {
      return a.position - b.position;
    }

    return a.displayName.localeCompare(b.displayName, "fr");
  });
}

function buildFeaturedCards(categories: DisplayCategory[]): FeaturedCard[] {
  const byKey = new Map(categories.map((category) => [category.key, category] as const));

  return [
    {
      title: byKey.get("plomberie")?.displayName ?? categoryLabels.plomberie,
      description: "Dépannage d'urgence 24/7",
      image: categoryImages.plomberie,
    },
    {
      title: byKey.get("electricite")?.displayName ?? categoryLabels.electricite,
      description: "Mise aux normes",
      image: categoryImages.electricite,
    },
    {
      title: byKey.get("climatisation")?.displayName ?? categoryLabels.climatisation,
      description: "Installation et recharge",
      image: categoryImages.climatisation,
    },
    {
      title: "Rénovation",
      description: "Peinture et finition",
      image: categoryImages.peinture,
    },
  ];
}

export default function CategoriesSection() {
  const { categories } = useFetchCategories();
  const categoriesList = buildDisplayCategories(categories);
  const categoriesByKey = new Map(categoriesList.map((category) => [category.key, category] as const));
  const visibleCategories = CATEGORY_ORDER.map((key) => categoriesByKey.get(key)).filter(
    (category): category is DisplayCategory => Boolean(category),
  );
  const featuredCards = buildFeaturedCards(categoriesList);

  return (
    <section className="bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-[#ff6a00]">
              Nos Services
            </p>
            <h2 className="text-3xl font-bold text-slate-900">Explorez par Catégorie</h2>
          </div>

          <Link
            href="/service-page"
            className="hidden items-center gap-1 text-sm font-semibold text-[#2563eb] transition-colors hover:text-[#1d4ed8] sm:flex"
          >
            Voir tous les services
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {visibleCategories.map((category) => {
            const theme = getIconTheme(category.key);
            const IconComponent = theme.Icon;

            return (
              <Link
                key={`${category.id}-${category.slug}`}
                href={`/service-page?category_slug=${category.slug}`}
                className="group"
              >
                <motion.div
                  className="flex h-23 flex-col items-center justify-center gap-2 rounded-[18px] border border-[#e7ebf2] bg-white px-4 text-center shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-shadow group-hover:shadow-[0_10px_25px_rgba(15,23,42,0.08)]"
                  whileHover={{ y: -3 }}
                  transition={{ type: "spring", stiffness: 280, damping: 22 }}
                >
                  <div className={`flex h-12 w-12 items-center justify-center rounded-full ${theme.bg}`}>
                    <IconComponent className={`h-5 w-5 ${theme.color}`} strokeWidth={2.25} />
                  </div>

                  <span className="text-[13px] font-semibold leading-tight text-slate-900">
                    {category.displayName}
                  </span>
                </motion.div>
              </Link>
            );
          })}
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
          {featuredCards.map((card) => {
            const overlayClass =
              card.title === "Plomberie"
                ? "from-[#8cb0b0]/92 via-[#729696]/84 to-[#4c696c]/82"
                : card.title === "Électricité"
                  ? "from-black/85 via-black/55 to-black/75"
                  : card.title === "Climatisation"
                    ? "from-[#29461d]/55 via-[#20371a]/35 to-[#152214]/60"
                    : "from-[#c8c2b8]/25 via-[#9d958a]/18 to-[#5f5d59]/35";

            return (
              <motion.article
                key={card.title}
                className="group relative h-44.5 overflow-hidden rounded-4xl bg-slate-200 shadow-[0_1px_2px_rgba(15,23,42,0.06)]"
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 260, damping: 24 }}
              >
                {card.image ? (
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    sizes="(min-width: 1280px) 25vw, (min-width: 768px) 50vw, 100vw"
                    className={`object-cover transition-transform duration-500 group-hover:scale-[1.05] ${card.title === "Plomberie" ? "object-center" : ""}`}
                  />
                ) : (
                  <div className="absolute inset-0 bg-slate-300" />
                )}

                <div className={`absolute inset-0 bg-linear-to-t ${overlayClass}`} />

                <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                  <h3 className="text-[17px] font-semibold leading-tight">
                    {card.title}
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
