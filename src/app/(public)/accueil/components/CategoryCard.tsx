"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { PublicCategory } from "@/types/public-services";

type CategoryCardProps = {
  category: PublicCategory;
};

export default function CategoryCard({ category }: CategoryCardProps) {
  return (
    <Link
      href={
        category.slug
          ? `/service-page?category_slug=${category.slug}`
          : "/service-page"
      }
      className="group"
    >
      <motion.div
        className="relative aspect-4/3 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
        whileHover={{ y: -4, scale: 1.02 }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
      >
        {category.image ? (
          <Image
            src={category.image}
            alt={category.name}
            fill
            className="object-cover"
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          />
        ) : null}
        <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/30 to-black/0" />

        <div className="absolute inset-x-0 bottom-0 p-4">
          <h3 className="text-white font-semibold text-base truncate">
            {category.name}
          </h3>
          {category.description ? (
            <p className="text-white/80 text-xs mt-1 truncate">
              {category.description}
            </p>
          ) : null}
        </div>
      </motion.div>
    </Link>
  );
}
