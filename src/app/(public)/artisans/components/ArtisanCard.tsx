/* eslint-disable @next/next/no-img-element */

interface ArtisanCardProps {
  id: number;
  name: string;
  slug: string;
  avatar: string;
  specialty: string;
  rating: number;
  reviews: number;
}

export default function ArtisanCard({
  name,
  avatar,
  specialty,
  rating,
  reviews,
}: ArtisanCardProps) {
  return (
    <div
      className="bg-white rounded-2xl border border-gray-200 shadow-sm flex flex-col transition-shadow hover:shadow-md"
      style={{ overflow: "visible" }}
    >
      {/* Top image — avatar used as cover */}
      <div
        className="relative w-full h-44 bg-gray-100 shrink-0"
        style={{ borderRadius: "1rem 1rem 0 0", overflow: "hidden" }}
      >
        {avatar ? (
          <img src={avatar} alt={name} className="object-cover w-full h-full" />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-blue-50">
            <svg className="w-16 h-16 text-blue-200" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
            </svg>
          </div>
        )}
      </div>

      {/* Card body */}
      <div className="flex flex-col px-4 pb-5 flex-1" style={{ overflow: "visible" }}>

        {/* Avatar — half overlapping the image */}
        <div className="relative mb-0" style={{ overflow: "visible", height: "28px" }}>
          <div
            className="absolute rounded-full border-4 border-white shadow"
            style={{
              width: "56px",
              height: "56px",
              top: "-28px",
              left: "0px",
              overflow: "hidden",
            }}
          >
            {avatar ? (
              <img src={avatar} alt={name} className="object-cover w-full h-full" />
            ) : (
              <div className="w-full h-full bg-blue-100 flex items-center justify-center">
                <svg className="w-7 h-7 text-blue-400" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
                </svg>
              </div>
            )}
          </div>

          {/* Verified badge — half in / half out of avatar */}
          <div
            className="absolute z-20 rounded-full bg-white flex items-center justify-center"
            style={{
              width: "20px",
              height: "20px",
              top: "10px",
              left: "36px",
              boxShadow: "0 0 0 2.5px white",
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="12" fill="#2563eb" />
              <path
                d="M7 12.5l3.5 3.5 6.5-7"
                stroke="#fff"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>

        {/* Spacer to clear avatar overflow */}
        <div style={{ height: "18px" }} />

        {/* Name + rating pill */}
        <div className="flex items-center justify-between gap-2 mb-1">
          <span className="font-bold text-base text-gray-900 leading-tight truncate">
            {name}
          </span>
          <span className="flex items-center gap-1 shrink-0 bg-amber-50 border border-amber-200 text-amber-600 font-semibold text-sm px-2 py-0.5 rounded-lg">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="#f59e0b">
              <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
            </svg>
            {rating.toFixed(1)}
            <span className="text-gray-400 font-normal text-xs">({reviews})</span>
          </span>
        </div>

        {/* Specialty */}
        <p className="text-sm text-gray-500 mb-4">
          {specialty || "Artisan professionnel"}
        </p>

        {/* CTA */}
        <div className="flex items-center justify-end pt-3 border-t border-gray-100">
          <button className="bg-blue-50 hover:bg-blue-100 text-blue-600 font-semibold text-sm px-5 py-2 rounded-xl border border-blue-100 transition-colors">
            Contacter
          </button>
        </div>
      </div>
    </div>
  );
}