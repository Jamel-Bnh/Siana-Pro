import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import type { ServiceCard } from "./services-catalog";

type ServicesCardsGridProps = {
  loading: boolean;
  cards: ServiceCard[];
};

export default function ServicesCardsGrid({
  loading,
  cards,
}: ServicesCardsGridProps) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <Skeleton
            key={`service-card-skeleton-${index}`}
            className="h-105 rounded-2xl"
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
      {cards.map((card) => (
        <Card
          key={`${card.categoryName}-${card.categoryId}`}
          className="group  cursor-pointer overflow-hidden border-[#DCE3EE] shadow-[0_1px_3px_rgba(16,24,40,0.06)] transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lg hover:shadow-blue-100/60 hover:border-blue-200"
        >
          <div className="relative h-52 bg-[#E8EDF5] overflow-hidden">
            {card.image ? (
              <Image
                src={card.image}
                alt={card.categoryName}
                fill
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center bg-[#E8EDF5] text-sm font-medium text-[#64748B]">
                Image en attente
              </div>
            )}
            {card.icon && (
              <div className="absolute bottom-4 left-4 transition-transform duration-300 group-hover:scale-110">
                <Image
                  src={card.icon}
                  alt={`${card.categoryName} icon`}
                  width={40}
                  height={40}
                  className="h-10 w-10 object-contain"
                />
              </div>
            )}
          </div>

          <CardContent className="space-y-4 p-5">
            <div className="space-y-2">
              <h3 className="text-3xl font-bold text-[#101828]">
                {card.categoryName}
              </h3>
              <p className="text-sm leading-6 text-[#667085]">
                {card.description}
              </p>
            </div>

            <Button
              asChild
              className="w-full h-12 rounded-xl bg-[#EAF0FF] text-[#1D4ED8] font-semibold hover:bg-[#1D4ED8] hover:text-white transition-all duration-200 shadow-none group/btn"
            >
              <Link href={`/artisans?category_id=${card.categoryId}`}>
                En savoir plus
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-1" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
