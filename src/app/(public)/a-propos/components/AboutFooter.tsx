"use client";

import Image from "next/image";
import Link from "next/link";
import { useFetchCategories } from "../hooks/fetchCategories";
import { getStaticAssetUrl } from "@/lib/cloudinary-static-assets";

const entrepriseLinks = [
  { label: "À propos", href: "/a-propos" },
  { label: "Carrières", href: "/carrieres" },
  { label: "Presse", href: "/presse" },
  { label: "Blog", href: "/blog" },
];

const legalLinks = [
  { label: "Conditions Générales", href: "/conditions" },
  { label: "Confidentialité", href: "/confidentialite" },
  { label: "Cookies", href: "/cookies" },
  { label: "Contact", href: "/contact" },
];

export default function AboutFooter() {
  const { categories, loading } = useFetchCategories();

  return (
    <footer className="bg-white text-gray-700">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Image
                src={getStaticAssetUrl("/Container.png")}
                alt="Siana Pro"
                width={32}
                height={32}
                className="h-8 w-8"
              />
              <span className="text-gray-900 font-bold text-lg tracking-tight">Siana Pro</span>
            </Link>
            <p className="text-gray-500 text-sm leading-relaxed">
              La référence des services à domicile en Tunisie. Qualité, confiance et proximité.
            </p>
          </div>

          {/* Entreprise */}
          <div>
            <h4 className="text-gray-900 font-semibold text-sm mb-4">Entreprise</h4>
            <ul className="space-y-3">
              {entrepriseLinks.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="text-gray-700 text-sm hover:text-blue-600 transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services — dynamic from API */}
          <div>
            <h4 className="text-gray-900 font-semibold text-sm mb-4">Services</h4>
            <ul className="space-y-3">
              {loading ? (
                // Skeleton while loading
                Array.from({ length: 4 }).map((_, i) => (
                  <li key={i} className="h-4 w-24 bg-gray-100 rounded skeleton-alive" />
                ))
              ) : (
                categories.slice(0, 6).map((cat) => (
                  <li key={cat.id}>
                    <Link
                      href={`/service-page?category_slug=${cat.slug}`}
                      className="text-gray-700 text-sm hover:text-blue-600 transition-colors"
                    >
                      {cat.name}
                    </Link>
                  </li>
                ))
              )}
            </ul>
          </div>

          {/* Légal */}
          <div>
            <h4 className="text-gray-900 font-semibold text-sm mb-4">Légal</h4>
            <ul className="space-y-3">
              {legalLinks.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="text-gray-700 text-sm hover:text-blue-600 transition-colors">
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
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-5 text-center">
          <p className="text-gray-400 text-xs">
            © 2026 Siana Pro Tunisie. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
}