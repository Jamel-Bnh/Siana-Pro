import Link from "next/link";

type ArtisanProfileBreadcrumbProps = {
  name?: string | null;
};

export default function ArtisanProfileBreadcrumb({ name }: ArtisanProfileBreadcrumbProps) {
  return (
    <nav className="mb-4 text-sm text-[#6b7da0]">
      <Link href="/" className="hover:text-[#2a5acb]">Accueil</Link>
      <span className="mx-2">/</span>
      <Link href="/artisans" className="hover:text-[#2a5acb]">Profil artisan</Link>
      <span className="mx-2">/</span>
      <span className="font-medium text-[#1e3258]">{name || "Detail"}</span>
    </nav>
  );
}
