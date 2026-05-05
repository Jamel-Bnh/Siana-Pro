import Link from "next/link";
import Image from "next/image";
import { getStaticAssetUrl } from "@/lib/cloudinary-static-assets";

export default function ArtisansBreadcrumb() {
  return (
    <nav
      className="mb-4 flex items-center gap-1.5 text-sm sm:mb-5"
      aria-label="Fil d'ariane"
    >
      <Link
        href="/"
        className="flex items-center gap-1 text-gray-500 transition-colors hover:text-blue-600"
      >
        <Image
          src={getStaticAssetUrl("/Icon_1.png")}
          alt="Accueil"
          width={16}
          height={16}
          className="h-4 w-4"
        />
        Accueil
      </Link>
      <svg
        className="h-4 w-4 text-gray-400"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M9 5l7 7-7 7"
        />
      </svg>
      <span className="font-medium text-blue-600">Trouver un artisan</span>
    </nav>
  );
}
