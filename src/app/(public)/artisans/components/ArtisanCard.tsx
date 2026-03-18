/* eslint-disable @next/next/no-img-element */

interface ArtisanCardProps {
  id: number;
  name: string;
  cover_image?: string;
  description: string;
  base_price: number;
  estimated_duration: string;
  category?: { id: number; name: string };
  artisanName?: string;
  artisanAvatar?: string;
  artisanRating?: number;
  artisanReviews?: number;
  artisanSpecialty?: string;
}

// Fallback images per category name (matches seed data exactly)
const CATEGORY_FALLBACKS: Record<string, string> = {
  plombier:      "https://res.cloudinary.com/db9w1kkz0/image/upload/v1773497282/Plombier_btlpvg.jpg",
  electricien:   "https://res.cloudinary.com/db9w1kkz0/image/upload/v1773497281/Electrician_qejpu7.avif",
  peintre:       "https://res.cloudinary.com/db9w1kkz0/image/upload/v1773497281/painteur_n3nx2z.jpg",
  menuisier:     "https://cdn.pixabay.com/photo/2018/03/06/22/33/woodworking-3207212_1280.jpg",
  mecanicien:    "https://res.cloudinary.com/db9w1kkz0/image/upload/v1773497282/technicien_f4znj4.avif",
  jardinier:     "https://res.cloudinary.com/db9w1kkz0/image/upload/v1773497281/jardinier_x6iomb.jpg",
  serrurier:     "https://images.unsplash.com/photo-1501706362039-c6e3f1745d33?w=800",
  coiffeur:      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800",
  photographe:   "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800",
  climatisation: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800",
};

export default function ArtisanCard({
  name,
  cover_image,
  description,
  base_price,
  estimated_duration,
  category,
  artisanName,
  artisanAvatar,
  artisanRating,
  artisanReviews,
  artisanSpecialty,
}: ArtisanCardProps) {

  // Resolve cover: use service cover_image, then category fallback, then generic
  const categoryKey = (category?.name ?? "").toLowerCase().trim();
  const resolvedCover =
    (cover_image && cover_image.trim() !== "")
      ? cover_image
      : CATEGORY_FALLBACKS[categoryKey] ?? "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800";

  return (
    <div
      className="bg-white rounded-2xl border border-gray-200 shadow-sm flex flex-col transition-shadow hover:shadow-md"
      style={{ overflow: "visible" }}
    >
      {/* Cover image */}
      <div
        className="relative w-full h-44 bg-gray-100 shrink-0"
        style={{ borderRadius: "1rem 1rem 0 0", overflow: "hidden" }}
      >
        <img src={resolvedCover} alt={name} className="object-cover w-full h-full" />

        {/* Dispo badge */}
        <span className="absolute top-3 right-3 flex items-center gap-1.5 bg-white/90 backdrop-blur-sm text-emerald-600 text-xs font-semibold px-2.5 py-1 rounded-full shadow-sm">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block" />
          Dispo
        </span>
      </div>

      {/* Card body */}
      <div className="flex flex-col px-4 pb-5 flex-1" style={{ overflow: "visible" }}>

        {/* Artisan avatar — half overlapping the image */}
        <div className="relative mb-0" style={{ overflow: "visible", height: "28px" }}>
          <div
            className="absolute rounded-full border-4 border-white shadow"
            style={{ width: "56px", height: "56px", top: "-28px", left: "0px", overflow: "hidden" }}
          >
            {artisanAvatar ? (
              <img src={artisanAvatar} alt={artisanName ?? ""} className="object-cover w-full h-full" />
            ) : (
              <div className="w-full h-full bg-blue-100 flex items-center justify-center">
                <svg className="w-7 h-7 text-blue-400" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
                </svg>
              </div>
            )}
          </div>

          {/* Verified badge */}
          <div
            className="absolute z-20 rounded-full bg-white flex items-center justify-center"
            style={{ width: "20px", height: "20px", top: "10px", left: "36px", boxShadow: "0 0 0 2.5px white" }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="12" fill="#2563eb" />
              <path d="M7 12.5l3.5 3.5 6.5-7" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>

        {/* Spacer */}
        <div style={{ height: "18px" }} />

        {/* Artisan name + rating */}
        <div className="flex items-center justify-between gap-2 mb-0.5">
          <span className="font-bold text-base text-gray-900 leading-tight truncate">
            {artisanName ?? "Artisan professionnel"}
          </span>
          {artisanRating !== undefined && (
            <span className="flex items-center gap-1 shrink-0 bg-amber-50 border border-amber-200 text-amber-600 font-semibold text-sm px-2 py-0.5 rounded-lg">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="#f59e0b">
                <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
              </svg>
              {artisanRating.toFixed(1)}
              {artisanReviews !== undefined && (
                <span className="text-gray-400 font-normal text-xs">({artisanReviews})</span>
              )}
            </span>
          )}
        </div>

        {/* Specialty */}
        <p className="text-sm text-blue-500 font-medium mb-2 truncate">
          {artisanSpecialty ?? category?.name ?? ""}
        </p>

        {/* Service name + description */}
        <p className="text-sm font-semibold text-gray-800 mb-1 truncate">{name}</p>
        <p className="text-sm text-gray-500 mb-3 line-clamp-2 flex-1">{description || "Service professionnel à domicile."}</p>

        {/* Duration */}
        {estimated_duration && (
          <div className="flex items-center gap-1.5 text-xs text-gray-400 mb-3">
            <svg className="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6l4 2m6-2a10 10 0 11-20 0 10 10 0 0120 0z" />
            </svg>
            {estimated_duration}
          </div>
        )}

        {/* Price + CTA */}
        <div className="flex items-center justify-between pt-3 border-t border-gray-100">
          <div className="flex flex-col leading-none">
            <span className="text-xs text-gray-400 mb-0.5">Tarif dès</span>
            <span className="text-base font-extrabold text-gray-900">
              {base_price.toLocaleString("fr-TN")}{" "}
              <span className="text-sm font-semibold text-gray-500">TND</span>
            </span>
          </div>
          <button className="bg-blue-50 hover:bg-blue-100 text-blue-600 font-semibold text-sm px-5 py-2 rounded-xl border border-blue-100 transition-colors">
            Contacter
          </button>
        </div>
      </div>
    </div>
  );
}