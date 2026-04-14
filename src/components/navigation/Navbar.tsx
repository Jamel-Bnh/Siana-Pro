"use client";

import Link from "next/link";
import Image from "next/image";

import { useSessionUser } from "@/components/auth/SessionUserProvider";
import UserAccountMenu from "@/components/navigation/UserAccountMenu";
import { getStaticAssetUrl } from "@/lib/cloudinary-static-assets";

const NAV_LINKS = [
  { href: "/", label: "Accueil" },
  { href: "/service-page", label: "Services" },
  { href: "/devenir-partenaire", label: "Devenir Partenaire" },
  { href: "/aide", label: "Aide" },
];

function Logo() {
  return (
    <Link
      href="/"
      className="flex items-center gap-2.5 transition-opacity hover:opacity-90"
    >
      <Image
        src={getStaticAssetUrl("/Container%20(1).png")}
        alt="Siana Pro"
        width={120}
        height={25}
        className="h-6 w-auto"
        priority
      />
    </Link>
  );
}

function NavLinks() {
  return (
    <nav className="flex items-center gap-6">
      {NAV_LINKS.map(({ href, label }) => (
        <Link
          key={href}
          href={href}
          className="text-sm font-medium text-gray-600 transition-[color,transform] duration-200 hover:-translate-y-0.5 hover:text-orange-500"
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}

function AuthSection({ user }: { user: unknown }) {
  if (user) return <UserAccountMenu />;

  return (
    <div className="flex items-center gap-3">
      <Link
        href="/login"
        className="inline-flex items-center justify-center rounded-lg border border-gray-300 px-5 py-2 text-sm font-medium text-gray-700 shadow-sm transition-[color,background-color,transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:bg-gray-50 hover:shadow-md"
      >
        Connexion
      </Link>
      <Link
        href="/inscription"
        className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-5 py-2 text-sm font-semibold text-white shadow-sm transition-[background-color,transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-md"
      >
        S&apos;inscrire
      </Link>
    </div>
  );
}

export default function Navbar() {
  const user = useSessionUser();

  return (
    <header className="w-full border-b border-gray-100 bg-white">
      <div className="flex w-full items-center justify-between px-6 py-3 lg:px-10">
        <Logo />

        <div className="hidden items-center gap-6 md:flex">
          <NavLinks />
          <AuthSection user={user} />
        </div>
      </div>
    </header>
  );
}
