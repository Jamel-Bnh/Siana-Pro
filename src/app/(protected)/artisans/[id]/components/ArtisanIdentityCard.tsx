/* eslint-disable @next/next/no-img-element */

import { BadgeCheck, Briefcase, MapPin, Star } from "lucide-react";
import B3Badge from "@/components/ui/b3-badge";
import type { PublicArtisan } from "@/types/public-services";

type ArtisanIdentityCardProps = {
  artisan: PublicArtisan;
  tags: string[];
};

export default function ArtisanIdentityCard({
  artisan,
  tags,
}: ArtisanIdentityCardProps) {
  const name = artisan.name || "Artisan";
  const specialty = artisan.specialty?.trim() || "Artisan professionnel";
  const location = artisan.location?.trim() || "Tunisie";
  const reviewsCount = artisan.reviews ?? 0;
  const rating =
    artisan.rating && artisan.rating > 0 ? artisan.rating.toFixed(1) : "0.0";
  const experienceYears = Number(artisan.experience_years ?? 0);
  const identityVerified = Boolean(artisan.identity_verified);

  return (
    <section className="rounded-2xl border border-[#e1e6ef] bg-white p-5 shadow-[0_2px_10px_rgba(15,23,42,0.05)]">
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div className="flex min-w-0 items-start gap-4">
          <div className="relative h-20 w-20 shrink-0">
            <div className="h-full w-full rounded-full border-4 border-[#f5f7fb]">
              <div className="h-full w-full overflow-hidden rounded-full bg-[#d7deeb]">
                {artisan.avatar?.trim() ? (
                  <img
                    src={artisan.avatar}
                    alt={name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-xl font-bold text-[#2e4b89]">
                    {name.slice(0, 1).toUpperCase()}
                  </div>
                )}
              </div>
            </div>

            {identityVerified && (
              <div className="absolute bottom-0 right-0 flex h-6 w-6 items-center justify-center rounded-full bg-white shadow ring-1 ring-[#E5E7EB]">
                <BadgeCheck className="h-4 w-4 text-[#22c55e]" />
              </div>
            )}
          </div>

          <div className="min-w-0">
            <h1 className="truncate text-[32px] leading-tight font-extrabold text-[#111a2d]">
              {name}
            </h1>
            <p className="mt-1 text-sm font-medium text-[#3f5f9d]">
              {specialty} · {location}
            </p>

            <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-[#4d5f7f]">
              <span className="inline-flex items-center gap-1 text-[#1f4fbf] font-semibold">
                <Star className="h-4 w-4 fill-[#f5b100] text-[#f5b100]" />{" "}
                {rating}
                <span className="font-normal text-[#4d5f7f]">
                  ({reviewsCount} avis)
                </span>
              </span>
              <span className="inline-flex items-center gap-1">
                <Briefcase className="h-4 w-4 text-[#1f4fbf]" />
                {experienceYears > 0
                  ? `${experienceYears} ans d'experience`
                  : "Experience non renseignee"}
              </span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-4 w-4 text-[#1f4fbf]" />
                {location}
              </span>
            </div>
          </div>
        </div>
      </div>

      {tags.length > 0 ? (
        <div className="mt-4 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="inline-flex rounded-md border border-[#e4e8ef] bg-[#f8fafc] px-2.5 py-1 text-xs font-medium text-[#52627f]"
            >
              {tag}
            </span>
          ))}
        </div>
      ) : null}
    </section>
  );
}
