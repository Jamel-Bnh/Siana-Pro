"use client";

import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import { apiClient } from "@/lib/api-client";

interface Category {
  id: number;
  name: string;
  slug: string;
  icon: string;
  position: number;
  status: string;
}

interface Service {
  id: number;
  name: string;
  category_id: number;
  category?: { id: number; name: string; slug: string };
  base_price: number;
  description: string;
  estimated_duration: string;
  status: string;
}

// Fallback icon mapping by slug (used when API category has no icon set)
const categoryIconMap: Record<string, { icon: ReactNode; color: string; bg: string }> = {
  plomberie: {
    icon: (
      <svg className="w-7 h-7" viewBox="0 0 64 64" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <path d="M33.5 5L50 33.5L52 39.5V44.5Q50 54.5 42.5 59Q38 63.1 28.5 62Q19.4 59.5 15 52.5L12 44.5V39.5L25 13.5L33.5 5ZM19 42L17 44L19 50L25 55H27V53Q22 50 21 44L19 42Z" />
      </svg>
    ),
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
  electricite: {
    icon: (
      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="#FF6300" xmlns="http://www.w3.org/2000/svg">
        <path d="M13 2L4.09 12.11C3.68 12.59 3.42 12.85 3.41 13.08C3.4 13.28 3.49 13.47 3.65 13.59C3.83 13.73 4.18 13.73 4.87 13.73H12L11 22L19.91 11.89C20.32 11.41 20.58 11.15 20.59 10.92C20.6 10.72 20.51 10.53 20.35 10.41C20.17 10.27 19.82 10.27 19.13 10.27H12L13 2Z" />
      </svg>
    ),
    color: "text-[#FF6300]",
    bg: "bg-orange-50",
  },
  climatisation: {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
      </svg>
    ),
    color: "text-purple-600",
    bg: "bg-purple-50",
  },
  peinture: {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.53 16.122a3 3 0 00-5.78 1.128 2.25 2.25 0 01-2.4 2.245 4.5 4.5 0 008.4-2.245c0-.399-.078-.78-.22-1.128zm0 0a15.998 15.998 0 003.388-1.62m-5.043-.025a15.994 15.994 0 011.622-3.395m3.42 3.42a15.995 15.995 0 004.764-4.648l3.876-5.814a1.151 1.151 0 00-1.597-1.597L14.146 6.32a15.996 15.996 0 00-4.649 4.763m3.42 3.42a6.776 6.776 0 00-3.42-3.42" />
      </svg>
    ),
    color: "text-purple-600",
    bg: "bg-purple-50",
  },
  jardinage: {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6.115 5.19l.319 1.913A6 6 0 008.11 10.36L9.75 12l-.387.775c-.217.433-.132.956.21 1.298l1.348 1.348c.21.21.329.497.329.795v1.089c0 .426.24.815.622 1.006l.153.076c.433.217.956.132 1.298-.21l.723-.723a8.7 8.7 0 002.288-4.042 1.087 1.087 0 00-.358-1.099l-1.33-1.108c-.251-.21-.582-.299-.905-.245l-1.17.195a1.125 1.125 0 01-.98-.314l-.295-.295a1.125 1.125 0 010-1.591l.13-.132a1.125 1.125 0 011.3-.21l.603.302a.809.809 0 001.086-1.086L14.25 7.5l1.256-.837a4.5 4.5 0 001.528-1.732l.146-.292M6.115 5.19A9 9 0 1017.18 4.64M6.115 5.19A8.965 8.965 0 0112 3c1.929 0 3.716.607 5.18 1.64" />
      </svg>
    ),
    color: "text-green-600",
    bg: "bg-green-50",
  },
  desinfection: {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5" />
      </svg>
    ),
    color: "text-red-600",
    bg: "bg-red-50",
  },
};

// Default style for categories without an icon mapping
const defaultCategoryStyle = {
  icon: (
    <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zm0 9.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zm0 9.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25a2.25 2.25 0 01-2.25-2.25v-2.25z" />
    </svg>
  ),
  color: "text-gray-600",
  bg: "bg-gray-50",
};

