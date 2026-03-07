import Link from "next/link";

const artisans = [
  {
    name: "Ahmed Ibn Ali",
    specialty: "Plombier Expert",
    rating: 4.9,
    reviews: 126,
    location: "Tunis, Ariana",
    initials: "AA",
    bgColor: "bg-amber-700",
    ratingBg: "bg-yellow-400",
  },
  {
    name: "Sami Khedher",
    specialty: "Plombier",
    rating: 4.8,
    reviews: 89,
    location: "Sousse, Centre",
    initials: "SK",
    bgColor: "bg-emerald-700",
    ratingBg: "bg-green-500",
  },
  {
    name: "Leila Trabelsi",
    specialty: "Architecte d'intérieur",
    rating: 4.9,
    reviews: 43,
    location: "La Marsa, Tunis",
    initials: "LT",
    bgColor: "bg-rose-700",
    ratingBg: "bg-green-500",
  },
  {
    name: "Karim Haddad",
    specialty: "Réparateur Climatisation",
    rating: 5.0,
    reviews: 23,
    location: "Sfax, Ville",
    initials: "KH",
    bgColor: "bg-indigo-700",
    ratingBg: "bg-green-500",
  },
];

function StarIcon({ className }: { className?: string }) {
  return (
    <svg className={className || "w-3.5 h-3.5"} fill="currentColor" viewBox="0 0 20 20">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  );
}

export default function ArtisansSection() {
  return (
    <section className="py-16 lg:py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-orange-500 text-sm font-semibold tracking-wider uppercase mb-2">
            Qualité Garantie
          </p>
          <h2 className="text-3xl font-bold text-gray-900 mb-3">
            Nos Artisans les Mieux Notés
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto text-sm">
            Découvrez les professionnels qui ont reçu les meilleures évaluations de la part de nos
            clients à Tunis, Sousse et Sfax.
          </p>
        </div>

        {/* Artisan Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {artisans.map((artisan) => (
            <div
              key={artisan.name}
              className="bg-white rounded-2xl border border-gray-100 p-6 hover:shadow-lg transition-shadow flex flex-col"
            >
              {/* Avatar + Rating Row */}
              <div className="flex items-start justify-between mb-4">
                <div
                  className={`w-14 h-14 rounded-full ${artisan.bgColor} flex items-center justify-center text-white font-bold text-lg shrink-0`}
                >
                  {artisan.initials}
                </div>
                <div className="flex flex-col items-end">
                  <div className="flex items-center gap-1 bg-yellow-50 text-yellow-600 text-xs font-bold px-2.5 py-1 rounded-full">
                    <StarIcon className="w-3.5 h-3.5 text-yellow-400" />
                    {artisan.rating}
                  </div>
                  <span className="text-gray-400 text-xs mt-1">{artisan.reviews} avis</span>
                </div>
              </div>

              {/* Info */}
              <h3 className="font-bold text-gray-900 text-base">{artisan.name}</h3>
              <p className="text-gray-500 text-sm mt-0.5">{artisan.specialty}</p>

              {/* Location */}
              <div className="flex items-center gap-1 mt-3 text-gray-400 text-xs">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                {artisan.location}
              </div>

              {/* CTA */}
              <Link
                href={`/artisans/${artisan.name.toLowerCase().replace(/\s/g, "-")}`}
                className="block mt-5 text-center text-gray-900 text-sm font-semibold border border-gray-200 rounded-lg py-2.5 hover:bg-gray-50 hover:border-gray-300 transition-all shadow-sm"
              >
                Voir Profil
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
