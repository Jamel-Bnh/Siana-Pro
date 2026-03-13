/* eslint-disable @next/next/no-img-element */

interface ArtisanCardProps {
  name: string;
  job: string;
  location: string;
  rating: number;
  reviews: number;
  price: number;
  desc: string;
  img: string;
  available: boolean;
  priceLabel?: string;
}

export default function ArtisanCard({
  name,
  job,
  location,
  rating,
  reviews,
  price,
  desc,
  img,
  available,
  priceLabel = "Tarif horaire dès",
}: ArtisanCardProps) {
  return (
    <div
      className="bg-white rounded-2xl border border-gray-200 shadow-sm flex flex-col transition-shadow hover:shadow-md"
      style={{ overflow: 'visible' }}
    >
      {/* Top image */}
      <div
        className="relative w-full h-44 bg-gray-100 shrink-0"
        style={{ borderRadius: '1rem 1rem 0 0', overflow: 'hidden' }}
      >
        <img src={img} alt={name} className="object-cover w-full h-full" />
        {available && (
          <span className="absolute top-3 right-3 flex items-center gap-1.5 bg-white px-2.5 py-1 rounded-full shadow-sm text-xs font-semibold text-green-700">
            <span className="w-2 h-2 rounded-full bg-green-500 inline-block" />
            Dispo
          </span>
        )}
      </div>

      {/* Card body */}
      <div className="flex flex-col px-4 pb-5 flex-1" style={{ overflow: 'visible' }}>

        {/* Avatar container — overflows upward */}
        <div
          className="relative"
          style={{ width: '56px', height: '28px', overflow: 'visible' }}
        >
          {/* Avatar circle: half above, half below the image/body boundary */}
          <div
            className="absolute rounded-full border-4 border-white shadow"
            style={{
              width: '56px',
              height: '56px',
              top: '-28px',   /* exactly half of 56px up */
              left: '0px',
              overflow: 'hidden',
            }}
          >
            <img src={img} alt={name} className="object-cover w-full h-full" />
          </div>

          {/* Verified badge: anchored to bottom-right of avatar (half in, half out) */}
          <div
            className="absolute z-20 rounded-full bg-white flex items-center justify-center"
            style={{
              width: '20px',
              height: '20px',
              /* bottom-right of a 56px avatar whose top is at -28px:
                 avatar bottom = -28 + 56 = 28px from container top
                 badge center = 28 - 10 (half badge) = 18px from top → bottom: -18+28... 
                 simplest: place at avatar bottom-right corner, shifted half in */
              top: '10px',   /* avatar top(-28) + 56 - 20/2 - 4(border) = 28-10-4 = 14 … tuned visually */
              left: '36px',  /* avatar left(0) + 56 - 20/2 - 4(border) = 56-10-4 = 42 … tuned */
              boxShadow: '0 0 0 2.5px white',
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

        {/* Spacer to clear the avatar height below the fold */}
        <div style={{ height: '18px' }} />

        {/* Name + rating pill */}
        <div className="flex items-center justify-between gap-2 mb-1">
          <span className="font-bold text-base text-gray-900 leading-tight truncate">{name}</span>
          <span className="flex items-center gap-1 shrink-0 bg-amber-50 border border-amber-200 text-black-500 font-semibold text-sm px-2 py-0.5 rounded-lg">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="#f59e0b">
              <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
            </svg>
            {rating.toFixed(1)}
            <span className="text-gray-400 font-normal text-xs">({reviews})</span>
          </span>
        </div>

        {/* Job • Location */}
        <p className="text-sm text-gray-500 mb-2">
          {job}
          <span className="mx-1 text-gray-300">•</span>
          {location}
        </p>

        {/* Description */}
        <p className="text-gray-500 text-sm leading-relaxed line-clamp-2 mb-4 flex-1">{desc}</p>

        {/* Price + CTA */}
        <div className="flex items-center justify-between pt-3 border-t border-gray-100">
          <div>
            <p className="text-xs text-gray-400 mb-0.5">
              {price === 0 ? "Sur devis" : priceLabel}
            </p>
            <p className="text-base font-bold text-gray-900">
              {price === 0 ? "Gratuit" : `${price} TND`}
            </p>
          </div>
          <button className="bg-blue-50 hover:bg-blue-100 text-blue-600 font-semibold text-sm px-5 py-2 rounded-xl border border-blue-100 transition-colors">
            Contacter
          </button>
        </div>
      </div>
    </div>
  );
}