// Static fallback categories (shown while loading or if API has no categories)
const fallbackCategories: Category[] = [
  { id: 1, name: "Plomberie", slug: "plomberie", icon: "", position: 1, status: "active" },
  { id: 2, name: "Électricité", slug: "electricite", icon: "", position: 2, status: "active" },
  { id: 3, name: "Climatisation", slug: "climatisation", icon: "", position: 3, status: "active" },
  { id: 4, name: "Peinture", slug: "peinture", icon: "", position: 4, status: "active" },
  { id: 5, name: "Jardinage", slug: "jardinage", icon: "", position: 5, status: "active" },
  { id: 6, name: "Désinfection", slug: "desinfection", icon: "", position: 6, status: "active" },
];

// Static fallback service cards (shown while loading or if API has no services)
const fallbackServiceCards = [
  { name: "Plomberie", desc: "Dépannage d'urgence 24/7", image: "/service-plomberie.png", slug: "plomberie" },
  { name: "Électricité", desc: "Mise aux normes", image: "/service-electricite.png", slug: "electricite" },
  { name: "Climatisation", desc: "Installation et recharge", image: "/service-climatisation.png", slug: "climatisation" },
  { name: "Rénovation", desc: "Peinture et finition", image: "/service-renovation.png", slug: "renovation" },
];

export default function CategoriesSection() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const [catRes, svcRes] = await Promise.all([
          apiClient.get<{ status: string; data: Category[] }>("/api/public/category"),
          apiClient.get<{ status: string; data: Service[] }>("/api/public/services"),
        ]);
        setCategories(catRes.data.data?.length ? catRes.data.data : fallbackCategories);
        setServices(svcRes.data.data ?? []);
      } catch {
        if (process.env.NODE_ENV === "development") {
          console.warn("Failed to fetch categories/services. Falling back to static content.");
        }
        setCategories(fallbackCategories);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  // Build service cards from API services (pick first 4), fallback to static
  const serviceCards =
    services.length > 0
      ? services.slice(0, 4).map((svc) => ({
          name: svc.name,
          desc: svc.description || svc.estimated_duration || "",
          image: `/service-${svc.category?.slug ?? "default"}.png`,
          slug: svc.category?.slug ?? String(svc.id),
          categoryId: svc.category_id,
        }))
      : fallbackServiceCards.map((card) => ({ ...card, categoryId: 0 }));

  return (
    <section className="py-16 lg:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-orange-500 text-sm font-semibold tracking-wider uppercase mb-2">
              Nos Services
            </p>
            <h2 className="text-3xl font-bold text-gray-900">
              Explorez par Catégorie
            </h2>
          </div>
          <Link
            href="/services"
            className="hidden sm:flex items-center gap-1 text-blue-600 text-sm font-semibold hover:text-blue-700 transition-colors"
          >
            Voir tous les services
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>

        {/* Category Icons */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5 mb-10">
          {loading
            ? Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="flex flex-col items-center gap-3 bg-white rounded-2xl py-7 px-4 shadow-sm animate-pulse">
                  <div className="w-14 h-14 rounded-full bg-gray-100" />
                  <div className="h-4 w-16 bg-gray-100 rounded" />
                </div>
              ))
            : categories.map((cat) => {
                const style = categoryIconMap[cat.slug] ?? defaultCategoryStyle;
                return (
                  <Link
                    key={cat.id}
                    href={`/services?category_id=${cat.id}`}
                    className="flex flex-col items-center gap-3 group bg-white rounded-2xl py-7 px-4 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all"
                  >
                    <div className={`w-14 h-14 rounded-full ${style.bg} ${style.color} flex items-center justify-center`}>
                      {style.icon}
                    </div>
                    <span className="text-sm font-medium text-gray-700 group-hover:text-blue-600 transition-colors">
                      {cat.name}
                    </span>
                  </Link>
                );
              })}
        </div>

        {/* Service Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {serviceCards.map((card) => (
            <Link
              key={card.name}
              href={card.categoryId ? `/services?category_id=${card.categoryId}` : `/services/${card.slug}`}
              className="relative h-48 rounded-2xl overflow-hidden group"
            >
              <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: `url('${card.image}')` }}
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/30 to-transparent" />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
              <div className="relative h-full flex flex-col justify-end p-5">
                <h3 className="text-white font-bold text-lg">{card.name}</h3>
                <p className="text-white/80 text-sm mt-1">{card.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
