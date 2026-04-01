"use client";

import Link from "next/link";
import { Search } from "lucide-react";

export function EmptyInbox() {
  return (
    <div className="flex h-full flex-col items-center justify-center px-6 text-center">
      <div className="rounded-full bg-[#fff0e7] p-4 text-[#f06924]">
        <Search className="h-8 w-8" />
      </div>
      <h2 className="mt-5 text-2xl font-semibold text-[#221712]">
        Aucune discussion
      </h2>
      <p className="mt-2 max-w-md text-[15px] leading-7 text-[#84695a]">
        Commencez depuis la fiche d&apos;un artisan avec le bouton{" "}
        <span className="font-semibold text-[#f06924]">Contacter</span>.
      </p>
      <Link
        href="/artisans"
        className="mt-6 inline-flex rounded-full bg-[#f06924] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#df5e1f]"
      >
        Parcourir les artisans
      </Link>
    </div>
  );
}
