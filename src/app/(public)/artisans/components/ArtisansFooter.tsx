"use client";

import Image from "next/image";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";

import { fetchPublicCategories } from "@/lib/public-categories";
import { getStaticAssetUrl } from "@/lib/cloudinary-static-assets";

const fallbackServiceLinks = ["Plomberie", "Électricité", "Chauffage", "Climatisation", "Peinture", "Plâtrerie / Plaquisterie"];
const entrepriseLinks = [
  { label: "A propos", href: "/a-propos" },
  { label: "Carrières", href: "/carrieres" },
  { label: "Blog", href: "/blog" },
  { label: "Presse", href: "/presse" },
  { label: "Contact", href: "/contact" },
];
const supportLinks = [
  { label: "Centre d'aide", href: "/aide" },
  { label: "Conditions d'utilisation", href: "/conditions" },
  { label: "Confidentialité", href: "/confidentialite" },
  { label: "Sécurité", href: "/securite" },
];

export default function ArtisansFooter() {
  const { data: categories = [] } = useQuery({
    queryKey: ["public", "categories", "artisans-footer"],
    queryFn: fetchPublicCategories,
    staleTime: 10 * 60 * 1000,
  });

  const serviceLinks =
    categories.length > 0
      ? [...categories]
          .sort((a, b) => {
            if (a.position !== b.position) {
              return a.position - b.position;
            }

            return a.name.localeCompare(b.name, "fr");
          })
            .slice(0, 6)
          .map((category) => category.name)
      : fallbackServiceLinks;

  return (
    <footer className="bg-white text-gray-600">
      {/* Use same padding as navbar: w-full px-6 lg:px-10 — no max-w container */}
      <div className="w-full px-6 lg:px-10 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center mb-3 w-fit hover:opacity-80 transition-opacity">
              <Image
                src={getStaticAssetUrl("/Container%20(1).png")}
                alt="Siana Pro"
                width={120}
                height={25}
                className="h-6 w-auto"
              />
            </Link>
            <p className="text-gray-500 text-sm leading-relaxed mb-5">
              La première plateforme de confiance pour les services à domicile en Tunisie.
              Qualité, sécurité et rapidité.
            </p>
            <div className="flex items-center gap-3">
              <a href="#" className="w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors" aria-label="Phone">
                <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors" aria-label="Email">
                <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-gray-900 font-semibold text-sm mb-4">Services</h4>
            <ul className="space-y-2.5">
              {serviceLinks.map((s) => (
                <li key={s}>
                  <Link href="/service-page" className="text-gray-500 text-sm hover:text-blue-600 transition-colors">
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Entreprise */}
          <div>
            <h4 className="text-gray-900 font-semibold text-sm mb-4">Entreprise</h4>
            <ul className="space-y-2.5">
              {entrepriseLinks.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="text-gray-500 text-sm hover:text-blue-600 transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-gray-900 font-semibold text-sm mb-4">Support</h4>
            <ul className="space-y-2.5">
              {supportLinks.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="text-gray-500 text-sm hover:text-blue-600 transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-200">
        <div className="w-full px-6 lg:px-10 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-gray-400 text-xs">
            © 2026 Siana Pro. Tous droits réservés.
          </p>
          <div className="flex items-center gap-4">
            <button className="text-gray-400 text-xs hover:text-gray-600 transition-colors">
              Français
            </button>
            <button className="text-gray-400 text-xs hover:text-gray-600 transition-colors">
              العربية
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}