import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ServiceCard } from "./services-catalog";

type ServicesCardsGridProps = {
  loading: boolean;
  cards: ServiceCard[];
};

export default function ServicesCardsGrid({ loading, cards }: ServicesCardsGridProps) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={`service-card-skeleton-${index}`}
            className="h-105 animate-pulse rounded-2xl border border-[#DCE3EE] bg-white"
          />
        ))}
      </div>
    );
  }

  if (cards.length === 0) {
    return (
      <div className="rounded-2xl border border-[#DCE3EE] bg-white px-6 py-12 text-center text-[#667085]">
        Aucun service ne correspond a votre recherche.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
      {cards.map((card) => (
        <article
          key={`${card.categoryName}-${card.categoryId}`}
          className="overflow-hidden rounded-2xl border border-[#DCE3EE] bg-white shadow-[0_1px_3px_rgba(16,24,40,0.06)]"
        >
          <div className="relative h-52 bg-[#E8EDF5]">
            {card.image ? (
              <Image
                src={card.image}
                alt={card.categoryName}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center bg-[#E8EDF5] text-sm font-medium text-[#64748B]">
                Image en attente
              </div>
            )}
            {card.icon ? (
              <Image
                src={card.icon}
                alt={`${card.categoryName} icon`}
                width={40}
                height={40}
                className="absolute bottom-4 left-4 object-contain"
                style={{ width: 40, height: 40 }}
              />
            ) : null}
          </div>

          <div className="space-y-4 p-5">
            <div className="space-y-2">
              <h3 className="text-3xl font-bold text-[#101828]">
                {card.categoryName}
              </h3>
              <p className="text-sm leading-6 text-[#667085]">{card.description}</p>
            </div>

            <Link
              href={`/artisans?category_id=${card.categoryId}`}
              className="flex h-12 items-center justify-center gap-2 rounded-xl bg-[#EAF0FF] text-sm font-semibold text-[#1D4ED8] hover:bg-[#DBE6FF]"
            >
              En savoir plus
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}
