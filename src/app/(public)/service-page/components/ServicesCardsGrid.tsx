"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import type { ServiceCard } from "../hooks/useServicesCatalog";
import { resolveCategoryAssetUrl } from "@/lib/image-url-handler";

type ServicesCardsGridProps = {
  loading: boolean;
  cards: ServiceCard[];
};

const DEFAULT_CARD_HEIGHT_CLASS = "h-105";
const DEFAULT_MEDIA_HEIGHT_CLASS = "h-52";
const DEFAULT_ICON_SIZE = 36;

export default function ServicesCardsGrid({
  loading,
  cards,
}: ServicesCardsGridProps) {
  const [failedImages, setFailedImages] = useState<Set<string>>(new Set());

  const handleImageError = (cardId: number) => {
    setFailedImages((prev) => new Set([...prev, String(cardId)]));
  };

  if (loading) {
    return (
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <Skeleton
            key={`service-card-skeleton-${index}`}
            className={`${DEFAULT_CARD_HEIGHT_CLASS} rounded-2xl`}
          />
        ))}
      </div>
    );
  }

  if (cards.length === 0) {
    return (
      <Card className="border-[#DCE3EE]">
        <CardContent className="px-6 py-12 text-center text-[#667085]">
          Aucun service ne correspond a votre recherche.
        </CardContent>
      </Card>
    );
  }
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
      {cards.map((card) => {
        const transformedImage = resolveCategoryAssetUrl(
          card.image,
          card.categorySlug,
          "image",
        );
        const transformedIcon = resolveCategoryAssetUrl(
          card.icon,
          card.categorySlug,
          "icon",
        );
        const imageHasFailed = failedImages.has(String(card.categoryId));

        return (
          <Link
            key={`${card.categoryName}-${card.categoryId}`}
            href={`/artisans?category_id=${card.categoryId}`}
            className="block h-full"
          >
            <Card
              className={`${DEFAULT_CARD_HEIGHT_CLASS} group relative isolate flex cursor-pointer flex-col overflow-hidden border-[#DCE3EE] bg-white shadow-[0_3px_12px_rgba(16,24,40,0.07)] transition-[transform,box-shadow,border-color] duration-300 ease-out hover:-translate-y-1.5 hover:border-[#bfd0f7] hover:shadow-[0_18px_40px_rgba(29,78,216,0.17)]`}
            >
              <div className="pointer-events-none absolute inset-x-0 top-0 z-0 h-24 bg-[radial-gradient(circle_at_top,rgba(29,78,216,0.20),transparent_72%)] opacity-75 transition-opacity duration-300 group-hover:opacity-100" />

              <div
                className={`relative z-10 ${DEFAULT_MEDIA_HEIGHT_CLASS} overflow-hidden bg-[#E8EDF5]`}
              >
                {transformedImage && !imageHasFailed ? (
                  <Image
                    src={transformedImage}
                    alt={card.categoryName}
                    fill
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.07]"
                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                    onError={() => handleImageError(card.categoryId)}
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center bg-[#E8EDF5] text-sm font-medium text-[#64748B]">
                    Image en attente
                  </div>
                )}

                {transformedIcon ? (
                  <Image
                    src={transformedIcon}
                    alt={`${card.categoryName} icon`}
                    width={DEFAULT_ICON_SIZE}
                    height={DEFAULT_ICON_SIZE}
                    className="absolute bottom-4 left-4 z-10 h-9 w-9 rounded-lg bg-white/90 p-1 object-contain shadow-[0_6px_16px_rgba(16,24,40,0.14)] ring-1 ring-[#c8d8fb] transition-transform duration-300 group-hover:scale-110"
                    sizes="36px"
                  />
                ) : (
                  <div className="absolute bottom-4 left-4 z-10 flex h-9 w-9 items-center justify-center rounded-lg bg-white/90 text-sm font-bold text-[#1D4ED8] shadow-[0_6px_16px_rgba(16,24,40,0.14)] ring-1 ring-[#c8d8fb]">
                    {card.categoryName.charAt(0)}
                  </div>
                )}
              </div>

              <CardContent className="relative z-10 flex flex-1 flex-col gap-4 p-5">
                <div className="space-y-2">
                  <h3 className="h-11 overflow-hidden text-3xl font-bold leading-tight text-[#101828]">
                    {card.categoryName}
                  </h3>
                  <p className="min-h-18 max-h-18 overflow-hidden text-sm leading-6 text-[#667085]">
                    {card.description}
                  </p>
                </div>

                <Button
                  type="button"
                  className="group/btn mt-auto h-12 w-full rounded-xl bg-[#EAF0FF] font-semibold text-[#1D4ED8] shadow-none transition-all duration-200 hover:bg-[#1D4ED8] hover:text-white"
                >
                  En savoir plus
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-1" />
                </Button>
              </CardContent>
            </Card>
          </Link>
        );
      })}
    </div>
  );
}
