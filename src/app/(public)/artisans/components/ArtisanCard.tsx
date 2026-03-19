/* eslint-disable @next/next/no-img-element */

interface ArtisanCardProps {
  id: number;
  coverImage?: string;
  description: string;
  priceFrom: number;
  priceLabel: string;
  artisanName: string;
  artisanAvatar?: string;
  artisanRating?: number;
  artisanReviews?: number;
  artisanSpecialty?: string;
  artisanLocation?: string;
  isAvailable?: boolean;
}

export default function ArtisanCard({
  coverImage,
  description,
  priceFrom,
  priceLabel,
  artisanName,
  artisanAvatar,
  artisanRating,
  artisanReviews,
  artisanSpecialty,
  artisanLocation,
  isAvailable = true,
}: ArtisanCardProps) {
  const displayRating = typeof artisanRating === "number" && artisanRating > 0
    ? artisanRating.toFixed(1)
    : null;
  const specialtyAndLocation = [artisanSpecialty, artisanLocation]
    .map((v) => v?.trim())
    .filter(Boolean)
    .join(" \u00B7 ");

  return (
    <article className="w-full max-w-[283px] min-h-[403px] mx-auto overflow-hidden rounded-[18px] border border-[#D9E1EC] bg-white shadow-[0_2px_8px_rgba(15,23,42,0.07)]">

      {/* Cover image — from backend service cover_image */}
      <div className="relative h-[161px] overflow-hidden rounded-t-[18px] bg-[#DCE4EE]">
        {coverImage?.trim() ? (
          <img src={coverImage} alt={artisanName} className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-[#EBF0F7]">
            <svg className="h-12 w-12 text-[#B0BCCE]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M3.75 21h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v13.5a1.5 1.5 0 001.5 1.5z" />
            </svg>
          </div>
        )}
        {isAvailable && (
          <span className="absolute right-3 top-3 inline-flex h-8 items-center gap-1.5 rounded-full bg-white/95 px-3 text-sm font-semibold text-[#1F2937] shadow-[0_2px_8px_rgba(15,23,42,0.12)]">
            <span className="h-2.5 w-2.5 rounded-full bg-[#22C55E] shrink-0" />
            Dispo
          </span>
        )}
      </div>

      {/* Card body */}
      <div className="flex min-h-[242px] flex-col px-5 pb-5 pt-0">

        {/* Avatar overlapping cover */}
        <div className="relative h-9 overflow-visible">
          <div className="absolute -top-[29px] left-0 h-[58px] w-[58px]">
            <div
              className="relative h-full w-full overflow-hidden rounded-full border-[3px] border-white"
              style={{ boxShadow: "0 4px 10px rgba(15,23,42,0.18)" }}
            >
              {artisanAvatar?.trim() ? (
                <img src={artisanAvatar} alt={artisanName} className="h-full w-full object-cover" />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-blue-100">
                  <svg className="h-7 w-7 text-blue-400" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
                  </svg>
                </div>
              )}
            </div>
            {/* Verified badge */}
            <img
              src="/verifier.png"
              alt="Vérifié"
              className="absolute -bottom-[2px] -right-[2px] h-5 w-5 object-contain"
            />
          </div>
        </div>

        {/* Name + rating */}
        <div className="mb-1.5 flex items-center justify-between gap-2">
          <h3 className="truncate text-[18px] font-bold leading-tight text-[#101827]">{artisanName}</h3>
          {displayRating && (
            <span className="inline-flex h-[34px] shrink-0 items-center gap-1 rounded-xl border border-[#F1E1B9] bg-[#FDF8E8] px-2.5 text-[15px] font-semibold text-[#1F2937]">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="#F5B70A" aria-hidden="true">
                <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
              </svg>
              {displayRating}
              {typeof artisanReviews === "number" && artisanReviews > 0 && (
                <span className="text-[13px] font-medium text-[#4C6CA8]">({artisanReviews})</span>
              )}
            </span>
          )}
        </div>

        {/* Specialty · Location */}
        <p className="mb-3 text-[14px] font-medium leading-tight text-[#5071A6]">
          {specialtyAndLocation || "Artisan professionnel"}
        </p>

        {/* Description */}
        <p
          className="mb-4 min-h-[40px] text-[14px] leading-[1.45] text-[#4B5563]"
          style={{
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {description || "Expert en installations et dépannage."}
        </p>

        {/* Divider */}
        <div className="mt-auto mb-3.5 border-t border-[#DCE3EE]" />

        {/* Price + CTA */}
        <div className="flex items-end justify-between gap-3">
          <div className="shrink-0 leading-tight">
            <p className="whitespace-nowrap text-[11px] text-[#6C7FA5]">{priceLabel}</p>
            <p className="whitespace-nowrap text-[18px] font-bold leading-[1.1] text-[#0F172A]">
              {priceFrom.toLocaleString("fr-TN")} TND
            </p>
          </div>
          <button className="h-9.5 min-w-25 rounded-xl bg-[#E7ECF8] px-4 text-[15px] font-semibold text-[#135FDD] transition-colors hover:bg-[#DCE5F7]">
            Contacter
          </button>
        </div>
      </div>
    </article>
  );
}