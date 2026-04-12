"use client";

import { useQuery } from "@tanstack/react-query";
import { apiClient } from "@/lib/api-client";

type PublicTestimonial = {
  id: string;
  rating: number;
  comment: string;
  client_name: string;
  city?: string;
  service_name?: string;
};

type ApiListResponse<T> = {
  status: string;
  data: T[];
};

const cities = [
  { name: "Tunis", color: "bg-blue-700 hover:bg-blue-800" },
  { name: "Sfax", color: "bg-amber-700 hover:bg-amber-800" },
  { name: "Sousse", color: "bg-purple-700 hover:bg-purple-800" },
  { name: "Hammamet", color: "bg-emerald-700 hover:bg-emerald-800" },
];

function StarIcon() {
  return (
    <svg className="w-4 h-4 text-orange-400" fill="currentColor" viewBox="0 0 20 20">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  );
}

function getInitials(name: string) {
  const trimmed = name.trim();
  if (!trimmed) return "";
  const parts = trimmed.split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 1).toUpperCase();
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
}

async function fetchTestimonials(): Promise<PublicTestimonial[]> {
  const res = await apiClient.get<ApiListResponse<PublicTestimonial>>(
    "/api/public/testimonials",
    { params: { limit: 2 } },
  );
  const { data, status } = res.data;
  return status === "success" && Array.isArray(data) ? data : [];
}

export default function TestimonialsSection() {
  const { data: testimonials = [], isLoading } = useQuery({
    queryKey: ["public", "testimonials"],
    queryFn: fetchTestimonials,
    staleTime: 5 * 60 * 1000,
  });

  return (
    <section className="py-16 lg:py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-12">
          {/* Testimonials */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-8">
              Ce que disent nos clients
            </h2>
            <div className="space-y-6">
              {isLoading && testimonials.length === 0 ? (
                Array.from({ length: 2 }).map((_, index) => (
                  <div
                    key={`testimonial-skeleton-${index}`}
                    className="bg-white rounded-2xl border border-gray-100 p-6 skeleton-alive"
                  >
                    <div className="flex gap-1 mb-3">
                      {Array.from({ length: 5 }).map((__, starIndex) => (
                        <div
                          key={`star-${index}-${starIndex}`}
                          className="w-4 h-4 bg-gray-200 rounded"
                        />
                      ))}
                    </div>
                    <div className="h-4 w-full bg-gray-100 rounded mb-3" />
                    <div className="h-4 w-5/6 bg-gray-100 rounded mb-4" />
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-gray-200" />
                      <div className="h-4 w-32 bg-gray-100 rounded" />
                    </div>
                  </div>
                ))
              ) : testimonials.length === 0 ? (
                <p className="text-sm text-gray-500">Aucun avis pour le moment.</p>
              ) : (
                testimonials.map((t) => {
                  const stars = Math.max(0, Math.min(5, Math.round(t.rating)));
                  const subtitle = t.city?.trim() || t.service_name?.trim();
                  const initials = getInitials(t.client_name || "Client");
                  return (
                    <div key={t.id} className="bg-white rounded-2xl border border-gray-100 p-6">
                      {/* Stars */}
                      <div className="flex gap-0.5 mb-3">
                        {Array.from({ length: stars }).map((_, i) => (
                          <StarIcon key={i} />
                        ))}
                      </div>
                      {/* Quote */}
                      <p className="text-gray-600 text-sm leading-relaxed mb-4">
                        &ldquo;{t.comment}&rdquo;
                      </p>
                      {/* Author */}
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center text-white text-xs font-bold">
                          {initials}
                        </div>
                        <span className="text-sm font-semibold text-gray-900">
                          {t.client_name}
                          {subtitle ? ` - ${subtitle}` : ""}
                        </span>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* Popular Cities */}
          <div className="flex flex-col justify-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-8">
              Villes populaires
            </h2>
            <div className="grid grid-cols-2 gap-4">
              {cities.map((city) => (
                <button
                  key={city.name}
                  className={`${city.color} text-white font-semibold text-base py-6 rounded-2xl transition-colors`}
                >
                  {city.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
